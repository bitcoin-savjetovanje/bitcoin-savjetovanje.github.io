export type SealId =
  | "double-spend"
  | "hash"
  | "signature"
  | "utxo"
  | "mempool"
  | "mining"
  | "blockchain"
  | "difficulty-halving"
  | "nodes"

export type ChapterMeta = {
  id: SealId
  number: string
  anchor: string
  shortTitle: string
  title: string
}

export const HOW_BITCOIN_CHAPTERS: readonly ChapterMeta[] = [
  {
    id: "double-spend",
    number: "01",
    anchor: "problem",
    shortTitle: "Problem",
    title: "Problem digitalnog novca",
  },
  {
    id: "hash",
    number: "02",
    anchor: "sha256",
    shortTitle: "Otisak",
    title: "Kriptografski otisak (SHA-256)",
  },
  {
    id: "signature",
    number: "03",
    anchor: "potpis",
    shortTitle: "Potpis",
    title: "Ključevi i digitalni potpis",
  },
  {
    id: "utxo",
    number: "04",
    anchor: "utxo",
    shortTitle: "UTXO",
    title: "Transakcije i kusur (UTXO)",
  },
  {
    id: "mempool",
    number: "05",
    anchor: "mempool",
    shortTitle: "Mempool",
    title: "Čekaonica i naknade za prostor",
  },
  {
    id: "mining",
    number: "06",
    anchor: "rudarenje",
    shortTitle: "Rudarenje",
    title: "Rudarenje i Proof of Work",
  },
  {
    id: "blockchain",
    number: "07",
    anchor: "lanac",
    shortTitle: "Lanac",
    title: "Lanac blokova i nepromjenjivost",
  },
  {
    id: "difficulty-halving",
    number: "08",
    anchor: "tezina-halving",
    shortTitle: "21M",
    title: "Termostat težine i 21 milijun",
  },
  {
    id: "nodes",
    number: "09",
    anchor: "cvorovi",
    shortTitle: "Čvorovi",
    title: "Puni čvorovi, konsenzus i slojevi",
  },
] as const

export type MinedBlockRecord = {
  nonce: number
  hash: string
  attempts: number
  difficulty: number
}

export type HowBitcoinWorksProgress = {
  unlockedSeals: SealId[]
  completedQuizzes: SealId[]
  activeStepIndex: number
  soundEnabled: boolean
  signedTxSummary: string
  utxoSummary: string
  userFeeRateSatVb: number
  userVbytes: number
  minedBlock: MinedBlockRecord | null
}

export type MasteryRankInfo = {
  level: 1 | 2 | 3 | 4
  title: string
  subtitle: string
  scorePct: number
  totalPoints: number
  maxPoints: number
  blockLayersUnlocked: readonly [boolean, boolean, boolean, boolean]
}

const STORAGE_KEY = "btcp_how_bitcoin_works_v1"

export const DEFAULT_PROGRESS: HowBitcoinWorksProgress = {
  unlockedSeals: [],
  completedQuizzes: [],
  activeStepIndex: 0,
  soundEnabled: false,
  signedTxSummary: "Šaljem 0,25 BTC -> Ana",
  utxoSummary: "0,50 BTC -> Primatelj (+ kusur i naknada)",
  userFeeRateSatVb: 14,
  userVbytes: 210,
  minedBlock: null,
}

export function getMasteryRank(
  unlockedSeals: readonly SealId[],
  completedQuizzes: readonly SealId[]
): MasteryRankInfo {
  const sealSet = new Set(unlockedSeals)
  const quizSet = new Set(completedQuizzes)
  const sealsCount = sealSet.size
  const quizzesCount = quizSet.size
  const totalPoints = sealsCount + quizzesCount
  const maxPoints = HOW_BITCOIN_CHAPTERS.length * 2
  const scorePct = Math.round((totalPoints / maxPoints) * 100)

  const blockLayersUnlocked: [boolean, boolean, boolean, boolean] = [
    sealSet.has("double-spend") && sealSet.has("hash"),
    sealSet.has("signature") && sealSet.has("utxo"),
    sealSet.has("mempool") && sealSet.has("mining"),
    sealSet.has("blockchain") &&
      sealSet.has("difficulty-halving") &&
      sealSet.has("nodes"),
  ]

  if (sealsCount >= 9 && quizzesCount >= 9) {
    return {
      level: 4,
      title: "Suvereni verifikator",
      subtitle: "Svih 9 pečata i svih 9 provjera intuicije riješeno.",
      scorePct,
      totalPoints,
      maxPoints,
      blockLayersUnlocked,
    }
  }

  if (sealsCount >= 6 || totalPoints >= 12) {
    return {
      level: 3,
      title: "Rudar i čuvar lanca",
      subtitle: "Razumijete Proof of Work, lanac i pravila mreže.",
      scorePct,
      totalPoints,
      maxPoints,
      blockLayersUnlocked,
    }
  }

  if (sealsCount >= 3 || totalPoints >= 6) {
    return {
      level: 2,
      title: "Graditelj transakcija",
      subtitle: "Poznajete otiske, ključeve i UTXO mehaniku.",
      scorePct,
      totalPoints,
      maxPoints,
      blockLayersUnlocked,
    }
  }

  return {
    level: 1,
    title: "Promatrač",
    subtitle: "Krenite korak po korak kroz laboratorije i urezujte pečate.",
    scorePct,
    totalPoints,
    maxPoints,
    blockLayersUnlocked,
  }
}

export function loadProgress(): HowBitcoinWorksProgress {
  if (typeof window === "undefined") {
    return { ...DEFAULT_PROGRESS, unlockedSeals: [], completedQuizzes: [] }
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { ...DEFAULT_PROGRESS, unlockedSeals: [], completedQuizzes: [] }
    }
    const parsed = JSON.parse(raw) as Partial<HowBitcoinWorksProgress>
    const validIds = new Set(HOW_BITCOIN_CHAPTERS.map((c) => c.id))
    const unlockedSeals = Array.isArray(parsed.unlockedSeals)
      ? parsed.unlockedSeals.filter((id): id is SealId => validIds.has(id))
      : []
    const completedQuizzes = Array.isArray(parsed.completedQuizzes)
      ? parsed.completedQuizzes.filter((id): id is SealId => validIds.has(id))
      : []
    const rawStep =
      typeof parsed.activeStepIndex === "number"
        ? Math.floor(parsed.activeStepIndex)
        : 0
    const activeStepIndex = Math.max(
      0,
      Math.min(HOW_BITCOIN_CHAPTERS.length, rawStep)
    )

    return {
      unlockedSeals: Array.from(new Set(unlockedSeals)),
      completedQuizzes: Array.from(new Set(completedQuizzes)),
      activeStepIndex,
      soundEnabled: Boolean(parsed.soundEnabled),
      signedTxSummary:
        typeof parsed.signedTxSummary === "string" && parsed.signedTxSummary
          ? parsed.signedTxSummary
          : DEFAULT_PROGRESS.signedTxSummary,
      utxoSummary:
        typeof parsed.utxoSummary === "string" && parsed.utxoSummary
          ? parsed.utxoSummary
          : DEFAULT_PROGRESS.utxoSummary,
      userFeeRateSatVb:
        typeof parsed.userFeeRateSatVb === "number" &&
        parsed.userFeeRateSatVb >= 1
          ? parsed.userFeeRateSatVb
          : DEFAULT_PROGRESS.userFeeRateSatVb,
      userVbytes:
        typeof parsed.userVbytes === "number" && parsed.userVbytes >= 110
          ? parsed.userVbytes
          : DEFAULT_PROGRESS.userVbytes,
      minedBlock:
        parsed.minedBlock &&
        typeof parsed.minedBlock.nonce === "number" &&
        typeof parsed.minedBlock.hash === "string"
          ? parsed.minedBlock
          : null,
    }
  } catch {
    return { ...DEFAULT_PROGRESS, unlockedSeals: [], completedQuizzes: [] }
  }
}

export function saveProgress(progress: HowBitcoinWorksProgress): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

export function resetProgressStorage(): HowBitcoinWorksProgress {
  const fresh: HowBitcoinWorksProgress = {
    ...DEFAULT_PROGRESS,
    unlockedSeals: [],
    completedQuizzes: [],
    activeStepIndex: 0,
  }
  saveProgress(fresh)
  return fresh
}

let sharedAudioCtx: AudioContext | null = null

export function playTactileTone(
  kind: "seal" | "mine" | "error" | "click",
  enabled: boolean
): void {
  if (!enabled || typeof window === "undefined") return
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

  const AudioCtor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!AudioCtor) return

  try {
    sharedAudioCtx ??= new AudioCtor()
    if (sharedAudioCtx.state === "suspended") {
      void sharedAudioCtx.resume()
    }
    const ctx = sharedAudioCtx
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    if (kind === "seal") {
      osc.type = "triangle"
      osc.frequency.setValueAtTime(330, now)
      osc.frequency.exponentialRampToValueAtTime(495, now + 0.12)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22)
      osc.start(now)
      osc.stop(now + 0.24)
    } else if (kind === "mine") {
      osc.type = "sine"
      osc.frequency.setValueAtTime(440, now)
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.1)
      gain.gain.setValueAtTime(0.055, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
      osc.start(now)
      osc.stop(now + 0.2)
    } else if (kind === "error") {
      osc.type = "sine"
      osc.frequency.setValueAtTime(190, now)
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.12)
      gain.gain.setValueAtTime(0.05, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
      osc.start(now)
      osc.stop(now + 0.16)
    } else {
      osc.type = "sine"
      osc.frequency.setValueAtTime(520, now)
      gain.gain.setValueAtTime(0.025, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04)
      osc.start(now)
      osc.stop(now + 0.05)
    }
  } catch {
    // Ignore audio context restrictions.
  }
}
