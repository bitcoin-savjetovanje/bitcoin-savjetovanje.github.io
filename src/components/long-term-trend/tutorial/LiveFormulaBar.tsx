import { useState, type ReactNode } from "react"
import { BookOpenCheck, Lock, Map as MapIcon, X } from "lucide-react"
import {
  PARAMETERS,
  hForBlock,
  powerLawMedianPrice,
  waveDelay,
  wavePrice,
} from "@/lib/trendTutorialMath"
import { fmtFixed, fmtUsd, type FormulaTokenId, STATIONS } from "./types"

type TokenDetail = {
  id: FormulaTokenId
  symbol: string
  renderSymbol?: () => ReactNode
  name: string
  unlockedByStation: number
  plainTranslation: string
  liveValue: (ctx: {
    h: number
    pl0: number
    amp: number
    signal: number
    delay: number
    w0: number
  }) => string
}

const TOKEN_DETAILS: Record<FormulaTokenId, TokenDetail> = {
  pl0: {
    id: "pl0",
    symbol: "PL0",
    name: "Središnja linija dugoročnog trenda",
    unlockedByStation: 4,
    plainTranslation:
      "Zelena linija modela: „gravitacijski centar” cijene Bitcoina za određenu visinu bloka.",
    liveValue: ({ pl0 }) => `Danas: ${fmtUsd(pl0)}`,
  },
  intercept: {
    id: "intercept",
    symbol: "10^1,47",
    renderSymbol: () => (
      <>
        10<sup className="ml-0.5 text-[0.78em] font-bold">1,47</sup>
      </>
    ),
    name: "Početno sidro pri H = 1",
    unlockedByStation: 4,
    plainTranslation:
      "Približno 29,51 USD na prvom halvingu (H = 1). Nastaje kad se povuče najbolji pravac kroz povijest.",
    liveValue: () => `10¹·⁴⁷ ≈ ${fmtFixed(10 ** PARAMETERS.powerLaw.interceptLog10, 2)} USD`,
  },
  h: {
    id: "h",
    symbol: "H",
    name: "Vrijeme u halving ciklusima",
    unlockedByStation: 0,
    plainTranslation:
      "Visina bloka podijeljena s 210.000. Mjeri koliko je halving poglavlja prošlo od nastanka Bitcoina.",
    liveValue: ({ h }) => `Danas: H = ${fmtFixed(h, 3)}`,
  },
  slope: {
    id: "slope",
    symbol: "5,38",
    name: "Eksponent rasta (nagib)",
    unlockedByStation: 1,
    plainTranslation:
      "Mjeri koliko snažno cijena modela raste s vremenom H. Udvostručenje H množi cijenu s 2⁵·³⁸ ≈ 41,6×.",
    liveValue: ({ h }) => `H⁵·³⁸ ≈ ${fmtFixed(h ** PARAMETERS.powerLaw.slope, 1)}`,
  },
  w0: {
    id: "w0",
    symbol: "W0",
    name: "Središnja valna putanja",
    unlockedByStation: 7,
    plainTranslation:
      "Ružičasta linija: uzima PL0 i diže ga ili spušta u skladu s ritmom halving ciklusa.",
    liveValue: ({ w0 }) => `Danas: ${fmtUsd(w0)}`,
  },
  amp: {
    id: "amp",
    symbol: "A",
    name: "Amplituda vala (0,79ᴴ⁺¹)",
    unlockedByStation: 6,
    plainTranslation:
      "Visina vala na logaritamskoj skali. Svaki novi ciklus zadržava 79 % prethodnog zamaha (−21 %).",
    liveValue: ({ amp }) => `Danas: A ≈ ${fmtFixed(amp, 3)}`,
  },
  sin: {
    id: "sin",
    symbol: "sin(2π·…)",
    name: "Položaj na cikličkom kotaču",
    unlockedByStation: 7,
    plainTranslation:
      "Broj od −1 (dno vala) do +1 (vrh vala). Kad je 0, W0 se siječe sa zelenom linijom PL0.",
    liveValue: ({ signal }) => `Danas: S ≈ ${fmtFixed(signal, 3)}`,
  },
  delay: {
    id: "delay",
    symbol: "d",
    name: "Pomak faze vala",
    unlockedByStation: 8,
    plainTranslation:
      "Kašnjenje vala u odnosu na točan dan halvinga. Od bloka 688.800 (H ≥ 3,28) iznosi stalnih 0,025 ciklusa.",
    liveValue: ({ delay }) => `Danas: d = ${fmtFixed(delay, 3)}`,
  },
}

export function LiveFormulaBar({
  completed,
  liveBlock,
  activeStation,
  onOpenStation,
  onJumpToMap,
}: {
  completed: number[]
  liveBlock: number
  activeStation: number
  onOpenStation: (stationId: number) => void
  onJumpToMap: () => void
}) {
  const [inspected, setInspected] = useState<FormulaTokenId | null>(null)
  const h = hForBlock(liveBlock)
  const pl0 = powerLawMedianPrice(h)
  const amp = PARAMETERS.wave.decayBase ** (h + 1)
  const delay = waveDelay(h)
  const signal = Math.sin(2 * Math.PI * (h - delay))
  const w0 = wavePrice(h, 0)
  const liveCtx = { h, pl0, amp, signal, delay, w0 }

  const isTokenUnlocked = (id: FormulaTokenId) =>
    completed.includes(TOKEN_DETAILS[id].unlockedByStation)

  const renderToken = (
    id: FormulaTokenId,
    accentClass: string,
    isExponent = false
  ) => {
    const detail = TOKEN_DETAILS[id]
    const unlocked = isTokenUnlocked(id)
    const active = inspected === id
    return (
      <button
        type="button"
        onClick={() => setInspected(active ? null : id)}
        data-locked={!unlocked}
        data-active={active}
        aria-expanded={active}
        aria-label={`${detail.name} (${detail.symbol})`}
        title={
          unlocked
            ? `${detail.name} — kliknite za prijevod`
            : `${detail.name} (otključava se u Stanici ${detail.unlockedByStation + 1})`
        }
        className={`trend-tutorial-token${isExponent ? " trend-tutorial-token--exp" : ""} ${unlocked ? accentClass : "text-foreground/75"}`}
      >
        {!unlocked ? (
          <Lock className="mr-1.5 size-3.5 shrink-0 opacity-75" aria-hidden="true" />
        ) : null}
        <span>{detail.renderSymbol ? detail.renderSymbol() : detail.symbol}</span>
      </button>
    )
  }

  const activeDetail = inspected ? TOKEN_DETAILS[inspected] : null

  return (
    <div className="trend-tutorial-formula-bar lg:sticky lg:top-[4.75rem] lg:z-30">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-base sm:text-lg">
            <span className="mr-1 hidden text-xs font-semibold tracking-wide text-muted-foreground uppercase xl:inline">
              Živa formula:
            </span>
            <span className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border/70 bg-muted/45 px-3 py-1.5">
              {renderToken("pl0", "text-[var(--trend-pl0)]")}
              <span className="px-0.5 text-muted-foreground">=</span>
              {renderToken("intercept", "text-foreground")}
              <span className="px-0.5 text-muted-foreground">×</span>
              <span className="inline-flex items-baseline">
                {renderToken("h", "text-[var(--trend-btc)]")}
                <sup className="relative -top-2 ml-1 inline-flex items-center leading-none">
                  {renderToken("slope", "text-foreground", true)}
                </sup>
              </span>
            </span>

            <span className="hidden text-muted-foreground sm:inline">·</span>

            <span className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border/70 bg-muted/45 px-3 py-1.5">
              {renderToken("w0", "text-[var(--trend-wave)]")}
              <span className="px-1 font-medium text-muted-foreground">= PL0 × 10</span>
              <sup className="relative -top-1.5 ml-0.5 inline-flex flex-wrap items-center gap-1 leading-none">
                <span className="text-sm font-semibold text-muted-foreground">(</span>
                {renderToken("amp", "text-[var(--trend-wave)]", true)}
                <span className="text-sm font-semibold text-muted-foreground">×</span>
                {renderToken("sin", "text-[var(--trend-wave)]", true)}
                <span className="text-sm font-semibold text-muted-foreground">(H −</span>
                {renderToken("delay", "text-foreground", true)}
                <span className="text-sm font-semibold text-muted-foreground">))</span>
              </sup>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground tabular-nums sm:text-sm">
              <BookOpenCheck className="size-4 text-[var(--trend-pl0)]" aria-hidden="true" />
              <span>
                {completed.length} / {STATIONS.length}
              </span>
              <span
                className="hidden h-2 w-20 overflow-hidden rounded-full bg-muted sm:inline-flex"
                role="progressbar"
                aria-label="Napredak kroz interaktivni vodič"
                aria-valuemin={0}
                aria-valuemax={STATIONS.length}
                aria-valuenow={completed.length}
              >
                <span
                  className="h-full bg-[var(--trend-pl0)] transition-[width] duration-300"
                  style={{ width: `${(completed.length / STATIONS.length) * 100}%` }}
                />
              </span>
            </div>

            <button
              type="button"
              onClick={onJumpToMap}
              className="trend-tutorial-press inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted sm:text-sm"
            >
              <MapIcon className="size-4 text-primary" aria-hidden="true" />
              <span>Karta</span>
              <span className="hidden text-muted-foreground tabular-nums md:inline">
                ({activeStation + 1}/{STATIONS.length})
              </span>
            </button>
          </div>
        </div>

        {activeDetail ? (
          <div className="mt-2.5 flex flex-wrap items-start justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-[var(--shadow-border)]">
            <div className="max-w-3xl space-y-1">
              <p className="font-semibold text-foreground">
                {activeDetail.renderSymbol
                  ? activeDetail.renderSymbol()
                  : activeDetail.symbol}{" "}
                · {activeDetail.name}
              </p>
              <p className="leading-6 text-muted-foreground">
                {activeDetail.plainTranslation}
              </p>
              <p className="font-medium text-primary tabular-nums">
                {activeDetail.liveValue(liveCtx)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onOpenStation(activeDetail.unlockedByStation)
                  setInspected(null)
                }}
                className="trend-tutorial-press min-h-10 rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
              >
                Otvorite Stanicu {activeDetail.unlockedByStation + 1}
              </button>
              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label="Zatvorite pojašnjenje simbola"
                className="trend-tutorial-press inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
