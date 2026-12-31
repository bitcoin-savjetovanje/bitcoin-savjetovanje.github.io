export const ROOT_EXPONENT = 5.4
export const PL0_INTERCEPT_LOG10 = 1.47
export const PL0_SLOPE = 5.38
export const BLOCKS_PER_H = 210_000
export const GRAMS_PER_TROY_OUNCE = 31.1034768
export const BITS_PER_BTC = 1_000_000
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

export type Pl0GoldEvaluation = {
  interceptLog10: number
  slope: number
  rSquared: number
  fixedSlopeIntercept: number
  fixedSlopeRSquared: number
  n: number
}

export type GoldChartPerspective = "btc-in-gold" | "gold-in-btc"
export type GoldChartRangeMode = "history" | "recent" | "h12"

export type GoldChartSamplePoint = {
  date: string
  h: number
  value: number
  logValue: number
  modelValue: number
  modelLogValue: number
  pl0Usd: number
  btcUsd: number
  goldUsd: number
  btcEur: number
  goldEurPerGram: number
  goldDate: string
  fxDate: string
  deviationRatio: number
}

export type GoldChartProjectedPoint = {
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
  rangeMode: GoldChartRangeMode
  unitLabel: string
  seriesLabel: string
  minH: number
  maxH: number
  lastHistoricalH: number
  minLogY: number
  maxLogY: number
  logTicks: GoldChartLogTick[]
  yearTicks: GoldChartYearTick[]
  halvingMarks: number[]
  historical: GoldChartSamplePoint[]
  projectedFlatGold: GoldChartProjectedPoint[]
  fixedSlopeSeries: GoldChartProjectedPoint[]
}

function isFinitePositive(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

export function pl0UsdPrice(h: number): number {
  return h > 0 && Number.isFinite(h)
    ? 10 ** (PL0_INTERCEPT_LOG10 + PL0_SLOPE * Math.log10(h))
    : 0
}

export function pl0GramsAtGold(h: number, goldUsdPerOz: number): number {
  if (!isFinitePositive(h) || !isFinitePositive(goldUsdPerOz)) return 0
  return (pl0UsdPrice(h) / goldUsdPerOz) * GRAMS_PER_TROY_OUNCE
}

export function fixedSlopeModelPrice(
  h: number,
  fixedSlopeIntercept: number
): number {
  return h > 0 && Number.isFinite(h) && Number.isFinite(fixedSlopeIntercept)
    ? 10 ** (fixedSlopeIntercept + PL0_SLOPE * Math.log10(h))
    : 0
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
 * Evaluates the fixed USD PL0 formula (10^1.47 * H^5.38) divided by each day's
 * observed gold price in USD/g, in log10 space across the full historical sample.
 */
export function evaluatePl0GoldModel(
  points: ReadonlyArray<Pick<GoldPoint, "h" | "goldUsd" | "grams">>
): Pl0GoldEvaluation {
  if (points.length < 3) {
    throw new Error("Premalo zajedničkih opažanja.")
  }

  const n = points.length
  const xs = new Float64Array(n)
  const ys = new Float64Array(n)
  const preds = new Float64Array(n)
  let sumX = 0
  let sumY = 0

  for (let i = 0; i < n; i++) {
    const point = points[i]
    const predGrams = pl0GramsAtGold(point.h, point.goldUsd)
    if (
      !isFinitePositive(point.h) ||
      !isFinitePositive(point.grams) ||
      !isFinitePositive(predGrams)
    ) {
      throw new Error("Model zahtijeva pozitivne, konačne vrijednosti.")
    }
    xs[i] = Math.log10(point.h)
    ys[i] = Math.log10(point.grams)
    preds[i] = Math.log10(predGrams)
    sumX += xs[i]
    sumY += ys[i]
  }

  const meanX = sumX / n
  const meanY = sumY / n
  const fixedSlopeIntercept = meanY - PL0_SLOPE * meanX

  let total = 0
  let residual = 0
  let fixedSlopeResidual = 0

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
    version: typeof incoming.version === "number" ? incoming.version : 4,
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

export function goldGramsToBits(
  goldGrams: number,
  gramsPerBtc: number
): number | null {
  const btc = goldGramsToBtc(goldGrams, gramsPerBtc)
  return btc === null ? null : btc * BITS_PER_BTC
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
  evaluation: Pl0GoldEvaluation,
  yearMarks: ReadonlyArray<readonly [number, number]>,
  perspective: GoldChartPerspective,
  options: {
    rangeMode?: GoldChartRangeMode
    showFlatGoldProjection?: boolean
    showFixedSlope538?: boolean
    endH?: number
  } = {}
): GoldChartPreparedData {
  if (points.length === 0) {
    throw new Error("Nedostaju podaci za graf.")
  }

  const rangeMode = options.rangeMode ?? "history"
  const endH = options.endH ?? MAX_GOLD_MODEL_H
  const inverse = perspective === "gold-in-btc"
  const transform = (gramsValue: number) =>
    inverse ? 1 / gramsValue : gramsValue

  const firstH = points[0].h
  const lastPoint = points[points.length - 1]

  const minH =
    rangeMode === "recent"
      ? (points.find((p) => p.date >= "2020-01-01")?.h ?? firstH)
      : firstH
  const maxH = rangeMode === "h12" ? endH : lastPoint.h + 0.08

  const historical: GoldChartSamplePoint[] = points.map((point) => {
    const pl0U = pl0UsdPrice(point.h)
    const modelGrams = pl0GramsAtGold(point.h, point.goldUsd)
    const value = transform(point.grams)
    const modelVal = transform(modelGrams)
    return {
      date: point.date,
      h: point.h,
      value,
      logValue: Math.log10(value),
      modelValue: modelVal,
      modelLogValue: Math.log10(modelVal),
      pl0Usd: pl0U,
      btcUsd: point.btcUsd,
      goldUsd: point.goldUsd,
      btcEur: point.btcEur,
      goldEurPerGram: point.goldEurPerGram,
      goldDate: point.goldDate,
      fxDate: point.fxDate,
      deviationRatio: point.grams / modelGrams,
    }
  })

  const rawSeries = dailyModelSeries(points, endH)
  const projectedFlatGold: GoldChartProjectedPoint[] = rawSeries
    .filter((entry) => entry.h >= lastPoint.h)
    .map((entry) => {
      const value = transform(pl0GramsAtGold(entry.h, lastPoint.goldUsd))
      return {
        date: entry.date,
        h: entry.h,
        value,
        logValue: Math.log10(value),
        projected: entry.projected,
      }
    })

  const fixedSlopeSeries: GoldChartProjectedPoint[] = rawSeries
    .filter((entry) => rangeMode === "h12" || !entry.projected)
    .map((entry) => {
      const value = transform(
        fixedSlopeModelPrice(entry.h, evaluation.fixedSlopeIntercept)
      )
      return {
        date: entry.date,
        h: entry.h,
        value,
        logValue: Math.log10(value),
        projected: entry.projected,
      }
    })

  const visibleValues: number[] = []
  for (const pt of historical) {
    if (pt.h >= minH && pt.h <= maxH) {
      visibleValues.push(pt.value, pt.modelValue)
    }
  }
  if (options.showFlatGoldProjection && rangeMode === "h12") {
    for (const pt of projectedFlatGold) {
      visibleValues.push(pt.value)
    }
  }
  if (options.showFixedSlope538) {
    for (const pt of fixedSlopeSeries) {
      if (pt.h >= minH && pt.h <= maxH) visibleValues.push(pt.value)
    }
  }

  const minValue = Math.min(...visibleValues) * 0.72
  const maxValue = Math.max(...visibleValues) * 1.18
  const minLogY = Math.log10(minValue)
  const maxLogY = Math.log10(maxValue)

  const logTicks: GoldChartLogTick[] = []
  const minExp = Math.ceil(minLogY)
  const maxExp = Math.floor(maxLogY)
  for (let exponent = minExp; exponent <= maxExp; exponent++) {
    logTicks.push({
      exponent,
      value: 10 ** exponent,
      logValue: exponent,
    })
  }
  if (logTicks.length < 2) {
    // Tighter zoomed window (e.g. 2020-2026): include half-decade ticks for readability
    logTicks.length = 0
    for (
      let step = Math.ceil(minLogY * 2);
      step <= Math.floor(maxLogY * 2);
      step++
    ) {
      const exponent = step / 2
      logTicks.push({
        exponent,
        value: 10 ** exponent,
        logValue: exponent,
      })
    }
  }

  const halvingMarks: number[] = []
  for (let h = 1; h <= Math.floor(maxH); h++) {
    if (h >= minH && h <= maxH) halvingMarks.push(h)
  }

  const yearTicks = projectYearMarks(yearMarks, lastPoint, maxH).filter(
    (tick) => tick.h >= minH && tick.h <= maxH
  )

  return {
    perspective,
    rangeMode,
    unitLabel: inverse ? "BTC / g zlata" : "g zlata / BTC",
    seriesLabel: inverse ? "Zlato / BTC" : "BTC / zlato",
    minH,
    maxH,
    lastHistoricalH: lastPoint.h,
    minLogY,
    maxLogY,
    logTicks,
    yearTicks,
    halvingMarks,
    historical,
    projectedFlatGold,
    fixedSlopeSeries,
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
