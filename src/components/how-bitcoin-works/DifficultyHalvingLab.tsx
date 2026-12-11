import { useEffect, useMemo, useState } from "react"
import { ArrowUpRight, Gauge, Hourglass } from "lucide-react"

import type { BitcoinSnapshot } from "@/lib/bitcoinSnapshot"
import {
  buildHalvingSchedule,
  simulateDifficultyAdjustment,
} from "@/lib/howBitcoinWorks"
import type { DifficultyHalvingVisualState } from "./exhibits/DifficultyHalvingExhibit3D"

type DifficultyHalvingLabProps = {
  unlocked: boolean
  snapshot: BitcoinSnapshot | null
  onUnlock: () => void
  onVisualStateChange?: (state: DifficultyHalvingVisualState) => void
}

const HASHRATE_SCENARIOS = [
  { factor: 0.5, label: "−50 % rudara ode", detail: "Polovica strojeva se ugasi" },
  { factor: 1, label: "100 % stabilno", detail: "Uobičajen ritam mreže" },
  { factor: 2, label: "+100 % nove snage", detail: "Dvostruko više rudara" },
  { factor: 3, label: "+200 % nove snage", detail: "Trostruka računalna snaga" },
] as const

export function DifficultyHalvingLab({
  unlocked,
  snapshot,
  onUnlock,
  onVisualStateChange,
}: DifficultyHalvingLabProps) {
  const [hashrateFactor, setHashrateFactor] = useState(1)
  const [selectedEpoch, setSelectedEpoch] = useState(4)
  const [testedShock, setTestedShock] = useState(false)

  const sim = useMemo(
    () => simulateDifficultyAdjustment(hashrateFactor),
    [hashrateFactor]
  )
  const schedule = useMemo(() => buildHalvingSchedule(), [])
  const currentEpoch = schedule.epochs[selectedEpoch] ?? schedule.epochs[4]

  useEffect(() => {
    onVisualStateChange?.({
      hashrateFactor,
      preRetargetBlockMinutes: sim.preRetargetBlockMinutes,
      postRetargetBlockMinutes: sim.postRetargetBlockMinutes,
      adjustmentPercent: sim.clampedAdjustmentPercent,
      selectedEpoch,
      subsidyBtc: currentEpoch.subsidyBtc,
      percentOfCap: currentEpoch.percentOfCap,
      approxYear: currentEpoch.approxYear,
    })
  }, [hashrateFactor, sim, selectedEpoch, currentEpoch, onVisualStateChange])

  useEffect(() => {
    if (!unlocked && testedShock && currentEpoch.percentOfCap >= 99) {
      onUnlock()
    }
  }, [unlocked, testedShock, currentEpoch, onUnlock])

  const liveChain = snapshot?.chain.value
  const liveMining = snapshot?.mining.value

  const chartPoints = useMemo(() => {
    return schedule.epochs
      .slice(0, 12)
      .map((row, idx) => {
        const x = 32 + idx * 27
        const y = 112 - (row.percentOfCap / 100) * 90
        return `${x},${y.toFixed(1)}`
      })
      .join(" ")
  }, [schedule])

  const selectedX = 32 + Math.min(selectedEpoch, 11) * 27
  const selectedY = 112 - (currentEpoch.percentOfCap / 100) * 90

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Gauge className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
            1. Termostat težine (svakih 2.016 blokova)
          </div>
          <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
            Isprobajte što se događa ako se snaga rudara naglo prepolovi ili
            utrostruči:
          </p>

          <div
            role="group"
            aria-label="Scenariji promjene hashratea"
            className="mt-3 grid grid-cols-2 gap-2"
          >
            {HASHRATE_SCENARIOS.map((item) => (
              <button
                key={item.factor}
                type="button"
                aria-pressed={hashrateFactor === item.factor}
                onClick={() => {
                  setHashrateFactor(item.factor)
                  if (item.factor !== 1) setTestedShock(true)
                }}
                className={`min-h-11 rounded-xl border p-3 text-left transition-colors ${
                  hashrateFactor === item.factor
                    ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                <strong className="block text-xs font-semibold text-foreground">
                  {item.label}
                </strong>
                <span className="text-[11px]">{item.detail}</span>
              </button>
            ))}
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-2 text-xs" aria-live="polite">
            <div className="rounded-lg bg-card p-3">
              <dt className="text-muted-foreground">Prije prilagodbe</dt>
              <dd className="mt-1 text-base font-semibold tabular-nums text-foreground">
                {sim.preRetargetBlockMinutes.toLocaleString("hr-HR")} min
              </dd>
            </div>
            <div className="rounded-lg bg-card p-3">
              <dt className="text-muted-foreground">Korekcija težine</dt>
              <dd className="mt-1 text-base font-semibold tabular-nums text-[var(--hbw-copper)]">
                {sim.clampedAdjustmentPercent > 0 ? "+" : ""}
                {sim.clampedAdjustmentPercent.toLocaleString("hr-HR")} %
              </dd>
            </div>
            <div className="rounded-lg bg-card p-3">
              <dt className="text-muted-foreground">Poslije prilagodbe</dt>
              <dd className="mt-1 text-base font-semibold tabular-nums text-[var(--hbw-valid)]">
                {sim.postRetargetBlockMinutes.toLocaleString("hr-HR")} min
              </dd>
            </div>
          </dl>

          {/* Visual Block Rhythm Metronome */}
          <div
            className="mt-3 rounded-lg border border-border bg-card p-3 text-[11px]"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Ritam blokova (cilj = 10 min)</span>
              <span className="tabular-nums">
                Epoha: ~{sim.epochDurationDays.toLocaleString("hr-HR")} dana
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-16 shrink-0 text-muted-foreground">Prije</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-[var(--hbw-copper)] transition-[width] duration-200"
                    style={{
                      width: `${Math.min(100, Math.max(8, (sim.preRetargetBlockMinutes / 22) * 100))}%`,
                    }}
                  />
                </div>
                <span className="hbw-mono w-14 text-right text-foreground">
                  {sim.preRetargetBlockMinutes.toLocaleString("hr-HR")}m
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 shrink-0 text-muted-foreground">Poslije</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-[var(--hbw-valid)] transition-[width] duration-200"
                    style={{
                      width: `${Math.min(100, Math.max(8, (sim.postRetargetBlockMinutes / 22) * 100))}%`,
                    }}
                  />
                </div>
                <span className="hbw-mono w-14 text-right text-[var(--hbw-valid)]">
                  {sim.postRetargetBlockMinutes.toLocaleString("hr-HR")}m
                </span>
              </div>
            </div>
          </div>

          {liveMining ? (
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Uživo na mreži: do sljedeće prilagodbe težine ostalo je{" "}
              <strong className="tabular-nums text-foreground">
                {liveMining.remainingBlocks.toLocaleString("hr-HR")} blokova
              </strong>{" "}
              (procijenjeni pomak{" "}
              <strong className="tabular-nums text-foreground">
                {liveMining.adjustmentPercent > 0 ? "+" : ""}
                {liveMining.adjustmentPercent.toLocaleString("hr-HR", {
                  maximumFractionDigits: 2,
                })}{" "}
                %
              </strong>
              ).
            </p>
          ) : null}
        </div>

        <div className="rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Hourglass className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
              2. Raspored 21 milijun (Halving)
            </span>
            <span className="text-xs font-semibold tabular-nums text-[var(--hbw-copper)]">
              Epoha #{currentEpoch.epoch} (~{currentEpoch.approxYear}.)
            </span>
          </div>

          <svg
            viewBox="0 0 360 132"
            className="mt-3 w-full rounded-xl border border-border bg-card p-2"
            role="img"
            aria-label="Krivulja ukupno izdanih bitcoina prema granici od 21 milijun"
          >
            <line
              x1="32"
              y1="22"
              x2="340"
              y2="22"
              stroke="var(--hbw-copper)"
              strokeDasharray="4 4"
              opacity="0.6"
            />
            <text x="36" y="17" fontSize="10" fill="currentColor" opacity="0.7">
              21.000.000 BTC maksimum
            </text>
            <polygon
              points={`32,112 ${chartPoints} 329,112`}
              fill="var(--hbw-valid)"
              opacity="0.14"
            />
            <polyline
              points={chartPoints}
              fill="none"
              stroke="var(--hbw-valid)"
              strokeWidth="2.5"
            />
            <circle
              cx={selectedX}
              cy={selectedY}
              r="5.5"
              fill="var(--hbw-copper)"
            />
            <text x="32" y="126" fontSize="10" fill="currentColor" opacity="0.65">
              2009.
            </text>
            <text x="315" y="126" fontSize="10" fill="currentColor" opacity="0.65">
              2053.+
            </text>
          </svg>

          <label className="mt-3 block">
            <span className="flex items-baseline justify-between gap-2 text-xs font-semibold text-foreground">
              <span>Pomičite halving epohu (H0 do H12)</span>
              <span className="tabular-nums text-muted-foreground">
                Blok {currentEpoch.startBlock.toLocaleString("hr-HR")}
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={12}
              step={1}
              value={selectedEpoch}
              aria-valuetext={`Halving epoha ${currentEpoch.epoch}, oko ${currentEpoch.approxYear}. godine`}
              onChange={(event) =>
                setSelectedEpoch(event.currentTarget.valueAsNumber)
              }
              className="mt-1.5 block h-11 w-full cursor-pointer accent-primary"
            />
          </label>

          <dl className="mt-2 grid grid-cols-3 gap-2 text-xs" aria-live="polite">
            <div className="rounded-lg bg-card p-2.5">
              <dt className="text-muted-foreground">Nagrada po bloku</dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-foreground">
                {currentEpoch.subsidyBtc.toLocaleString("hr-HR", {
                  maximumFractionDigits: 4,
                })}{" "}
                BTC
              </dd>
            </div>
            <div className="rounded-lg bg-card p-2.5">
              <dt className="text-muted-foreground">Ukupno iskopano</dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-foreground">
                {(currentEpoch.cumulativeMinedBtc / 1_000_000).toLocaleString(
                  "hr-HR",
                  { maximumFractionDigits: 2 }
                )}{" "}
                M
              </dd>
            </div>
            <div className="rounded-lg bg-card p-2.5">
              <dt className="text-muted-foreground">Udio od 21M</dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-[var(--hbw-valid)]">
                {currentEpoch.percentOfCap.toLocaleString("hr-HR", {
                  maximumFractionDigits: 2,
                })}{" "}
                %
              </dd>
            </div>
          </dl>

          {liveChain ? (
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Trenutačni blok{" "}
              <strong className="tabular-nums text-foreground">
                #{liveChain.height.toLocaleString("hr-HR")}
              </strong>{" "}
              · subvencija{" "}
              <strong className="tabular-nums text-foreground">
                {liveChain.subsidyBtc.toLocaleString("hr-HR", {
                  maximumFractionDigits: 4,
                })}{" "}
                BTC
              </strong>{" "}
              · već je izdano{" "}
              <strong className="tabular-nums text-foreground">
                {liveChain.minedPercent.toLocaleString("hr-HR", {
                  maximumFractionDigits: 2,
                })}{" "}
                %
              </strong>
              .
            </p>
          ) : null}

          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
            <a
              href="/dugorocni-trend/"
              className="inline-flex items-center gap-1 text-primary underline underline-offset-4"
            >
              Dugoročni trend i halving ciklusi
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="/bitcoin-danas/"
              className="inline-flex items-center gap-1 text-primary underline underline-offset-4"
            >
              Živa mreža (Bitcoin danas)
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
