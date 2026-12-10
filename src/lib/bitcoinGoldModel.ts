export const ROOT_EXPONENT = 5.21
export const BLOCKS_PER_H = 210_000
export const GRAMS_PER_TROY_OUNCE = 31.1034768
export const SATS_PER_BTC = 100_000_000
export const MAX_GOLD_MODEL_H = 12

const DAY_MS = 86_400_000
const PROJECTED_H_PER_DAY = 144 / BLOCKS_PER_H
const MS_PER_H = BLOCKS_PER_H * 600_000
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export type RawGoldPoint = {
  date: string
  h: number
  btcUsd: number
  goldUsd: number
  goldDate: string
  ounces: number
}

export type GoldPoint = RawGoldPoint & {
  grams: number
  btcEur: number
  goldEurPerGram: number
  usdPerEur: number
  fxDate: string
}

export type GoldUpdate = {
  status: "fresh" | "stale" | "fallback"
  checkedAt: string
  lastSuccessAt: string | null
  dataThrough: string
  requestedThrough: string
  sourcesThrough?: {
    bitcoin: string | null
    gold: string | null
    fx: string | null
  }
  refreshAfterSeconds?: number
  error?: string
}

export type GoldDataset = {
  version: number
  capturedAt: string
  points: GoldPoint[]
  yearMarks: [number, number][]
  sources?: Record<string, unknown>
  update?: GoldUpdate
}

export type ModelSeriesPoint = {
  date: string
  h: number
  projected: boolean
}

export type PowerLawFit = {
  slope: number
  intercept: number
  rSquared: number
  n: number
}

export type GoldChartPerspective = "btc-in-gold" | "gold-in-btc"

export type GoldChartSamplePoint = {
  date: string
  h: number
  value: number
  logValue: number
  modelValue: number
  modelLogValue: number
  btcEur: number
  goldEurPerGram: number
  goldDate: string
  fxDate: string
}

export type GoldChartModelPoint = {
  date: string
  h: number
  value: number
  logValue: number
  projected: boolean
}

export type GoldChartLogTick = {
  exponent: number
  value: number
  logValue: number
}

export type GoldChartYearTick = {
  year: number
  h: number
}

export type GoldChartPreparedData = {
  perspective: GoldChartPerspective
  unitLabel: string
  seriesLabel: string
  minH: number
  maxH: number
  minLogY: number
  maxLogY: number
  logTicks: GoldChartLogTick[]
  yearTicks: GoldChartYearTick[]
  halvingMarks: number[]
  historical: GoldChartSamplePoint[]
  model: GoldChartModelPoint[]
}

function isFinitePositive(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

/**
 * Historical dates retain their real daily block heights. Future dates assume
 * the protocol's target of one block per ten minutes, through the exact H limit.
 */
export function dailyModelSeries(
  points: ReadonlyArray<Pick<RawGoldPoint, "date" | "h">>,
  endH = MAX_GOLD_MODEL_H
): ModelSeriesPoint[] {
  const last = points.at(-1)
  if (!last || !Number.isFinite(endH) || endH < last.h) {
    throw new Error("Nedostaje valjano razdoblje modela.")
  }

  const series: ModelSeriesPoint[] = points.map(({ date, h }) => ({
    date,
    h,
    projected: false,
  }))
  const lastTime = Date.parse(`${last.date}T00:00:00Z`)
  const fullDays = Math.floor((endH - last.h) / PROJECTED_H_PER_DAY)

  for (let day = 1; day <= fullDays; day++) {
    series.push({
      date: new Date(lastTime + day * DAY_MS).toISOString().slice(0, 10),
      h: last.h + day * PROJECTED_H_PER_DAY,
      projected: true,
    })
  }

  const tail = series.at(-1)
  if (tail && tail.h < endH) {
    const endpoint: ModelSeriesPoint = {
      date: new Date(
        lastTime + ((endH - last.h) / PROJECTED_H_PER_DAY) * DAY_MS
      )
        .toISOString()
        .slice(0, 10),
      h: endH,
      projected: true,
    }
    // A partial final day shares a calendar date with its midnight sample.
    // Keep the exact endpoint once, without duplicate dates in the tooltip.
    if (tail.projected && tail.date === endpoint.date) {
      series[series.length - 1] = endpoint
    } else {
      series.push(endpoint)
    }
  }

  return series
}

export function withGramEuroPrices<T extends RawGoldPoint>(
  points: ReadonlyArray<T>,
  rates: Readonly<Record<string, number>>
): Array<T & GoldPoint> {
  const dates = Object.keys(rates).sort()
  let index = -1

  return points.map((point) => {
    while (index + 1 < dates.length && dates[index + 1] <= point.date) {
      index++
    }
    const fxDate = dates[index]
    const usdPerEur = fxDate ? rates[fxDate] : undefined
    if (!fxDate || !isFinitePositive(usdPerEur)) {
      throw new Error(`Nedostaje tečaj za ${point.date}`)
    }

    return {
      ...point,
      grams: point.ounces * GRAMS_PER_TROY_OUNCE,
      btcEur: point.btcUsd / usdPerEur,
      goldEurPerGram: point.goldUsd / usdPerEur / GRAMS_PER_TROY_OUNCE,
      usdPerEur,
      fxDate,
    }
  })
}

/**
 * Ordinary least squares in log10 space, fitted to the selected ratio key.
 */
export function fitPowerLaw<
  T extends Pick<RawGoldPoint, "h"> & Record<string, unknown>,
>(points: ReadonlyArray<T>, valueKey: keyof T | string = "ounces"): PowerLawFit {
  if (points.length < 3) {
    throw new Error("Premalo zajedničkih opažanja.")
  }

  const pairs = points.map((point) => {
    const h = point.h
    const value = Number(point[valueKey as keyof T])
    if (!(h > 0 && value > 0) || !Number.isFinite(h + value)) {
      throw new Error("Model zahtijeva pozitivne, konačne vrijednosti.")
    }
    return [Math.log10(h), Math.log10(value)] as const
  })

  const n = pairs.length
  const meanX = pairs.reduce((sum, pair) => sum + pair[0], 0) / n
  const meanY = pairs.reduce((sum, pair) => sum + pair[1], 0) / n
  const xx = pairs.reduce((sum, [x]) => sum + (x - meanX) ** 2, 0)
  if (!xx) {
    throw new Error("Model zahtijeva različite vrijednosti vremena.")
  }

  const slope =
    pairs.reduce((sum, [x, y]) => sum + (x - meanX) * (y - meanY), 0) / xx
  const intercept = meanY - slope * meanX
  const residual = pairs.reduce(
    (sum, [x, y]) => sum + (y - intercept - slope * x) ** 2,
    0
  )
  const total = pairs.reduce((sum, [, y]) => sum + (y - meanY) ** 2, 0)

  return {
    slope,
    intercept,
    rSquared: total > 0 ? 1 - residual / total : 1,
    n,
  }
}

export function modelPrice(
  h: number,
  fit: Pick<PowerLawFit, "intercept" | "slope">
): number {
  return h > 0 ? 10 ** (fit.intercept + fit.slope * Math.log10(h)) : 0
}

export function validatePoints<T extends RawGoldPoint>(
  points: ReadonlyArray<T>
): T[] {
  if (!Array.isArray(points) || points.length < 3) {
    throw new Error("Nedostaju podaci za graf.")
  }

  let previousDate = ""
  let previousH = 0

  for (const point of points) {
    if (
      !isRecord(point) ||
      typeof point.date !== "string" ||
      !ISO_DATE_RE.test(point.date) ||
      point.date <= previousDate ||
      !isFinitePositive(point.h) ||
      !isFinitePositive(point.btcUsd) ||
      !isFinitePositive(point.goldUsd) ||
      !isFinitePositive(point.ounces) ||
      point.h <= previousH ||
      Math.abs(point.ounces - point.btcUsd / point.goldUsd) > 1e-8
    ) {
      throw new Error("Povijesni podaci nisu ispravno upareni.")
    }
    previousDate = point.date
    previousH = point.h
  }

  return [...points]
}

function hasCompleteEuroGoldFields(point: unknown): point is GoldPoint {
  if (!isRecord(point)) return false
  return (
    isFinitePositive(point.grams) &&
    isFinitePositive(point.btcEur) &&
    isFinitePositive(point.goldEurPerGram) &&
    isFinitePositive(point.usdPerEur) &&
    typeof point.fxDate === "string" &&
    ISO_DATE_RE.test(point.fxDate) &&
    typeof point.date === "string" &&
    point.fxDate <= point.date &&
    typeof point.goldDate === "string" &&
    ISO_DATE_RE.test(point.goldDate) &&
    point.goldDate <= point.date &&
    Number.isFinite(Date.parse(point.goldDate)) &&
    Date.parse(point.date) - Date.parse(point.goldDate) <= 7 * DAY_MS
  )
}

export function normalizeGoldDataset(
  incoming: unknown,
  fallbackRates?: Readonly<Record<string, number>>
): GoldDataset {
  if (!isRecord(incoming) || !Array.isArray(incoming.points)) {
    throw new Error("Nedostaju podaci za graf.")
  }

  const rawValidated = validatePoints(incoming.points as RawGoldPoint[])
  const points: GoldPoint[] = rawValidated.every(hasCompleteEuroGoldFields)
    ? rawValidated
    : fallbackRates
      ? withGramEuroPrices(rawValidated, fallbackRates)
      : (() => {
          throw new Error("Podaci o cijenama i tečajevima nisu potpuni.")
        })()

  if (!points.every(hasCompleteEuroGoldFields)) {
    throw new Error("Podaci o cijenama i tečajevima nisu potpuni.")
  }

  if (
    !Array.isArray(incoming.yearMarks) ||
    incoming.yearMarks.some(
      (mark) =>
        !Array.isArray(mark) ||
        mark.length !== 2 ||
        !Number.isFinite(mark[0]) ||
        !Number.isFinite(mark[1])
    )
  ) {
    throw new Error("Nedostaju godišnje oznake modela.")
  }

  return {
    version: typeof incoming.version === "number" ? incoming.version : 3,
    capturedAt:
      typeof incoming.capturedAt === "string" ? incoming.capturedAt : "",
    points,
    yearMarks: incoming.yearMarks as [number, number][],
    sources: isRecord(incoming.sources) ? incoming.sources : undefined,
    update: isRecord(incoming.update)
      ? (incoming.update as GoldUpdate)
      : undefined,
  }
}

export function btcToGoldGrams(
  btc: number,
  gramsPerBtc: number
): number | null {
  if (
    !Number.isFinite(btc) ||
    btc < 0 ||
    !Number.isFinite(gramsPerBtc) ||
    gramsPerBtc <= 0
  ) {
    return null
  }
  return btc * gramsPerBtc
}

export function goldGramsToBtc(
  goldGrams: number,
  gramsPerBtc: number
): number | null {
  if (
    !Number.isFinite(goldGrams) ||
    goldGrams < 0 ||
    !Number.isFinite(gramsPerBtc) ||
    gramsPerBtc <= 0
  ) {
    return null
  }
  return goldGrams / gramsPerBtc
}

export function goldGramsToSats(
  goldGrams: number,
  gramsPerBtc: number
): number | null {
  const btc = goldGramsToBtc(goldGrams, gramsPerBtc)
  return btc === null ? null : btc * SATS_PER_BTC
}

export function satsToGoldGrams(
  sats: number,
  gramsPerBtc: number
): number | null {
  if (!Number.isFinite(sats) || sats < 0) return null
  return btcToGoldGrams(sats / SATS_PER_BTC, gramsPerBtc)
}

export function projectYearMarks(
  yearMarks: ReadonlyArray<readonly [number, number]>,
  lastPoint: Pick<RawGoldPoint, "date" | "h">,
  endH = MAX_GOLD_MODEL_H
): GoldChartYearTick[] {
  const marks: GoldChartYearTick[] = yearMarks.map(([year, h]) => ({
    year,
    h,
  }))
  const lastYear = Number(lastPoint.date.slice(0, 4))
  const lastMs = Date.parse(`${lastPoint.date}T00:00:00Z`)

  for (let year = lastYear + 1; year <= 2065; year++) {
    const h = lastPoint.h + (Date.UTC(year, 0, 1) - lastMs) / MS_PER_H
    if (h > endH) break
    marks.push({ year, h })
  }

  return marks
}

export function prepareGoldChartData(
  points: ReadonlyArray<GoldPoint>,
  fit: PowerLawFit,
  yearMarks: ReadonlyArray<readonly [number, number]>,
  perspective: GoldChartPerspective,
  endH = MAX_GOLD_MODEL_H
): GoldChartPreparedData {
  if (points.length === 0) {
    throw new Error("Nedostaju podaci za graf.")
  }

  const inverse = perspective === "gold-in-btc"
  const transform = (gramsValue: number) =>
    inverse ? 1 / gramsValue : gramsValue

  const firstH = points[0].h
  const lastPoint = points[points.length - 1]
  const rawSeries = dailyModelSeries(points, endH)

  const historical: GoldChartSamplePoint[] = points.map((point) => {
    const value = transform(point.grams)
    const modelVal = transform(modelPrice(point.h, fit))
    return {
      date: point.date,
      h: point.h,
      value,
      logValue: Math.log10(value),
      modelValue: modelVal,
      modelLogValue: Math.log10(modelVal),
      btcEur: point.btcEur,
      goldEurPerGram: point.goldEurPerGram,
      goldDate: point.goldDate,
      fxDate: point.fxDate,
    }
  })

  const model: GoldChartModelPoint[] = rawSeries.map((entry) => {
    const value = transform(modelPrice(entry.h, fit))
    return {
      date: entry.date,
      h: entry.h,
      value,
      logValue: Math.log10(value),
      projected: entry.projected,
    }
  })

  const allValues = [
    ...historical.map((point) => point.value),
    model[0].value,
    model[model.length - 1].value,
  ]
  const minValue = Math.min(...allValues) * 0.75
  const maxValue = Math.max(...allValues) * 1.09
  const minLogY = Math.log10(minValue)
  const maxLogY = Math.log10(maxValue)

  const logTicks: GoldChartLogTick[] = []
  for (
    let exponent = Math.ceil(minLogY);
    exponent <= Math.floor(maxLogY);
    exponent++
  ) {
    logTicks.push({
      exponent,
      value: 10 ** exponent,
      logValue: exponent,
    })
  }

  const halvingMarks: number[] = []
  for (let h = 1; h <= Math.floor(endH); h++) {
    halvingMarks.push(h)
  }

  const yearTicks = projectYearMarks(yearMarks, lastPoint, endH).filter(
    (tick) => tick.h >= firstH && tick.h <= endH
  )

  return {
    perspective,
    unitLabel: inverse ? "BTC / g zlata" : "g zlata / BTC",
    seriesLabel: inverse ? "Zlato / BTC" : "BTC / zlato",
    minH: firstH,
    maxH: endH,
    minLogY,
    maxLogY,
    logTicks,
    yearTicks,
    halvingMarks,
    historical,
    model,
  }
}

export function findNearestByH<T extends { h: number }>(
  series: ReadonlyArray<T>,
  targetH: number
): T | null {
  if (series.length === 0 || !Number.isFinite(targetH)) return null
  if (targetH <= series[0].h) return series[0]
  const last = series[series.length - 1]
  if (targetH >= last.h) return last

  let low = 0
  let high = series.length - 1

  while (low < high) {
    const mid = (low + high) >> 1
    if (series[mid].h < targetH) {
      low = mid + 1
    } else {
      high = mid
    }
  }

  if (low === 0) return series[0]
  const prev = series[low - 1]
  const curr = series[low]
  return Math.abs(targetH - prev.h) <= Math.abs(curr.h - targetH)
    ? prev
    : curr
}
