#!/usr/bin/env python3
"""Fetch and incrementally archive a Discourse topic via its public JSON API."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request


USER_AGENT = "DiscourseThreadTracker/1.0 (+https://delvingbitcoin.org)"


def parse_discourse_url(url: str) -> tuple[str, int]:
    """Extract (base_url, topic_id) from any Discourse topic URL variant."""
    raw = url.strip()
    if not raw:
        raise ValueError("Empty URL provided.")

    parsed = urllib.parse.urlparse(raw)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError(f"Invalid Discourse URL (expected http/https with host): {url}")

    path = parsed.path.rstrip("/")
    marker = "/t/"
    idx = path.find(marker)
    if idx == -1:
        raise ValueError(f"URL does not contain '/t/' Discourse topic segment: {url}")

    base_path = path[:idx]
    base_url = f"{parsed.scheme}://{parsed.netloc}{base_path}"
    after_t = path[idx + len(marker) :]
    segments = [seg for seg in after_t.split("/") if seg]
    if not segments:
        raise ValueError(f"Missing topic ID after '/t/' in URL: {url}")

    # Supported forms after /t/:
    # - <topic_id> or <topic_id>.json
    # - <slug>/<topic_id> or <slug>/<topic_id>.json
    # - <slug>/<topic_id>/<post_number>
    topic_id: int | None = None
    for seg in segments[:2]:
        cleaned = seg[:-5] if seg.endswith(".json") else seg
        if cleaned.isdigit():
            topic_id = int(cleaned)
            break

    if topic_id is None:
        raise ValueError(f"Could not find numeric topic_id in URL: {url}")

    return base_url, topic_id


def fetch_json(url: str, timeout: int = 25, max_retries: int = 4) -> dict:
    """Fetch JSON from URL with retry handling for HTTP 429, 5xx, and network errors."""
    headers = {
        "User-Agent": USER_AGENT,
        "Accept": "application/json",
    }
    last_err: Exception | None = None

    for attempt in range(max_retries + 1):
        req = urllib.request.Request(url, headers=headers, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                charset = resp.headers.get_content_charset() or "utf-8"
                payload = resp.read().decode(charset, errors="replace")
                return json.loads(payload)
        except urllib.error.HTTPError as exc:
            last_err = exc
            if exc.code == 429 or 500 <= exc.code < 600:
                if attempt == max_retries:
                    break
                retry_after = exc.headers.get("Retry-After") if exc.headers else None
                wait_s = float(2**attempt)
                if retry_after and retry_after.strip().isdigit():
                    wait_s = max(float(retry_after.strip()), 0.5)
                time.sleep(wait_s)
                continue
            raise RuntimeError(f"HTTP {exc.code} fetching {url}: {exc.reason}") from exc
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
            last_err = exc
            if attempt == max_retries:
                break
            time.sleep(float(2**attempt))

    raise RuntimeError(f"Failed fetching {url} after {max_retries + 1} attempts: {last_err}")


class _DiscourseHTMLToMarkdown(HTMLParser):
    """Minimal standard-library converter for Discourse cooked HTML."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []
        self.list_stack: list[tuple[str, int]] = []
        self.in_pre = False
        self.in_code = False
        self.blockquote_depth = 0
        self.link_stack: list[tuple[str, list[str]]] = []
        self.heading_level: int | None = None

    def _emit(self, text: str) -> None:
        if self.link_stack:
            self.link_stack[-1][1].append(text)
        else:
            self.parts.append(text)

    def _ensure_blank_line(self) -> None:
        if self.link_stack:
            return
        joined = "".join(self.parts)
        if not joined:
            return
        if not joined.endswith("\n\n"):
            if joined.endswith("\n"):
                self.parts.append("\n")
            else:
                self.parts.append("\n\n")

    def _quote_prefix(self) -> str:
        return "> " * self.blockquote_depth if self.blockquote_depth > 0 else ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self._ensure_blank_line()
            self.heading_level = int(tag[1])
            self._emit("#" * self.heading_level + " ")
        elif tag == "p":
            if self.list_stack:
                pass
            else:
                self._ensure_blank_line()
                if self.blockquote_depth > 0:
                    self._emit(self._quote_prefix())
        elif tag == "br":
            self._emit("\n" + self._quote_prefix())
        elif tag == "pre":
            self._ensure_blank_line()
            self.in_pre = True
            self._emit("```\n")
        elif tag == "code":
            if not self.in_pre:
                self.in_code = True
                self._emit("`")
        elif tag == "blockquote":
            self._ensure_blank_line()
            self.blockquote_depth += 1
        elif tag == "ul":
            if not self.list_stack:
                self._ensure_blank_line()
            self.list_stack.append(("ul", 0))
        elif tag == "ol":
            if not self.list_stack:
                self._ensure_blank_line()
            self.list_stack.append(("ol", 0))
        elif tag == "li":
            indent = "  " * max(0, len(self.list_stack) - 1)
            if self.list_stack:
                kind, count = self.list_stack[-1]
                count += 1
                self.list_stack[-1] = (kind, count)
                marker = f"{count}. " if kind == "ol" else "- "
            else:
                marker = "- "
            if self.parts and not "".join(self.parts).endswith("\n"):
                self._emit("\n")
            self._emit(f"{self._quote_prefix()}{indent}{marker}")
        elif tag in ("strong", "b"):
            self._emit("**")
        elif tag in ("em", "i"):
            self._emit("*")
        elif tag == "a":
            href = (attr_map.get("href") or "").strip()
            self.link_stack.append((href, []))
        elif tag == "hr":
            self._ensure_blank_line()
            self._emit("---\n\n")
        elif tag == "img":
            alt = (attr_map.get("alt") or "image").strip()
            src = (attr_map.get("src") or "").strip()
            if src:
                self._emit(f"![{alt}]({src})")

    def handle_endtag(self, tag: str) -> None:
        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.heading_level = None
            self._ensure_blank_line()
        elif tag == "p":
            if not self.list_stack:
                self._ensure_blank_line()
            else:
                self._emit("\n")
        elif tag == "pre":
            if self.parts and not "".join(self.parts).endswith("\n"):
                self._emit("\n")
            self._emit("```\n\n")
            self.in_pre = False
        elif tag == "code":
            if not self.in_pre and self.in_code:
                self._emit("`")
                self.in_code = False
        elif tag == "blockquote":
            self.blockquote_depth = max(0, self.blockquote_depth - 1)
            self._ensure_blank_line()
        elif tag in ("ul", "ol"):
            if self.list_stack:
                self.list_stack.pop()
            if not self.list_stack:
                self._ensure_blank_line()
        elif tag == "li":
            if self.parts and not "".join(self.parts).endswith("\n"):
                self._emit("\n")
        elif tag in ("strong", "b"):
            self._emit("**")
        elif tag in ("em", "i"):
            self._emit("*")
        elif tag == "a":
            if self.link_stack:
                href, text_chunks = self.link_stack.pop()
                text = "".join(text_chunks).strip()
                if not text and href.startswith("#"):
                    return
                if not text:
                    self._emit(href)
                elif href and not href.startswith("#"):
                    self._emit(f"[{text}]({href})")
                else:
                    self._emit(text)

    def handle_data(self, data: str) -> None:
        if self.in_pre or self.in_code:
            if self.blockquote_depth > 0 and self.in_pre:
                lines = data.splitlines(keepends=True)
                self._emit("".join(lines))
            else:
                self._emit(data)
            return

        # Collapse pure-indentation newlines in non-pre HTML
        text = re.sub(r"[ \t\r\n]+", " ", data)
        if text == " " and (not self.parts or "".join(self.parts).endswith(("\n", " "))):
            return
        self._emit(text)


def cooked_to_markdown(cooked_html: str) -> str:
    """Convert Discourse cooked HTML to readable Markdown."""
    if not cooked_html:
        return ""
    parser = _DiscourseHTMLToMarkdown()
    parser.feed(cooked_html)
    parser.close()
    text = "".join(parser.parts).strip()
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text


def extract_post_body(post: dict) -> str:
    """Return raw Markdown body if available, else convert cooked HTML, else system note."""
    raw = (post.get("raw") or "").strip()
    if raw:
        return raw

    cooked = (post.get("cooked") or "").strip()
    if cooked:
        converted = cooked_to_markdown(cooked)
        if converted:
            return converted

    action_code = post.get("action_code") or f"post_type={post.get('post_type')}"
    return f"*(System action: {action_code})*"


def format_post_markdown(post: dict, base_url: str, topic_id: int) -> str:
    """Format a single Discourse post into Markdown."""
    post_number = post["post_number"]
    post_id = post["id"]
    username = post.get("username") or "unknown"
    name = (post.get("name") or "").strip()
    created_at = post.get("created_at") or ""
    reply_to = post.get("reply_to_post_number")

    author_label = f"@{username}"
    if name and name.lower() != username.lower():
        author_label = f"@{username} ({name})"

    post_url = f"{base_url}/t/{topic_id}/{post_number}"
    meta_parts = [f"Time: {created_at}", f"post_id: `{post_id}`"]
    if reply_to is not None:
        meta_parts.append(f"reply_to: #{reply_to}")
    meta_parts.append(f"[link]({post_url})")

    body = extract_post_body(post)
    lines = [
        f"## Post #{post_number} — {author_label}",
        "",
        " | ".join(meta_parts),
        "",
        body,
        "",
        "---",
        "",
    ]
    return "\n".join(lines)


def fetch_posts_by_ids(
    base_url: str,
    topic_id: int,
    post_ids: list[int],
    batch_size: int = 20,
    delay: float = 0.5,
) -> list[dict]:
    """Fetch full post objects in batches using Discourse's posts.json endpoint."""
    fetched_by_id: dict[int, dict] = {}
    total_batches = (len(post_ids) + batch_size - 1) // batch_size

    for idx in range(0, len(post_ids), batch_size):
        batch = post_ids[idx : idx + batch_size]
        query = urllib.parse.urlencode(
            [("post_ids[]", str(pid)) for pid in batch] + [("include_raw", "true")]
        )
        url = f"{base_url}/t/{topic_id}/posts.json?{query}"
        payload = fetch_json(url)
        posts = payload.get("post_stream", {}).get("posts", [])
        for post in posts:
            pid = post.get("id")
            if pid is not None:
                fetched_by_id[int(pid)] = post

        batch_num = (idx // batch_size) + 1
        if batch_num < total_batches and delay > 0:
            time.sleep(delay)

    return sorted(fetched_by_id.values(), key=lambda p: int(p["post_number"]))


def load_state(state_path: Path) -> dict:
    """Load state.json if it exists, otherwise return an empty state structure."""
    if not state_path.exists():
        return {"threads": {}}
    with state_path.open("r", encoding="utf-8") as fh:
        data = json.load(fh)
    if "threads" not in data or not isinstance(data["threads"], dict):
        return {"threads": {}}
    return data


def save_state(state_path: Path, state: dict) -> None:
    """Persist state.json cleanly."""
    state_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = state_path.with_suffix(".json.tmp")
    with tmp_path.open("w", encoding="utf-8") as fh:
        json.dump(state, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    tmp_path.replace(state_path)


def format_range(numbers: list[int]) -> str:
    """Return human-readable contiguous or exact range string."""
    if not numbers:
        return "none"
    lo, hi = min(numbers), max(numbers)
    if len(numbers) == (hi - lo + 1):
        return f"{lo}–{hi}" if lo != hi else f"{lo}"
    return f"{lo}–{hi} ({len(numbers)} posts)"


def sync_thread(
    url: str,
    out_dir: Path,
    batch_size: int = 20,
    delay: float = 0.5,
    full_refresh: bool = False,
) -> dict:
    """Synchronize a Discourse thread incrementally and update Markdown + state files."""
    base_url, topic_id = parse_discourse_url(url)
    thread_key = f"{base_url}/t/{topic_id}"
    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    topic_url = f"{thread_key}.json"
    topic_data = fetch_json(topic_url)

    title = topic_data.get("title") or f"Topic {topic_id}"
    slug = topic_data.get("slug") or ""
    canonical_url = f"{base_url}/t/{slug}/{topic_id}" if slug else thread_key
    highest_post_number = int(topic_data.get("highest_post_number") or 0)
    stream_ids = [int(pid) for pid in topic_data.get("post_stream", {}).get("stream", [])]

    out_dir.mkdir(parents=True, exist_ok=True)
    state_path = out_dir / "state.json"
    main_md_name = f"thread_{topic_id}.md"
    main_md_path = out_dir / main_md_name
    delta_md_path = out_dir / "latest_delta.md"

    state = load_state(state_path)
    prev = state["threads"].get(thread_key, {})

    if full_refresh or (not main_md_path.exists() and not prev.get("fetched_post_ids")):
        existing_ids: set[int] = set()
        existing_numbers: set[int] = set()
        is_initial_write = True
    else:
        existing_ids = {int(pid) for pid in prev.get("fetched_post_ids", [])}
        existing_numbers = {int(num) for num in prev.get("fetched_post_numbers", [])}
        is_initial_write = False

    missing_ids = [pid for pid in stream_ids if pid not in existing_ids]
    new_posts = (
        fetch_posts_by_ids(
            base_url=base_url,
            topic_id=topic_id,
            post_ids=missing_ids,
            batch_size=batch_size,
            delay=delay,
        )
        if missing_ids
        else []
    )

    new_ids = [int(p["id"]) for p in new_posts]
    new_numbers = [int(p["post_number"]) for p in new_posts]

    rendered_new_posts = "".join(
        format_post_markdown(post, base_url=base_url, topic_id=topic_id)
        for post in new_posts
    )

    if is_initial_write:
        header = "\n".join(
            [
                f"# {title}",
                "",
                f"- Source: {canonical_url}",
                f"- Topic ID: `{topic_id}`",
                f"- Synced at: `{now_iso}`",
                "",
                "---",
                "",
            ]
        )
        main_md_path.write_text(header + rendered_new_posts, encoding="utf-8")
    elif rendered_new_posts:
        if main_md_path.exists():
            existing_text = main_md_path.read_text(encoding="utf-8")
            separator = "" if existing_text.endswith("\n") else "\n"
            with main_md_path.open("a", encoding="utf-8") as fh:
                fh.write(separator + rendered_new_posts)
        else:
            main_md_path.write_text(rendered_new_posts, encoding="utf-8")

    # Write latest_delta.md
    if new_posts:
        delta_header = "\n".join(
            [
                f"# Delta: {title}",
                "",
                f"- Source: {canonical_url}",
                f"- Synced at: `{now_iso}`",
                f"- New posts: {len(new_posts)} (range `{format_range(new_numbers)}`)",
                "",
                "---",
                "",
            ]
        )
        delta_md_path.write_text(delta_header + rendered_new_posts, encoding="utf-8")
    else:
        last_num = max(existing_numbers) if existing_numbers else 0
        last_id = prev.get("last_post_id", 0)
        delta_empty = "\n".join(
            [
                f"# Delta: {title}",
                "",
                f"- Source: {canonical_url}",
                f"- Checked at: `{now_iso}`",
                "- New posts: 0 novih objava",
                f"- Latest stored post: `#{last_num}` (post_id `{last_id}`)",
                "",
            ]
        )
        delta_md_path.write_text(delta_empty, encoding="utf-8")

    all_ids_set = existing_ids | set(new_ids)
    all_ids_ordered = [pid for pid in stream_ids if pid in all_ids_set]
    extra_ids = sorted(all_ids_set - set(stream_ids))
    all_ids_ordered.extend(extra_ids)

    all_numbers = sorted(existing_numbers | set(new_numbers))
    last_post_number = all_numbers[-1] if all_numbers else 0
    if new_posts:
        last_post_id = int(new_posts[-1]["id"])
    elif all_ids_ordered:
        last_post_id = all_ids_ordered[-1]
    else:
        last_post_id = 0

    state["threads"][thread_key] = {
        "url": canonical_url,
        "base_url": base_url,
        "topic_id": topic_id,
        "title": title,
        "markdown_file": main_md_name,
        "last_post_id": last_post_id,
        "last_post_number": last_post_number,
        "highest_post_number": highest_post_number,
        "fetched_post_ids": all_ids_ordered,
        "fetched_post_numbers": all_numbers,
        "updated_at": now_iso if (new_posts or is_initial_write) else prev.get("updated_at", now_iso),
        "last_checked_at": now_iso,
    }
    save_state(state_path, state)

    missing_stream_ids = [pid for pid in stream_ids if pid not in all_ids_set]
    expected_upper = max(highest_post_number, last_post_number)
    missing_post_numbers = [
        n for n in range(1, expected_upper + 1) if n not in set(all_numbers)
    ]

    return {
        "title": title,
        "topic_id": topic_id,
        "canonical_url": canonical_url,
        "stream_count": len(stream_ids),
        "highest_post_number": highest_post_number,
        "new_count": len(new_posts),
        "new_numbers": new_numbers,
        "total_count": len(all_numbers),
        "all_numbers": all_numbers,
        "missing_stream_ids": missing_stream_ids,
        "missing_post_numbers": missing_post_numbers,
        "main_md_path": str(main_md_path),
        "delta_md_path": str(delta_md_path),
        "state_path": str(state_path),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Archive and incrementally track any Discourse thread via its JSON API."
    )
    parser.add_argument(
        "url",
        help="Discourse thread URL (e.g. https://delvingbitcoin.org/t/.../3338)",
    )
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=Path.cwd(),
        help="Directory for thread_<id>.md, latest_delta.md, and state.json (default: cwd).",
    )
    parser.add_argument(
        "--batch-size",
        type=int,
        default=20,
        help="Number of post IDs per posts.json request (default: 20).",
    )
    parser.add_argument(
        "--delay",
        type=float,
        default=0.5,
        help="Pause in seconds between batch requests (default: 0.5).",
    )
    parser.add_argument(
        "--full",
        action="store_true",
        help="Re-fetch all posts from scratch and overwrite thread_<id>.md.",
    )

    args = parser.parse_args(argv)
    if args.batch_size < 1:
        parser.error("--batch-size must be >= 1")
    if args.delay < 0:
        parser.error("--delay must be >= 0")

    try:
        summary = sync_thread(
            url=args.url,
            out_dir=args.out_dir.resolve(),
            batch_size=args.batch_size,
            delay=args.delay,
            full_refresh=args.full,
        )
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    print(f"Thread: {summary['title']} (topic_id={summary['topic_id']})")
    print(f"URL: {summary['canonical_url']}")
    print(
        f"Newly fetched: {summary['new_count']} "
        f"(post numbers: {format_range(summary['new_numbers'])})"
    )
    print(
        f"Total stored: {summary['total_count']} / stream={summary['stream_count']} "
        f"(post numbers: {format_range(summary['all_numbers'])}, "
        f"highest_post_number={summary['highest_post_number']})"
    )
    print(
        f"Missing stream IDs: {summary['missing_stream_ids'] or 'None (0)'}"
    )
    print(
        f"Missing post numbers: {summary['missing_post_numbers'] or 'None (0)'}"
    )
    print(f"Archive: {summary['main_md_path']}")
    print(f"Delta:   {summary['delta_md_path']}")
    print(f"State:   {summary['state_path']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
