import { Award, Check, Layers, List, RotateCcw, Shield, Volume2, VolumeX } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  HOW_BITCOIN_CHAPTERS,
  getMasteryRank,
  type SealId,
} from "@/lib/howBitcoinWorksProgress"

type ProgressRailProps = {
  unlockedSeals: readonly SealId[]
  completedQuizzes: readonly SealId[]
  activeStepIndex: number
  viewMode: "course" | "all"
  soundEnabled: boolean
  onSelectStep: (index: number) => void
  onToggleViewMode: (mode: "course" | "all") => void
  onToggleSound: () => void
  onReset: () => void
}

const BLOCK_LAYER_LABELS = [
  "Temelji i SHA-256",
  "Ključevi i UTXO",
  "Mempool i PoW",
  "Lanac, 21M i čvorovi",
] as const

export function ProgressRail({
  unlockedSeals,
  completedQuizzes,
  activeStepIndex,
  viewMode,
  soundEnabled,
  onSelectStep,
  onToggleViewMode,
  onToggleSound,
  onReset,
}: ProgressRailProps) {
  const count = unlockedSeals.length
  const total = HOW_BITCOIN_CHAPTERS.length
  const rank = getMasteryRank(unlockedSeals, completedQuizzes)

  return (
    <nav
      aria-label="Kokpit tečaja i napredak kroz poglavlja"
      className="hbw-progress-rail"
    >
      <div className="hbw-shell hbw-progress-rail__stack">
        <div className="hbw-cockpit-row">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <span className="hbw-rank-pill">
              <Shield className="size-3.5 text-[var(--hbw-copper)]" aria-hidden="true" />
              <span>
                Razina {rank.level}: <strong>{rank.title}</strong>
              </span>
            </span>

            <div
              className="hidden items-center gap-1.5 md:flex"
              aria-label="Četiri sloja vašeg bloka"
              title="Četiri sloja bloka otključavaju se parovima poglavlja"
            >
              {rank.blockLayersUnlocked.map((done, idx) => (
                <span
                  key={BLOCK_LAYER_LABELS[idx]}
                  title={`${BLOCK_LAYER_LABELS[idx]}: ${done ? "otključano" : "u tijeku"}`}
                  className={`h-2.5 w-7 rounded-sm border transition-colors ${
                    done
                      ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid)]"
                      : "border-border bg-muted"
                  }`}
                />
              ))}
            </div>

            <span className="text-xs font-semibold text-foreground tabular-nums sm:text-sm">
              {count} / {total} lab. · {completedQuizzes.length} / {total} kviz ·{" "}
              {rank.scorePct} %
            </span>

            <span
              className="hidden h-2 w-20 overflow-hidden rounded-full bg-muted lg:inline-flex"
              role="progressbar"
              aria-label="Ukupno majstorstvo kroz vodič"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={rank.scorePct}
            >
              <span
                className="h-full bg-[var(--hbw-copper)] transition-[width] duration-300"
                style={{ width: `${rank.scorePct}%` }}
              />
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <div
              className="inline-flex rounded-full border border-border bg-card p-0.5"
              role="group"
              aria-label="Način prikaza lekcija"
            >
              <button
                type="button"
                aria-pressed={viewMode === "course"}
                onClick={() => onToggleViewMode("course")}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
                  viewMode === "course"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Layers className="size-3.5" aria-hidden="true" />
                Korak po korak
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "all"}
                onClick={() => onToggleViewMode("all")}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors ${
                  viewMode === "all"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <List className="size-3.5" aria-hidden="true" />
                Svi koraci
              </button>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled
                  ? "Isključite taktilni zvuk"
                  : "Uključite taktilni zvuk"
              }
              className="min-h-10 gap-1.5 rounded-full px-3 text-xs"
            >
              {soundEnabled ? (
                <Volume2 className="size-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="size-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? "Zvuk uklj." : "Zvuk"}
              </span>
            </Button>

            {rank.totalPoints > 0 || activeStepIndex > 0 ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onReset}
                aria-label="Započnite napredak ispočetka"
                className="min-h-10 gap-1.5 rounded-full px-3 text-xs text-muted-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Ispočetka</span>
              </Button>
            ) : null}
          </div>
        </div>

        <div className="hbw-progress-steps min-w-0">
          {HOW_BITCOIN_CHAPTERS.map((chapter, index) => {
            const sealDone = unlockedSeals.includes(chapter.id)
            const quizDone = completedQuizzes.includes(chapter.id)
            const unlocked = sealDone && quizDone
            const partial = sealDone || quizDone
            const current = activeStepIndex === index
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectStep(index)}
                data-unlocked={unlocked ? "true" : partial ? "partial" : "false"}
                aria-current={current ? "step" : undefined}
                aria-label={`${chapter.number} ${chapter.shortTitle}: laboratorij ${sealDone ? "dovršen" : "nije dovršen"}, kviz ${quizDone ? "dovršen" : "nije dovršen"}`}
                title={`Laboratorij: ${sealDone ? "dovršen" : "u tijeku"} · Kviz: ${quizDone ? "dovršen" : "u tijeku"}`}
                className="hbw-seal-pill"
              >
                <span className="hbw-seal-pill__num">
                  {unlocked ? (
                    <Check className="size-3" aria-hidden="true" />
                  ) : (
                    chapter.number
                  )}
                </span>
                <span>{chapter.shortTitle}</span>
                <span
                  className="inline-flex items-center gap-0.5"
                  aria-hidden="true"
                >
                  <span
                    className={`inline-grid size-3.5 place-items-center rounded-full text-[9px] font-bold leading-none ${
                      sealDone
                        ? "bg-[var(--hbw-valid)] text-white dark:text-[#102019]"
                        : "border border-current/25 text-muted-foreground/75"
                    }`}
                  >
                    L
                  </span>
                  <span
                    className={`inline-grid size-3.5 place-items-center rounded-full text-[9px] font-bold leading-none ${
                      quizDone
                        ? unlocked
                          ? "bg-[var(--hbw-valid)] text-white dark:text-[#102019]"
                          : "bg-[var(--hbw-copper)] text-white dark:text-[#102019]"
                        : "border border-current/25 text-muted-foreground/75"
                    }`}
                  >
                    K
                  </span>
                </span>
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => onSelectStep(HOW_BITCOIN_CHAPTERS.length)}
            data-unlocked={
              count === total && completedQuizzes.length === total
                ? "true"
                : count === total
                  ? "partial"
                  : "false"
            }
            aria-current={
              activeStepIndex === HOW_BITCOIN_CHAPTERS.length
                ? "step"
                : undefined
            }
            className="hbw-seal-pill"
          >
            <span className="hbw-seal-pill__num">
              <Award className="size-3" aria-hidden="true" />
            </span>
            <span>Potvrda</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
