#!/usr/bin/env python3
"""Cloud briefing runner for Bitcoin Cryptography Upgrade Guide.

1. Runs check_bitcoin_crypto_updates.py (Delving Bitcoin, GitHub, bitcoin-dev).
2. Searches X (last 24h) via xAI Grok API using XAI_API_KEY (optional if unset).
3. Asks Gemini API (GEMINI_API_KEY) whether there are meaningful updates (🟢/🟡/🔴).
   If 🟡 or 🔴, writes the updated src/content/cryptoUpgradeGuide.ts.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo

TRACKER_DIR = Path(__file__).resolve().parent
REPO_ROOT = TRACKER_DIR.parents[1]
DELTA_PATH = TRACKER_DIR / "latest_automated_delta.md"
GUIDE_PATH = REPO_ROOT / "src" / "content" / "cryptoUpgradeGuide.ts"

XAI_API_KEY = os.environ.get("XAI_API_KEY", "").strip()
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
XAI_MODEL = os.environ.get("XAI_MODEL", "grok-3-mini")
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite")


def http_post_json(url: str, headers: dict[str, str], payload: dict) -> dict:
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", **headers},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {exc.code} calling {url}: {body[:500]}") from exc


def run_discourse_tracker() -> str:
    subprocess.run(
        [sys.executable, str(TRACKER_DIR / "check_bitcoin_crypto_updates.py")],
        cwd=str(TRACKER_DIR),
        check=True,
    )
    if DELTA_PATH.exists():
        return DELTA_PATH.read_text(encoding="utf-8")
    return ""


def fetch_x_updates_via_grok() -> str:
    if not XAI_API_KEY:
        return "(XAI_API_KEY nije postavljen — X pretraga preskočena.)"

    today_zagreb = dt.datetime.now(ZoneInfo("Europe/Zagreb")).strftime("%Y-%m-%d")
    prompt = (
        f"Today is {today_zagreb}. Search X (Twitter) posts from the last 24 hours for:\n"
        '1) (SHRINCS OR P-521 OR P2MR OR Tripwire OR "secp256k1") (bitcoin OR BIP OR PQC OR quantum)\n'
        "2) Relevant Bitcoin cryptography / PQC / BIP posts from: "
        "@darosior, @pwuille, @TheBlueMatt, @fanquake, @robin_linus, @adam3us, "
        "@cryptoquick, @jamesob, @sjorstr, @roasbeef, @nopara73, @benthecarman\n\n"
        "Also briefly mention any major official Anthropic/OpenAI announcements about cryptography, "
        "ECDSA, secp256k1, ZKP or PQC in the last 24 hours.\n"
        "Return a concise factual summary in Croatian (Latin script) with exact X post URLs if found, "
        "or literally 'Nema značajnih objava na X-u u zadnjih 24 sata.' if nothing substantive happened."
    )

    payload = {
        "model": XAI_MODEL,
        "input": [
            {
                "role": "system",
                "content": "You are a concise, factual Bitcoin cryptography research assistant. Never invent URLs or posts.",
            },
            {"role": "user", "content": prompt},
        ],
        "tools": [{"type": "x_search"}],
    }
    try:
        res = http_post_json(
            "https://api.x.ai/v1/responses",
            {"Authorization": f"Bearer {XAI_API_KEY}"},
            payload,
        )
        # Extract assistant text from Responses API output array
        parts = []
        for item in res.get("output", []):
            if item.get("type") == "message":
                for c in item.get("content", []):
                    if c.get("type") in ("output_text", "text") and c.get("text"):
                        parts.append(c["text"])
        text = "\n".join(parts).strip()
        return text or res.get("output_text", "").strip() or "(Prazan odgovor s xAI Responses API-ja.)"
    except Exception as exc:
        return f"(xAI Grok pretraga nije uspjela: {exc})"


def evaluate_and_update_guide(delta_text: str, x_summary: str) -> tuple[str, str]:
    if not GEMINI_API_KEY:
        raise RuntimeError("Nedostaje GEMINI_API_KEY u environment/secrets.")

    guide_text = GUIDE_PATH.read_text(encoding="utf-8")
    now_zagreb = dt.datetime.now(ZoneInfo("Europe/Zagreb"))
    today_iso = now_zagreb.strftime("%Y-%m-%d")
    time_hr = now_zagreb.strftime("%d.%m.%Y. u %H:%M CET/CEST")

    system_prompt = (
        "Ti si urednik živog vodiča o nadogradnji Bitcoin kriptografije na bitcoin-savjetovanje.com.\n"
        "Uvijek piši isključivo na standardnom hrvatskom jeziku (samo latinica, nikad srpski, nikad ćirilica).\n"
        "Procijeni nove podatke iz Delving Bitcoina/GitHuba/bitcoin-deva i sažetak s X-a:\n"
        "- Ako nema stvarnih novosti (samo šum ili prazno): vrati JSON: "
        '{"status":"green","summary":"🟢 Nema značajnih novosti...","updated_ts":null}\n'
        "- Ako postoje stvarni novi argumenti/pomaci (`yellow`) ili velika vijest (`red`): "
        "vrati JSON s `status`, `summary` (kratki hrvatski sažetak) i `updated_ts` (CJELOVITI, valjani TypeScript sadržaj "
        "datoteke `src/content/cryptoUpgradeGuide.ts`, s ažuriranim `updatedAt` na " + today_iso + ", "
        "`statusNotes` s vremenom " + time_hr + ", osvježenim `summary` i novom natuknicom na vrhu Dnevnika promjena). "
        "Sačuvaj sve postojeće slike (bez potpisa/captiona) i ne izmišljaj URL-ove."
    )

    user_prompt = (
        f"## Delving Bitcoin / GitHub / bitcoin-dev delta\n{delta_text[:30000]}\n\n"
        f"## X (Grok xAI) sažetak zadnjih 24h\n{x_summary[:10000]}\n\n"
        f"## Trenutni src/content/cryptoUpgradeGuide.ts\n{guide_text[:60000]}"
    )

    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent?key={GEMINI_API_KEY}"
    payload = {
        "systemInstruction": {"parts": [{"text": system_prompt}]},
        "contents": [{"role": "user", "parts": [{"text": user_prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.2,
        },
    }
    res = http_post_json(url, {}, payload)
    raw = res["candidates"][0]["content"]["parts"][0]["text"]
    parsed = json.loads(raw)

    status = parsed.get("status", "green")
    summary = parsed.get("summary", "🟢 Nema značajnih novosti.")
    updated_ts = parsed.get("updated_ts")

    if status in ("yellow", "red") and updated_ts and "export " in updated_ts:
        GUIDE_PATH.write_text(updated_ts, encoding="utf-8")
        return status, summary

    return "green", summary


def main() -> None:
    print("1) Pokrećem check_bitcoin_crypto_updates.py...")
    delta_text = run_discourse_tracker()
    print(f"   Delta veličina: {len(delta_text)} znakova.")

    print("2) Dohvaćam X objave preko xAI Grok API-ja...")
    x_summary = fetch_x_updates_via_grok()
    print(x_summary)

    print("3) Procjena i eventualno ažuriranje vodiča preko Gemini API-ja...")
    status, summary = evaluate_and_update_guide(delta_text, x_summary)
    print(f"Status: {status}")
    print(summary)


if __name__ == "__main__":
    main()
