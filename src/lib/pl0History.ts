import {
  dailyPriceTail,
  POWER_LAW_LEVELS,
  WAVE_BANDS,
  powerLawPrice,
  wavePrice,
} from "../../public/dugorocni-trend/graf/model.mjs"
import {
  POWER_LAW_MIN_LEVEL,
  powerLawBandPrice,
  powerLawMedianPrice,
  powerLawZone,
  type BitcoinWaveDataset,
  type BitcoinWaveDateMapper,
} from "./bitcoinWaveCalculator.ts"

const DAY_MS = 86_400_000
const ROOT_EXPONENT = 5.4

export const modelLines = [
  ...POWER_LAW_LEVELS.map((level) => ({
    name: `PL${level}`,
    family: "PL" as const,
    level,
    price: powerLawPrice,
  })),
  ...WAVE_BANDS.map((level) => ({
    name: `W${level}`,
    family: "W" as const,
    level,
    price: wavePrice,
  })),
]

export type DailyClose = { closedAt: string; usd: number }
export type LivePricePoint = { day: string; h: number; usd: number }

export type HistoryPeriod = {
  first: string
  last: string
  firstH: number
  lastH: number
  days: number
}
export type PeriodGroup =
  | "zoneLower"
  | "zoneSame"
  | "zoneHigher"
  | "ratioLower"
  | "ratioHigher"

function addPeriodDay(
  periods: HistoryPeriod[],
  day: string,
  previousDay: string,
  h: number
) {
  const last = periods.at(-1)
  if (last && last.last === previousDay) {
    last.last = day
    last.lastH = h
    last.days++
  } else {
    periods.push({ first: day, last: day, firstH: h, lastH: h, days: 1 })
  }
}

function comparisonAt(ratio: number) {
  return { ratio, count: 0, below: 0, above: 0, equal: 0 }
}

function countRatio(
  comparison: ReturnType<typeof comparisonAt>,
  ratio: number
) {
  comparison.count++
  if (ratio < comparison.ratio) comparison.below++
  else if (ratio > comparison.ratio) comparison.above++
  else comparison.equal++
}

function dayBefore(timestamp: number) {
  return new Date(timestamp - DAY_MS).toISOString().slice(0, 10)
}

export function summarizePl0History(
  dataset: BitcoinWaveDataset,
  mapper: BitcoinWaveDateMapper,
  closes: DailyClose[],
  live: LivePricePoint | null
) {
  const days = new Map<string, { h: number; usd: number }>()
  for (const [h, usd, root, day] of dataset.observations) {
    // Legacy rows stored sub-dollar prices rounded to cents.
    const price = day ? usd : root ** ROOT_EXPONENT
    if (h > 0 && Number.isFinite(price) && price > 0) {
      days.set(day ?? mapper.dateForH(h), { h, usd: price })
    }
  }

  for (const [h, usd, , day] of dailyPriceTail(dataset, closes, live)) {
    days.set(day, { h, usd })
  }

  if (days.size === 0) return null
  const comparisons =
    live && live.h > 0 && Number.isFinite(live.usd) && live.usd > 0
      ? {
          PL0: comparisonAt(live.usd / powerLawMedianPrice(live.h)),
          lowerBand: comparisonAt(
            live.usd / powerLawBandPrice(live.h, POWER_LAW_MIN_LEVEL)
          ),
          W0: comparisonAt(live.usd / wavePrice(live.h, 0)),
        }
      : null
  const currentZone = live ? powerLawZone(live.h, live.usd) : null
  let lowestPriorRatio: { day: string; ratio: number } | null = null
  const periods: Record<PeriodGroup, HistoryPeriod[]> = {
    zoneLower: [],
    zoneSame: [],
    zoneHigher: [],
    ratioLower: [],
    ratioHigher: [],
  }
  let zoneDays = 0
  let higherZoneDays = 0
  let consecutiveDays = 0
  let streakStart = ""
  let previousMatchingDay = ""
  let below = 0
  let above = 0
  let mean = 0
  let variation = 0
  const squaredErrors = new Float64Array(modelLines.length)
  let count = 0
  const observations = [...days.entries()].sort(([left], [right]) =>
    left < right ? -1 : left > right ? 1 : 0
  )
  const first = observations[0][0]
  const last = observations[observations.length - 1][0]

  for (const [day, { h, usd }] of observations) {
    const trend = powerLawMedianPrice(h)
    if (usd < trend) below++
    if (usd > trend) above++

    const previousDay = dayBefore(Date.parse(day))
    const zone = currentZone && powerLawZone(h, usd)
    if (zone && zone.key === currentZone?.key) {
      addPeriodDay(periods.zoneSame, day, previousDay, h)
      zoneDays++
      if (previousMatchingDay !== previousDay) {
        consecutiveDays = 0
        streakStart = day
      }
      consecutiveDays++
      previousMatchingDay = day
    } else if (
      zone?.lowerLevel != null &&
      currentZone?.upperLevel != null &&
      zone.lowerLevel >= currentZone.upperLevel
    ) {
      addPeriodDay(periods.zoneHigher, day, previousDay, h)
      higherZoneDays++
    } else if (zone) {
      addPeriodDay(periods.zoneLower, day, previousDay, h)
    }

    if (comparisons && live && day < live.day) {
      const ratio = usd / powerLawBandPrice(h, POWER_LAW_MIN_LEVEL)
      if (ratio < comparisons.lowerBand.ratio)
        addPeriodDay(periods.ratioLower, day, previousDay, h)
      if (ratio > comparisons.lowerBand.ratio)
        addPeriodDay(periods.ratioHigher, day, previousDay, h)
      countRatio(comparisons.lowerBand, ratio)
      if (!lowestPriorRatio || ratio < lowestPriorRatio.ratio)
        lowestPriorRatio = { day, ratio }
      countRatio(comparisons.PL0, usd / trend)
      countRatio(comparisons.W0, usd / wavePrice(h, 0))
    }

    const actual = Math.log10(usd)
    const delta = actual - mean
    mean += delta / ++count
    variation += delta * (actual - mean)
    for (const [index, line] of modelLines.entries()) {
      const expected = line.price(h, line.level)
      squaredErrors[index] += (actual - Math.log10(expected)) ** 2
    }
  }

  const fits = Object.fromEntries(
    modelLines.map((line, index) => [
      line.name,
      variation > 0 ? 1 - squaredErrors[index] / variation : null,
    ])
  )

  return {
    first,
    last,
    count,
    below,
    above,
    equal: count - below - above,
    missing: mapper.daysForDate(last) - mapper.daysForDate(first) + 1 - count,
    comparisons,
    lowestPriorRatio,
    periods,
    currentZoneHistory: currentZone
      ? {
          key: currentZone.key,
          matchingDays: zoneDays,
          higherDays: higherZoneDays,
          streak:
            previousMatchingDay === last && live?.day === last
              ? { days: consecutiveDays, start: streakStart }
              : null,
        }
      : null,
    fits,
    waveRSquared: fits.W0,
    rSquared: fits.PL0,
  }
}

export type Pl0HistorySummary = NonNullable<
  ReturnType<typeof summarizePl0History>
>
