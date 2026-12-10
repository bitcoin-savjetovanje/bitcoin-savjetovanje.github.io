import type { BitcoinWaveDateMapper } from "@/lib/bitcoinWaveCalculator"
import type { HistoricalPoint } from "@/lib/trendTutorialMath"

export type FormulaTokenId = "pl0" | "intercept" | "h" | "slope" | "w0" | "amp" | "sin" | "delay"

export type ActMeta = {
  act: 1 | 2 | 3 | 4
  eyebrow: string
  title: string
  subtitle: string
}

export type StationMeta = {
  id: number
  numberLabel: string
  act: 1 | 2 | 3 | 4
  title: string
  shortTitle: string
  subtitle: string
  minutes: string
  unlocks: FormulaTokenId[]
}

export const ACTS: readonly ActMeta[] = [
  {
    act: 1,
    eyebrow: "Čin I",
    title: "Kutija s alatima",
    subtitle: "Od osnovnog dijeljenja do potencija, korijena i logaritama — bez školskog grča.",
  },
  {
    act: 2,
    eyebrow: "Čin II",
    title: "Kako je nastala zelena linija PL0",
    subtitle: "Otkrijte odakle dolaze 1,47 i 5,38 i zašto postoci usporavaju dok dolari rastu.",
  },
  {
    act: 3,
    eyebrow: "Čin III",
    title: "Zašto tržište pleše oko trenda",
    subtitle: "Loptica koja gubi odskok, panoramski kotač za sinus, kašnjenje ljeta i valni koridor.",
  },
  {
    act: 4,
    eyebrow: "Čin IV",
    title: "Kako ovo čitati svaki dan",
    subtitle: "Četiri svakodnevna instrumenta, što mjeri R², poniznost karte i otvoreni Rendgen modela.",
  },
] as const

export const STATIONS: readonly StationMeta[] = [
  {
    id: 0,
    numberLabel: "01",
    act: 1,
    title: "Sat koji ne mjeri sekunde, nego blokove",
    shortTitle: "Bitcoinov sat (H)",
    subtitle: "Jedno poglavlje = 210.000 blokova. Upoznajte broj H.",
    minutes: "2 min",
    unlocks: ["h"],
  },
  {
    id: 1,
    numberLabel: "02",
    act: 1,
    title: "Potencije — kad množenje ubaci u petu brzinu",
    shortTitle: "Potencije (H⁵·³⁸)",
    subtitle: "Zašto udvostručenje vremena ne daje dvostruku cijenu modela.",
    minutes: "2 min",
    unlocks: ["slope"],
  },
  {
    id: 2,
    numberLabel: "03",
    act: 1,
    title: "Korjenovanje i „naočale za ravnanje krivulje”",
    shortTitle: "Korijenska skala",
    subtitle: "Što znači zagonetni natpis Cijena^(1/5,4) na grafu.",
    minutes: "2 min",
    unlocks: [],
  },
  {
    id: 3,
    numberLabel: "04",
    act: 1,
    title: "Logaritmi — lijeni brojač nula i pošteno ravnalo",
    shortTitle: "Logaritamska skala",
    subtitle: "Zašto je pad od 10.000 USD jednom katastrofa, a drugi put šetnja.",
    minutes: "2 min",
    unlocks: [],
  },
  {
    id: 4,
    numberLabel: "05",
    act: 2,
    title: "Povucite svoj trend — odakle dolaze 1,47 i 5,38?",
    shortTitle: "Igra: nacrtajte PL0",
    subtitle: "Pronađite sami pravac kroz 15+ godina stvarnih cijena Bitcoina.",
    minutes: "3 min",
    unlocks: ["intercept", "pl0"],
  },
  {
    id: 5,
    numberLabel: "06",
    act: 2,
    title: "Zašto postoci usporavaju, a dolari svejedno rastu?",
    shortTitle: "Ritam rasta PL0",
    subtitle: "Usporedite skok od H1 do H2 sa skokom od H4 do H5.",
    minutes: "2 min",
    unlocks: [],
  },
  {
    id: 6,
    numberLabel: "07",
    act: 3,
    title: "Loptica koja sve manje odskače — amplituda A i PL pojasevi",
    shortTitle: "Amplituda i pojasevi",
    subtitle: "Zašto svaki novi ciklus u modelu gubi 21 % relativnog zamaha.",
    minutes: "2 min",
    unlocks: ["amp"],
  },
  {
    id: 7,
    numberLabel: "08",
    act: 3,
    title: "Panoramski kotač — sinus, 2π i rađanje vala W0",
    shortTitle: "Kotač i sinus (W0)",
    subtitle: "Visina kabine na kotaču pretvara se u ružičastu krivulju ciklusa.",
    minutes: "3 min",
    unlocks: ["sin", "w0"],
  },
  {
    id: 8,
    numberLabel: "09",
    act: 3,
    title: "Zašto najtopliji dan ljeta kasni — pomak d, kosinus i valni koridor",
    shortTitle: "Pomak d i koridor W",
    subtitle: "Od rane bure do mirne konstante 0,025 te gornjeg i donjeg ruba W2 i W−2.",
    minutes: "2 min",
    unlocks: ["delay"],
  },
  {
    id: 9,
    numberLabel: "10",
    act: 4,
    title: "Četiri svakodnevna instrumenta na glavnom grafu",
    shortTitle: "Svakodnevni kompas",
    subtitle: "Omjer, percentilna kazaljka, PL zona, ekvivalentni datum i CAGR.",
    minutes: "3 min",
    unlocks: [],
  },
  {
    id: 10,
    numberLabel: "11",
    act: 4,
    title: "Što mjeri R² — i zašto karta nije kristalna kugla",
    shortTitle: "R² i završni ispit",
    subtitle: "Kvadratne pogreške, klopka visokog R² i čitanje današnjeg dana.",
    minutes: "3 min",
    unlocks: [],
  },
] as const

export type TutorialDataContext = {
  liveBlock: number
  liveDate: string
  livePrice: number
  isLiveData: boolean
  mapper: BitcoinWaveDateMapper | null
  historicalPoints: HistoricalPoint[]
  chartPoints: HistoricalPoint[]
  completed: number[]
  onComplete: (stationId: number) => void
  bestFitR2: number | null
  onSaveBestFit: (r2: number, intercept: number, slope: number) => void
}

export function fmtNum(value: number, digits = 2): string {
  return value.toLocaleString("hr-HR", {
    maximumFractionDigits: digits,
  })
}

export function fmtFixed(value: number, digits = 2): string {
  return value.toLocaleString("hr-HR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

export function fmtUsd(value: number): string {
  if (!Number.isFinite(value)) return "—"
  if (value >= 1_000_000) {
    return (
      new Intl.NumberFormat("hr-HR", {
        notation: "compact",
        maximumFractionDigits: 2,
      }).format(value) + " USD"
    )
  }
  const digits = value < 1 ? 3 : value < 100 ? 2 : 0
  return (
    value.toLocaleString("hr-HR", {
      minimumFractionDigits: digits === 0 ? 0 : Math.min(2, digits),
      maximumFractionDigits: digits,
    }) + " USD"
  )
}

export function fmtPct(ratio: number, digits = 1): string {
  return (
    (ratio * 100).toLocaleString("hr-HR", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }) + " %"
  )
}
