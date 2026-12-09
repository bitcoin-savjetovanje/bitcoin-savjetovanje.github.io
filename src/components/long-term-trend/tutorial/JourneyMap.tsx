import { CheckCircle2, Compass, RotateCcw, SlidersHorizontal } from "lucide-react"
import { ACTS, STATIONS } from "./types"

export function JourneyMap({
  activeStation,
  completed,
  viewMode,
  onSelectStation,
  onChangeViewMode,
  onJumpToSandbox,
  onReset,
}: {
  activeStation: number
  completed: number[]
  viewMode: "step" | "all"
  onSelectStation: (stationId: number) => void
  onChangeViewMode: (mode: "step" | "all") => void
  onJumpToSandbox: () => void
  onReset: () => void
}) {
  return (
    <section
      id="karta-putovanja"
      aria-labelledby="karta-putovanja-naslov"
      className="scroll-mt-36 border-b border-border/70 bg-muted/25 lg:scroll-mt-40"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Compass className="size-4" aria-hidden="true" />
              Karta kartografa · 4 čina i 11 stanica
            </p>
            <h2
              id="karta-putovanja-naslov"
              className="mt-2 text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl"
            >
              Odaberite stanicu ili pratite put od početka
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
              Možete ići redom od osnovnih alata, skočiti izravno na zelenu
              liniju modela ili otvoriti sve stanice odjednom za slobodno
              čitanje.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Način prikaza lekcije"
              className="inline-flex rounded-xl border border-border bg-card p-1"
            >
              {(
                [
                  ["step", "Korak po korak"],
                  ["all", "Sve stanice"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={viewMode === mode}
                  onClick={() => onChangeViewMode(mode)}
                  className={`trend-tutorial-press min-h-10 rounded-lg px-3.5 text-xs font-semibold sm:text-sm ${
                    viewMode === mode
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onJumpToSandbox}
              className="trend-tutorial-press inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 text-xs font-semibold text-foreground hover:bg-muted sm:text-sm"
            >
              <SlidersHorizontal className="size-4 text-primary" aria-hidden="true" />
              Rendgen modela
            </button>

            {completed.length > 0 ? (
              <button
                type="button"
                onClick={onReset}
                className="trend-tutorial-press inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-muted-foreground hover:text-foreground"
                title="Poništite napredak vodiča"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Resetiraj
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {ACTS.map((act) => {
            const actStations = STATIONS.filter((s) => s.act === act.act)
            const actDone = actStations.filter((s) =>
              completed.includes(s.id)
            ).length

            return (
              <article
                key={act.act}
                className="trend-tutorial-card flex flex-col justify-between p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
                    <span className="text-primary">{act.eyebrow}</span>
                    <span className="tabular-nums">
                      {actDone} / {actStations.length}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-foreground sm:text-lg">
                    {act.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                    {act.subtitle}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {actStations.map((station) => {
                    const isDone = completed.includes(station.id)
                    const isCurrent = activeStation === station.id
                    return (
                      <li key={station.id}>
                        <button
                          type="button"
                          onClick={() => onSelectStation(station.id)}
                          aria-current={isCurrent ? "step" : undefined}
                          className={`trend-tutorial-press flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium sm:text-sm ${
                            isCurrent
                              ? "border-primary bg-primary/10 font-semibold text-foreground"
                              : isDone
                                ? "border-border/60 bg-muted/40 text-foreground hover:bg-muted"
                                : "border-border/60 bg-background/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-[11px] font-semibold tabular-nums shadow-[var(--shadow-border)]">
                              {station.numberLabel}
                            </span>
                            <span>{station.shortTitle}</span>
                          </span>
                          {isDone ? (
                            <CheckCircle2
                              className="size-4 shrink-0 text-[var(--trend-success)]"
                              aria-label="Riješeno"
                            />
                          ) : null}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
