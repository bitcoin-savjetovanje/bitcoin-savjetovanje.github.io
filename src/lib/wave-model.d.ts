declare module "*/dugorocni-trend/graf/model.mjs" {
  export const POWER_LAW_LEVELS: readonly number[]
  export const WAVE_BANDS: readonly number[]
  export const PARAMETERS: {
    blocksPerH: number
    rootExponent: number
    finalHalving: number
    powerLaw: {
      interceptLog10: number
      slope: number
    }
    wave: {
      decayBase: number
      delayThresholdH: number
      settledDelayH: number
      delayExponentBase: number
      delayExponentOffsetH: number
      delayCosineOffset: number
      delayCosineFrequency: number
      delayCosinePhaseH: number
      bandOffset: number
      minersFloor: number
    }
    series: {
      startH: number
      endH: number
      stepH: number
    }
  }
  export function dailyPriceTail(
    dataset: import("./bitcoinWaveCalculator").BitcoinWaveDataset,
    closes: { closedAt: string; usd: number }[],
    live: { day: string; h: number; usd: number } | null
  ): [number, number, number, string][]
  export function priceToRoot(priceUsd: number): number
  export function rootToPrice(rootPrice: number): number
  export function powerLawPrice(h: number, level: number): number
  export function wavePrice(h: number, band: number): number
  export function waveDelay(h: number): number
}
