import {
  ArrowRight,
  CalendarDays,
  Check,
  Clipboard,
  Download,
  FileUp,
  LockKeyhole,
  PieChart,
  ShieldAlert,
  Trash2,
} from "lucide-react"
import { useEffect, useId, useRef, useState, type ChangeEvent } from "react"

import { Button } from "@/components/ui/button"
import { BUDGET_ZERO_PATH, CONVERSATION_PATH } from "@/content/site"
import { MAX_FREE_TEXT_LENGTH } from "@/lib/budgetZero"
import {
  buildOpenVerificationQuestions,
  detectWorkspaceBottleneck,
  formatAnonymizedCalSummary,
  parseWorkspaceImport,
  resolveEffectivePersonalRule,
  serializeWorkspaceExport,
  type StandardDraftWorkspaceV1,
  type WorkspaceOpenQuestionId,
} from "@/lib/standardDraftWorkspace"

type CopyStatus = "idle" | "copied" | "failed"

export interface StandardDraftComposerProps {
  workspace: StandardDraftWorkspaceV1
  onWorkspaceChange: (next: StandardDraftWorkspaceV1) => void
  onClearAllLocalData: () => void
  onOpenLevel: (level: "quick" | "deep") => void
}

export function StandardDraftComposer({
  workspace,
  onWorkspaceChange,
  onClearAllLocalData,
  onOpenLevel,
}: StandardDraftComposerProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle")
  const [statusMessage, setStatusMessage] = useState<string>("")
  const copyTimerRef = useRef<number | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const headingId = useId()
  const ruleInputId = useId()

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const bottleneck = detectWorkspaceBottleneck(workspace)
  const openQuestions = buildOpenVerificationQuestions(workspace)
  const effectiveRule = resolveEffectivePersonalRule(workspace)
  const ruleFieldValue =
    workspace.personalRuleOverride.length > 0
      ? workspace.personalRuleOverride
      : (workspace.budgetStructure?.personalRule ?? "")
  const conversationHref = `${CONVERSATION_PATH}?tema=${bottleneck.conversationTopic}`
  const hasAnySignal = Boolean(
    workspace.quickAssessment ||
      workspace.deepAssessment ||
      workspace.budgetStructure ||
      effectiveRule
  )

  const budgetRows = workspace.budgetStructure
    ? [
        {
          id: "living",
          label: "Životni troškovi (redovni i buduće obveze)",
          percent: workspace.budgetStructure.livingExpensesPercent,
          color: "var(--area-budget)",
        },
        {
          id: "reserve",
          label: "Operativna i sigurnosna pričuva",
          percent: workspace.budgetStructure.reservePercent,
          color: "var(--forest)",
        },
        {
          id: "debt",
          label: "Otplata duga",
          percent: workspace.budgetStructure.debtPercent,
          color: "var(--area-debt)",
        },
        {
          id: "giving",
          label: "Davanje",
          percent: workspace.budgetStructure.givingPercent,
          color: "var(--area-giving)",
        },
        {
          id: "bitcoin",
          label: "Štednja u Bitcoinu",
          percent: workspace.budgetStructure.bitcoinSavingsPercent,
          color: "var(--area-bitcoin)",
        },
        ...(workspace.budgetStructure.otherPercent > 0
          ? [
              {
                id: "other",
                label: "Ostalo",
                percent: workspace.budgetStructure.otherPercent,
                color: "var(--ink-muted)",
              },
            ]
          : []),
      ]
    : []

  async function handleCopyAnonymizedSummary() {
    const summary = formatAnonymizedCalSummary(workspace)

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary)
      } else {
        const previousFocus = document.activeElement as HTMLElement | null
        const textarea = document.createElement("textarea")
        textarea.value = summary
        textarea.setAttribute("readonly", "")
        textarea.style.cssText = "position:fixed;inset-block-start:0;opacity:0"
        document.body.append(textarea)
        textarea.select()
        const ok = document.execCommand("copy")
        textarea.remove()
        previousFocus?.focus({ preventScroll: true })
        if (!ok) {
          throw new Error("Kopiranje nije uspjelo.")
        }
      }

      setCopyStatus("copied")
      setStatusMessage(
        "Anonimizirani sažetak (samo postotci, bez EUR i BTC iznosa) je kopiran za Cal.com bilješku."
      )
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopyStatus("idle")
      }, 2500)
    } catch {
      setCopyStatus("failed")
      setStatusMessage(
        "Kopiranje nije uspjelo. Pokušajte ponovno ili izvezite .json nacrt."
      )
    }
  }

  function handleExportJson() {
    const json = serializeWorkspaceExport(workspace)
    const blob = new Blob([json], { type: "application/json;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "osobni-bitcoin-standard-nacrt-v0.1.json"
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setStatusMessage(
      "Nacrt v0.1 izvezen je u .json datoteku (samo struktura i postotci, bez EUR/BTC iznosa)."
    )
  }

  async function handleImportJson(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""

    if (!file) {
      return
    }

    try {
      const content = await file.text()
      const parsed = parseWorkspaceImport(content)

      if (!parsed.ok) {
        setStatusMessage(parsed.error)
        return
      }

      onWorkspaceChange({
        ...parsed.workspace,
        updatedAt: new Date().toISOString(),
      })
      setStatusMessage("Nacrt v0.1 je uspješno uvezen u lokalni preglednik.")
    } catch {
      setStatusMessage("Nije moguće pročitati odabranu .json datoteku.")
    }
  }

  function handleToggleQuestion(questionId: WorkspaceOpenQuestionId) {
    const isChecked = workspace.verifiedQuestionIds.includes(questionId)
    const verifiedQuestionIds = isChecked
      ? workspace.verifiedQuestionIds.filter((id) => id !== questionId)
      : [...workspace.verifiedQuestionIds, questionId]

    onWorkspaceChange({
      ...workspace,
      updatedAt: new Date().toISOString(),
      verifiedQuestionIds,
    })
  }

  function handleClearAll() {
    onClearAllLocalData()
    setCopyStatus("idle")
    setStatusMessage(
      "Svi lokalni podaci nacrta i proračuna izbrisani su iz ovog preglednika."
    )
  }

  return (
    <section
      className="standard-draft-composer"
      aria-labelledby={headingId}
      id="sastavljac-nacrta"
    >
      <div className="standard-draft-composer__header">
        <div>
          <p className="bitcoin-check__eyebrow">
            Lokalni radni prostor · Bez slanja na server
          </p>
          <h2 id={headingId}>
            Osobni dijagnostički nacrt v0.1 (100 % lokalno u vašem pregledniku)
          </h2>
          <p className="standard-draft-composer__lead">
            Ovdje se automatski spajaju vaši rezultati Razine 1, Razine 2 i
            strukturni postotci iz Proračuna nulte razine. Sažetak za razgovor
            ne sadrži nijedan eurski ni BTC iznos.
          </p>
        </div>

        <div className="standard-draft-composer__privacy-badge">
          <LockKeyhole aria-hidden="true" />
          <span>Samo postotci i pravila · 0 EUR/BTC iznosa u izvozu</span>
        </div>
      </div>

      <div className="standard-draft-composer__sources">
        <article className="standard-draft-composer__source-card">
          <span>Razina 1 · Brza provjera</span>
          {workspace.quickAssessment ? (
            <>
              <strong>
                {workspace.quickAssessment.totalScore} /{" "}
                {workspace.quickAssessment.maximumScore} bodova
              </strong>
              <button
                type="button"
                className="standard-draft-composer__inline-link"
                onClick={() => onOpenLevel("quick")}
              >
                Ponovite ili pregledajte
              </button>
            </>
          ) : (
            <>
              <strong>Još nije ispunjeno</strong>
              <button
                type="button"
                className="standard-draft-composer__inline-link"
                onClick={() => onOpenLevel("quick")}
              >
                Ispunite brzu provjeru (90 s)
              </button>
            </>
          )}
        </article>

        <article className="standard-draft-composer__source-card">
          <span>Razina 2 · Dubinska dijagnoza</span>
          {workspace.deepAssessment ? (
            <>
              <strong>
                {workspace.deepAssessment.totalScore} / 42 ·{" "}
                {workspace.deepAssessment.bandLabel}
              </strong>
              <button
                type="button"
                className="standard-draft-composer__inline-link"
                onClick={() => onOpenLevel("deep")}
              >
                Pregledajte 7 područja
              </button>
            </>
          ) : (
            <>
              <strong>Još nije ispunjeno</strong>
              <button
                type="button"
                className="standard-draft-composer__inline-link"
                onClick={() => onOpenLevel("deep")}
              >
                Otvorite dubinsku dijagnozu (21 tvrdnja)
              </button>
            </>
          )}
        </article>

        <article className="standard-draft-composer__source-card">
          <span>Proračun nulte razine (udjeli u %)</span>
          {workspace.budgetStructure ? (
            <>
              <strong>
                {workspace.budgetStructure.isBalanced
                  ? "Učitan i uravnotežen"
                  : "Učitan lokalni nacrt"}
              </strong>
              <a
                href={BUDGET_ZERO_PATH}
                className="standard-draft-composer__inline-link"
              >
                Uredite proračun (ostaje lokalno)
              </a>
            </>
          ) : (
            <>
              <strong>Nema spremljenog proračuna</strong>
              <a
                href={BUDGET_ZERO_PATH}
                className="standard-draft-composer__inline-link"
              >
                Po želji riješite Proračun nulte razine
              </a>
            </>
          )}
        </article>
      </div>

      {!workspace.budgetStructure ? (
        <aside className="standard-draft-composer__budget-invite">
          <PieChart aria-hidden="true" />
          <p>
            Proračun nulte razine je potpuno opcionalan: nacrt možete sastaviti
            i samo iz rezultata procjene, ili možete najprije ispuniti{" "}
            <a href={BUDGET_ZERO_PATH}>Proračun nulte razine</a> kako bi se
            ovdje automatski prikazali vaši strukturni udjeli u postocima (bez
            eura).
          </p>
        </aside>
      ) : null}

      <div className="standard-draft-composer__grid">
        <section className="standard-draft-composer__panel">
          <p className="bitcoin-check__result-kicker">
            Detektirano glavno usko grlo
          </p>
          <h3>{bottleneck.label}</h3>
          <p>{bottleneck.reason}</p>

          {workspace.budgetStructure ? (
            <div className="standard-draft-composer__structure">
              <h4>Strukturni postotci (isključivo u %)</h4>
              <div
                className="standard-draft-composer__stacked-bar"
                role="img"
                aria-label="Raspodjela strukture proračuna u postocima"
              >
                {budgetRows
                  .filter((row) => row.percent > 0)
                  .map((row) => (
                    <span
                      key={row.id}
                      style={{
                        width: `${row.percent}%`,
                        background: row.color,
                      }}
                      title={`${row.label}: ${row.percent.toLocaleString("hr-HR")} %`}
                    />
                  ))}
              </div>
              <ul className="standard-draft-composer__percent-list">
                {budgetRows.map((row) => (
                  <li key={row.id}>
                    <span>
                      <i style={{ background: row.color }} aria-hidden="true" />
                      {row.label}
                    </span>
                    <strong>{row.percent.toLocaleString("hr-HR")} %</strong>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="standard-draft-composer__rule-box">
            <label htmlFor={ruleInputId}>
              Osobno pravilo slobodnog novca (bez EUR i BTC iznosa)
            </label>
            <textarea
              id={ruleInputId}
              rows={3}
              maxLength={MAX_FREE_TEXT_LENGTH}
              value={ruleFieldValue}
              placeholder="Novac smatram stvarno slobodnim tek kada pokrijem redovne troškove, imam pričuvu u mjesecima i plan otplate duga..."
              onChange={(event) =>
                onWorkspaceChange({
                  ...workspace,
                  updatedAt: new Date().toISOString(),
                  personalRuleOverride: event.target.value,
                })
              }
            />
            <span>
              {ruleFieldValue.length}/{MAX_FREE_TEXT_LENGTH}
            </span>
          </div>
        </section>

        <section className="standard-draft-composer__panel">
          <p className="bitcoin-check__result-kicker">
            Otvorena pitanja za provjeru
          </p>
          <h3>Što još treba provjeriti prije pisanog standarda</h3>
          <p className="standard-draft-composer__panel-note">
            Označite pitanja koja ste već razriješili. Neoznačena pitanja ostaju
            spremna za vaš uvodni razgovor.
          </p>

          <ul className="standard-draft-composer__questions">
            {openQuestions.map((item) => {
              const checked = workspace.verifiedQuestionIds.includes(item.id)
              return (
                <li
                  key={item.id}
                  data-checked={checked ? "true" : undefined}
                >
                  <label>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleQuestion(item.id)}
                    />
                    <div>
                      <span>{item.topicLabel}</span>
                      <strong>{item.question}</strong>
                      <small>{item.rationale}</small>
                    </div>
                  </label>
                </li>
              )
            })}
          </ul>

          {!hasAnySignal ? (
            <p className="standard-draft-composer__empty-hint">
              <ShieldAlert aria-hidden="true" />
              Ispunite barem jednu procjenu iznad kako bi se nacrt dopunio
              konkretnim uskim grlom.
            </p>
          ) : null}
        </section>
      </div>

      <div className="standard-draft-composer__actions">
        <Button asChild className="bitcoin-check__conversation-button">
          <a href={conversationHref}>
            <CalendarDays aria-hidden="true" />
            Otvorite ova otvorena pitanja na razgovoru
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>

        <div className="standard-draft-composer__utility-buttons">
          <button
            type="button"
            className="standard-draft-composer__tool-btn"
            onClick={() => void handleCopyAnonymizedSummary()}
          >
            <span className="icon-morph" aria-hidden="true">
              <Clipboard
                className="icon-morph__item size-4"
                data-visible={copyStatus !== "copied" ? "true" : undefined}
              />
              <Check
                className="icon-morph__item size-4"
                data-visible={copyStatus === "copied" ? "true" : undefined}
              />
            </span>
            {copyStatus === "copied"
              ? "Anonimizirani sažetak kopiran"
              : "Kopirajte anonimizirani sažetak (samo %)"}
          </button>

          <button
            type="button"
            className="standard-draft-composer__tool-btn"
            onClick={handleExportJson}
          >
            <Download aria-hidden="true" />
            Izvezite .json
          </button>

          <button
            type="button"
            className="standard-draft-composer__tool-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <FileUp aria-hidden="true" />
            Uvezite .json
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="sr-only"
            aria-label="Uvezite nacrt standarda iz JSON datoteke"
            onChange={(event) => void handleImportJson(event)}
          />

          <button
            type="button"
            className="standard-draft-composer__danger-btn"
            onClick={handleClearAll}
          >
            <Trash2 aria-hidden="true" />
            Izbriši sve lokalne podatke jednim klikom
          </button>
        </div>
      </div>

      <p className="standard-draft-composer__status" role="status">
        {statusMessage}
      </p>
    </section>
  )
}
