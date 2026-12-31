import assert from "node:assert/strict"
import test from "node:test"

import {
  BITS_PER_BTC,
  BLOCKS_PER_H,
  GRAMS_PER_TROY_OUNCE,
  PL0_INTERCEPT_LOG10,
  PL0_SLOPE,
  ROOT_EXPONENT,
  SATS_PER_BTC,
  btcToGoldGrams,
  dailyModelSeries,
  evaluatePl0GoldModel,
  findNearestByH,
  fixedSlopeModelPrice,
  goldGramsToBits,
  goldGramsToBtc,
  goldGramsToSats,
  normalizeGoldDataset,
  pl0GramsAtGold,
  pl0UsdPrice,
  prepareGoldChartData,
  satsToGoldGrams,
  validatePoints,
  withGramEuroPrices,
  type RawGoldPoint,
} from "./bitcoinGoldModel.ts"

const sampleRates: Record<string, number> = {
  "2024-01-02": 1.1,
  "2024-01-04": 1.12,
}

function makeRawPoint(
  date: string,
  h: number,
  btcUsd: number,
  goldUsd: number
): RawGoldPoint {
  return {
    date,
    h,
    btcUsd,
    goldUsd,
    goldDate: date,
    ounces: btcUsd / goldUsd,
  }
}

test("zadržava osnovne konstante modela zlata i Bitcoina", () => {
  assert.equal(ROOT_EXPONENT, 5.4)
  assert.equal(PL0_INTERCEPT_LOG10, 1.47)
  assert.equal(PL0_SLOPE, 5.38)
  assert.equal(BLOCKS_PER_H, 210_000)
  assert.equal(GRAMS_PER_TROY_OUNCE, 31.1034768)
  assert.equal(BITS_PER_BTC, 1_000_000)
  assert.equal(SATS_PER_BTC, 100_000_000)
})

test("evaluatePl0GoldModel točno računa PL0_USD / dnevno zlato i R² u log10 prostoru", () => {
  const goldSeries = [1_000, 1_500, 2_000, 3_500]
  const points = [0.5, 1, 2, 4].map((h, i) => {
    const goldUsd = goldSeries[i]
    const grams = pl0GramsAtGold(h, goldUsd)
    return { h, goldUsd, grams }
  })

  const evaluation = evaluatePl0GoldModel(points)
  assert.equal(evaluation.interceptLog10, 1.47)
  assert.equal(evaluation.slope, 5.38)
  assert.ok(Math.abs(evaluation.rSquared - 1) < 1e-12)
  assert.equal(evaluation.n, 4)

  assert.equal(pl0UsdPrice(0), 0)
  assert.ok(Math.abs(pl0UsdPrice(1) - 10 ** 1.47) < 1e-10)
  assert.equal(pl0GramsAtGold(0, 2000), 0)
  assert.equal(pl0GramsAtGold(2, 0), 0)
  assert.ok(fixedSlopeModelPrice(3, evaluation.fixedSlopeIntercept) > 0)
})

test("evaluatePl0GoldModel odbija premalo točaka i nepozitivne vrijednosti", () => {
  assert.throws(() =>
    evaluatePl0GoldModel([
      { h: 1, goldUsd: 1000, grams: 1 },
      { h: 2, goldUsd: 1000, grams: 2 },
    ])
  )
  assert.throws(() =>
    evaluatePl0GoldModel([
      { h: 1, goldUsd: 1000, grams: 1 },
      { h: 2, goldUsd: 1000, grams: 0 },
      { h: 3, goldUsd: 1000, grams: 3 },
    ])
  )
})

test("withGramEuroPrices računa grame i EUR vrijednosti uz zadnji dostupni ESB tečaj", () => {
  const raw: RawGoldPoint[] = [
    makeRawPoint("2024-01-02", 3.92, 44_000, 2_000),
    makeRawPoint("2024-01-03", 3.9207, 44_000, 2_000),
    makeRawPoint("2024-01-04", 3.9214, 44_800, 2_000),
  ]

  const enriched = withGramEuroPrices(raw, sampleRates)
  assert.equal(enriched.length, 3)

  assert.equal(enriched[0].fxDate, "2024-01-02")
  assert.equal(enriched[0].usdPerEur, 1.1)
  assert.ok(Math.abs(enriched[0].btcEur - 40_000) < 1e-9)
  assert.ok(Math.abs(enriched[0].grams - 22 * GRAMS_PER_TROY_OUNCE) < 1e-9)
  assert.ok(
    Math.abs(
      enriched[0].goldEurPerGram - 2_000 / 1.1 / GRAMS_PER_TROY_OUNCE
    ) < 1e-9
  )

  assert.equal(enriched[1].fxDate, "2024-01-02")
  assert.equal(enriched[1].usdPerEur, 1.1)

  assert.equal(enriched[2].fxDate, "2024-01-04")
  assert.ok(Math.abs(enriched[2].btcEur - 40_000) < 1e-9)

  assert.throws(() =>
    withGramEuroPrices(
      [makeRawPoint("2024-01-01", 3.91, 44_000, 2_000)],
      sampleRates
    )
  )
})

test("dailyModelSeries zadržava povijest i projicira dnevne korake točno do endH", () => {
  const base = [
    { date: "2026-10-01", h: 11.998 },
    { date: "2026-10-02", h: 11.9986 },
  ]
  const series = dailyModelSeries(base, 12)

  assert.equal(series[0].projected, false)
  assert.equal(series[1].projected, false)
  assert.equal(series[2].projected, true)
  assert.equal(series.at(-1)?.h, 12)
  assert.equal(series.at(-1)?.projected, true)

  const dates = series.map((p) => p.date)
  assert.equal(new Set(dates).size, dates.length)

  assert.throws(() => dailyModelSeries(base, 11.5))
  assert.throws(() => dailyModelSeries([], 12))
})

test("pretvara grame zlata u bitove, satoshije i BTC te obrnuto", () => {
  const gramsPerBtc = 625
  assert.equal(goldGramsToBtc(1, gramsPerBtc), 0.0016)
  assert.equal(goldGramsToBits(1, gramsPerBtc), 1_600)
  assert.equal(goldGramsToSats(1, gramsPerBtc), 160_000)
  assert.equal(goldGramsToSats(10, gramsPerBtc), 1_600_000)
  assert.equal(btcToGoldGrams(2, gramsPerBtc), 1_250)
  assert.equal(satsToGoldGrams(160_000, gramsPerBtc), 1)

  assert.equal(goldGramsToBtc(-1, gramsPerBtc), null)
  assert.equal(goldGramsToBits(1, 0), null)
  assert.equal(goldGramsToSats(1, 0), null)
  assert.equal(btcToGoldGrams(1, -5), null)
  assert.equal(satsToGoldGrams(-10, gramsPerBtc), null)
})

test("validatePoints, normalizeGoldDataset i prepareGoldChartData pripremaju oba log grafa", () => {
  const raw: RawGoldPoint[] = [
    makeRawPoint("2024-01-02", 3.9, 44_000, 2_000),
    makeRawPoint("2024-01-03", 3.91, 46_000, 2_010),
    makeRawPoint("2024-01-04", 3.92, 48_000, 2_020),
  ]

  assert.equal(validatePoints(raw).length, 3)

  const dataset = normalizeGoldDataset(
    {
      version: 4,
      capturedAt: "2024-01-04T00:00:00Z",
      points: raw,
      yearMarks: [[2024, 3.89]],
    },
    sampleRates
  )

  const evaluation = evaluatePl0GoldModel(dataset.points)
  const forward = prepareGoldChartData(
    dataset.points,
    evaluation,
    dataset.yearMarks,
    "btc-in-gold",
    { rangeMode: "h12", showFlatGoldProjection: true, endH: 5 }
  )
  const inverse = prepareGoldChartData(
    dataset.points,
    evaluation,
    dataset.yearMarks,
    "gold-in-btc",
    { rangeMode: "h12", showFlatGoldProjection: true, endH: 5 }
  )

  assert.equal(forward.unitLabel, "g zlata / BTC")
  assert.equal(inverse.unitLabel, "BTC / g zlata")
  assert.deepEqual(forward.halvingMarks, [4, 5])
  assert.ok(
    Math.abs(forward.historical[0].value * inverse.historical[0].value - 1) <
      1e-12
  )
  assert.ok(
    Math.abs(
      forward.historical[0].modelValue * inverse.historical[0].modelValue - 1
    ) < 1e-12
  )
  assert.equal(forward.projectedFlatGold.at(-1)?.h, 5)
  assert.equal(findNearestByH(forward.historical, 3.911)?.date, "2024-01-03")
})
