export const ROOT_EXPONENT = 5.4
export const PL0_INTERCEPT_LOG10 = 1.47
export const PL0_SLOPE = 5.38
export const BLOCKS_PER_H = 210_000
export const GRAMS_PER_TROY_OUNCE = 31.1034768
const DAY_MS = 86_400_000
const PROJECTED_H_PER_DAY = 144 / BLOCKS_PER_H

export function pl0UsdPrice(h) {
  return h > 0 ? 10 ** (PL0_INTERCEPT_LOG10 + PL0_SLOPE * Math.log10(h)) : 0
}

export function pl0GramsAtGold(h, goldUsdPerOz) {
  if (!(h > 0 && goldUsdPerOz > 0) || !Number.isFinite(h + goldUsdPerOz)) return 0
  return (pl0UsdPrice(h) / goldUsdPerOz) * GRAMS_PER_TROY_OUNCE
}

// Historical dates retain their real daily block heights. Future dates assume
// the protocol's target of one block per ten minutes, through the exact H limit.
export function dailyModelSeries(points, endH = 12) {
  const last = points.at(-1)
  if (!last || !Number.isFinite(endH) || endH < last.h)
    throw new Error("Nedostaje valjano razdoblje modela.")
  const series = points.map(({ date, h }) => ({ date, h, projected: false }))
  const lastTime = Date.parse(`${last.date}T00:00:00Z`)
  const fullDays = Math.floor((endH - last.h) / PROJECTED_H_PER_DAY)
  for (let day = 1; day <= fullDays; day++) {
    series.push({
      date: new Date(lastTime + day * DAY_MS).toISOString().slice(0, 10),
      h: last.h + day * PROJECTED_H_PER_DAY,
      projected: true,
    })
  }
  if (series.at(-1).h < endH) {
    const endpoint = {
      date: new Date(lastTime + (endH - last.h) / PROJECTED_H_PER_DAY * DAY_MS).toISOString().slice(0, 10),
      h: endH,
      projected: true,
    }
    // A partial final day shares a calendar date with its midnight sample.
    // Keep the exact endpoint once, without duplicate dates in the tooltip.
    if (series.at(-1).projected && series.at(-1).date === endpoint.date) series[series.length - 1] = endpoint
    else series.push(endpoint)
  }
  return series
}

export function withGramEuroPrices(points, rates) {
  const dates = Object.keys(rates).sort()
  let index = -1
  return points.map(point => {
    while (index + 1 < dates.length && dates[index + 1] <= point.date) index++
    const fxDate = dates[index]
    const usdPerEur = rates[fxDate]
    if (!(usdPerEur > 0) || !Number.isFinite(usdPerEur)) throw new Error(`Nedostaje tečaj za ${point.date}`)
    return { ...point, grams: point.ounces * GRAMS_PER_TROY_OUNCE,
      btcEur: point.btcUsd / usdPerEur,
      goldEurPerGram: point.goldUsd / usdPerEur / GRAMS_PER_TROY_OUNCE,
      usdPerEur, fxDate }
  })
}

// Evaluates the fixed USD PL0 formula (10^1.47 * H^5.38) divided by each day's
// gold price in USD/g, in log10 space across the full historical sample.
export function evaluatePl0GoldModel(points) {
  if (!Array.isArray(points) || points.length < 3)
    throw new Error("Premalo zajedničkih opažanja.")
  const n = points.length
  const xs = new Float64Array(n)
  const ys = new Float64Array(n)
  const preds = new Float64Array(n)
  let sumX = 0, sumY = 0
  for (let i = 0; i < n; i++) {
    const { h, goldUsd, grams, ounces } = points[i]
    const actualGrams = Number.isFinite(grams) && grams > 0 ? grams : ounces * GRAMS_PER_TROY_OUNCE
    const predGrams = pl0GramsAtGold(h, goldUsd)
    if (!(h > 0 && actualGrams > 0 && predGrams > 0) || !Number.isFinite(h + actualGrams + predGrams))
      throw new Error("Model zahtijeva pozitivne, konačne vrijednosti.")
    xs[i] = Math.log10(h)
    ys[i] = Math.log10(actualGrams)
    preds[i] = Math.log10(predGrams)
    sumX += xs[i]
    sumY += ys[i]
  }
  const meanX = sumX / n
  const meanY = sumY / n
  const fixedSlopeIntercept = meanY - PL0_SLOPE * meanX
  let total = 0, residual = 0, fixedSlopeResidual = 0
  for (let i = 0; i < n; i++) {
    const dy = ys[i] - meanY
    total += dy * dy
    const err = ys[i] - preds[i]
    residual += err * err
    const err538 = ys[i] - (fixedSlopeIntercept + PL0_SLOPE * xs[i])
    fixedSlopeResidual += err538 * err538
  }
  return {
    interceptLog10: PL0_INTERCEPT_LOG10,
    slope: PL0_SLOPE,
    rSquared: total > 0 ? 1 - residual / total : 1,
    fixedSlopeIntercept,
    fixedSlopeRSquared: total > 0 ? 1 - fixedSlopeResidual / total : 1,
    n,
  }
}

export function fixedSlopeModelPrice(h, fixedSlopeIntercept) {
  return h > 0 ? 10 ** (fixedSlopeIntercept + PL0_SLOPE * Math.log10(h)) : 0
}

export function validatePoints(points) {
  if (!Array.isArray(points) || points.length < 3) throw new Error("Nedostaju podaci za graf.")
  let previousDate = ""
  let previousH = 0
  for (const point of points) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(point.date) || point.date <= previousDate ||
      ![point.h, point.btcUsd, point.goldUsd, point.ounces].every(v => Number.isFinite(v) && v > 0) ||
      point.h <= previousH || Math.abs(point.ounces - point.btcUsd / point.goldUsd) > 1e-8)
      throw new Error("Povijesni podaci nisu ispravno upareni.")
    previousDate = point.date
    previousH = point.h
  }
  return points
}
