import assert from "node:assert/strict"
import test from "node:test"

import {
  downsamplePriceSeries,
  FALLBACK_BTC_PRICE_SERIES,
  HINDSIGHT_SCENARIOS,
  mergeDailyPricesFromJson,
  simulateHindsightScenario,
  type DecisionChoiceId,
  type HindsightEntryId,
} from "./hindsightSimulator.ts"

const ALL_ENTRY_IDS: readonly HindsightEntryId[] = [
  "2014-07",
  "2017-12",
  "2021-04",
  "2022-11",
]

function makeChoicesForScenario(
  scenarioId: HindsightEntryId,
  choiceByStep: readonly [
    DecisionChoiceId,
    DecisionChoiceId,
    DecisionChoiceId,
    DecisionChoiceId,
  ]
): Record<string, DecisionChoiceId> {
  const scenario = HINDSIGHT_SCENARIOS.find((item) => item.id === scenarioId)
  if (!scenario) {
    throw new Error(`Scenarij ${scenarioId} nije pronađen.`)
  }
  return Object.fromEntries(
    scenario.breakpoints.map((bp, index) => [bp.id, choiceByStep[index]])
  )
}

test("sva 4 povijesna ulaza imaju točno 4 kronološke točke loma i sva 4 tipa odluke", () => {
  assert.equal(HINDSIGHT_SCENARIOS.length, 4)

  const expectedKinds = new Set([
    "rally-profit",
    "drawdown-expense",
    "custody-freeze",
    "capitulation-headlines",
  ])

  for (const entryId of ALL_ENTRY_IDS) {
    const scenario = HINDSIGHT_SCENARIOS.find((item) => item.id === entryId)
    assert.ok(scenario, `Nedostaje scenarij ${entryId}`)
    assert.equal(scenario.breakpoints.length, 4)

    let previousDate = scenario.entryDate
    const kinds = new Set<string>()

    for (const [idx, bp] of scenario.breakpoints.entries()) {
      assert.equal(bp.stepNumber, idx + 1)
      assert.ok(
        bp.date > previousDate,
        `Točka ${bp.id} (${bp.date}) mora biti nakon ${previousDate}`
      )
      assert.equal(bp.options.length, 3)
      kinds.add(bp.kind)
      previousDate = bp.date
    }

    assert.deepEqual(kinds, expectedKinds)
    const lastSeriesDate =
      FALLBACK_BTC_PRICE_SERIES[FALLBACK_BTC_PRICE_SERIES.length - 1].date
    assert.ok(previousDate < lastSeriesDate)
  }
})

test("sva 4 disciplinirana izbora izjednačuju korisnika s osobom s pisanim Bitcoin standardom", () => {
  for (const entryId of ALL_ENTRY_IDS) {
    const choices = makeChoicesForScenario(entryId, [
      "disciplined",
      "disciplined",
      "disciplined",
      "disciplined",
    ])
    const result = simulateHindsightScenario(entryId, choices)

    assert.equal(result.user.retainedPercent, 100)
    assert.equal(result.user.remainingBtc, result.standard.remainingBtc)
    assert.equal(result.user.soldBtc, 0)
    assert.equal(result.user.frozenOrLostBtc, 0)
    assert.equal(result.user.bottlenecks.length, 0)
    assert.equal(result.btcDifference, 0)
    assert.equal(result.retainedDifferencePercent, 0)
  }
})

test("prerana prodaja svega u 1. koraku ostavlja 0 BTC do kraja razdoblja", () => {
  const choices = makeChoicesForScenario("2014-07", [
    "panic-or-exit",
    "disciplined",
    "disciplined",
    "disciplined",
  ])
  const result = simulateHindsightScenario("2014-07", choices)

  assert.equal(result.user.remainingBtc, 0)
  assert.equal(result.user.retainedPercent, 0)
  assert.ok(result.user.cashOutEur > 3000)
  assert.equal(result.user.steps[0].btcSold, result.initialBtc)
  assert.equal(result.user.steps[1].alreadyExitedBeforeStep, true)
  assert.equal(result.user.steps[1].btcSold, 0)
  assert.equal(result.user.bottlenecks.length, 1)
  assert.equal(result.user.bottlenecks[0].id, "premature-exit")
  assert.ok(result.standard.remainingValueEur > result.user.totalOutcomeEur)
})

test("kombinacija polovičnih i paničnih odluka kroz sva 4 koraka deterministički računa gubitke i uska grla", () => {
  const choices = makeChoicesForScenario("2017-12", [
    "half-measure",
    "panic-or-exit",
    "panic-or-exit",
    "half-measure",
  ])
  const result = simulateHindsightScenario("2017-12", choices)

  // Korak 1: prodaja 50% -> ostaje 0.50
  // Korak 2: prodaja 70% od 0.50 -> ostaje 0.15
  // Korak 3: zamrznuto 75% od 0.15 -> ostaje 0.0375
  // Korak 4: prodaja 50% od 0.0375 -> ostaje 0.01875 (1.875%)
  assert.ok(Math.abs(result.user.retainedPercent - 1.875) < 1e-9)
  assert.equal(result.user.bottlenecks.length, 4)
  assert.deepEqual(
    result.user.bottlenecks.map((item) => item.id),
    [
      "premature-exit",
      "missing-eur-buffer",
      "custody-shock",
      "cycle-capitulation",
    ]
  )
  assert.ok(result.user.soldBtc > 0)
  assert.ok(result.user.frozenOrLostBtc > 0)
  assert.ok(result.standard.remainingBtc > result.user.remainingBtc)
  assert.ok(result.standard.totalOutcomeEur > result.user.totalOutcomeEur)
})

test("skrbnički šok na mjenjačnici u 2022-11 izravno umanjuje preostali BTC bez novčanog izlaza", () => {
  const choices = makeChoicesForScenario("2022-11", [
    "panic-or-exit", // 2023-03 custody-freeze: 75% blokirano
    "disciplined",
    "disciplined",
    "disciplined",
  ])
  const result = simulateHindsightScenario("2022-11", choices)

  assert.ok(Math.abs(result.user.retainedPercent - 25) < 1e-9)
  assert.equal(result.user.cashOutEur, 0)
  assert.equal(result.user.soldBtc, 0)
  assert.ok(Math.abs(result.user.frozenOrLostBtc - result.initialBtc * 0.75) < 1e-9)
  assert.deepEqual(
    result.user.bottlenecks.map((item) => item.id),
    ["custody-shock"]
  )
})

test("mergeDailyPricesFromJson ispravno spaja JSON opažanja, odbacuje nevaljane retke i poštuje fallback", () => {
  const emptyMerged = mergeDailyPricesFromJson(null)
  assert.equal(emptyMerged.length, FALLBACK_BTC_PRICE_SERIES.length)
  assert.equal(emptyMerged[0].date, "2014-07-01")

  const rawJson = {
    columns: ["h", "priceUsd", "rootValue", "utcDate"],
    observations: [
      [0.5, 0.5, 0.8, "2011-02-01"], // prije minDate 2014-07-01 -> ignorira se
      [1.2, 650, 5.2, "2014-07-01"], // nadjačava fallback točku za isti datum
      [1.3, 61000, 7.6, "2026-07-15"], // novi kasniji datum
      [1.3, -10, 7.6, "2026-07-16"], // nevaljana negativna cijena
      [1.3, 50000, 7.6, "nevaljan-datum"], // nevaljan datum
    ],
  }

  const merged = mergeDailyPricesFromJson(rawJson)
  const july2014 = merged.find((p) => p.date === "2014-07-01")
  const july2026 = merged.find((p) => p.date === "2026-07-15")

  assert.equal(july2014?.priceUsd, 650)
  assert.equal(july2026?.priceUsd, 61000)
  assert.equal(merged[merged.length - 1].date, "2026-07-15")
  assert.ok(merged.every((p, i) => i === 0 || p.date > merged[i - 1].date))
})

test("mergeDailyPricesFromJson podržava promijenjeni redoslijed stupaca u JSON-u", () => {
  const reordered = {
    columns: ["utcDate", "rootValue", "priceUsd", "h"],
    observations: [["2026-08-01", 7.8, 70000, 4.6]],
  }
  const merged = mergeDailyPricesFromJson(reordered)
  assert.equal(merged[merged.length - 1].date, "2026-08-01")
  assert.equal(merged[merged.length - 1].priceUsd, 70000)
})

test("downsamplePriceSeries uvijek čuva prikvačene datume točaka loma", () => {
  const dense = Array.from({ length: 500 }, (_, i) => {
    const year = 2020 + Math.floor(i / 100)
    const month = String((i % 12) + 1).padStart(2, "0")
    const day = String(((i * 3) % 28) + 1).padStart(2, "0")
    return {
      date: `${year}-${month}-${day}`,
      priceUsd: 10000 + i * 100,
    }
  })
    .filter(
      (item, index, arr) =>
        arr.findIndex((other) => other.date === item.date) === index
    )
    .sort((a, b) => a.date.localeCompare(b.date))

  const pinned = [dense[10].date, dense[45].date, dense[90].date]
  const sampled = downsamplePriceSeries(
    dense,
    dense[0].date,
    dense[dense.length - 1].date,
    pinned,
    40
  )

  for (const date of pinned) {
    assert.ok(
      sampled.some((point) => point.date === date),
      `Datum ${date} mora ostati u uzorku`
    )
  }
  assert.ok(sampled.every((p, i) => i === 0 || p.date > sampled[i - 1].date))
})
