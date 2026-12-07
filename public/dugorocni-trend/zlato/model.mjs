export const ROOT_EXPONENT = 5.21
export const BLOCKS_PER_H = 210_000
export const GRAMS_PER_TROY_OUNCE = 31.1034768
const DAY_MS = 86_400_000
const PROJECTED_H_PER_DAY = 144 / BLOCKS_PER_H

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

// Ordinary least squares in log space, fitted to the ratio itself.
export function fitPowerLaw(points, valueKey = "ounces") {
  if (points.length < 3) throw new Error("Premalo zajedničkih opažanja.")
  const pairs = points.map(point => {
    const h = point.h, ounces = point[valueKey]
    if (!(h > 0 && ounces > 0) || !Number.isFinite(h + ounces))
      throw new Error("Model zahtijeva pozitivne, konačne vrijednosti.")
    return [Math.log10(h), Math.log10(ounces)]
  })
  const n = pairs.length
  const meanX = pairs.reduce((s, p) => s + p[0], 0) / n
  const meanY = pairs.reduce((s, p) => s + p[1], 0) / n
  const xx = pairs.reduce((s, [x]) => s + (x - meanX) ** 2, 0)
  if (!xx) throw new Error("Model zahtijeva različite vrijednosti vremena.")
  const slope = pairs.reduce((s, [x, y]) => s + (x - meanX) * (y - meanY), 0) / xx
  const intercept = meanY - slope * meanX
  const residual = pairs.reduce((s, [x, y]) => s + (y - intercept - slope * x) ** 2, 0)
  const total = pairs.reduce((s, [, y]) => s + (y - meanY) ** 2, 0)
  return { slope, intercept, rSquared: total > 0 ? 1 - residual / total : 1, n }
}

export function modelPrice(h, fit) {
  return h > 0 ? 10 ** (fit.intercept + fit.slope * Math.log10(h)) : 0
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
