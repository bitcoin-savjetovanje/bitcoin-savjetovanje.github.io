import type { ConversationTopicId } from "../content/conversation.ts"
import {
  STANDARD_AREA_IDS,
  standardAssessmentAreas,
  type StandardAreaId,
  type StandardAssessmentThemeKey,
} from "../content/standardAssessment.ts"
import {
  MAX_FREE_TEXT_LENGTH,
  budgetAreaIds,
  budgetAreas,
  calculateAreaPercent,
  calculateAssignments,
  calculateAvailableFunds,
  isBudgetPlanComplete,
  isBudgetZeroComplete,
  isStressReviewCurrent,
  type BudgetAreaId,
  type BudgetZeroDraftV1,
} from "./budgetZero.ts"
import {
  createBudgetZeroStorage,
  type StorageLike,
} from "./budgetZeroStorage.ts"
import {
  QUICK_ASSESSMENT_DIMENSION_IDS,
  quickAssessmentDimensions,
  type QuickAssessmentCriticalFlag,
  type QuickAssessmentDimension,
  type QuickAssessmentResult,
  type QuickAssessmentResultKey,
} from "./quickBitcoinStandardAssessment.ts"
import type {
  AssessmentRecommendationKind,
  AssessmentResult,
  OverallAssessmentBandKind,
} from "./standardAssessment.ts"

export const STANDARD_DRAFT_WORKSPACE_STORAGE_KEY =
  "bitcoin-savjetovanje:radni-prostor-standarda:v1"

export type WorkspaceOpenQuestionId =
  | "drawdown-50"
  | "family-first-step"
  | "custody-model"
  | "bottleneck-focus"

export interface WorkspaceBudgetStructure {
  readonly isBalanced: boolean
  readonly isComplete: boolean
  readonly hasStressReview: boolean
  readonly areaPercentages: Readonly<Record<BudgetAreaId, number>>
  readonly livingExpensesPercent: number
  readonly debtPercent: number
  readonly reservePercent: number
  readonly givingPercent: number
  readonly bitcoinSavingsPercent: number
  readonly otherPercent: number
  readonly personalRule: string
}

export interface WorkspaceQuickSummary {
  readonly key: QuickAssessmentResultKey
  readonly primaryDimension: QuickAssessmentDimension | null
  readonly totalScore: number
  readonly maximumScore: 20
  readonly dimensionPercents: Readonly<
    Record<QuickAssessmentDimension, number>
  >
  readonly criticalFlags: readonly QuickAssessmentCriticalFlag[]
}

export interface WorkspaceDeepSummary {
  readonly totalScore: number
  readonly bandKind: OverallAssessmentBandKind
  readonly bandLabel: string
  readonly lowestAreaIds: readonly StandardAreaId[]
  readonly focusAreaId: StandardAreaId
  readonly themeKey: StandardAssessmentThemeKey
  readonly securityAttention: boolean
  readonly recommendationKind: AssessmentRecommendationKind
  readonly areaScores: Readonly<Record<StandardAreaId, number>>
}

export interface WorkspaceOpenQuestion {
  readonly id: WorkspaceOpenQuestionId
  readonly topicLabel: string
  readonly question: string
  readonly rationale: string
}

export interface WorkspaceBottleneck {
  readonly id: string
  readonly label: string
  readonly reason: string
  readonly conversationTopic: ConversationTopicId
  readonly source: "deep" | "quick" | "budget" | "default"
}

export interface StandardDraftWorkspaceV1 {
  readonly schemaVersion: 1
  readonly updatedAt: string
  readonly quickAssessment: WorkspaceQuickSummary | null
  readonly deepAssessment: WorkspaceDeepSummary | null
  readonly budgetStructure: WorkspaceBudgetStructure | null
  readonly personalRuleOverride: string
  readonly verifiedQuestionIds: readonly WorkspaceOpenQuestionId[]
}

export type WorkspaceStorageAdapter = {
  load(): StandardDraftWorkspaceV1 | null
  save(workspace: StandardDraftWorkspaceV1): boolean
  clear(): boolean
  isPersistent(): boolean
}

const VALID_QUICK_KEYS: readonly QuickAssessmentResultKey[] = [
  ...QUICK_ASSESSMENT_DIMENSION_IDS,
  "ready",
]

const VALID_CRITICAL_FLAGS: readonly QuickAssessmentCriticalFlag[] = [
  "unplanned_debt",
  "no_continuity_plan",
  "exchange_custody_without_plan",
]

const VALID_OPEN_QUESTION_IDS: readonly WorkspaceOpenQuestionId[] = [
  "drawdown-50",
  "family-first-step",
  "custody-model",
  "bottleneck-focus",
]

const VALID_BAND_KINDS: readonly OverallAssessmentBandKind[] = [
  "forming",
  "connecting",
  "foundations",
]

const VALID_RECOMMENDATION_KINDS: readonly AssessmentRecommendationKind[] = [
  "focused",
  "system",
  "maintenance",
]

const VALID_THEME_KEYS: readonly StandardAssessmentThemeKey[] = [
  ...STANDARD_AREA_IDS,
  "vise-podrucja",
]

function roundOneDecimal(value: number): number {
  return Math.round(value * 10) / 10
}

/**
 * Uklanja eksplicitne novčane i kripto iznose iz slobodnog teksta
 * kako anonimizirani sažetak nikada ne bi sadržavao EUR ili BTC iznose,
 * a pritom čuva postotke (npr. -50 %, 10 %) i vremenske horizonte (npr. 3 mjeseca).
 */
export function redactMonetaryAmounts(text: string): string {
  const numberToken = "(?:\\d{1,3}(?:[.\\s]\\d{3})+|\\d+)(?:[.,]\\d+)?"
  const unitAfter = new RegExp(
    `\\b${numberToken}\\s*(?:€|eur(?:a|o|ima)?|btc|bitcoina?|sat(?:s|oshi(?:ja)?)?)\\b`,
    "giu"
  )
  const symbolAfter = new RegExp(`\\b${numberToken}\\s*€`, "gu")
  const unitBefore = new RegExp(
    `(?:€|eur|btc)\\s*${numberToken}\\b`,
    "giu"
  )

  return text
    .replace(unitAfter, "[iznos uklonjen]")
    .replace(symbolAfter, "[iznos uklonjen]")
    .replace(unitBefore, "[iznos uklonjen]")
    .replace(/\s{2,}/g, " ")
    .trim()
}

export function createEmptyWorkspace(): StandardDraftWorkspaceV1 {
  return {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    quickAssessment: null,
    deepAssessment: null,
    budgetStructure: null,
    personalRuleOverride: "",
    verifiedQuestionIds: [],
  }
}

export function extractBudgetStructureFromDraft(
  draft: BudgetZeroDraftV1
): WorkspaceBudgetStructure | null {
  let availableEuros: number
  let summary: ReturnType<typeof calculateAssignments>

  try {
    availableEuros = calculateAvailableFunds(draft.accounts)
    if (availableEuros <= 0) {
      return null
    }
    summary = calculateAssignments(availableEuros, draft.categories)
  } catch {
    return null
  }

  const areaPercentages = Object.fromEntries(
    budgetAreaIds.map((areaId) => [
      areaId,
      calculateAreaPercent(summary.areaTotalsEuros[areaId], availableEuros),
    ])
  ) as Record<BudgetAreaId, number>

  const livingExpensesPercent = roundOneDecimal(
    areaPercentages["monthly-expenses"] + areaPercentages["future-obligations"]
  )

  return {
    isBalanced: isBudgetPlanComplete(draft),
    isComplete: isBudgetZeroComplete(draft),
    hasStressReview: isStressReviewCurrent(draft),
    areaPercentages,
    livingExpensesPercent,
    debtPercent: areaPercentages.debt,
    reservePercent: areaPercentages.reserve,
    givingPercent: areaPercentages.giving,
    bitcoinSavingsPercent: areaPercentages["bitcoin-savings"],
    otherPercent: areaPercentages.other,
    personalRule: redactMonetaryAmounts(
      draft.personalRule.slice(0, MAX_FREE_TEXT_LENGTH)
    ),
  }
}

export function loadBudgetStructureFromStorage(
  storage: StorageLike | null | undefined
): WorkspaceBudgetStructure | null {
  const budgetDraft = createBudgetZeroStorage(storage).load()
  if (!budgetDraft) {
    return null
  }

  return extractBudgetStructureFromDraft(budgetDraft)
}

export function summarizeQuickAssessment(
  result: QuickAssessmentResult
): WorkspaceQuickSummary {
  const dimensionPercents = Object.fromEntries(
    QUICK_ASSESSMENT_DIMENSION_IDS.map((dimension) => [
      dimension,
      Math.round(result.dimensionScores[dimension].normalizedScore * 100),
    ])
  ) as Record<QuickAssessmentDimension, number>

  return {
    key: result.key,
    primaryDimension: result.primaryDimension,
    totalScore: result.totalScore,
    maximumScore: 20,
    dimensionPercents,
    criticalFlags: [...result.criticalFlags],
  }
}

export function summarizeDeepAssessment(
  result: AssessmentResult,
  focusAreaId: StandardAreaId,
  themeKey: StandardAssessmentThemeKey
): WorkspaceDeepSummary {
  const areaScores = Object.fromEntries(
    result.areaResults.map((areaResult) => [areaResult.id, areaResult.score])
  ) as Record<StandardAreaId, number>

  return {
    totalScore: result.totalScore,
    bandKind: result.band.kind,
    bandLabel: result.band.label,
    lowestAreaIds: [...result.lowestAreaIds],
    focusAreaId,
    themeKey,
    securityAttention: result.securityAttention,
    recommendationKind: result.recommendationKind,
    areaScores,
  }
}

const DEEP_AREA_TOPIC_MAP: Readonly<
  Record<StandardAreaId, ConversationTopicId>
> = {
  proracun: "osobno",
  dug: "dug",
  davanje: "osobno",
  "bitcoin-kao-novac": "bitcoin-kao-novac",
  "neto-imovina": "imovina",
  "vrijeme-volatilnost": "imovina",
  "sigurnost-obitelj": "sigurnost",
}

export function detectWorkspaceBottleneck(
  workspace: StandardDraftWorkspaceV1
): WorkspaceBottleneck {
  if (workspace.deepAssessment) {
    const { focusAreaId, themeKey, recommendationKind, bandLabel } =
      workspace.deepAssessment
    const area =
      standardAssessmentAreas.find(({ id }) => id === focusAreaId) ??
      standardAssessmentAreas[0]

    if (recommendationKind === "maintenance") {
      return {
        id: "deep:maintenance",
        label: "Povezivanje pisanog standarda i redovita revizija",
        reason: `Dubinska dijagnoza (${workspace.deepAssessment.totalScore}/42): ${bandLabel}`,
        conversationTopic: "osobno",
        source: "deep",
      }
    }

    const conversationTopic: ConversationTopicId =
      themeKey === "vise-podrucja"
        ? "imovina"
        : DEEP_AREA_TOPIC_MAP[focusAreaId]

    return {
      id: `deep:${focusAreaId}`,
      label: area.shortTitle,
      reason: `Dubinska dijagnoza (${workspace.deepAssessment.totalScore}/42) označava područje „${area.shortTitle}” kao prvo usko grlo.`,
      conversationTopic,
      source: "deep",
    }
  }

  if (workspace.quickAssessment) {
    const { key, criticalFlags, totalScore } = workspace.quickAssessment

    if (
      key === "security" ||
      criticalFlags.includes("no_continuity_plan") ||
      criticalFlags.includes("exchange_custody_without_plan")
    ) {
      return {
        id: "quick:security",
        label: quickAssessmentDimensions.security.label,
        reason: `Brza provjera (${totalScore}/20) izdvaja skrbništvo i plan kontinuiteta kao prioritet.`,
        conversationTopic: "sigurnost",
        source: "quick",
      }
    }

    if (key === "financial") {
      const hasDebtSignal =
        criticalFlags.includes("unplanned_debt") ||
        (workspace.budgetStructure?.debtPercent ?? 0) > 0

      return {
        id: "quick:financial",
        label: quickAssessmentDimensions.financial.label,
        reason: `Brza provjera (${totalScore}/20) pokazuje da najprije treba urediti proračun, dug ili strukturu imovine.`,
        conversationTopic: hasDebtSignal ? "dug" : "osobno",
        source: "quick",
      }
    }

    if (key === "living") {
      return {
        id: "quick:living",
        label: quickAssessmentDimensions.living.label,
        reason: `Brza provjera (${totalScore}/20) pokazuje nedostatak pisanih pravila kupnje, trošenja i obiteljske usklađenosti.`,
        conversationTopic: "obitelj",
        source: "quick",
      }
    }

    if (key === "understanding") {
      return {
        id: "quick:understanding",
        label: quickAssessmentDimensions.understanding.label,
        reason: `Brza provjera (${totalScore}/20) pokazuje da odluke još previše ovise o kretanju cijene.`,
        conversationTopic: "osobno",
        source: "quick",
      }
    }

    return {
      id: "quick:ready",
      label: "Povezivanje cijelog sustava na jednu stranicu",
      reason: `Brza provjera (${totalScore}/20) pokazuje čvrstu osnovu; sljedeći korak je povezivanje pravila u pisani standard.`,
      conversationTopic: "osobno",
      source: "quick",
    }
  }

  if (workspace.budgetStructure) {
    const { debtPercent, reservePercent, bitcoinSavingsPercent } =
      workspace.budgetStructure

    if (debtPercent > 0 && reservePercent === 0) {
      return {
        id: "budget:debt-no-reserve",
        label: "Dug bez sigurnosne pričuve",
        reason: `U strukturi proračuna otplata duga iznosi ${debtPercent.toLocaleString("hr-HR")} %, dok pričuva trenutačno iznosi 0 %.`,
        conversationTopic: "dug",
        source: "budget",
      }
    }

    if (reservePercent === 0) {
      return {
        id: "budget:no-reserve",
        label: "Nedostaje definirana pričuva",
        reason:
          "U raspodjeli proračuna trenutačno nema udjela za operativnu i sigurnosnu pričuvu.",
        conversationTopic: "osobno",
        source: "budget",
      }
    }

    if (bitcoinSavingsPercent === 0) {
      return {
        id: "budget:no-bitcoin-allocation",
        label: "Uloga Bitcoina u raspodjeli novca",
        reason:
          "Proračun pokriva tekuće namjene, ali još nema definiran udio dugoročne štednje u Bitcoinu.",
        conversationTopic: "bitcoin-kao-novac",
        source: "budget",
      }
    }

    return {
      id: "budget:structure-ready",
      label: "Usklađivanje proračuna s Bitcoin pravilima",
      reason:
        "Imate raspoređenu strukturu proračuna u postocima; ostaje provjeriti otpornost u stresu i skrbništvo.",
      conversationTopic: "osobno",
      source: "budget",
    }
  }

  return {
    id: "default:initial",
    label: "Početna dijagnoza osobnog standarda",
    reason:
      "Ispunite Brzu provjeru ili Dubinsku dijagnozu kako bi se automatski izdvojilo prvo usko grlo.",
    conversationTopic: "osobno",
    source: "default",
  }
}

export function buildOpenVerificationQuestions(
  workspace: StandardDraftWorkspaceV1
): readonly WorkspaceOpenQuestion[] {
  const bottleneck = detectWorkspaceBottleneck(workspace)
  const hasSecurityGap =
    workspace.deepAssessment?.securityAttention ||
    workspace.quickAssessment?.criticalFlags.includes("no_continuity_plan") ||
    workspace.quickAssessment?.criticalFlags.includes(
      "exchange_custody_without_plan"
    )

  const questions: WorkspaceOpenQuestion[] = [
    {
      id: "drawdown-50",
      topicLabel: "Stres-test · Pad -50 %",
      question:
        "Što se konkretno mijenja u vašem proračunu, operativnoj pričuvi i kupnji ako cijena Bitcoina padne 50 %?",
      rationale:
        "Pravilo mora biti napisano unaprijed kako nagli pad ne bi izazvao paničnu prodaju ili pritisak na tekuće obveze.",
    },
    {
      id: "family-first-step",
      topicLabel: "Obiteljski prvi korak",
      question:
        "Zna li osoba od povjerenja koji je njezin prvi korak ako ste nedostupni — bez traženja lozinki ili tajni?",
      rationale: hasSecurityGap
        ? "Procjena upućuje na to da obiteljski korak oporavka još nije potpuno dokumentiran ili provjeren."
        : "Provjerite je li prvi korak jasan drugoj osobi bez otkrivanja ključeva ili lokacija kopija.",
    },
    {
      id: "custody-model",
      topicLabel: "Model skrbništva",
      question:
        "Odgovara li vaš trenutačni model skrbništva (mjenjačnica / pojedinačni potpis / više potpisa) vašoj razini znanja i riziku gubitka?",
      rationale:
        workspace.quickAssessment?.criticalFlags.includes(
          "exchange_custody_without_plan"
        )
          ? "Zabilježeno je čuvanje na mjenjačnici bez jasnog plana povlačenja — ovo je prioritetno sigurnosno pitanje."
          : "Cilj je uskladiti sigurnosni sloj s dugoročnom svrhom salda i planom oporavka.",
    },
  ]

  if (bottleneck.source !== "default") {
    questions.push({
      id: "bottleneck-focus",
      topicLabel: `Usko grlo · ${bottleneck.label}`,
      question: `Koji je jedan mjerljiv korak u sljedećih 30 dana kojim rješavate usko grlo „${bottleneck.label}”?`,
      rationale: bottleneck.reason,
    })
  }

  return questions
}

export function resolveEffectivePersonalRule(
  workspace: StandardDraftWorkspaceV1
): string {
  const override = workspace.personalRuleOverride.trim()
  if (override.length > 0) {
    return redactMonetaryAmounts(override.slice(0, MAX_FREE_TEXT_LENGTH))
  }

  const budgetRule = workspace.budgetStructure?.personalRule.trim() ?? ""
  return redactMonetaryAmounts(budgetRule.slice(0, MAX_FREE_TEXT_LENGTH))
}

function personalRuleDisplaySentence(rule: string): string {
  const trimmed = rule.trim()
  if (!trimmed) {
    return ""
  }

  const prefix = "Novac smatram stvarno slobodnim tek kada"
  if (
    trimmed
      .toLocaleLowerCase("hr-HR")
      .startsWith(prefix.toLocaleLowerCase("hr-HR"))
  ) {
    return trimmed
  }

  return `${prefix} ${trimmed}`
}

export function formatAnonymizedCalSummary(
  workspace: StandardDraftWorkspaceV1
): string {
  const bottleneck = detectWorkspaceBottleneck(workspace)
  const questions = buildOpenVerificationQuestions(workspace)
  const effectiveRule = resolveEffectivePersonalRule(workspace)

  const lines: string[] = [
    "Osobni dijagnostički nacrt v0.1 (anonimizirano — bez EUR/BTC iznosa)",
    "",
    `Glavno usko grlo: ${bottleneck.label}`,
    `Kontekst: ${bottleneck.reason}`,
  ]

  if (workspace.quickAssessment) {
    lines.push(
      `Razina 1 (Brza provjera): ${workspace.quickAssessment.totalScore} / ${workspace.quickAssessment.maximumScore}`
    )
  }

  if (workspace.deepAssessment) {
    lines.push(
      `Razina 2 (Dubinska dijagnoza): ${workspace.deepAssessment.totalScore} / 42 — ${workspace.deepAssessment.bandLabel}`
    )
  }

  if (workspace.budgetStructure) {
    lines.push("", "Strukturni udjeli proračuna (isključivo u %):")
    for (const area of budgetAreas) {
      const percent = workspace.budgetStructure.areaPercentages[area.id]
      lines.push(`- ${area.label}: ${percent.toLocaleString("hr-HR")} %`)
    }
  }

  if (effectiveRule) {
    lines.push(
      "",
      `Osobno pravilo slobodnog novca: ${personalRuleDisplaySentence(effectiveRule)}`
    )
  }

  lines.push("", "Otvorena pitanja za provjeru na razgovoru:")
  for (const question of questions) {
    const marked = workspace.verifiedQuestionIds.includes(question.id)
      ? "[provjereno]"
      : "[otvoreno]"
    lines.push(`- ${marked} ${question.topicLabel}: ${question.question}`)
  }

  return lines.join("\n")
}

export function mergeWorkspaceWithLocalBudget(
  workspace: StandardDraftWorkspaceV1,
  localBudgetStructure: WorkspaceBudgetStructure | null
): StandardDraftWorkspaceV1 {
  if (!localBudgetStructure) {
    return workspace
  }

  return {
    ...workspace,
    budgetStructure: localBudgetStructure,
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isPercent(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100
  )
}

function isValidIsoDate(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    Number.isFinite(Date.parse(value))
  )
}

function isValidBudgetStructure(
  value: unknown
): value is WorkspaceBudgetStructure {
  if (!isRecord(value)) {
    return false
  }

  if (
    typeof value.isBalanced !== "boolean" ||
    typeof value.isComplete !== "boolean" ||
    typeof value.hasStressReview !== "boolean" ||
    !isRecord(value.areaPercentages) ||
    !isPercent(value.livingExpensesPercent) ||
    !isPercent(value.debtPercent) ||
    !isPercent(value.reservePercent) ||
    !isPercent(value.givingPercent) ||
    !isPercent(value.bitcoinSavingsPercent) ||
    !isPercent(value.otherPercent) ||
    typeof value.personalRule !== "string" ||
    value.personalRule.length > MAX_FREE_TEXT_LENGTH
  ) {
    return false
  }

  const areaPercentages = value.areaPercentages
  return budgetAreaIds.every((areaId) => isPercent(areaPercentages[areaId]))
}

function isValidQuickSummary(value: unknown): value is WorkspaceQuickSummary {
  if (!isRecord(value)) {
    return false
  }

  if (
    typeof value.key !== "string" ||
    !(VALID_QUICK_KEYS as readonly string[]).includes(value.key) ||
    (value.primaryDimension !== null &&
      (typeof value.primaryDimension !== "string" ||
        !(QUICK_ASSESSMENT_DIMENSION_IDS as readonly string[]).includes(
          value.primaryDimension
        ))) ||
    typeof value.totalScore !== "number" ||
    !Number.isInteger(value.totalScore) ||
    value.totalScore < 0 ||
    value.totalScore > 20 ||
    value.maximumScore !== 20 ||
    !isRecord(value.dimensionPercents) ||
    !Array.isArray(value.criticalFlags) ||
    !value.criticalFlags.every(
      (flag) =>
        typeof flag === "string" &&
        (VALID_CRITICAL_FLAGS as readonly string[]).includes(flag)
    )
  ) {
    return false
  }

  const dimensionPercents = value.dimensionPercents
  return QUICK_ASSESSMENT_DIMENSION_IDS.every((dimension) =>
    isPercent(dimensionPercents[dimension])
  )
}

function isValidDeepSummary(value: unknown): value is WorkspaceDeepSummary {
  if (!isRecord(value)) {
    return false
  }

  if (
    typeof value.totalScore !== "number" ||
    !Number.isInteger(value.totalScore) ||
    value.totalScore < 0 ||
    value.totalScore > 42 ||
    typeof value.bandKind !== "string" ||
    !(VALID_BAND_KINDS as readonly string[]).includes(value.bandKind) ||
    typeof value.bandLabel !== "string" ||
    value.bandLabel.length === 0 ||
    value.bandLabel.length > 160 ||
    !Array.isArray(value.lowestAreaIds) ||
    !value.lowestAreaIds.every(
      (id) =>
        typeof id === "string" &&
        (STANDARD_AREA_IDS as readonly string[]).includes(id)
    ) ||
    typeof value.focusAreaId !== "string" ||
    !(STANDARD_AREA_IDS as readonly string[]).includes(value.focusAreaId) ||
    typeof value.themeKey !== "string" ||
    !(VALID_THEME_KEYS as readonly string[]).includes(value.themeKey) ||
    typeof value.securityAttention !== "boolean" ||
    typeof value.recommendationKind !== "string" ||
    !(VALID_RECOMMENDATION_KINDS as readonly string[]).includes(
      value.recommendationKind
    ) ||
    !isRecord(value.areaScores)
  ) {
    return false
  }

  const areaScores = value.areaScores
  return STANDARD_AREA_IDS.every((areaId) => {
    const score = areaScores[areaId]
    return (
      typeof score === "number" &&
      Number.isInteger(score) &&
      score >= 0 &&
      score <= 6
    )
  })
}

export function validateWorkspaceSnapshot(
  value: unknown
): value is StandardDraftWorkspaceV1 {
  if (!isRecord(value) || value.schemaVersion !== 1) {
    return false
  }

  if (
    !isValidIsoDate(value.updatedAt) ||
    (value.quickAssessment !== null &&
      !isValidQuickSummary(value.quickAssessment)) ||
    (value.deepAssessment !== null &&
      !isValidDeepSummary(value.deepAssessment)) ||
    (value.budgetStructure !== null &&
      !isValidBudgetStructure(value.budgetStructure)) ||
    typeof value.personalRuleOverride !== "string" ||
    value.personalRuleOverride.length > MAX_FREE_TEXT_LENGTH ||
    !Array.isArray(value.verifiedQuestionIds) ||
    !value.verifiedQuestionIds.every(
      (id) =>
        typeof id === "string" &&
        (VALID_OPEN_QUESTION_IDS as readonly string[]).includes(id)
    )
  ) {
    return false
  }

  return true
}

function sanitizeWorkspaceForSerialization(
  workspace: StandardDraftWorkspaceV1
): StandardDraftWorkspaceV1 {
  return {
    schemaVersion: 1,
    updatedAt: workspace.updatedAt,
    quickAssessment: workspace.quickAssessment
      ? {
          key: workspace.quickAssessment.key,
          primaryDimension: workspace.quickAssessment.primaryDimension,
          totalScore: workspace.quickAssessment.totalScore,
          maximumScore: 20,
          dimensionPercents: {
            understanding:
              workspace.quickAssessment.dimensionPercents.understanding,
            financial: workspace.quickAssessment.dimensionPercents.financial,
            living: workspace.quickAssessment.dimensionPercents.living,
            security: workspace.quickAssessment.dimensionPercents.security,
          },
          criticalFlags: [...workspace.quickAssessment.criticalFlags],
        }
      : null,
    deepAssessment: workspace.deepAssessment
      ? {
          totalScore: workspace.deepAssessment.totalScore,
          bandKind: workspace.deepAssessment.bandKind,
          bandLabel: workspace.deepAssessment.bandLabel,
          lowestAreaIds: [...workspace.deepAssessment.lowestAreaIds],
          focusAreaId: workspace.deepAssessment.focusAreaId,
          themeKey: workspace.deepAssessment.themeKey,
          securityAttention: workspace.deepAssessment.securityAttention,
          recommendationKind: workspace.deepAssessment.recommendationKind,
          areaScores: {
            proracun: workspace.deepAssessment.areaScores.proracun,
            dug: workspace.deepAssessment.areaScores.dug,
            davanje: workspace.deepAssessment.areaScores.davanje,
            "bitcoin-kao-novac":
              workspace.deepAssessment.areaScores["bitcoin-kao-novac"],
            "neto-imovina": workspace.deepAssessment.areaScores["neto-imovina"],
            "vrijeme-volatilnost":
              workspace.deepAssessment.areaScores["vrijeme-volatilnost"],
            "sigurnost-obitelj":
              workspace.deepAssessment.areaScores["sigurnost-obitelj"],
          },
        }
      : null,
    budgetStructure: workspace.budgetStructure
      ? {
          isBalanced: workspace.budgetStructure.isBalanced,
          isComplete: workspace.budgetStructure.isComplete,
          hasStressReview: workspace.budgetStructure.hasStressReview,
          areaPercentages: {
            "monthly-expenses":
              workspace.budgetStructure.areaPercentages["monthly-expenses"],
            debt: workspace.budgetStructure.areaPercentages.debt,
            "future-obligations":
              workspace.budgetStructure.areaPercentages["future-obligations"],
            reserve: workspace.budgetStructure.areaPercentages.reserve,
            giving: workspace.budgetStructure.areaPercentages.giving,
            "bitcoin-savings":
              workspace.budgetStructure.areaPercentages["bitcoin-savings"],
            other: workspace.budgetStructure.areaPercentages.other,
          },
          livingExpensesPercent:
            workspace.budgetStructure.livingExpensesPercent,
          debtPercent: workspace.budgetStructure.debtPercent,
          reservePercent: workspace.budgetStructure.reservePercent,
          givingPercent: workspace.budgetStructure.givingPercent,
          bitcoinSavingsPercent:
            workspace.budgetStructure.bitcoinSavingsPercent,
          otherPercent: workspace.budgetStructure.otherPercent,
          personalRule: redactMonetaryAmounts(
            workspace.budgetStructure.personalRule.slice(0, MAX_FREE_TEXT_LENGTH)
          ),
        }
      : null,
    personalRuleOverride: redactMonetaryAmounts(
      workspace.personalRuleOverride.slice(0, MAX_FREE_TEXT_LENGTH)
    ),
    verifiedQuestionIds: Array.from(new Set(workspace.verifiedQuestionIds)),
  }
}

export function serializeWorkspaceExport(
  workspace: StandardDraftWorkspaceV1
): string {
  return JSON.stringify(sanitizeWorkspaceForSerialization(workspace), null, 2)
}

export function parseWorkspaceImport(
  rawJson: string
):
  | { readonly ok: true; readonly workspace: StandardDraftWorkspaceV1 }
  | { readonly ok: false; readonly error: string } {
  let parsed: unknown

  try {
    parsed = JSON.parse(rawJson)
  } catch {
    return {
      ok: false,
      error: "Datoteka nije valjan JSON dokument.",
    }
  }

  if (!validateWorkspaceSnapshot(parsed)) {
    return {
      ok: false,
      error:
        "JSON datoteka ne odgovara formatu Osobni dijagnostički nacrt v0.1.",
    }
  }

  return {
    ok: true,
    workspace: sanitizeWorkspaceForSerialization(parsed),
  }
}

export function createWorkspaceStorage(
  storage: StorageLike | null | undefined
): WorkspaceStorageAdapter {
  let activeStorage = storage
  let memoryWorkspace: StandardDraftWorkspaceV1 | null = null

  function disablePersistentStorage(): void {
    activeStorage = null
  }

  return {
    load() {
      if (!activeStorage) {
        return memoryWorkspace
      }

      let stored: string | null

      try {
        stored = activeStorage.getItem(STANDARD_DRAFT_WORKSPACE_STORAGE_KEY)
      } catch {
        disablePersistentStorage()
        return memoryWorkspace
      }

      if (stored === null) {
        return memoryWorkspace
      }

      const parsed = parseWorkspaceImport(stored)
      if (!parsed.ok) {
        return memoryWorkspace
      }

      memoryWorkspace = parsed.workspace
      return parsed.workspace
    },

    save(workspace) {
      const sanitized = sanitizeWorkspaceForSerialization(workspace)
      memoryWorkspace = sanitized

      if (!activeStorage) {
        return false
      }

      try {
        activeStorage.setItem(
          STANDARD_DRAFT_WORKSPACE_STORAGE_KEY,
          JSON.stringify(sanitized)
        )
        return true
      } catch {
        disablePersistentStorage()
        return false
      }
    },

    clear() {
      memoryWorkspace = null

      if (!activeStorage) {
        return false
      }

      try {
        activeStorage.removeItem(STANDARD_DRAFT_WORKSPACE_STORAGE_KEY)
        return true
      } catch {
        disablePersistentStorage()
        return false
      }
    },

    isPersistent() {
      return activeStorage !== null && activeStorage !== undefined
    },
  }
}

export function clearAllWorkspaceLocalData(
  storage: StorageLike | null | undefined
): void {
  createWorkspaceStorage(storage).clear()
  createBudgetZeroStorage(storage).clear()
}
