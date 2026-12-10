/// <reference types="node" />

import fs from "node:fs"
import { equal, ok } from "node:assert/strict"
import { test } from "node:test"

import {
  createBitcoinWaveDateMapper,
  isBitcoinWaveDataset,
} from "./bitcoinWaveCalculator.ts"
import { summarizePl0History } from "./pl0History.ts"
import {
  PARAMETERS,
  computeCustomPowerLawR2,
  customBandAndWave,
  customPowerLawPrice,
  downsamplePoints,
  extractHistoricalPoints,
  powerLawMedianPrice,
  powerLawPrice,
  simulateDailyReading,
  wavePrice,
  type HistoricalPoint,
} from "./trendTutorialMath.ts"

test("customPowerLawPrice podudara se sa službenim PL0 modelom", () => {
  for (const h of [0.5, 1, 2.5, 4, 5.5, 8]) {
    const custom = customPowerLawPrice(
      h,
      PARAMETERS.powerLaw.interceptLog10,
      PARAMETERS.powerLaw.slope
    )
    const official = powerLawPrice(h, 0)
    ok(
      Math.abs(custom - official) < 1e-9,
      `Očekivano ${official}, dobiveno ${custom} pri H=${h}`
    )
  }
  equal(customPowerLawPrice(0, 1.47, 5.38), 0)
})

test("computeCustomPowerLawR2 vraća 1 za točne sintetičke točke i nižu vrijednost za pomaknut pravac", () => {
  const exactPoints = [0.5, 1, 2, 3, 4, 5].map((h) => {
    const logH = Math.log10(h)
    const logPrice = 1.47 + 5.38 * logH
    return { logH, logPrice }
  })

  const exactR2 = computeCustomPowerLawR2(exactPoints, 1.47, 5.38)
  ok(exactR2 !== null && Math.abs(exactR2 - 1) < 1e-12)

  const shiftedR2 = computeCustomPowerLawR2(exactPoints, 1.8, 4.5)
  ok(shiftedR2 !== null && shiftedR2 < 0.99)

  const noisyPoints = exactPoints.map((p, idx) => ({
    logH: p.logH,
    logPrice: p.logPrice + (idx % 2 === 0 ? 0.12 : -0.11),
  }))
  const noisyR2 = computeCustomPowerLawR2(noisyPoints, 1.47, 5.38)
  ok(noisyR2 !== null && noisyR2 > 0.95 && noisyR2 < 1)
})

test("downsamplePoints čuva prvu i zadnju točku te ostaje unutar zadanog ograničenja", () => {
  const raw = Array.from({ length: 1200 }, (_, i) => ({
    h: 0.1 + i * 0.004,
    price: 10 * (1 + Math.sin(i / 17) * 0.4 + i / 20),
  }))

  const sampled = downsamplePoints(raw, 180)
  ok(sampled.length <= 180)
  ok(sampled.length >= 20)
  equal(sampled[0], raw[0])
  equal(sampled.at(-1), raw.at(-1))

  for (let i = 1; i < sampled.length; i++) {
    ok(sampled[i].h >= sampled[i - 1].h)
  }
})

test("customBandAndWave poklapa se sa službenim wavePrice i powerLawPrice uz zadane parametre", () => {
  const defaults = {
    interceptLog10: PARAMETERS.powerLaw.interceptLog10,
    slope: PARAMETERS.powerLaw.slope,
    decayBase: PARAMETERS.wave.decayBase,
    delayH: PARAMETERS.wave.settledDelayH,
    useEarlyDelayCurve: true,
  }

  for (const h of [0.8, 2.1, 3.28, 4.2, 5.1]) {
    const res = customBandAndWave(h, defaults)
    ok(Math.abs(res.pl0 - powerLawPrice(h, 0)) < 1e-8)
    ok(Math.abs(res.pl3 - powerLawPrice(h, 3)) < 1e-8)
    ok(Math.abs(res.plMinus3 - powerLawPrice(h, -3)) < 1e-8)
    ok(Math.abs(res.w0 - wavePrice(h, 0)) < 1e-8)
    ok(Math.abs(res.w2 - wavePrice(h, 2)) < 1e-8)
    ok(Math.abs(res.wMinus2 - wavePrice(h, -2)) < 1e-8)
  }
})

test("simulateDailyReading vraća omjer 1× i nulti vremenski pomak kad je cijena jednaka PL0", () => {
  const modelDates = Array.from({ length: 4800 }, (_, i) => {
    const days = Math.round(i * 0.0025 * 1440)
    return new Date(Date.UTC(2009, 0, 3 + days)).toISOString().slice(0, 10)
  })
  const mapper = createBitcoinWaveDateMapper(modelDates)
  const block = 840_000
  const h = block / 210_000
  const date = mapper.dateForH(h)
  const pl0 = powerLawMedianPrice(h)

  const points: HistoricalPoint[] = [0.5, 1, 1.5, 2, 2.5, 3, 3.5].map((ptH) => {
    const price = powerLawMedianPrice(ptH) * (ptH === 2 ? 2.5 : 0.7)
    return {
      h: ptH,
      price,
      logH: Math.log10(ptH),
      logPrice: Math.log10(price),
    }
  })

  const reading = simulateDailyReading({
    price: pl0,
    block,
    date,
    mapper,
    points,
  })

  ok(Math.abs(reading.ratioPl0 - 1) < 1e-9)
  ok(reading.daysDelta !== null && Math.abs(reading.daysDelta) <= 1)
  equal(reading.horizons.length, 4)
  ok(reading.pl0LowerShare !== null && reading.pl0LowerShare > 0.5)
})

test("extractHistoricalPoints + computeCustomPowerLawR2 poklapaju se sa summarizePl0History uz live rep cijena", () => {
  const datasetRaw: unknown = JSON.parse(
    fs.readFileSync(
      new URL(
        "../../public/dugorocni-trend/graf/bitcoin-wave-daily-v2.json",
        import.meta.url
      ),
      "utf8"
    )
  )
  ok(isBitcoinWaveDataset(datasetRaw))
  const mapper = createBitcoinWaveDateMapper(datasetRaw.modelDates)
  const closes = [
    { closedAt: "2026-07-15T00:00:00.000Z", usd: 63500 },
    { closedAt: "2026-07-16T00:00:00.000Z", usd: 64100 },
    { closedAt: "2026-07-17T00:00:00.000Z", usd: 62800 },
  ]
  const live = { day: "2026-07-18", h: 4.5646, usd: 65000 }

  const points = extractHistoricalPoints(datasetRaw, mapper, closes, live)
  const r2Tutorial = computeCustomPowerLawR2(
    points,
    PARAMETERS.powerLaw.interceptLog10,
    PARAMETERS.powerLaw.slope
  )
  const summary = summarizePl0History(datasetRaw, mapper, closes, live)

  ok(summary !== null)
  equal(points.length, summary.count)
  ok(r2Tutorial !== null && summary.rSquared !== null)
  ok(Math.abs(r2Tutorial - summary.rSquared) < 1e-12)
})
