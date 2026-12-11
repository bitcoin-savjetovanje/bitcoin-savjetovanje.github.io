import { useState, type ReactNode } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  HelpCircle,
  Link2,
  Sparkles,
  Stamp,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import type { CurriculumStep } from "@/content/howBitcoinWorksCurriculum"
import type { SealId } from "@/lib/howBitcoinWorksProgress"

type ChapterShellProps = {
  chapter: CurriculumStep
  stepIndex: number
  totalSteps: number
  viewMode: "course" | "all"
  standalone?: boolean
  stage3d?: ReactNode
  unlocked: boolean
  quizCompleted: boolean
  onQuizComplete: (id: SealId) => void
  prevStepTitle?: string
  nextStepTitle?: string
  prevStepHref?: string
  nextStepHref?: string
  onPrevStep?: () => void
  onNextStep?: () => void
  deepDiveTitle?: string
  deepDiveContent: ReactNode
  storyRibbon?: {
    label: string
    value: string
  }
  children: ReactNode
}

export function ChapterShell({
  chapter,
  stepIndex,
  totalSteps,
  viewMode,
  standalone = false,
  stage3d,
  unlocked,
  quizCompleted,
  onQuizComplete,
  prevStepTitle,
  nextStepTitle,
  prevStepHref,
  nextStepHref,
  onPrevStep,
  onNextStep,
  deepDiveTitle = "Ispod haube: tehnički detalji",
  deepDiveContent,
  storyRibbon,
  children,
}: ChapterShellProps) {
  const [copied, setCopied] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  const handleCopyLink = async () => {
    if (typeof window === "undefined") return
    const url = `${window.location.origin}${chapter.path}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = url
    }
  }

  const handleQuizOption = (optionIndex: number) => {
    setSelectedOption(optionIndex)
    if (optionIndex === chapter.quiz.correctIndex) {
      onQuizComplete(chapter.id)
    }
  }

  const quizSolved = quizCompleted || selectedOption === chapter.quiz.correctIndex
  const bothComplete = unlocked && quizSolved

  return (
    <section
      id={chapter.anchor}
      aria-labelledby={`${chapter.anchor}-heading`}
      className="scroll-mt-40 border-b border-border/70 py-10 sm:py-14 lg:py-16"
    >
      <div className="hbw-shell">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="hbw-eyebrow">
                Korak {chapter.number} od {String(totalSteps).padStart(2, "0")} ·{" "}
                {chapter.eyebrow}
              </span>
              <span className="hbw-badge">
                <Clock className="size-3" aria-hidden="true" />
                {chapter.durationLabel}
              </span>
              <span
                className={`hbw-badge ${
                  bothComplete
                    ? "hbw-badge--valid"
                    : unlocked || quizSolved
                      ? "hbw-badge--copper"
                      : ""
                }`}
              >
                {bothComplete ? (
                  <>
                    <Check className="size-3.5" aria-hidden="true" />
                    Korak dovršen (2/2)
                  </>
                ) : unlocked ? (
                  <>
                    <Check className="size-3.5" aria-hidden="true" />
                    Pečat urezan · čeka provjeru intuicije
                  </>
                ) : (
                  <>
                    <Stamp className="size-3.5" aria-hidden="true" />
                    Čeka izazov
                  </>
                )}
              </span>
            </div>
            {standalone ? (
              <h1
                id={`${chapter.anchor}-heading`}
                tabIndex={-1}
                className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-balance text-foreground focus:outline-none sm:text-5xl"
              >
                {chapter.title}
              </h1>
            ) : (
              <h2
                id={`${chapter.anchor}-heading`}
                tabIndex={-1}
                className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-balance text-foreground focus:outline-none sm:text-4xl"
              >
                {chapter.title}
              </h2>
            )}
            <p className="mt-4 text-base leading-8 text-pretty text-muted-foreground sm:text-lg">
              {chapter.lead}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            className="min-h-11 shrink-0 gap-2 rounded-full px-4"
            aria-label={`Kopirajte poveznicu na poglavlje ${chapter.title}`}
          >
            {copied ? (
              <>
                <Check
                  className="size-4 text-[var(--hbw-valid)]"
                  aria-hidden="true"
                />
                Poveznica kopirana
              </>
            ) : (
              <>
                <Link2 className="size-4" aria-hidden="true" />
                Podijelite ovaj korak
              </>
            )}
          </Button>
        </div>

        {/* 3D Interactive Museum Exhibit (when upgraded) or Mediterranean Metaphor Card */}
        {stage3d ? (
          <>
            <div className="mt-6">{stage3d}</div>
            <div className="hbw-metaphor-box mt-5">
              <p className="hbw-eyebrow">{chapter.metaphorTitle}</p>
              <p className="mt-2 text-sm leading-7 text-foreground/90 sm:text-base">
                {chapter.metaphorBody}
              </p>
            </div>
          </>
        ) : (
          <div className="hbw-metaphor-box hbw-metaphor-grid mt-6">
            <div className="flex flex-col justify-center">
              <p className="hbw-eyebrow">{chapter.metaphorTitle}</p>
              <p className="mt-2.5 text-base leading-7 text-foreground/90 sm:text-[1.04rem] sm:leading-8">
                {chapter.metaphorBody}
              </p>
            </div>
            <figure className="hbw-metaphor-figure">
              <img
                src={chapter.metaphorImage.src}
                alt={chapter.metaphorImage.alt}
                width={1200}
                height={800}
                loading={stepIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                className="aspect-[3/2] w-full rounded-xl object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
              />
              <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">
                {chapter.metaphorImage.caption}
              </figcaption>
            </figure>
          </div>
        )}

        {storyRibbon ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--hbw-copper-border)] bg-[var(--hbw-copper-soft)]/70 px-4 py-2.5 text-xs">
            <span className="font-semibold text-[var(--hbw-copper)]">
              {storyRibbon.label}
            </span>
            <code className="hbw-mono truncate text-foreground">
              {storyRibbon.value}
            </code>
          </div>
        ) : null}

        {/* Interactive Lab */}
        <div className="hbw-lab-panel mt-6">{children}</div>

        {/* Dual Gamification: 1. Lab Challenge + 2. Quick Intuition Quiz */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div
            className="hbw-challenge-box flex flex-col justify-between gap-3"
            data-completed={unlocked ? "true" : "false"}
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 inline-grid size-8 shrink-0 place-items-center rounded-full ${
                  unlocked
                    ? "bg-[var(--hbw-valid)] text-white dark:text-[#102019]"
                    : "bg-[var(--hbw-copper)] text-white dark:text-[#1d1409]"
                }`}
                aria-hidden="true"
              >
                {unlocked ? (
                  <Check className="size-4" />
                ) : (
                  <Sparkles className="size-4" />
                )}
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {unlocked
                    ? `1. Pečat ${chapter.number} je urezan`
                    : `1. Laboratorijski izazov (${chapter.number})`}
                </p>
                <p className="mt-1 text-sm leading-6 text-foreground/85">
                  {unlocked
                    ? chapter.challengeCompletedText
                    : chapter.challengePrompt}
                </p>
              </div>
            </div>
          </div>

          <div
            className="hbw-quiz-box"
            data-completed={quizSolved ? "true" : "false"}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <HelpCircle
                  className={`size-4 shrink-0 ${
                    quizSolved
                      ? "text-[var(--hbw-valid)]"
                      : "text-[var(--hbw-copper)]"
                  }`}
                  aria-hidden="true"
                />
                2. Brza provjera intuicije
              </span>
              {quizSolved ? (
                <span className="hbw-badge hbw-badge--valid">
                  <Check className="size-3" aria-hidden="true" />
                  Točno!
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-sm font-medium leading-6 text-foreground">
              {chapter.quiz.question}
            </p>
            <div
              className="mt-3 space-y-2"
              role="group"
              aria-label={`Provjera intuicije za korak ${chapter.number}`}
            >
              {chapter.quiz.options.map((option, idx) => {
                const isPicked = selectedOption === idx
                const isCorrectOption = idx === chapter.quiz.correctIndex
                const showCorrect =
                  (quizSolved && isCorrectOption) ||
                  (isPicked && isCorrectOption)
                const showWrong = isPicked && !isCorrectOption

                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isPicked || (quizSolved && isCorrectOption)}
                    onClick={() => handleQuizOption(idx)}
                    className="hbw-quiz-option"
                    data-state={
                      showCorrect ? "correct" : showWrong ? "wrong" : "idle"
                    }
                  >
                    <span className="hbw-quiz-option__letter">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </button>
                )
              })}
            </div>
            {quizSolved || selectedOption !== null ? (
              <p
                className={`mt-3 text-xs leading-5 ${
                  quizSolved
                    ? "font-medium text-[var(--hbw-valid)]"
                    : "font-medium text-[var(--hbw-invalid)]"
                }`}
                aria-live="polite"
              >
                {quizSolved
                  ? chapter.quiz.explanation
                  : "Nije baš tako — pokušajte ponovno i provjerite intuiciju iznad."}
              </p>
            ) : null}
          </div>
        </div>

        {/* Technical Deep Dive */}
        <details className="hbw-deep-dive mt-5 group">
          <summary>
            <span className="text-sm font-semibold text-foreground sm:text-base">
              {deepDiveTitle}
            </span>
            <ChevronDown
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="hbw-deep-dive__body">{deepDiveContent}</div>
        </details>

        {/* Room Completion Celebratory Strip */}
        {bothComplete && viewMode === "course" && nextStepHref && nextStepTitle ? (
          <div
            aria-live="polite"
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
          >
            <div className="flex items-start gap-2.5 text-sm">
              <Check
                className="mt-0.5 size-4 shrink-0 text-[var(--hbw-valid)]"
                aria-hidden="true"
              />
              <span className="text-foreground">
                <strong>Soba {chapter.number} dovršena (2/2):</strong> pečat i
                provjera intuicije zaključani su u vašoj završnoj 3D vitrini.
              </span>
            </div>
            <a
              href={nextStepHref}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--hbw-valid)] underline underline-offset-4"
            >
              Nastavite: {nextStepTitle}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : null}

        {/* Course Stepper Navigation */}
        {viewMode === "course" ? (
          <div className="hbw-course-footer mt-8 flex flex-col gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {prevStepHref && prevStepTitle ? (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-12 justify-start gap-2.5 px-5"
              >
                <a href={prevStepHref}>
                  <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                  <span className="text-left">
                    <span className="block text-[11px] font-normal text-muted-foreground">
                      Prethodni korak
                    </span>
                    <span className="block text-sm font-semibold">
                      {prevStepTitle}
                    </span>
                  </span>
                </a>
              </Button>
            ) : onPrevStep && prevStepTitle ? (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onPrevStep}
                className="min-h-12 justify-start gap-2.5 px-5"
              >
                <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                <span className="text-left">
                  <span className="block text-[11px] font-normal text-muted-foreground">
                    Prethodni korak
                  </span>
                  <span className="block text-sm font-semibold">
                    {prevStepTitle}
                  </span>
                </span>
              </Button>
            ) : (
              <span />
            )}

            {nextStepHref && nextStepTitle ? (
              <Button
                asChild
                size="lg"
                variant={bothComplete || unlocked ? "default" : "outline"}
                className="min-h-12 justify-between gap-3 px-6"
              >
                <a href={nextStepHref}>
                  <span className="text-left">
                    <span className="block text-[11px] opacity-80">
                      {stepIndex === totalSteps - 1
                        ? "Završnica tečaja"
                        : "Sljedeći korak"}
                    </span>
                    <span className="block text-sm font-semibold">
                      {nextStepTitle}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </Button>
            ) : onNextStep && nextStepTitle ? (
              <Button
                type="button"
                size="lg"
                variant={bothComplete || unlocked ? "default" : "outline"}
                onClick={onNextStep}
                className="min-h-12 justify-between gap-3 px-6"
              >
                <span className="text-left">
                  <span className="block text-[11px] opacity-80">
                    {stepIndex === totalSteps - 1
                      ? "Završnica tečaja"
                      : "Sljedeći korak"}
                  </span>
                  <span className="block text-sm font-semibold">
                    {nextStepTitle}
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
