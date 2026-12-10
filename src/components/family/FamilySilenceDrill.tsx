import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  Check,
  Pause,
  Play,
  Printer,
  RotateCcw,
  ShieldCheck,
  VolumeX,
} from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"

const DRILL_DURATION_SECONDS = 20 * 60

type QuestionStatus = "ready" | "blind-spot" | null

type DrillQuestion = {
  readonly id: string
  readonly prompt: string
  readonly whyItMatters: string
}

const DRILL_QUESTIONS: readonly DrillQuestion[] = [
  {
    id: "continuity-plan",
    prompt:
      "Gdje se nalazi netajni plan kontinuiteta i tko je prva osoba od povjerenja?",
    whyItMatters:
      "Partner u prvim satima ne traži lozinke, nego pisanu uputu i broj osobe koja zna pomoći bez panike.",
  },
  {
    id: "first-72-hours",
    prompt:
      "Što nikako ne smijem ukucati u računalo ili poslati bilo kome prvih 72 sata?",
    whyItMatters:
      "Najviše sredstava nestaje u prvoj žurbi — kada netko pošalje fotografiju, datoteku ili lozinku na 'pomoć'.",
  },
  {
    id: "gpg-vs-passwords",
    prompt:
      "Kako razlikujem šifrirani .gpg paket od zasebnih lozinki bez miješanja medija?",
    whyItMatters:
      "Jedna kopija bez lozinki je običan šum; lozinke i .gpg mediji nikada ne smiju završiti u istoj omotnici ili mapi.",
  },
  {
    id: "eur-runway",
    prompt:
      "Koliki dio novca je u eurima za iduće mjesece da nitko ne prodaje u panici?",
    whyItMatters:
      "Operativna rezerva u eurima kupuje vrijeme i smirenost da obitelj nikada ne dira Bitcoin pod pritiskom.",
  },
  {
    id: "clean-device-test",
    prompt:
      "Gdje se i kako obnova testira na praznom uređaju prije pravih sredstava?",
    whyItMatters:
      "Obnova koja nije provjerena na čistom vježbenom uređaju bez izvornih računala nije dokaz oporavka.",
  },
]

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
}

export function FamilySilenceDrill() {
  const [secondsLeft, setSecondsLeft] = useState<number>(DRILL_DURATION_SECONDS)
  const [running, setRunning] = useState<boolean>(false)
  const [timerAnnouncement, setTimerAnnouncement] = useState<string>("")
  const [answers, setAnswers] = useState<Record<string, QuestionStatus>>({})

  useEffect(() => {
    if (!running) {
      return
    }

    const intervalId = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          setRunning(false)
          setTimerAnnouncement(
            "Dvadeset minuta je isteklo. Sada možete zajedno proći slijepe točke."
          )
          return 0
        }
        return current - 1
      })
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [running])

  function handleStartOrPause() {
    if (running) {
      setRunning(false)
      setTimerAnnouncement("Mjerač vremena pauziran.")
      return
    }

    if (secondsLeft === 0) {
      setSecondsLeft(DRILL_DURATION_SECONDS)
    }
    setRunning(true)
    setTimerAnnouncement(
      "Mjerač od 20 minuta je pokrenut. Nositelj sustava sada šuti."
    )
  }

  function handleResetTimer() {
    setRunning(false)
    setSecondsLeft(DRILL_DURATION_SECONDS)
    setTimerAnnouncement("Mjerač vremena vraćen na 20 minuta.")
  }

  function toggleQuestion(id: string, next: Exclude<QuestionStatus, null>) {
    setAnswers((prev) => ({
      ...prev,
      [id]: prev[id] === next ? null : next,
    }))
  }

  const readyCount = DRILL_QUESTIONS.filter(
    (q) => answers[q.id] === "ready"
  ).length
  const blindSpots = DRILL_QUESTIONS.filter(
    (q) => answers[q.id] === "blind-spot"
  )
  const answeredCount = readyCount + blindSpots.length

  return (
    <section
      id="test-sutnje"
      className="family-section family-silence-drill"
      aria-labelledby="family-silence-drill-title"
    >
      <div className="family-drill-card">
        <header className="family-drill-card__header">
          <div className="family-drill-card__intro">
            <p className="family-eyebrow">
              PRAKTIČNA VJEŽBA ZA KUHINJSKIM STOLOM
            </p>
            <h2 id="family-silence-drill-title">
              Test šutnje za obiteljskim stolom
            </h2>
            <p className="family-drill-card__lead">
              Jednom godišnje sjednite za stol s netajnim planom kontinuiteta.
              Netehnički partner dobiva 20 minuta da samostalno prođe ovih pet
              kriznih pitanja, dok nositelj sustava 20 minuta ne smije
              progovoriti ni riječi.
            </p>
          </div>

          <div className="family-drill-timer" aria-label="20-minutni mjerač vremena">
            <div className="family-drill-timer__rule">
              <VolumeX aria-hidden="true" />
              <span>Nositelj sustava šuti 20 minuta</span>
            </div>
            <div
              className={`family-drill-timer__clock tabular-nums ${
                secondsLeft === 0 ? "is-finished" : ""
              }`}
            >
              {formatTimer(secondsLeft)}
            </div>
            <div className="family-drill-timer__controls">
              <button
                type="button"
                className="family-drill-btn family-drill-btn--primary"
                onClick={handleStartOrPause}
              >
                {running ? (
                  <Pause aria-hidden="true" />
                ) : (
                  <Play aria-hidden="true" />
                )}
                <span>
                  {running
                    ? "Pauza"
                    : secondsLeft === 0
                      ? "Ponovno pokrenite"
                      : "Start"}
                </span>
              </button>
              <button
                type="button"
                className="family-drill-btn family-drill-btn--ghost"
                onClick={handleResetTimer}
              >
                <RotateCcw aria-hidden="true" />
                <span>Poništi</span>
              </button>
            </div>
            <p className="family-drill-timer__status" role="status">
              {timerAnnouncement}
            </p>
          </div>
        </header>

        <p className="family-drill-zero-secrets">
          <ShieldCheck aria-hidden="true" />
          <span>
            Ova kartica nema nijedno polje za unos tajni: ne upisujte lozinke,
            adrese, iznose ni lokacije pohrane. Označava se samo je li postupak
            jasan.
          </span>
        </p>

        <ol className="family-drill-questions">
          {DRILL_QUESTIONS.map((question, index) => {
            const status = answers[question.id] ?? null
            return (
              <li
                key={question.id}
                className={`family-drill-question ${
                  status === "ready"
                    ? "is-ready"
                    : status === "blind-spot"
                      ? "is-blind-spot"
                      : ""
                }`}
              >
                <div className="family-drill-question__head">
                  <span
                    className="family-drill-question__num tabular-nums"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="family-drill-question__copy">
                    <h3>{question.prompt}</h3>
                    <p>{question.whyItMatters}</p>
                  </div>
                </div>

                <div
                  className="family-drill-question__actions"
                  role="group"
                  aria-label={`Procjena za pitanje ${index + 1}`}
                >
                  <button
                    type="button"
                    className={`family-drill-choice is-ready ${
                      status === "ready" ? "is-selected" : ""
                    }`}
                    aria-pressed={status === "ready"}
                    onClick={() => toggleQuestion(question.id, "ready")}
                  >
                    <Check aria-hidden="true" />
                    <span>Jasno i spremno</span>
                  </button>
                  <button
                    type="button"
                    className={`family-drill-choice is-blind-spot ${
                      status === "blind-spot" ? "is-selected" : ""
                    }`}
                    aria-pressed={status === "blind-spot"}
                    onClick={() => toggleQuestion(question.id, "blind-spot")}
                  >
                    <AlertTriangle aria-hidden="true" />
                    <span>Otkrivena slijepa točka</span>
                  </button>
                </div>

                <div className="family-drill-print-check" aria-hidden="true">
                  <span>
                    {status === "ready" ? "[x]" : "[ ]"} Jasno i spremno
                  </span>
                  <span>
                    {status === "blind-spot" ? "[x]" : "[ ]"} Otkrivena slijepa
                    točka
                  </span>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="family-drill-summary" aria-live="polite">
          <div className="family-drill-summary__metrics">
            <div>
              <span className="family-drill-summary__label">
                Jasno i spremno
              </span>
              <strong className="tabular-nums">{readyCount} / 5</strong>
            </div>
            <div>
              <span className="family-drill-summary__label">
                Otkrivene slijepe točke
              </span>
              <strong className="tabular-nums">{blindSpots.length} / 5</strong>
            </div>
            <div>
              <span className="family-drill-summary__label">
                Još neprovjereno
              </span>
              <strong className="tabular-nums">{5 - answeredCount} / 5</strong>
            </div>
          </div>

          {blindSpots.length > 0 ? (
            <div className="family-drill-summary__blindspots">
              <p>
                <strong>Slijepe točke koje vrijedi odmah riješiti:</strong>
              </p>
              <ul>
                {blindSpots.map((item) => (
                  <li key={item.id}>{item.prompt}</li>
                ))}
              </ul>
            </div>
          ) : readyCount === DRILL_QUESTIONS.length ? (
            <p className="family-drill-summary__all-clear">
              Svih pet pitanja označeno je kao jasno i spremno. Zabilježite
              datum godišnje provjere u netajnom obiteljskom planu.
            </p>
          ) : (
            <p className="family-drill-summary__hint">
              Prođite svih pet pitanja u tišini. Svaka otkrivena slijepa točka
              vrijedna je zlata jer ste je uočili za kuhinjskim stolom, a ne u
              stvarnoj krizi.
            </p>
          )}
        </div>

        <div className="family-drill-print-notes" aria-hidden="true">
          <p className="family-drill-print-notes__title">
            Datum vježbe: ______________________ · Bez upisivanja lozinki,
            seed riječi ili adresa!
          </p>
          <div className="family-drill-print-notes__line" />
          <div className="family-drill-print-notes__line" />
        </div>

        <footer className="family-drill-footer">
          <button
            type="button"
            className="family-drill-btn family-drill-btn--print"
            onClick={() => window.print()}
          >
            <Printer aria-hidden="true" />
            <span>Ispišite karticu za kuhinjski stol</span>
          </button>

          <Button asChild size="lg" className="cta-primary family-primary-button">
            <a href="/razgovor/?tema=obitelj">
              <CalendarDays aria-hidden="true" />
              <span>Razjasnite slijepe točke na razgovoru</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </footer>
      </div>
    </section>
  )
}
