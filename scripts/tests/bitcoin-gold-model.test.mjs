import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { dailyModelSeries, fitPowerLaw, modelPrice, validatePoints, withGramEuroPrices, GRAMS_PER_TROY_OUNCE, BLOCKS_PER_H } from "../../public/dugorocni-trend/zlato/model.mjs"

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

test("both chart directions use reciprocal prices on identical daily model dates", () => {
  const points = ["2026-10-02", "2026-10-03", "2026-10-04"].map((date, i) => ({ date, h: 4 + i * .001, grams: 600 + i * 4 }))
  const fit = fitPowerLaw(points, "grams")
  const series = dailyModelSeries(points)
  const forward = series.map(p => ({ date: p.date, h: p.h, value: modelPrice(p.h, fit) }))
  const inverse = series.map(p => ({ date: p.date, h: p.h, value: 1 / modelPrice(p.h, fit) }))
  forward.forEach((p, i) => {
    assert.equal(p.date, inverse[i].date)
    assert.equal(p.h, inverse[i].h)
    assert.ok(Math.abs(p.value * inverse[i].value - 1) < 1e-12)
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

test("gram model has the same exponent, R² and deviations as the ounce model", () => {
  const data = JSON.parse(readFileSync(new URL("../../public/dugorocni-trend/zlato/btc-gold.json", import.meta.url)))
  const fx = JSON.parse(readFileSync(new URL("../../public/dugorocni-trend/zlato/eur-usd.json", import.meta.url)))
  const points = withGramEuroPrices(validatePoints(data.points), fx.rates)
  const oz = fitPowerLaw(points), g = fitPowerLaw(points, "grams")
  assert.ok(Math.abs(oz.slope - g.slope) < 1e-12)
  assert.ok(Math.abs(oz.rSquared - g.rSquared) < 1e-12)
  const last = points.at(-1)
  assert.ok(Math.abs(modelPrice(last.h, g) / modelPrice(last.h, oz) - GRAMS_PER_TROY_OUNCE) < 1e-10)
  assert.ok(Math.abs(last.grams / modelPrice(last.h, g) - last.ounces / modelPrice(last.h, oz)) < 1e-12)
  assert.equal(last.fxDate, last.date)
})

test("recovers an exact power law in gold units", () => {
  const points = [0.3, 0.6, 1, 2, 3, 4].map(h => ({ h, ounces: .025 * h ** 5.2 }))
  const fit = fitPowerLaw(points)
  assert.ok(Math.abs(fit.slope - 5.2) < 1e-12)
  assert.ok(Math.abs(modelPrice(5, fit) - .025 * 5 ** 5.2) < 1e-10)
  assert.equal(fit.rSquared, 1)
})

test("changing the unit rescales the model without changing its slope or fit", () => {
  const points = [{ h: .5, ounces: .01 }, { h: 1, ounces: 1 }, { h: 2, ounces: 12 }, { h: 4, ounces: 70 }]
  const oz = fitPowerLaw(points)
  const grams = fitPowerLaw(points.map(p => ({ ...p, ounces: p.ounces * 31.1034768 })))
  assert.ok(Math.abs(oz.slope - grams.slope) < 1e-12)
  assert.ok(Math.abs(oz.rSquared - grams.rSquared) < 1e-12)
  assert.ok(Math.abs(modelPrice(3, grams) / modelPrice(3, oz) - 31.1034768) < 1e-10)
})

test("rejects invalid regression inputs", () => {
  assert.throws(() => fitPowerLaw([]))
  assert.throws(() => fitPowerLaw([1, 2, 3].map(h => ({ h, ounces: 0 }))))
  assert.throws(() => fitPowerLaw([1, 2, 3].map(ounces => ({ h: 1, ounces }))))
})

test("snapshot is ordered, positive and contains real paired ratios", () => {
  const data = JSON.parse(readFileSync(new URL("../../public/dugorocni-trend/zlato/btc-gold.json", import.meta.url)))
  const points = validatePoints(data.points)
  assert.ok(points.length > 4000)
  assert.equal(points[0].date, "2010-07-19")
  assert.equal(points.at(-1).date, "2026-10-01")
  assert.ok(points.find(p => p.date === "2012-11-28").h >= 1)
  assert.ok(points.find(p => p.date === "2012-11-27").h < 1)
  assert.ok(points.find(p => p.date === "2020-05-11").h >= 3)
  assert.ok(fitPowerLaw(points).slope > 0)
  const altered = points.map(p => ({ ...p }))
  altered[0].ounces *= 2
  assert.throws(() => validatePoints(altered))
  assert.throws(() => validatePoints([points[0], points[0], points[1]]))
})

test("archived history covers every calendar day with no future or over-age gold reference", () => {
  const data = JSON.parse(readFileSync(new URL("../../public/dugorocni-trend/zlato/btc-gold.json", import.meta.url)))
  assert.equal(data.version, 3)
  const points = validatePoints(data.points)
  for (let i = 0; i < points.length; i++) {
    const point = points[i]
    assert.match(point.goldDate, /^\d{4}-\d{2}-\d{2}$/)
    const age = (Date.parse(point.date) - Date.parse(point.goldDate)) / 86_400_000
    assert.ok(age >= 0 && age <= 7)
    if (i) assert.equal(Date.parse(point.date) - Date.parse(points[i - 1].date), 86_400_000)
  }
  const friday = points.find(p => p.date === "2026-09-25")
  const saturday = points.find(p => p.date === "2026-09-26")
  const sunday = points.find(p => p.date === "2026-09-27")
  assert.equal(saturday.goldDate, friday.date)
  assert.equal(sunday.goldDate, friday.date)
  assert.equal(saturday.goldUsd, friday.goldUsd)
  assert.equal(sunday.goldUsd, friday.goldUsd)
  assert.notEqual(saturday.btcUsd, friday.btcUsd)
  assert.ok(saturday.h > friday.h && sunday.h > saturday.h)
})
