import { useId, useState, type ReactNode } from "react"
import {
  CheckCircle2,
  Compass,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react"
import type { StationMeta } from "./types"

export function StationHeader({
  station,
  actEyebrow,
  isCompleted,
}: {
  station: StationMeta
  actEyebrow: string
  isCompleted: boolean
}) {
  return (
    <header className="border-b border-border/70 pb-5 sm:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold">
          <span className="rounded-full bg-primary/12 px-3 py-1 text-primary">
            {actEyebrow} · Stanica {station.numberLabel}
          </span>
          <span className="text-muted-foreground">~{station.minutes}</span>
        </div>
        {isCompleted ? (
          <span className="trend-tutorial-stamp">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            Otključano
          </span>
        ) : null}
      </div>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-balance text-foreground sm:text-3xl">
        {station.title}
      </h2>
      <p className="mt-2 max-w-3xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
        {station.subtitle}
      </p>
    </header>
  )
}

export function AnalogyBox({
  title = "Intuicija iz svakodnevnog života",
  children,
}: {
  title?: string
  children: ReactNode
}) {
  return (
    <aside className="rounded-2xl border border-border/75 bg-muted/45 p-4 sm:p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Lightbulb className="size-4 shrink-0 text-primary" aria-hidden="true" />
        {title}
      </p>
      <div className="mt-2 space-y-2 text-sm leading-6 text-pretty text-muted-foreground sm:text-base sm:leading-7">
        {children}
      </div>
    </aside>
  )
}

export function HumorAside({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-border bg-background/70 px-4 py-3 text-sm leading-6 text-pretty text-muted-foreground">
      <strong className="font-semibold text-foreground">Bez školske panike: </strong>
      {children}
    </p>
  )
}

export function TactileSlider({
  label,
  min,
  max,
  step = 1,
  value,
  display,
  onChange,
  presets,
}: {
  label: string
  min: number
  max: number
  step?: number
  value: number
  display: string
  onChange: (next: number) => void
  presets?: readonly { label: string; value: number }[]
}) {
  const inputId = useId()
  return (
    <div className="rounded-xl border border-border/70 bg-muted/35 p-4">
      <label htmlFor={inputId} className="block">
        <span className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold text-foreground">
          <span>{label}</span>
          <output
            htmlFor={inputId}
            className="rounded-lg bg-card px-2.5 py-1 text-sm font-semibold tabular-nums shadow-[var(--shadow-border)]"
          >
            {display}
          </output>
        </span>
        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={display}
          onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
          className="trend-tutorial-range mt-1.5"
        />
      </label>
      {presets && presets.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={`Brzi odabir: ${label}`}>
          {presets.map((preset) => {
            const active = Math.abs(value - preset.value) < step * 0.6
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onChange(preset.value)}
                aria-pressed={active}
                className={`trend-tutorial-press min-h-9 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export function MicroChallenge({
  prompt,
  hint,
  solved,
  solvedCopy,
  progressHint,
}: {
  prompt: string
  hint: string
  solved: boolean
  solvedCopy: string
  progressHint?: string
}) {
  const [showHint, setShowHint] = useState(false)

  return (
    <div
      className="trend-tutorial-challenge p-4 sm:p-5"
      data-solved={solved ? "true" : "false"}
      aria-live="polite"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          {solved ? (
            <CheckCircle2
              className="mt-0.5 size-5 shrink-0 text-[var(--trend-success)]"
              aria-hidden="true"
            />
          ) : (
            <Target
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="text-sm font-semibold text-foreground">
              {solved ? "Izazov riješen" : "Mali izazov za otključavanje"}
            </p>
            <p className="mt-1 text-sm leading-6 text-pretty text-foreground/90">
              {solved ? solvedCopy : prompt}
            </p>
            {!solved && progressHint ? (
              <p className="mt-1.5 text-xs font-medium text-muted-foreground tabular-nums">
                {progressHint}
              </p>
            ) : null}
          </div>
        </div>

        {!solved ? (
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            aria-expanded={showHint}
            className="trend-tutorial-press inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
          >
            <HelpCircle className="size-3.5" aria-hidden="true" />
            {showHint ? "Sakrijte trag" : "Mali trag"}
          </button>
        ) : (
          <span className="trend-tutorial-stamp">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Sjajno
          </span>
        )}
      </div>

      {!solved && showHint ? (
        <p className="mt-3 rounded-xl bg-card/85 px-3.5 py-2.5 text-xs leading-5 text-muted-foreground shadow-[var(--shadow-border)] sm:text-sm">
          <strong className="text-foreground">Trag: </strong>
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function TakeawayCard({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)] sm:p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Compass className="size-4 shrink-0 text-[var(--trend-pl0)]" aria-hidden="true" />
        Što ste upravo zaključili
      </p>
      <div className="mt-2 text-sm leading-6 text-pretty text-muted-foreground sm:text-base sm:leading-7">
        {children}
      </div>
    </div>
  )
}
