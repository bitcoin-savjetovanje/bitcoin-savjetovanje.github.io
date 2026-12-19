#!/usr/bin/env python3
"""Cloud briefing runner for Bitcoin Cryptography Upgrade Guide.

Pipeline:
1. Runs check_bitcoin_crypto_updates.py (Delving Bitcoin, GitHub, bitcoin-dev).
2. Searches X (last 24h) via xAI Grok Responses API (tools: x_search) using XAI_API_KEY.
3. Stage 1 — Triage via Gemini 4 Hydrogen (`gemini-4-hydrogen`) + Google Search grounding:
   - Checks official Anthropic/OpenAI announcements & current BTC/USD price.
   - Compares all findings against the current `src/content/cryptoUpgradeGuide.ts`.
   - Returns `green` (stop immediately), `yellow` (meaningful progress), or `red` (major news).
4. Stage 2 — Editorial rewrite via Gemini 4 Neon (`gemini-4-neon`) + Google Search grounding:
   - Invoked ONLY when Stage 1 returns `yellow` or `red`.
   - Rewrites affected sections coherently in standard Croatian (Latin script only)
     following all editorial, link, pictogram, and image rules.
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

from google import genai

TRACKER_DIR = Path(__file__).resolve().parent
REPO_ROOT = TRACKER_DIR.parents[1]
DELTA_PATH = TRACKER_DIR / "latest_automated_delta.md"
GUIDE_PATH = REPO_ROOT / "src" / "content" / "cryptoUpgradeGuide.ts"

XAI_API_KEY = os.environ.get("XAI_API_KEY", "").strip()
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
XAI_MODEL = os.environ.get("XAI_MODEL", "grok-3-mini")
TRIAGE_MODEL = os.environ.get("GEMINI_TRIAGE_MODEL", "gemini-4-hydrogen")
WRITER_MODEL = os.environ.get("GEMINI_WRITER_MODEL", "gemini-4-neon")

TRIAGE_SCHEMA = {
    "type": "object",
    "properties": {
        "status": {
            "type": "string",
            "enum": ["green", "yellow", "red"],
            "description": "green = no substantial news since last guide update; yellow = meaningful new arguments/code/developer movement; red = major design change, new BIP draft, threat proof, or strong market reaction.",
        },
        "summary_hr": {
            "type": "string",
            "description": "Concise 2-3 sentence summary in standard Croatian (Latin script only). If green, start with '🟢 Nema značajnih novosti'.",
        },
        "btc_price_context": {
            "type": "string",
            "description": "Current BTC/USD price and 24h market context verified via Google Search.",
        },
        "verified_new_developments": {
            "type": "string",
            "description": "Bullet summary of genuinely NEW developments not already reflected in cryptoUpgradeGuide.ts (empty string if status is green).",
        },
    },
    "required": ["status", "summary_hr", "btc_price_context", "verified_new_developments"],
}

WRITER_SCHEMA = {
    "type": "object",
    "properties": {
        "summary_hr": {
            "type": "string",
            "description": "Concise summary in standard Croatian (Latin script only) describing what changed in the guide.",
        },
        "updated_ts": {
            "type": "string",
            "description": "Complete, valid TypeScript source code for src/content/cryptoUpgradeGuide.ts.",
        },
    },
    "required": ["summary_hr", "updated_ts"],
}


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
        '1) (SHRINCS OR P-521 OR P2MR OR Tripwire OR Waystone OR "secp256k1") (bitcoin OR BIP OR PQC OR quantum)\n'
        "2) Relevant Bitcoin cryptography / PQC / BIP posts from: "
        "@darosior, @pwuille, @TheBlueMatt, @fanquake, @robin_linus, @adam3us, "
        "@cryptoquick, @jamesob, @sjorstr, @roasbeef, @nopara73, @benthecarman\n\n"
        "Return a concise factual summary in Croatian (Latin script only) with exact X post URLs if found, "
        "or literally 'Nema značajnih objava na X-u u zadnjih 24 sata.' if nothing substantive happened. "
        "Never invent posts, handles, or URLs."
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


def run_triage(client: genai.Client, delta_text: str, x_summary: str, guide_text: str) -> dict:
    now_zagreb = dt.datetime.now(ZoneInfo("Europe/Zagreb"))
    today_iso = now_zagreb.strftime("%Y-%m-%d")

    system_instruction = (
        "Ti si strogi urednički filter za živi vodič o nadogradnji Bitcoin kriptografije na bitcoin-savjetovanje.com.\n"
        "Uvijek odgovaraj isključivo na standardnom hrvatskom jeziku (samo latinica, nikad srpski i nikad ćirilica).\n"
        "Tvoj zadatak:\n"
        "1. Pomoću Google Searcha provjeri ima li u zadnjih 24 sata novih službenih objava ili tehničkih detalja iz "
        "Anthropica ili OpenAI-ja vezanih uz kriptografiju, ECDSA, secp256k1, ZKP ili PQC, kao i aktualnu cijenu BTC-a u USD i reakciju tržišta.\n"
        "2. Usporedi SVE prikupljene podatke (Delving Bitcoin/GitHub/bitcoin-dev delta, X sažetak i Google Search) "
        "s postojećim sadržajem datoteke `src/content/cryptoUpgradeGuide.ts`.\n"
        "3. Budi STROG i skeptičan prema lažnim uzbunama:\n"
        "   - Ako su promjene samo šum, ponavljanje već pokrivenih tema, sitni komentari bez novih argumenata/koda ili prazna delta → `status: \"green\"`.\n"
        "   - Vrati `yellow` samo ako postoje STVARNI novi tehnički argumenti, mjerljiv pomak ključnih autora (Wuille, Poinsot, Corallo, Ruffing, Maxwell, itd.), novi kod/PR ili znatna tržišna reakcija koja još NIJE u članku.\n"
        "   - Vrati `red` samo za veliku vijest (promjena dizajna, novi BIP draft, dokaz prijetnje, snažna reakcija tržišta ili velika objava Anthropica/OpenAI-ja)."
    )

    user_input = (
        f"Današnji datum (Europe/Zagreb): {today_iso}\n\n"
        f"## Delving Bitcoin / GitHub / bitcoin-dev delta\n{delta_text[:35000]}\n\n"
        f"## X (xAI Grok) sažetak zadnjih 24h\n{x_summary[:12000]}\n\n"
        f"## Trenutni src/content/cryptoUpgradeGuide.ts (što je VEĆ objavljeno)\n{guide_text[:60000]}"
    )

    interaction = client.interactions.create(
        model=TRIAGE_MODEL,
        system_instruction=system_instruction,
        input=user_input,
        tools=[{"type": "google_search"}],
        generation_config={"thinking_level": "medium"},
        response_format={
            "type": "text",
            "mime_type": "application/json",
            "schema": TRIAGE_SCHEMA,
        },
        store=False,
    )
    return json.loads(interaction.output_text)


def rewrite_guide(
    client: genai.Client,
    triage: dict,
    delta_text: str,
    x_summary: str,
    guide_text: str,
) -> dict:
    now_zagreb = dt.datetime.now(ZoneInfo("Europe/Zagreb"))
    today_iso = now_zagreb.strftime("%Y-%m-%d")
    tz_label = now_zagreb.tzname() or "CET"
    months_hr = [
        "siječnja", "veljače", "ožujka", "travnja", "svibnja", "lipnja",
        "srpnja", "kolovoza", "rujna", "listopada", "studenoga", "prosinca",
    ]
    date_hr = f"{now_zagreb.day}. {months_hr[now_zagreb.month - 1]} {now_zagreb.year}."
    time_hr = now_zagreb.strftime("%H:%M")
    status_emoji = "🔴" if triage["status"] == "red" else "🟡"

    system_instruction = (
        "Ti si glavni urednik živog vodiča na stranici bitcoin-savjetovanje.com (`/vodici/nadogradnja-bitcoin-kriptografije/`).\n"
        "Uvijek piši isključivo na čistom, standardnom hrvatskom jeziku (isključivo latinica, nikad srpski, nikad ćirilica).\n\n"
        "Obavezna urednička pravila za `src/content/cryptoUpgradeGuide.ts`:\n"
        f"1. Ažuriraj `updatedAt` na `\"{today_iso}\"`, `statusNotes` s točnim zagrebačkim vremenom (`Zadnje ažuriranje: {date_hr} u {time_hr} {tz_label} · Status: {status_emoji} ...`) i `summary` („U 60 sekundi“).\n"
        "2. **Prepiši pogođene odjeljke tako da se cijeli vodič čita kao jedna cjelovita, sažeta priča od početka (5. prosinca 2026.) do zadnjeg ažuriranja** — NIKAD nemoj samo nadodavati kronološke odlomke u glavni tekst (kronologija pripada isključivo u `\"Dnevnik promjena\"`).\n"
        "3. Piši **potpuno laičkim, smirenim jezikom** (bez crypto-bro tona i bez umjetnih AI floskula poput 'ne samo..., nego') s **glavnim naglaskom na to kako se rasprava odvija i kako se to odražava na cijenu i tržište Bitcoina**.\n"
        "4. Zadrži kratki tehnički podsjetnik (primer za laike) sa stručnom terminologijom u zagradi i uputama na tehničke materijale za dubinsko čitanje.\n"
        "5. Koristi postojeće nenametljive **piktograme** za lakše čitanje te **sačuvaj sve postojeće slike točno kakve jesu, bez dodavanja ikakvog potpisa (captiona)** ispod slika.\n"
        "6. Koristi inline linkove `[tekst](https://...)` za važne GitHub PR prijedloge i profile autora — NIKAD ne izmišljaj URL-ove ili X handleove; zadrži provjerene postojeće linkove i dodaj samo URL-ove izravno potvrđene u ulaznim podacima ili Google Searchu.\n"
        f"7. Dodaj jednu novu, jasnu datiranu natuknicu na početak polja `items` u odjeljku `\"Dnevnik promjena\"` u formatu `{date_hr} ({time_hr} {tz_label}): ...`.\n"
        "8. U odjeljku `\"Izvori za izravno praćenje\"` zadrži postojeće izvore i po potrebi dodaj nove važne primarne linkove.\n"
        "9. Vrati CJELOVITI, sintaksno 100% ispravan TypeScript kod za `src/content/cryptoUpgradeGuide.ts` koji čuva sve tipove, importe i polja (`export const cryptoUpgradeGuide: Guide = { ... }`)."
    )

    user_input = (
        f"## Rezultat triagea ({TRIAGE_MODEL})\n"
        f"- Status: {triage['status']}\n"
        f"- Sažetak: {triage['summary_hr']}\n"
        f"- BTC cijena i tržište: {triage['btc_price_context']}\n"
        f"- Potvrđene novosti:\n{triage['verified_new_developments']}\n\n"
        f"## Delving Bitcoin / GitHub / bitcoin-dev delta\n{delta_text[:35000]}\n\n"
        f"## X (xAI Grok) sažetak zadnjih 24h\n{x_summary[:12000]}\n\n"
        f"## Postojeći src/content/cryptoUpgradeGuide.ts\n{guide_text}"
    )

    interaction = client.interactions.create(
        model=WRITER_MODEL,
        system_instruction=system_instruction,
        input=user_input,
        tools=[{"type": "google_search"}],
        generation_config={"thinking_level": "high"},
        response_format={
            "type": "text",
            "mime_type": "application/json",
            "schema": WRITER_SCHEMA,
        },
        store=False,
    )
    return json.loads(interaction.output_text)


def main() -> None:
    if not GEMINI_API_KEY:
        raise RuntimeError("Nedostaje GEMINI_API_KEY u environment/secrets.")

    print("1) Pokrećem check_bitcoin_crypto_updates.py...")
    delta_text = run_discourse_tracker()
    print(f"   Delta veličina: {len(delta_text)} znakova.")

    print(f"2) Dohvaćam X objave preko xAI Grok API-ja ({XAI_MODEL})...")
    x_summary = fetch_x_updates_via_grok()
    print(x_summary)

    guide_text = GUIDE_PATH.read_text(encoding="utf-8")
    client = genai.Client(api_key=GEMINI_API_KEY)

    print(f"3) Triage procjena preko {TRIAGE_MODEL} (+ Google Search)...")
    triage = run_triage(client, delta_text, x_summary, guide_text)
    status = triage.get("status", "green")
    print(f"   Triage status: {status}")
    print(f"   Sažetak: {triage.get('summary_hr', '')}")
    print(f"   BTC cijena: {triage.get('btc_price_context', '')}")

    if status not in ("yellow", "red"):
        print("🟢 Nema značajnih novosti — preskačem pisanje vodiča i deploy.")
        return

    print(f"4) Prepisujem vodič preko {WRITER_MODEL} (+ Google Search)...")
    written = rewrite_guide(client, triage, delta_text, x_summary, guide_text)
    updated_ts = written.get("updated_ts", "")
    if not updated_ts or "export const cryptoUpgradeGuide" not in updated_ts:
        raise RuntimeError("Model nije vratio valjani `export const cryptoUpgradeGuide` sadržaj.")

    GUIDE_PATH.write_text(updated_ts.rstrip() + "\n", encoding="utf-8")
    print("✓ Ažuriran src/content/cryptoUpgradeGuide.ts")
    print(written.get("summary_hr", ""))


if __name__ == "__main__":
    main()
