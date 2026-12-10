/// <reference types="node" />

import assert from "node:assert/strict"
import { test } from "node:test"

import { standardAssessmentAreas } from "../content/standardAssessment.ts"
import {
  createInitialBudgetCategories,
  type BudgetZeroDraftV1,
} from "./budgetZero.ts"
import {
  BUDGET_ZERO_STORAGE_KEY,
  type StorageLike,
} from "./budgetZeroStorage.ts"
import {
  quickAssessmentQuestions,
  scoreQuickAssessment,
  type QuickAssessmentAnswers,
} from "./quickBitcoinStandardAssessment.ts"
import { scoreAssessment } from "./standardAssessment.ts"
import {
  STANDARD_DRAFT_WORKSPACE_STORAGE_KEY,
  buildOpenVerificationQuestions,
  clearAllWorkspaceLocalData,
  createEmptyWorkspace,
  createWorkspaceStorage,
  detectWorkspaceBottleneck,
  extractBudgetStructureFromDraft,
  formatAnonymizedCalSummary,
  loadBudgetStructureFromStorage,
  parseWorkspaceImport,
  redactMonetaryAmounts,
  serializeWorkspaceExport,
  summarizeDeepAssessment,
  summarizeQuickAssessment,
} from "./standardDraftWorkspace.ts"

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map<string, string>(Object.entries(initial))

  return {
    getItem(key) {
      return store.get(key) ?? null
    },
    setItem(key, value) {
      store.set(key, value)
    },
    removeItem(key) {
      store.delete(key)
    },
  }
}

function createSampleBudgetDraft(): BudgetZeroDraftV1 {
  const categories = createInitialBudgetCategories().map((category) => {
    switch (category.id) {
      case "monthly-expenses:housing":
        return { ...category, assignedEuros: 4_500 }
      case "debt:minimum-payments":
        return { ...category, assignedEuros: 1_500 }
      case "reserve:safety-reserve":
        return { ...category, assignedEuros: 2_000 }
      case "giving:giving":
        return { ...category, assignedEuros: 1_000 }
      case "bitcoin-savings:bitcoin-savings":
        return { ...category, assignedEuros: 1_000 }
      default:
        return category
    }
  })

  return {
    schemaVersion: 1,
    currency: "EUR",
    accounts: [
      { id: "acc-1", label: "Tekući račun", balanceEuros: 6_432 },
      { id: "acc-2", label: "Gotovina", balanceEuros: 3_568 },
    ],
    categories,
    expectedMonthlyIncomeEuros: 4_321,
    financialRevision: 2,
    stress: {
      incomeFactorPercent: 80,
      responseIds: ["use-existing-reserve"],
      otherNote: "",
      reviewedFinancialRevision: 2,
    },
    personalRule:
      "imam pričuvu od 3 mjeseca (ili barem 2.500 EUR) i nemam 0.5 BTC na mjenjačnici.",
    currentStep: "result",
    createdAt: "2026-08-01T09:00:00.000Z",
    updatedAt: "2026-08-01T09:15:00.000Z",
  }
}

function quickAnswersByScore(score: 0 | 1 | 2): QuickAssessmentAnswers {
  return Object.fromEntries(
    quickAssessmentQuestions.map((question) => {
      const option = question.answers.find((answer) => answer.score === score)
      if (!option) {
        throw new Error(`Nedostaje opcija za ${question.id}.`)
      }
      return [question.id, option.id]
    })
  )
}

test("extractBudgetStructureFromDraft pretvara proračun isključivo u postotke bez eurskih iznosa", () => {
  const draft = createSampleBudgetDraft()
  const structure = extractBudgetStructureFromDraft(draft)

  assert.ok(structure)
  assert.equal(structure.isBalanced, true)
  assert.equal(structure.isComplete, true)
  assert.equal(structure.hasStressReview, true)
  assert.equal(structure.livingExpensesPercent, 45)
  assert.equal(structure.debtPercent, 15)
  assert.equal(structure.reservePercent, 20)
  assert.equal(structure.givingPercent, 10)
  assert.equal(structure.bitcoinSavingsPercent, 10)
  assert.equal(structure.otherPercent, 0)

  const serialized = JSON.stringify(structure)
  assert.equal(serialized.includes("6432"), false)
  assert.equal(serialized.includes("3568"), false)
  assert.equal(serialized.includes("4321"), false)
  assert.equal(serialized.includes("2.500 EUR"), false)
  assert.equal(serialized.includes("0.5 BTC"), false)
  assert.equal(structure.personalRule.includes("3 mjeseca"), true)
})

test("extractBudgetStructureFromDraft vraća null kada je ukupno raspoloživo 0", () => {
  const draft = createSampleBudgetDraft()
  const zeroDraft: BudgetZeroDraftV1 = {
    ...draft,
    accounts: [{ id: "acc-1", label: "Gotovina", balanceEuros: 0 }],
  }

  assert.equal(extractBudgetStructureFromDraft(zeroDraft), null)
})

test("redactMonetaryAmounts uklanja EUR i BTC iznose, a čuva postotke i mjesece", () => {
  const input =
    "Imam 3 mjeseca pričuve, odbijam pad od -50 % i 10–20 %, ne spominjem 1.500 EUR, 500 €, 0,25 BTC ni 50.000 sats."
  const redacted = redactMonetaryAmounts(input)

  assert.equal(redacted.includes("3 mjeseca"), true)
  assert.equal(redacted.includes("-50 %"), true)
  assert.equal(redacted.includes("10–20 %"), true)
  assert.equal(redacted.includes("1.500 EUR"), false)
  assert.equal(redacted.includes("500 €"), false)
  assert.equal(redacted.includes("0,25 BTC"), false)
  assert.equal(redacted.includes("50.000 sats"), false)
})

test("formatAnonymizedCalSummary ne sadrži nijedan eurski ni BTC iznos", () => {
  const draft = createSampleBudgetDraft()
  const budgetStructure = extractBudgetStructureFromDraft(draft)
  const quickResult = scoreQuickAssessment({
    ...quickAnswersByScore(2),
    "exchange-custody": "without-plan",
  })

  const workspace = {
    ...createEmptyWorkspace(),
    quickAssessment: summarizeQuickAssessment(quickResult),
    budgetStructure,
    verifiedQuestionIds: ["drawdown-50"] as const,
  }

  const summary = formatAnonymizedCalSummary(workspace)

  assert.match(summary, /45 %/)
  assert.match(summary, /20 %/)
  assert.match(summary, /10 %/)
  assert.match(summary, /Pad -50 %/)
  assert.match(summary, /Obiteljski prvi korak/)
  assert.match(summary, /Model skrbništva/)
  assert.equal(/\d+\s*(?:€|eur|btc|sats)/iu.test(summary), false)
  assert.equal(summary.includes("6.432"), false)
  assert.equal(summary.includes("4.500"), false)
  assert.equal(summary.includes("4.321"), false)
})

test("detectWorkspaceBottleneck daje prednost dubinskoj dijagnozi i ispravno mapira Cal.com temu", () => {
  const deepAnswers = Object.fromEntries(
    standardAssessmentAreas.flatMap((area) =>
      area.statements.map((statement) => [
        statement.id,
        area.id === "dug" ? 0 : 2,
      ])
    )
  )
  const deepResult = scoreAssessment(deepAnswers)
  const quickResult = scoreQuickAssessment({
    ...quickAnswersByScore(2),
    "continuity-plan": "none",
  })

  const workspace = {
    ...createEmptyWorkspace(),
    quickAssessment: summarizeQuickAssessment(quickResult),
    deepAssessment: summarizeDeepAssessment(deepResult, "dug", "dug"),
  }

  const bottleneck = detectWorkspaceBottleneck(workspace)
  assert.equal(bottleneck.source, "deep")
  assert.equal(bottleneck.conversationTopic, "dug")

  const questions = buildOpenVerificationQuestions(workspace)
  assert.equal(questions.length, 4)
  assert.equal(questions[0]?.id, "drawdown-50")
  assert.equal(questions[1]?.id, "family-first-step")
  assert.equal(questions[2]?.id, "custody-model")
})

test("serializeWorkspaceExport i parseWorkspaceImport uredno prenose valjan nacrt i odbijaju neispravan", () => {
  const draft = createSampleBudgetDraft()
  const budgetStructure = extractBudgetStructureFromDraft(draft)
  const workspace = {
    ...createEmptyWorkspace(),
    budgetStructure,
    personalRuleOverride: "imam 6 mjeseci pričuve i 0 % duga.",
    verifiedQuestionIds: ["drawdown-50", "custody-model"] as const,
  }

  const exportedJson = serializeWorkspaceExport(workspace)
  const imported = parseWorkspaceImport(exportedJson)

  assert.equal(imported.ok, true)
  if (imported.ok) {
    assert.deepEqual(imported.workspace.verifiedQuestionIds, [
      "drawdown-50",
      "custody-model",
    ])
    assert.equal(imported.workspace.budgetStructure?.reservePercent, 20)
  }

  const invalidJson = parseWorkspaceImport("{nije-json")
  assert.equal(invalidJson.ok, false)

  const invalidSchema = parseWorkspaceImport(
    JSON.stringify({ ...workspace, schemaVersion: 99 })
  )
  assert.equal(invalidSchema.ok, false)

  const invalidPercent = parseWorkspaceImport(
    JSON.stringify({
      ...workspace,
      budgetStructure: budgetStructure
        ? { ...budgetStructure, reservePercent: 140 }
        : null,
    })
  )
  assert.equal(invalidPercent.ok, false)
})

test("storage adapteri čitaju BudgetZero nacrt i brišu sve lokalne ključeve jednim pozivom", () => {
  const draft = createSampleBudgetDraft()
  const storage = createMemoryStorage({
    [BUDGET_ZERO_STORAGE_KEY]: JSON.stringify(draft),
  })

  const budgetStructure = loadBudgetStructureFromStorage(storage)
  assert.ok(budgetStructure)
  assert.equal(budgetStructure.reservePercent, 20)

  const workspaceStorage = createWorkspaceStorage(storage)
  const workspace = {
    ...createEmptyWorkspace(),
    budgetStructure,
  }
  assert.equal(workspaceStorage.save(workspace), true)
  assert.ok(storage.getItem(STANDARD_DRAFT_WORKSPACE_STORAGE_KEY))

  clearAllWorkspaceLocalData(storage)

  assert.equal(storage.getItem(STANDARD_DRAFT_WORKSPACE_STORAGE_KEY), null)
  assert.equal(storage.getItem(BUDGET_ZERO_STORAGE_KEY), null)
  assert.equal(createWorkspaceStorage(storage).load(), null)
  assert.equal(loadBudgetStructureFromStorage(storage), null)

  workspaceStorage.clear()
  assert.equal(workspaceStorage.load(), null)
})
