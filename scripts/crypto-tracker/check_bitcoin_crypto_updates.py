#!/usr/bin/env python3
"""Incremental monitor for Bitcoin cryptography upgrade discussions across Delving Bitcoin, GitHub, and bitcoin-dev."""

from __future__ import annotations

from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from zoneinfo import ZoneInfo

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from fetch_discourse_thread import USER_AGENT, fetch_json, format_range, sync_thread  # noqa: E402


TRACKED_DELVING_THREADS = [
    (3338, "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338"),
    (3288, "https://delvingbitcoin.org/t/separate-leaf-types-for-ecc-and-pqc-scripts/3288"),
]

KEYWORD_RE = re.compile(
    r"\b(quantum|pqc|post-quantum|shrincs|p-521|p521|secp521r1|secp256k1|"
    r"p2mr|bip[- ]?360|tripwire|cryptography|cryptanalysis|ecdlp|slh-dsa|"
    r"hash-based|koblitz|pq)\b",
    re.IGNORECASE,
)

DELVING_LATEST_URL = "https://delvingbitcoin.org/latest.json"
BIPS_PRS_URL = "https://api.github.com/repos/bitcoin/bips/pulls?state=all&sort=updated&direction=desc&per_page=25"
SHRINCS_COMMITS_URL = "https://api.github.com/repos/SHRINCS/shrincs-bip/commits?per_page=10"
SHRINCS_PRS_URL = "https://api.github.com/repos/SHRINCS/shrincs-bip/pulls?state=all&sort=updated&direction=desc&per_page=10"
BITCOINDEV_ATOM_URL = "https://gnusha.org/pi/bitcoindev/new.atom"

ATOM_NS = {"atom": "http://www.w3.org/2005/Atom"}


def fetch_text(url: str, timeout: int = 25, accept: str = "*/*") -> str:
    """Fetch raw text content from a URL."""
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": accept,
        },
        method="GET",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        charset = resp.headers.get_content_charset() or "utf-8"
        return resp.read().decode(charset, errors="replace")


def fetch_github_json(url: str) -> object:
    """Fetch GitHub REST API JSON with appropriate Accept header."""
    raw = fetch_text(url, accept="application/vnd.github+json")
    return json.loads(raw)


def load_monitor_state(path: Path) -> dict:
    """Load monitor_state.json or return empty defaults."""
    if not path.exists():
        return {
            "initialized": False,
            "delving_topics": {},
            "github_bips_prs": {},
            "shrincs_commits": [],
            "shrincs_prs": {},
            "bitcoindev_ids": [],
        }
    with path.open("r", encoding="utf-8") as fh:
        data = json.load(fh)
    data.setdefault("initialized", True)
    data.setdefault("delving_topics", {})
    data.setdefault("github_bips_prs", {})
    data.setdefault("shrincs_commits", [])
    data.setdefault("shrincs_prs", {})
    data.setdefault("bitcoindev_ids", [])
    return data


def save_monitor_state(path: Path, state: dict) -> None:
    """Persist monitor_state.json atomically."""
    tmp = path.with_suffix(".json.tmp")
    with tmp.open("w", encoding="utf-8") as fh:
        json.dump(state, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    tmp.replace(path)


def matches_keywords(text: str) -> bool:
    """Check whether text matches tracked cryptography upgrade keywords."""
    return bool(text and KEYWORD_RE.search(text))


def check_delving_latest(state: dict, errors: list[str]) -> tuple[list[dict], list[dict]]:
    """Discover new or updated matching topics on Delving Bitcoin (excluding #3338 and #3288)."""
    tracked_ids = {str(tid) for tid, _ in TRACKED_DELVING_THREADS}
    seen_topics: dict[str, dict] = state["delving_topics"]
    new_topics: list[dict] = []
    updated_topics: list[dict] = []

    try:
        payload = fetch_json(DELVING_LATEST_URL)
        topics = payload.get("topic_list", {}).get("topics", [])
        for topic in topics:
            tid = str(topic.get("id", ""))
            if not tid or tid in tracked_ids:
                continue
            title = topic.get("title") or ""
            slug = topic.get("slug") or ""
            if not matches_keywords(title):
                continue

            posts_count = int(topic.get("posts_count") or 0)
            last_posted_at = topic.get("last_posted_at") or ""
            url = f"https://delvingbitcoin.org/t/{slug}/{tid}" if slug else f"https://delvingbitcoin.org/t/{tid}"
            prev = seen_topics.get(tid)

            entry = {
                "id": tid,
                "title": title,
                "url": url,
                "posts_count": posts_count,
                "last_posted_at": last_posted_at,
            }
            if prev is None:
                new_topics.append(entry)
            elif posts_count > int(prev.get("posts_count") or 0):
                entry["delta_posts"] = posts_count - int(prev.get("posts_count") or 0)
                updated_topics.append(entry)

            seen_topics[tid] = entry
    except Exception as exc:
        errors.append(f"Delving latest.json: {exc}")

    return new_topics, updated_topics


def check_github_bips(state: dict, errors: list[str]) -> list[dict]:
    """Check bitcoin/bips PRs matching keywords for new or updated PRs."""
    seen_prs: dict[str, dict] = state["github_bips_prs"]
    changes: list[dict] = []

    try:
        prs = fetch_github_json(BIPS_PRS_URL)
        if isinstance(prs, list):
            for pr in prs:
                num = str(pr.get("number", ""))
                title = pr.get("title") or ""
                if not num or not matches_keywords(title):
                    continue
                updated_at = pr.get("updated_at") or ""
                pr_state = pr.get("state") or ""
                user = (pr.get("user") or {}).get("login") or "unknown"
                html_url = pr.get("html_url") or ""

                prev = seen_prs.get(num)
                if prev is None or prev.get("updated_at") != updated_at:
                    changes.append(
                        {
                            "number": num,
                            "title": title,
                            "state": pr_state,
                            "author": user,
                            "updated_at": updated_at,
                            "url": html_url,
                            "kind": "new" if prev is None else "updated",
                        }
                    )
                seen_prs[num] = {
                    "title": title,
                    "state": pr_state,
                    "updated_at": updated_at,
                    "url": html_url,
                }
    except Exception as exc:
        errors.append(f"GitHub bitcoin/bips PRs: {exc}")

    return changes


def check_shrincs_repo(state: dict, errors: list[str]) -> tuple[list[dict], list[dict]]:
    """Check SHRINCS/shrincs-bip commits and PRs."""
    seen_shas = set(state["shrincs_commits"])
    new_commits: list[dict] = []
    seen_prs: dict[str, dict] = state["shrincs_prs"]
    changed_prs: list[dict] = []

    try:
        commits = fetch_github_json(SHRINCS_COMMITS_URL)
        if isinstance(commits, list):
            for item in reversed(commits):
                sha = item.get("sha") or ""
                if not sha or sha in seen_shas:
                    continue
                commit_obj = item.get("commit") or {}
                msg = (commit_obj.get("message") or "").splitlines()[0].strip()
                author_info = commit_obj.get("author") or {}
                author = author_info.get("name") or ((item.get("author") or {}).get("login") or "unknown")
                date = author_info.get("date") or ""
                html_url = item.get("html_url") or ""
                new_commits.append(
                    {
                        "sha": sha[:8],
                        "message": msg,
                        "author": author,
                        "date": date,
                        "url": html_url,
                    }
                )
                state["shrincs_commits"].append(sha)
                seen_shas.add(sha)
            state["shrincs_commits"] = state["shrincs_commits"][-200:]
    except Exception as exc:
        errors.append(f"GitHub SHRINCS/shrincs-bip commits: {exc}")

    try:
        prs = fetch_github_json(SHRINCS_PRS_URL)
        if isinstance(prs, list):
            for pr in prs:
                num = str(pr.get("number", ""))
                if not num:
                    continue
                title = pr.get("title") or ""
                updated_at = pr.get("updated_at") or ""
                pr_state = pr.get("state") or ""
                user = (pr.get("user") or {}).get("login") or "unknown"
                html_url = pr.get("html_url") or ""
                prev = seen_prs.get(num)
                if prev is None or prev.get("updated_at") != updated_at:
                    changed_prs.append(
                        {
                            "number": num,
                            "title": title,
                            "state": pr_state,
                            "author": user,
                            "updated_at": updated_at,
                            "url": html_url,
                            "kind": "new" if prev is None else "updated",
                        }
                    )
                seen_prs[num] = {
                    "title": title,
                    "state": pr_state,
                    "updated_at": updated_at,
                    "url": html_url,
                }
    except Exception as exc:
        errors.append(f"GitHub SHRINCS/shrincs-bip PRs: {exc}")

    return new_commits, changed_prs


def check_bitcoindev_atom(state: dict, errors: list[str]) -> list[dict]:
    """Check gnusha.org bitcoin-dev Atom feed for new matching threads."""
    seen_ids = set(state["bitcoindev_ids"])
    new_entries: list[dict] = []

    try:
        xml_text = fetch_text(BITCOINDEV_ATOM_URL, accept="application/atom+xml,application/xml,text/xml")
        root = ET.fromstring(xml_text)
        entries = root.findall("atom:entry", ATOM_NS)
        for entry in reversed(entries):
            eid_el = entry.find("atom:id", ATOM_NS)
            title_el = entry.find("atom:title", ATOM_NS)
            updated_el = entry.find("atom:updated", ATOM_NS)
            author_el = entry.find("atom:author/atom:name", ATOM_NS)
            link_el = entry.find("atom:link", ATOM_NS)

            eid = (eid_el.text or "").strip() if eid_el is not None and eid_el.text else ""
            title = (title_el.text or "").strip() if title_el is not None and title_el.text else ""
            if not eid or eid in seen_ids:
                continue

            state["bitcoindev_ids"].append(eid)
            seen_ids.add(eid)

            if not matches_keywords(title):
                continue

            new_entries.append(
                {
                    "id": eid,
                    "title": title,
                    "author": (author_el.text or "").strip() if author_el is not None and author_el.text else "unknown",
                    "updated": (updated_el.text or "").strip() if updated_el is not None and updated_el.text else "",
                    "url": link_el.attrib.get("href", "") if link_el is not None else "",
                }
            )
        state["bitcoindev_ids"] = state["bitcoindev_ids"][-500:]
    except Exception as exc:
        errors.append(f"bitcoin-dev Atom: {exc}")

    return new_entries


def run_monitor() -> int:
    """Execute full incremental check across all automated sources."""
    now_utc = datetime.now(timezone.utc)
    now_zagreb = now_utc.astimezone(ZoneInfo("Europe/Zagreb"))

    monitor_state_path = SCRIPT_DIR / "monitor_state.json"
    state = load_monitor_state(monitor_state_path)
    is_baseline = not state.get("initialized", False)

    errors: list[str] = []
    delving_summaries: list[tuple[int, dict, str]] = []

    for topic_id, url in TRACKED_DELVING_THREADS:
        try:
            summary = sync_thread(url=url, out_dir=SCRIPT_DIR)
            delta_text = (SCRIPT_DIR / "latest_delta.md").read_text(encoding="utf-8")
            (SCRIPT_DIR / f"delta_{topic_id}.md").write_text(delta_text, encoding="utf-8")
            delving_summaries.append((topic_id, summary, delta_text))
        except Exception as exc:
            errors.append(f"Delving #{topic_id}: {exc}")

    new_delving_topics, updated_delving_topics = check_delving_latest(state, errors)
    bips_changes = check_github_bips(state, errors)
    shrincs_commits, shrincs_prs = check_shrincs_repo(state, errors)
    bitcoindev_entries = check_bitcoindev_atom(state, errors)

    state["initialized"] = True
    state["last_checked_utc"] = now_utc.strftime("%Y-%m-%dT%H:%M:%SZ")
    save_monitor_state(monitor_state_path, state)

    delving_new_posts_total = sum(s["new_count"] for _, s, _ in delving_summaries)

    lines: list[str] = [
        "# Automatizirani pregled novosti — Bitcoin Cryptography Upgrade",
        "",
        f"- Vrijeme provjere (Zagreb): `{now_zagreb.strftime('%Y-%m-%d %H:%M:%S %Z')}`",
        f"- Vrijeme provjere (UTC): `{now_utc.strftime('%Y-%m-%dT%H:%M:%SZ')}`",
        f"- Način rada: `{'inicijalni baseline' if is_baseline else 'inkrementalni delta'}`",
        "",
        "## Sažetak promjena",
        "",
        f"- Delving praćene teme (#3338, #3288) — novih objava: **{delving_new_posts_total}**",
        f"- Delving nove/ažurirane povezane teme: **{len(new_delving_topics)}** novih, **{len(updated_delving_topics)}** ažuriranih",
        f"- GitHub `bitcoin/bips` relevantni PR-ovi (novi/ažurirani): **{len(bips_changes)}**",
        f"- GitHub `SHRINCS/shrincs-bip`: **{len(shrincs_commits)}** novih commita, **{len(shrincs_prs)}** PR-ova",
        f"- Mailing lista `bitcoin-dev` novih relevantnih poruka: **{len(bitcoindev_entries)}**",
        f"- Greške pri dohvatu: **{len(errors)}**",
        "",
    ]

    lines.append("## 1. Praćene Delving Bitcoin teme")
    lines.append("")
    for topic_id, summary, delta_text in delving_summaries:
        lines.append(
            f"### Tema #{topic_id}: {summary['title']} "
            f"(novo: {summary['new_count']}, ukupno: {format_range(summary['all_numbers'])}, "
            f"preskočeno: {len(summary['missing_post_numbers'])})"
        )
        lines.append("")
        if summary["new_count"] > 0:
            lines.append(delta_text.strip())
        else:
            lines.append("- `0 novih objava` od zadnje provjere.")
        lines.append("")

    lines.append("## 2. Nove ili ažurirane povezane Delving Bitcoin teme")
    lines.append("")
    if new_delving_topics or updated_delving_topics:
        for item in new_delving_topics:
            lines.append(
                f"- **[NOVA]** [{item['title']}]({item['url']}) — objava: `{item['posts_count']}`, zadnja: `{item['last_posted_at']}`"
            )
        for item in updated_delving_topics:
            lines.append(
                f"- **[+{item['delta_posts']}]** [{item['title']}]({item['url']}) — ukupno objava: `{item['posts_count']}`, zadnja: `{item['last_posted_at']}`"
            )
    else:
        lines.append("- Nema novih ili ažuriranih povezanih tema.")
    lines.append("")

    lines.append("## 3. GitHub (`bitcoin/bips` i `SHRINCS/shrincs-bip`)")
    lines.append("")
    if bips_changes:
        lines.append("### `bitcoin/bips` PR-ovi")
        for pr in bips_changes:
            lines.append(
                f"- [{pr['kind'].upper()}] PR #{pr['number']} ({pr['state']}) — [{pr['title']}]({pr['url']}) by `@{pr['author']}` (`{pr['updated_at']}`)"
            )
        lines.append("")
    if shrincs_commits or shrincs_prs:
        lines.append("### `SHRINCS/shrincs-bip`")
        for c in shrincs_commits:
            lines.append(f"- Commit [`{c['sha']}`]({c['url']}): {c['message']} ({c['author']}, `{c['date']}`)")
        for pr in shrincs_prs:
            lines.append(
                f"- [{pr['kind'].upper()}] PR #{pr['number']} ({pr['state']}) — [{pr['title']}]({pr['url']}) by `@{pr['author']}` (`{pr['updated_at']}`)"
            )
        lines.append("")
    if not bips_changes and not shrincs_commits and not shrincs_prs:
        lines.append("- Nema novih relevantnih PR-ova ili commita.")
        lines.append("")

    lines.append("## 4. Mailing lista `bitcoin-dev`")
    lines.append("")
    if bitcoindev_entries:
        for entry in bitcoindev_entries:
            lines.append(
                f"- [{entry['title']}]({entry['url']}) — {entry['author']} (`{entry['updated']}`)"
            )
    else:
        lines.append("- Nema novih relevantnih poruka.")
    lines.append("")

    if errors:
        lines.append("## 5. Upozorenja / greške")
        lines.append("")
        for err in errors:
            lines.append(f"- {err}")
        lines.append("")

    report_path = SCRIPT_DIR / "latest_automated_delta.md"
    report_path.write_text("\n".join(lines), encoding="utf-8")

    print(f"Checked at: {now_zagreb.strftime('%Y-%m-%d %H:%M:%S %Z')} ({'baseline' if is_baseline else 'delta'})")
    for topic_id, summary, _ in delving_summaries:
        print(
            f"Delving #{topic_id}: new={summary['new_count']} "
            f"(range={format_range(summary['new_numbers'])}), "
            f"total={format_range(summary['all_numbers'])}, "
            f"missing={summary['missing_post_numbers'] or 0}"
        )
    print(f"Delving related topics: {len(new_delving_topics)} new, {len(updated_delving_topics)} updated")
    print(f"GitHub bitcoin/bips PRs changed: {len(bips_changes)}")
    print(f"GitHub SHRINCS/shrincs-bip: {len(shrincs_commits)} commits, {len(shrincs_prs)} PRs")
    print(f"bitcoin-dev new matching emails: {len(bitcoindev_entries)}")
    print(f"Errors: {len(errors)}")
    print(f"Report: {report_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(run_monitor())
