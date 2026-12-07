declare module "*/dugorocni-trend/graf/model.mjs" {
  export const POWER_LAW_LEVELS: readonly number[]
  export const WAVE_BANDS: readonly number[]
  export const PARAMETERS: {
    blocksPerH: number
    wave: { decayBase: number }
  }
  export function dailyPriceTail(
    dataset: import("./bitcoinWaveCalculator").BitcoinWaveDataset,
    closes: {closedAt: string; usd: number}[],
    live: {day: string; h: number; usd: number} | null
  ): [number, number, number, string][]
  export function powerLawPrice(h: number, level: number): number
  export function wavePrice(h: number, band: number): number
  export function waveDelay(h: number): number
}
