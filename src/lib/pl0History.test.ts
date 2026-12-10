/// <reference types="node" />

import { deepStrictEqual, equal, ok } from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"

import {
  POWER_LAW_LEVELS,
  WAVE_BANDS,
  powerLawPrice,
  wavePrice,
} from "../../public/dugorocni-trend/graf/model.mjs"
import {
  POWER_LAW_MIN_LEVEL,
  createBitcoinWaveDateMapper,
  powerLawBandPrice,
  powerLawZone,
  type BitcoinWaveDataset,
} from "./bitcoinWaveCalculator.ts"
import { modelLines, summarizePl0History } from "./pl0History.ts"

const dataset: BitcoinWaveDataset = JSON.parse(
  readFileSync(
    new URL(
      "../../public/dugorocni-trend/graf/bitcoin-wave-daily-v2.json",
      import.meta.url
    ),
    "utf8"
  )
)

test("model uključuje PL-4 i PL-5 simetrično s PL4 i PL5 te W2, W0 i W-2", () => {
  deepStrictEqual([...POWER_LAW_LEVELS], [5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5])
  deepStrictEqual([...WAVE_BANDS], [2, 0, -2])

  const names = modelLines.map((line) => line.name)
  ok(names.includes("PL-4"))
  ok(names.includes("PL-5"))
  ok(names.includes("W2"))
  ok(names.includes("W0"))
  ok(names.includes("W-2"))

  for (const h of [1, 2.5, 4, 8]) {
    const pl0 = powerLawPrice(h, 0)
    const upper4 = powerLawPrice(h, 4) / pl0
    const lower4 = pl0 / powerLawPrice(h, -4)
    const upper5 = powerLawPrice(h, 5) / pl0
    const lower5 = pl0 / powerLawPrice(h, -5)

    ok(Math.abs(upper4 - lower4) / upper4 < 1e-12)
    ok(Math.abs(upper5 - lower5) / upper5 < 1e-12)
  }

  for (const h of [1.75, 2.75, 3.775, 4.775, 5.775]) {
    const w0 = wavePrice(h, 0)
    const upperW = wavePrice(h, 2) / w0
    const lowerW = w0 / wavePrice(h, -2)

    ok(Math.abs(upperW - lowerW) / upperW < 1e-12)
  }
})

test("summarizePl0History računa R² za PL-4, PL-5, W2, W0 i W-2", () => {
  const mapper = createBitcoinWaveDateMapper(dataset.modelDates)
  const summary = summarizePl0History(dataset, mapper, [], null)
  ok(summary !== null)

  for (const name of ["PL5", "PL4", "PL0", "PL-4", "PL-5", "W2", "W0", "W-2"]) {
    const value = summary.fits[name]
    ok(typeof value === "number" && Number.isFinite(value), `${name} R²`)
    ok(value > 0.7 && value < 1, `${name} R² u očekivanom rasponu: ${value}`)
  }

  equal(summary.waveRSquared, summary.fits.W0)
})

test("POWER_LAW_MIN_LEVEL spušta zone i donju granicu na PL−5", () => {
  equal(POWER_LAW_MIN_LEVEL, -5)

  const h = 4
  const betweenMinus4AndMinus3 =
    (powerLawBandPrice(h, -4) + powerLawBandPrice(h, -3)) / 2
  const betweenMinus5AndMinus4 =
    (powerLawBandPrice(h, -5) + powerLawBandPrice(h, -4)) / 2
  const belowMinus5 = powerLawBandPrice(h, -5) * 0.9

  deepStrictEqual(powerLawZone(h, betweenMinus4AndMinus3), {
    key: "between:-4:-3",
    kind: "between",
    lowerLevel: -4,
    upperLevel: -3,
  })
  deepStrictEqual(powerLawZone(h, betweenMinus5AndMinus4), {
    key: "between:-5:-4",
    kind: "between",
    lowerLevel: -5,
    upperLevel: -4,
  })
  deepStrictEqual(powerLawZone(h, belowMinus5), {
    key: "below:-5",
    kind: "below",
    lowerLevel: null,
    upperLevel: -5,
  })
})
