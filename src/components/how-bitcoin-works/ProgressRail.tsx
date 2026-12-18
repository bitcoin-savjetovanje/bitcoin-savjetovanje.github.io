import { useEffect, useRef, useState } from "react"
import {
  Award,
  Check,
  ChevronDown,
  LayoutGrid,
  RotateCcw,
  Shield,
  Volume2,
  VolumeX,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  HOW_BITCOIN_CURRICULUM,
  HOW_BITCOIN_POTVRDA_PATH,
  HOW_BITCOIN_POTVRDA_SLUG,
} from "@/content/howBitcoinWorksCurriculum"
import {
  HOW_BITCOIN_CHAPTERS,
  getMasteryRank,
  type SealId,
} from "@/lib/howBitcoinWorksProgress"
import { HOW_BITCOIN_WORKS_PATH } from "@/content/site"

type ProgressRailProps = {
  unlockedSeals: readonly SealId[]
  completedQuizzes: readonly SealId[]
  activeStepIndex: number
  activeSlug?: string
  mode?: "hub" | "lesson"
  soundEnabled: boolean
  onSelectStep?: (index: number) => void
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
  activeSlug,
  mode = "hub",
  soundEnabled,
  onSelectStep,
  onToggleSound,
  onReset,
}: ProgressRailProps) {
  const count = unlockedSeals.length
  const total = HOW_BITCOIN_CHAPTERS.length
  const rank = getMasteryRank(unlockedSeals, completedQuizzes)
  const stepsRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLElement>(null)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

  const currentChapter =
    activeSlug && activeSlug !== HOW_BITCOIN_POTVRDA_SLUG
      ? HOW_BITCOIN_CURRICULUM.find((ch) => ch.slug === activeSlug)
      : mode === "lesson"
        ? HOW_BITCOIN_CURRICULUM[activeStepIndex]
        : undefined
  const isPotvrdaActive = activeSlug === HOW_BITCOIN_POTVRDA_SLUG
  const mobileBarLabel = isPotvrdaActive
    ? `Potvrda (${count}/${total})`
    : mode === "lesson" && currentChapter
      ? `${currentChapter.number}/${String(total).padStart(2, "0")} · ${currentChapter.shortTitle}`
      : `Mapa lekcija · ${count}/${total}`

  useEffect(() => {
    const rootEl = document.documentElement
    if (mobileSheetOpen) {
      rootEl.dataset.subnavOpen = "true"
      delete rootEl.dataset.headerHidden
    } else {
      delete rootEl.dataset.subnavOpen
    }
    return () => {
      delete rootEl.dataset.subnavOpen
    }
  }, [mobileSheetOpen])

  useEffect(() => {
    if (!mobileSheetOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileSheetOpen(false)
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        railRef.current &&
        event.target instanceof Node &&
        !railRef.current.contains(event.target)
      ) {
        setMobileSheetOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [mobileSheetOpen])

  useEffect(() => {
    const container = stepsRef.current
    if (!container || container.scrollWidth <= container.clientWidth) return
    const activePill = container.querySelector<HTMLElement>('[aria-current="step"]')
    if (!activePill) return
    const targetLeft = Math.max(
      0,
      activePill.offsetLeft - container.clientWidth / 2 + activePill.offsetWidth / 2
    )
    container.scrollTo({ left: targetLeft, behavior: "smooth" })
  }, [activeSlug, activeStepIndex])

  return (
    <nav
      ref={railRef}
      aria-label="Kokpit tečaja i napredak kroz poglavlja"
      className="hbw-progress-rail"
    >
      <div className="hbw-shell lg:hidden">
        <div className="flex min-h-11 items-center justify-between gap-2 py-1">
          <button
            type="button"
            aria-expanded={mobileSheetOpen}
            aria-controls="hbw-mobile-chapter-sheet"
            onClick={() => setMobileSheetOpen((open) => !open)}
            className="hbw-touch-target relative inline-flex min-h-9 min-w-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-[var(--hbw-copper-border)]"
          >
            <span
              className={`inline-block size-2 shrink-0 rounded-full ${
                count === total && completedQuizzes.length === total
                  ? "bg-[var(--hbw-valid)]"
                  : "bg-[var(--hbw-copper)]"
              }`}
              aria-hidden="true"
            />
            <span className="truncate">{mobileBarLabel}</span>
            <ChevronDown
              className={`size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ${
                mobileSheetOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="px-1.5 text-xs font-semibold text-muted-foreground tabular-nums">
              {rank.scorePct}%
            </span>

            {mode === "lesson" ? (
              <a
                href={HOW_BITCOIN_WORKS_PATH}
                aria-label="Pregled tečaja"
                title="Pregled tečaja"
                className="hbw-touch-target relative inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-[var(--hbw-copper-border)]"
              >
                <LayoutGrid className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled
                  ? "Isključite taktilni zvuk"
                  : "Uključite taktilni zvuk"
              }
              className="hbw-touch-target relative inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-[var(--hbw-copper-border)]"
            >
              {soundEnabled ? (
                <Volume2 className="size-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileSheetOpen ? (
        <div
          id="hbw-mobile-chapter-sheet"
          className="max-h-[min(70dvh,26rem)] overflow-y-auto overscroll-contain border-t border-border bg-card px-4 py-3 shadow-xl lg:hidden"
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground">
                Razina {rank.level}: {rank.title}
              </p>
              <p className="text-[11px] text-muted-foreground tabular-nums">
                {count}/{total} lab · {completedQuizzes.length}/{total} kviz ·{" "}
                {rank.scorePct}%
              </p>
            </div>
            {rank.totalPoints > 0 || activeStepIndex > 0 ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  onReset()
                  setMobileSheetOpen(false)
                }}
                aria-label="Započnite napredak ispočetka"
                className="min-h-10 gap-1.5 rounded-full px-3 text-xs text-muted-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Ispočetka
              </Button>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            {HOW_BITCOIN_CURRICULUM.map((chapter, index) => {
              const sealDone = unlockedSeals.includes(chapter.id)
              const quizDone = completedQuizzes.includes(chapter.id)
              const unlocked = sealDone && quizDone
              const partial = sealDone || quizDone
              const current =
                activeSlug !== undefined
                  ? activeSlug === chapter.slug
                  : mode === "lesson" && activeStepIndex === index
              return (
                <a
                  key={chapter.id}
                  href={chapter.path}
                  onClick={() => {
                    onSelectStep?.(index)
                    setMobileSheetOpen(false)
                  }}
                  aria-current={current ? "step" : undefined}
                  className={`flex min-h-11 items-center justify-between gap-3 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    current
                      ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                      : unlocked
                        ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)] text-foreground"
                        : partial
                          ? "border-[var(--hbw-copper-border)] bg-[var(--hbw-copper-soft)]/50 text-foreground"
                          : "border-border bg-background text-foreground"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`inline-grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold tabular-nums ${
                        unlocked
                          ? "bg-[var(--hbw-valid)] text-white dark:text-[#102019]"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {unlocked ? (
                        <Check className="size-3" aria-hidden="true" />
                      ) : (
                        chapter.number
                      )}
                    </span>
                    <span className="truncate">{chapter.shortTitle}</span>
                  </span>

                  <span className="inline-flex shrink-0 items-center gap-1" aria-hidden="true">
                    <span
                      className={`inline-grid size-5 place-items-center rounded-full text-[10px] font-bold ${
                        sealDone
                          ? "bg-[var(--hbw-valid)] text-white dark:text-[#102019]"
                          : "border border-border text-muted-foreground"
                      }`}
                    >
                      L
                    </span>
                    <span
                      className={`inline-grid size-5 place-items-center rounded-full text-[10px] font-bold ${
                        quizDone
                          ? unlocked
                            ? "bg-[var(--hbw-valid)] text-white dark:text-[#102019]"
                            : "bg-[var(--hbw-copper)] text-white dark:text-[#102019]"
                          : "border border-border text-muted-foreground"
                      }`}
                    >
                      K
                    </span>
                  </span>
                </a>
              )
            })}

            <a
              href={HOW_BITCOIN_POTVRDA_PATH}
              onClick={() => {
                onSelectStep?.(HOW_BITCOIN_CHAPTERS.length)
                setMobileSheetOpen(false)
              }}
              aria-current={isPotvrdaActive ? "step" : undefined}
              className={`flex min-h-11 items-center justify-between gap-3 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                isPotvrdaActive
                  ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                  : count === total && completedQuizzes.length === total
                    ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)] text-foreground"
                    : "border-border bg-background text-foreground"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="inline-grid size-6 shrink-0 place-items-center rounded-full bg-muted text-foreground">
                  <Award className="size-3.5" aria-hidden="true" />
                </span>
                <span className="truncate">10 · Potvrda i 3D vitrina</span>
              </span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {count}/{total}
              </span>
            </a>
          </div>
        </div>
      ) : null}

      <div className="hidden lg:block">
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
            {mode === "lesson" ? (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="min-h-10 gap-1.5 rounded-full px-3 text-xs"
              >
                <a href={HOW_BITCOIN_WORKS_PATH}>
                  <LayoutGrid className="size-3.5" aria-hidden="true" />
                  <span>Pregled tečaja</span>
                </a>
              </Button>
            ) : null}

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

        <div ref={stepsRef} className="hbw-progress-steps min-w-0">
          {HOW_BITCOIN_CURRICULUM.map((chapter, index) => {
            const sealDone = unlockedSeals.includes(chapter.id)
            const quizDone = completedQuizzes.includes(chapter.id)
            const unlocked = sealDone && quizDone
            const partial = sealDone || quizDone
            const current =
              activeSlug !== undefined
                ? activeSlug === chapter.slug
                : mode === "lesson" && activeStepIndex === index
            return (
              <a
                key={chapter.id}
                href={chapter.path}
                onClick={() => onSelectStep?.(index)}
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
              </a>
            )
          })}

          <a
            href={HOW_BITCOIN_POTVRDA_PATH}
            onClick={() => onSelectStep?.(HOW_BITCOIN_CHAPTERS.length)}
            data-unlocked={
              count === total && completedQuizzes.length === total
                ? "true"
                : count === total
                  ? "partial"
                  : "false"
            }
            aria-current={
              activeSlug === HOW_BITCOIN_POTVRDA_SLUG ? "step" : undefined
            }
            className="hbw-seal-pill"
          >
            <span className="hbw-seal-pill__num">
              <Award className="size-3" aria-hidden="true" />
            </span>
            <span>Potvrda</span>
          </a>
        </div>
      </div>
      </div>
    </nav>
  )
}
