import {
  PARAMETERS,
  dailyPriceTail,
  powerLawPrice,
  priceToRoot,
  rootToPrice,
  waveDelay,
  wavePrice,
} from "../../public/dugorocni-trend/graf/model.mjs"
import type { DailyClose, LivePricePoint } from "./pl0History.ts"
import {
  BLOCKS_PER_HALVING,
  MAX_H_VALUE,
  addUtcCalendarYears,
  blockForH,
  blockReward,
  compoundAnnualGrowthRate,
  hClockTime,
  hForBlock,
  powerLawBandPrice,
  powerLawEquivalentH,
  powerLawMedianPrice,
  powerLawZone,
  type BitcoinWaveDataset,
  type BitcoinWaveDateMapper,
  type PowerLawZone,
} from "./bitcoinWaveCalculator.ts"

export {
  BLOCKS_PER_HALVING,
  MAX_H_VALUE,
  PARAMETERS,
  blockForH,
  blockReward,
  hClockTime,
  hForBlock,
  powerLawBandPrice,
  powerLawMedianPrice,
  powerLawPrice,
  priceToRoot,
  rootToPrice,
  waveDelay,
  wavePrice,
}

export const FALLBACK_ANCHOR = Object.freeze({
  block: 940_000,
  date: "2026-12-09",
  priceUsd: 95_000,
})

const ROOT_EXPONENT = PARAMETERS.rootExponent
const MILLISECONDS_PER_DAY = 86_400_000

export type HistoricalPoint = {
  h: number
  price: number
  logH: number
  logPrice: number
  day?: string
}

export type CustomModelParams = {
  interceptLog10: number
  slope: number
  decayBase: number
  delayH: number
  useEarlyDelayCurve: boolean
}

export type DailyHorizonSummary = {
  years: number
  label: string
  targetDate: string | null
  targetPl0: number | null
  pl0Cagr: number | null
  marketToPl0Cagr: number | null
}

export type DailyReadingSummary = {
  h: number
  pl0: number
  w0: number
  ratioPl0: number
  ratioW0: number
  pl0LowerShare: number | null
  w0LowerShare: number | null
  zone: PowerLawZone | null
  sameOrLowerZoneShare: number | null
  equivalentDate: string | null
  daysDelta: number | null
  horizons: DailyHorizonSummary[]
}

export function extractHistoricalPoints(
  dataset: BitcoinWaveDataset,
  mapper?: BitcoinWaveDateMapper | null,
  closes: DailyClose[] = [],
  live: LivePricePoint | null = null
): HistoricalPoint[] {
  const days = new Map<string, { h: number; price: number; day?: string }>()
  let fallbackIdx = 0
  for (const [h, usd, root, day] of dataset.observations) {
    const price = day ? usd : root ** ROOT_EXPONENT
    if (
      Number.isFinite(h) &&
      Number.isFinite(price) &&
      h > 0 &&
      price > 0
    ) {
      const resolvedDay = day ?? mapper?.dateForH(h)
      const key =
        resolvedDay ?? `row-${String(fallbackIdx++).padStart(6, "0")}`
      days.set(key, { h, price, day: resolvedDay })
    }
  }

  if (closes.length > 0 || live) {
    for (const [h, usd, , day] of dailyPriceTail(dataset, closes, live)) {
      if (Number.isFinite(h) && Number.isFinite(usd) && h > 0 && usd > 0) {
        days.set(day, { h, price: usd, day })
      }
    }
  }

  return [...days.entries()]
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([, entry]) => ({
      h: entry.h,
      price: entry.price,
      logH: Math.log10(entry.h),
      logPrice: Math.log10(entry.price),
      day: entry.day,
    }))
}

export function downsamplePoints<T extends { h: number; price: number }>(
  points: readonly T[],
  maxCount = 260
): T[] {
  if (points.length <= maxCount || maxCount < 4) {
    return [...points]
  }

  const first = points[0]
  const last = points[points.length - 1]
  const minH = first.h
  const maxH = last.h
  const span = maxH - minH
  if (span <= 0) {
    return points.slice(0, maxCount)
  }

  const bucketCount = Math.max(2, Math.floor((maxCount - 2) / 2))
  const buckets: { min: T; max: T }[] = new Array(bucketCount)

  for (let i = 1; i < points.length - 1; i++) {
    const point = points[i]
    const rawBucket = Math.floor(((point.h - minH) / span) * bucketCount)
    const idx = Math.min(bucketCount - 1, Math.max(0, rawBucket))
    const current = buckets[idx]
    if (!current) {
      buckets[idx] = { min: point, max: point }
    } else {
      if (point.price < current.min.price) current.min = point
      if (point.price > current.max.price) current.max = point
    }
  }

  const result: T[] = [first]
  for (const bucket of buckets) {
    if (!bucket) continue
    if (bucket.min === bucket.max) {
      result.push(bucket.min)
    } else if (bucket.min.h <= bucket.max.h) {
      result.push(bucket.min, bucket.max)
    } else {
      result.push(bucket.max, bucket.min)
    }
  }
  result.push(last)
  return result
}

export function customPowerLawPrice(
  h: number,
  interceptLog10: number,
  slope: number
): number {
  if (!Number.isFinite(h) || h <= 0) return 0
  return 10 ** (interceptLog10 + slope * Math.log10(h))
}

export function computeCustomPowerLawR2(
  points: readonly { logH: number; logPrice: number }[],
  interceptLog10: number,
  slope: number
): number | null {
  if (points.length < 2) return null

  let mean = 0
  let sst = 0
  let sse = 0
  let count = 0

  for (const point of points) {
    const actual = point.logPrice
    const delta = actual - mean
    mean += delta / ++count
    sst += delta * (actual - mean)

    const predicted = interceptLog10 + slope * point.logH
    const error = actual - predicted
    sse += error * error
  }

  if (sst <= 0) return null
  return 1 - sse / sst
}

export function customBandAndWave(h: number, params: CustomModelParams) {
  if (!Number.isFinite(h) || h <= 0) {
    return {
      pl0: 0,
      pl3: 0,
      plMinus3: 0,
      w0: 0,
      w2: 0,
      wMinus2: 0,
      amplitude: 0,
      signal: 0,
      delay: params.delayH,
    }
  }

  const base = params.interceptLog10 + params.slope * Math.log10(h)
  const amplitude = params.decayBase ** (h + 1)

  let delay = params.delayH
  if (params.useEarlyDelayCurve && h < PARAMETERS.wave.delayThresholdH) {
    const decay =
      PARAMETERS.wave.delayExponentBase **
      (h + PARAMETERS.wave.delayExponentOffsetH)
    const oscillation =
      PARAMETERS.wave.delayCosineOffset +
      Math.cos(
        PARAMETERS.wave.delayCosineFrequency *
          (h + PARAMETERS.wave.delayCosinePhaseH)
      )
    delay = params.delayH + decay * oscillation
  }

  const signal = Math.sin(2 * Math.PI * (h - delay))
  const bandOffset = PARAMETERS.wave.bandOffset

  return {
    pl0: 10 ** base,
    pl3: 10 ** (base + amplitude),
    plMinus3: 10 ** (base - amplitude),
    w0: 10 ** (base + amplitude * signal),
    w2: 10 ** (base + amplitude * (signal + bandOffset)),
    wMinus2: 10 ** (base + amplitude * (signal - bandOffset)),
    amplitude,
    signal,
    delay,
  }
}

const HORIZONS = [
  { years: 1, label: "1 godina" },
  { years: 5, label: "5 godina" },
  { years: 10, label: "10 godina" },
  { years: 30, label: "30 godina" },
] as const

export function simulateDailyReading({
  price,
  block,
  date,
  mapper,
  points,
}: {
  price: number
  block: number
  date: string
  mapper: BitcoinWaveDateMapper | null
  points: readonly HistoricalPoint[]
}): DailyReadingSummary {
  const h = hForBlock(block)
  const pl0 = powerLawMedianPrice(h)
  const w0 = wavePrice(h, 0)
  const ratioPl0 = pl0 > 0 ? price / pl0 : 1
  const ratioW0 = w0 > 0 ? price / w0 : 1
  const zone = powerLawZone(h, price)

  let pl0Lower = 0
  let w0Lower = 0
  let sameOrLowerZone = 0
  let total = 0

  for (const point of points) {
    if (point.h >= h) break
    const pPl0 = powerLawMedianPrice(point.h)
    const pW0 = wavePrice(point.h, 0)
    if (pPl0 <= 0 || pW0 <= 0) continue

    total++
    if (point.price / pPl0 < ratioPl0) pl0Lower++
    if (point.price / pW0 < ratioW0) w0Lower++

    if (zone) {
      const pointZone = powerLawZone(point.h, point.price)
      if (pointZone) {
        if (zone.kind === "below" && pointZone.kind === "below") {
          sameOrLowerZone++
        } else if (zone.kind === "above") {
          sameOrLowerZone++
        } else if (zone.kind === "between") {
          const upper = zone.upperLevel ?? 0
          if (
            pointZone.kind === "below" ||
            (pointZone.kind === "between" &&
              (pointZone.upperLevel ?? 0) <= upper)
          ) {
            sameOrLowerZone++
          }
        }
      }
    }
  }

  const equivalentH = powerLawEquivalentH(price)
  const equivalentDate =
    mapper &&
    equivalentH !== null &&
    equivalentH >= 0 &&
    equivalentH <= MAX_H_VALUE
      ? mapper.dateForH(equivalentH)
      : null

  let daysDelta: number | null = null
  if (equivalentDate) {
    const eqTs = Date.parse(`${equivalentDate}T00:00:00Z`)
    const curTs = Date.parse(`${date}T00:00:00Z`)
    if (Number.isFinite(eqTs) && Number.isFinite(curTs)) {
      daysDelta = Math.round((eqTs - curTs) / MILLISECONDS_PER_DAY)
    }
  }

  const baseH = mapper ? mapper.hForDate(date) : h
  const basePl0 = powerLawMedianPrice(baseH)

  const horizons: DailyHorizonSummary[] = HORIZONS.map(({ years, label }) => {
    const targetDate = addUtcCalendarYears(date, years)
    if (!targetDate) {
      return {
        years,
        label,
        targetDate: null,
        targetPl0: null,
        pl0Cagr: null,
        marketToPl0Cagr: null,
      }
    }

    const targetH = mapper
      ? targetDate <= mapper.maxDate
        ? mapper.hForDate(targetDate)
        : null
      : baseH + (years * 365.25) / 1440

    if (targetH === null) {
      return {
        years,
        label,
        targetDate,
        targetPl0: null,
        pl0Cagr: null,
        marketToPl0Cagr: null,
      }
    }

    const targetPl0 = powerLawMedianPrice(targetH)
    return {
      years,
      label,
      targetDate,
      targetPl0,
      pl0Cagr: compoundAnnualGrowthRate(basePl0, targetPl0, years),
      marketToPl0Cagr: compoundAnnualGrowthRate(price, targetPl0, years),
    }
  })

  return {
    h,
    pl0,
    w0,
    ratioPl0,
    ratioW0,
    pl0LowerShare: total > 0 ? pl0Lower / total : null,
    w0LowerShare: total > 0 ? w0Lower / total : null,
    zone,
    sameOrLowerZoneShare: total > 0 && zone ? sameOrLowerZone / total : null,
    equivalentDate,
    daysDelta,
    horizons,
  }
}
