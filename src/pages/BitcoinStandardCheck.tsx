import { ArrowUpRight, BriefcaseBusiness, Compass, Layers3 } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"

import {
  BitcoinStandardAssessment,
  type DeepAssessmentCompletionPayload,
} from "@/components/assessment/BitcoinStandardAssessment"
import {
  AssessmentAreasExplanation,
  AssessmentPrivacyNote,
  QuickBitcoinStandardAssessment,
} from "@/components/assessment/QuickBitcoinStandardAssessment"
import { StandardDraftComposer } from "@/components/assessment/StandardDraftComposer"
import { Seo } from "@/components/Seo"
import { bitcoinStandardCheckRoute } from "@/content/clientRoutes"
import { BUSINESS_BITCOIN_PATH } from "@/content/site"
import type { QuickAssessmentResult } from "@/lib/quickBitcoinStandardAssessment"
import {
  clearAllWorkspaceLocalData,
  createEmptyWorkspace,
  createWorkspaceStorage,
  loadBudgetStructureFromStorage,
  mergeWorkspaceWithLocalBudget,
  summarizeDeepAssessment,
  summarizeQuickAssessment,
  type StandardDraftWorkspaceV1,
  type WorkspaceStorageAdapter,
} from "@/lib/standardDraftWorkspace"

type DiagnosticLevel = "quick" | "deep"

function getBrowserLocalStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function BitcoinStandardCheck() {
  const [activeLevel, setActiveLevel] = useState<DiagnosticLevel>("quick")
  const [hydrated, setHydrated] = useState(false)
  const [resetNonce, setResetNonce] = useState(0)
  const [workspace, setWorkspace] = useState<StandardDraftWorkspaceV1>(() =>
    createEmptyWorkspace()
  )
  const workspaceStorageRef = useRef<WorkspaceStorageAdapter | null>(null)
  const levelAnchorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const browserStorage = getBrowserLocalStorage()
      const storage = createWorkspaceStorage(browserStorage)
      workspaceStorageRef.current = storage

      const storedWorkspace = storage.load() ?? createEmptyWorkspace()
      const budgetStructure = loadBudgetStructureFromStorage(browserStorage)
      setWorkspace(mergeWorkspaceWithLocalBudget(storedWorkspace, budgetStructure))
      setHydrated(true)
    }, 0)

    return () => window.clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    if (!hydrated) {
      return
    }

    workspaceStorageRef.current?.save(workspace)
  }, [hydrated, workspace])

  const handleQuickComplete = useCallback((result: QuickAssessmentResult) => {
    setWorkspace((current) => ({
      ...current,
      updatedAt: new Date().toISOString(),
      quickAssessment: summarizeQuickAssessment(result),
    }))
  }, [])

  const handleDeepComplete = useCallback(
    ({ result, focusAreaId, themeKey }: DeepAssessmentCompletionPayload) => {
      setWorkspace((current) => ({
        ...current,
        updatedAt: new Date().toISOString(),
        deepAssessment: summarizeDeepAssessment(result, focusAreaId, themeKey),
      }))
    },
    []
  )

  const handleOpenLevel = useCallback((level: DiagnosticLevel) => {
    setActiveLevel(level)
    window.requestAnimationFrame(() => {
      levelAnchorRef.current?.scrollIntoView({ block: "start" })
    })
  }, [])

  const handleClearAllLocalData = useCallback(() => {
    const browserStorage = getBrowserLocalStorage()
    clearAllWorkspaceLocalData(browserStorage)
    workspaceStorageRef.current?.clear()
    setWorkspace(createEmptyWorkspace())
    setResetNonce((current) => current + 1)
  }, [])

  return (
    <>
      <Seo {...bitcoinStandardCheckRoute} />
      <article className="bitcoin-standard-check-page">
        <div
          id="dijagnostika-razina"
          ref={levelAnchorRef}
          className="bitcoin-check-level-bar"
        >
          <div className="bitcoin-check-level-bar__shell">
            <span className="bitcoin-check-level-bar__label">
              Dvorazinska dijagnostika
            </span>
            <div
              className="bitcoin-check-level-bar__tabs"
              role="tablist"
              aria-label="Odabir razine provjere Bitcoin standarda"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeLevel === "quick"}
                className="bitcoin-check-level-bar__tab"
                onClick={() => setActiveLevel("quick")}
              >
                <Compass aria-hidden="true" />
                <span>Razina 1 · Brza provjera (90 s · 10 pitanja)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeLevel === "deep"}
                className="bitcoin-check-level-bar__tab"
                onClick={() => setActiveLevel("deep")}
              >
                <Layers3 aria-hidden="true" />
                <span>
                  Razina 2 · Dubinska dijagnoza (7 dijelova · 21 tvrdnja)
                </span>
              </button>
            </div>
          </div>
        </div>

        {activeLevel === "quick" ? (
          <QuickBitcoinStandardAssessment
            key={`quick-${resetNonce}`}
            onComplete={handleQuickComplete}
            onOpenDeepAssessment={() => handleOpenLevel("deep")}
          />
        ) : (
          <section className="bitcoin-check-deep-shell">
            <header className="bitcoin-check-deep-shell__header">
              <p className="bitcoin-check__eyebrow">
                Razina 2 · Dubinska dijagnoza sustava
              </p>
              <h1>
                Provjera svih sedam područja osobnog Bitcoin standarda (21
                tvrdnja)
              </h1>
              <p>
                Dubinska dijagnoza prolazi kroz sedam dijelova sustava: proračun,
                dug, davanje, Bitcoin kao novac, neto imovinu, vrijeme i
                volatilnost te sigurnost i obitelj.
              </p>
            </header>

            <BitcoinStandardAssessment
              key={`deep-${resetNonce}`}
              onComplete={handleDeepComplete}
            />
          </section>
        )}

        <div className="bitcoin-check-page__content">
          <StandardDraftComposer
            workspace={workspace}
            onWorkspaceChange={setWorkspace}
            onClearAllLocalData={handleClearAllLocalData}
            onOpenLevel={handleOpenLevel}
          />

          <AssessmentAreasExplanation />
          <AssessmentPrivacyNote />

          <section
            className="bitcoin-check-info bitcoin-check-info--business"
            aria-labelledby="bitcoin-check-business-title"
          >
            <BriefcaseBusiness aria-hidden="true" />
            <div>
              <h2 id="bitcoin-check-business-title">
                Trebate procjenu za tvrtku?
              </h2>
              <p>
                Poslovni Bitcoin standard zahtijeva drukčija pitanja, sudionike
                i sigurnosni okvir.
              </p>
            </div>
            <a
              href={BUSINESS_BITCOIN_PATH}
              data-link="assessment-business-bitcoin"
            >
              Pogledajte Bitcoin za tvrtke
              <ArrowUpRight aria-hidden="true" />
            </a>
          </section>
        </div>
      </article>
    </>
  )
}
