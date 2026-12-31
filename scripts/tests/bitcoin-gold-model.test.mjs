import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import {
  BLOCKS_PER_H,
  GRAMS_PER_TROY_OUNCE,
  PL0_INTERCEPT_LOG10,
  PL0_SLOPE,
  dailyModelSeries,
  evaluatePl0GoldModel,
  pl0GramsAtGold,
  pl0UsdPrice,
  validatePoints,
  withGramEuroPrices,
} from "../../public/dugorocni-trend/zlato/model.mjs"

test("model hover follows every historical day at its real block height and every projected day through H12", () => {
  const points = [
    { date: "2026-10-02", h: 4.6162 },
    { date: "2026-10-03", h: 4.6162 + 134 / BLOCKS_PER_H },
    { date: "2026-10-04", h: 4.6162 + 277 / BLOCKS_PER_H },
    { date: "2026-10-05", h: 4.6162 + 454 / BLOCKS_PER_H },
  ]
  const series = dailyModelSeries(points)
  assert.deepEqual(series.slice(0, points.length), points.map(p => ({ ...p, projected: false })))
  assert.equal(series[points.length].date, "2026-10-06")
  assert.equal(series[points.length].h, points.at(-1).h + 144 / BLOCKS_PER_H)
  assert.ok(series.slice(points.length).every(p => p.projected))
  assert.equal(series.at(-1).h, 12)
  for (let i = 1; i < series.length; i++) {
    assert.equal(Date.parse(series[i].date) - Date.parse(series[i - 1].date), 86_400_000)
    assert.ok(series[i].h > series[i - 1].h)
  }
  const projectedEndpoint = new Date(Date.parse(points.at(-1).date) + (12 - points.at(-1).h) * BLOCKS_PER_H * 600_000).toISOString().slice(0, 10)
  assert.equal(series.at(-1).date, projectedEndpoint)
  assert.deepEqual(dailyModelSeries(points, points.at(-1).h), points.map(p => ({ ...p, projected: false })))
  assert.throws(() => dailyModelSeries([], 12))
  assert.throws(() => dailyModelSeries(points, 4))
})

test("both chart directions use reciprocal PL0_USD/gold model prices", () => {
  const points = [
    { date: "2026-10-02", h: 4.616, goldUsd: 4000, grams: 600 },
    { date: "2026-10-03", h: 4.617, goldUsd: 4050, grams: 605 },
    { date: "2026-10-04", h: 4.618, goldUsd: 4100, grams: 610 },
  ]
  const forward = points.map(p => pl0GramsAtGold(p.h, p.goldUsd))
  const inverse = forward.map(g => 1 / g)
  forward.forEach((v, i) => {
    assert.ok(Math.abs(v * inverse[i] - 1) < 1e-12)
  })
})

test("EUR conversion uses only known reference rates and preserves the physical gold ratio", () => {
  const points = ["2026-01-02", "2026-01-03", "2026-01-05"].map((date, i) => ({ date, h: i + 1, btcUsd: 200, goldUsd: 100, ounces: 2 }))
  const converted = withGramEuroPrices(points, { "2026-01-02": 1.25, "2026-01-05": 1.2 })
  assert.equal(converted[0].btcEur, 160)
  assert.equal(converted[1].fxDate, "2026-01-02")
  assert.equal(converted[2].fxDate, "2026-01-05")
  for (const p of converted) assert.ok(Math.abs(p.btcEur / p.goldEurPerGram - p.grams) < 1e-10)
  assert.throws(() => withGramEuroPrices(points, { "2026-01-05": 1.2 }))
  assert.throws(() => withGramEuroPrices(points, { "2026-01-02": 0 }))
})

test("evaluates exact PL0_USD / daily gold fit and rejects invalid inputs", () => {
  assert.equal(PL0_INTERCEPT_LOG10, 1.47)
  assert.equal(PL0_SLOPE, 5.38)
  const points = [0.5, 1, 2, 4].map((h, i) => {
    const goldUsd = 1000 + i * 500
    return { h, goldUsd, grams: pl0GramsAtGold(h, goldUsd) }
  })
  const evaluation = evaluatePl0GoldModel(points)
  assert.equal(evaluation.rSquared, 1)
  assert.ok(Math.abs(pl0UsdPrice(1) - 10 ** 1.47) < 1e-10)
  assert.throws(() => evaluatePl0GoldModel([]))
  assert.throws(() => evaluatePl0GoldModel([1, 2, 3].map(h => ({ h, goldUsd: 1000, grams: 0 }))))
})

test("snapshot starts 2009-10-05, stays ordered and matches continuous daily data from 2010-07-19", () => {
  const data = JSON.parse(readFileSync(new URL("../../public/dugorocni-trend/zlato/btc-gold.json", import.meta.url)))
  const fx = JSON.parse(readFileSync(new URL("../../public/dugorocni-trend/zlato/eur-usd.json", import.meta.url)))
  assert.equal(data.version, 4)
  const points = withGramEuroPrices(validatePoints(data.points), fx.rates)
  assert.ok(points.length > 6000)
  assert.equal(points[0].date, "2009-10-05")
  assert.equal(points.at(-1).date, "2026-10-01")
  assert.ok(points.find(p => p.date === "2012-11-28").h >= 1)
  assert.ok(points.find(p => p.date === "2012-11-27").h < 1)
  assert.ok(points.find(p => p.date === "2020-05-11").h >= 3)

  const evaluation = evaluatePl0GoldModel(points)
  assert.ok(evaluation.rSquared > 0.965 && evaluation.rSquared < 0.98)

  for (let i = 0; i < points.length; i++) {
    const point = points[i]
    assert.match(point.goldDate, /^\d{4}-\d{2}-\d{2}$/)
    const age = (Date.parse(point.date) - Date.parse(point.goldDate)) / 86_400_000
    assert.ok(age >= 0 && age <= 7)
    if (i && point.date >= "2010-07-19" && points[i - 1].date >= "2010-07-19") {
      assert.equal(Date.parse(point.date) - Date.parse(points[i - 1].date), 86_400_000)
    }
    assert.ok(Math.abs(point.grams / point.ounces - GRAMS_PER_TROY_OUNCE) < 1e-10)
  }

  const altered = points.map(p => ({ ...p }))
  altered[0].ounces *= 2
  assert.throws(() => validatePoints(altered))
  assert.throws(() => validatePoints([points[0], points[0], points[1]]))
})
