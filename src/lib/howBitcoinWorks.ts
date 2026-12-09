/**
 * Pure cryptographic, economic, and consensus simulation primitives for
 * the interactive "/kako-bitcoin-radi/" educational guide.
 *
 * All functions are deterministic, SSR-safe, and free of DOM dependencies.
 */

export const SATS_PER_BTC = 100_000_000
export const GENESIS_PREV_HASH = "0".repeat(64)

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
  0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
  0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
  0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
])

const SHA256_INIT = new Uint32Array([
  0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c,
  0x1f83d9ab, 0x5be0cd19,
])

const utf8Encoder = new TextEncoder()

function rotr(value: number, bits: number): number {
  return (value >>> bits) | (value << (32 - bits))
}

/**
 * Computes a standard FIPS 180-4 SHA-256 digest over UTF-8 encoded text.
 */
export function sha256Hex(input: string): string {
  const bytes = utf8Encoder.encode(input)
  const bitLen = bytes.length * 8
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64
  const padded = new Uint8Array(paddedLen)
  padded.set(bytes)
  padded[bytes.length] = 0x80

  const view = new DataView(padded.buffer)
  const highBits = Math.floor(bitLen / 0x1_0000_0000)
  const lowBits = bitLen >>> 0
  view.setUint32(paddedLen - 8, highBits, false)
  view.setUint32(paddedLen - 4, lowBits, false)

  const h = new Uint32Array(SHA256_INIT)
  const w = new Uint32Array(64)

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false)
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3)
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10)
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0
    }

    let a = h[0]
    let b = h[1]
    let c = h[2]
    let d = h[3]
    let e = h[4]
    let f = h[5]
    let g = h[6]
    let hh = h[7]

    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)
      const ch = (e & f) ^ (~e & g)
      const temp1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)
      const maj = (a & b) ^ (a & c) ^ (b & c)
      const temp2 = (S0 + maj) >>> 0

      hh = g
      g = f
      f = e
      e = (d + temp1) >>> 0
      d = c
      c = b
      b = a
      a = (temp1 + temp2) >>> 0
    }

    h[0] = (h[0] + a) >>> 0
    h[1] = (h[1] + b) >>> 0
    h[2] = (h[2] + c) >>> 0
    h[3] = (h[3] + d) >>> 0
    h[4] = (h[4] + e) >>> 0
    h[5] = (h[5] + f) >>> 0
    h[6] = (h[6] + g) >>> 0
    h[7] = (h[7] + hh) >>> 0
  }

  let out = ""
  for (let i = 0; i < 8; i += 1) {
    out += h[i].toString(16).padStart(8, "0")
  }
  return out
}

/**
 * Converts a 64-char hex digest into 256 boolean bits for visual bit-grid diffing.
 */
export function sha256Bits(hex: string): boolean[] {
  const bits: boolean[] = []
  const normalized = hex.slice(0, 64).padEnd(64, "0")
  for (let i = 0; i < normalized.length; i += 1) {
    const nibble = Number.parseInt(normalized[i], 16)
    const safe = Number.isNaN(nibble) ? 0 : nibble
    bits.push(
      Boolean(safe & 8),
      Boolean(safe & 4),
      Boolean(safe & 2),
      Boolean(safe & 1)
    )
  }
  return bits
}

export function countDifferingBits(hexA: string, hexB: string): number {
  const bitsA = sha256Bits(hexA)
  const bitsB = sha256Bits(hexB)
  let diff = 0
  for (let i = 0; i < 256; i += 1) {
    if (bitsA[i] !== bitsB[i]) {
      diff += 1
    }
  }
  return diff
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/[^0-9a-f]/gi, "")
  const out = new Uint8Array(Math.floor(clean.length / 2))
  for (let i = 0; i < out.length; i += 1) {
    out[i] = Number.parseInt(clean.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

export type SigningIdentity = {
  id: string
  algorithm: "ECDSA-P256" | "SHA256-FALLBACK"
  privatePreview: string
  publicKeyHex: string
  addressPreview: string
  keyPair?: CryptoKeyPair
  fallbackSecret?: string
}

/**
 * Generates an asymmetric ECDSA keypair via Web Crypto when available, with a
 * deterministic SHA-256 verification fallback for non-secure contexts.
 */
export async function createSigningIdentity(
  seedSalt = `${Date.now()}-${Math.random()}`
): Promise<SigningIdentity> {
  const subtle =
    typeof globalThis !== "undefined" ? globalThis.crypto?.subtle : undefined

  if (subtle) {
    try {
      const keyPair = await subtle.generateKey(
        { name: "ECDSA", namedCurve: "P-256" },
        true,
        ["sign", "verify"]
      )
      const rawPub = new Uint8Array(
        await subtle.exportKey("raw", keyPair.publicKey)
      )
      const pubHex = bytesToHex(rawPub)
      const pubHash = sha256Hex(pubHex)
      const privHint = sha256Hex(`priv:${pubHex}:${seedSalt}`).slice(0, 16)

      return {
        id: pubHash.slice(0, 10),
        algorithm: "ECDSA-P256",
        privatePreview: `••••${privHint.slice(-8)} (ostaje kod vas)`,
        publicKeyHex: pubHex,
        addressPreview: `bc1q${pubHash.slice(0, 32)}`,
        keyPair,
      }
    } catch {
      // Fall through to deterministic SHA-256 fallback.
    }
  }

  const secret = sha256Hex(`local-secret:${seedSalt}`)
  const pubHex = `04${sha256Hex(`pub:${secret}`)}`
  const pubHash = sha256Hex(pubHex)
  return {
    id: pubHash.slice(0, 10),
    algorithm: "SHA256-FALLBACK",
    privatePreview: `••••${secret.slice(-8)} (ostaje kod vas)`,
    publicKeyHex: pubHex,
    addressPreview: `bc1q${pubHash.slice(0, 32)}`,
    fallbackSecret: secret,
  }
}

export async function signTransactionText(
  identity: SigningIdentity,
  message: string
): Promise<string> {
  if (
    identity.algorithm === "ECDSA-P256" &&
    identity.keyPair?.privateKey &&
    globalThis.crypto?.subtle
  ) {
    const signature = await globalThis.crypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      identity.keyPair.privateKey,
      utf8Encoder.encode(message)
    )
    return bytesToHex(new Uint8Array(signature))
  }

  const secret = identity.fallbackSecret ?? sha256Hex(identity.publicKeyHex)
  return sha256Hex(`${secret}|${sha256Hex(message)}|${identity.publicKeyHex}`)
}

export async function verifyTransactionSignature(
  identity: SigningIdentity,
  message: string,
  signatureHex: string
): Promise<boolean> {
  if (!signatureHex) return false

  if (
    identity.algorithm === "ECDSA-P256" &&
    identity.keyPair?.publicKey &&
    globalThis.crypto?.subtle
  ) {
    try {
      const sigBytes = hexToBytes(signatureHex)
      const sigBuffer = new ArrayBuffer(sigBytes.byteLength)
      new Uint8Array(sigBuffer).set(sigBytes)
      return await globalThis.crypto.subtle.verify(
        { name: "ECDSA", hash: "SHA-256" },
        identity.keyPair.publicKey,
        sigBuffer,
        utf8Encoder.encode(message)
      )
    } catch {
      return false
    }
  }

  const secret = identity.fallbackSecret ?? sha256Hex(identity.publicKeyHex)
  const expected = sha256Hex(
    `${secret}|${sha256Hex(message)}|${identity.publicKeyHex}`
  )
  return expected === signatureHex
}

/* -------------------------------------------------------------------------- */
/*                               UTXO Calculator                              */
/* -------------------------------------------------------------------------- */

export type UtxoCoin = {
  id: string
  label: string
  amountSats: number
  sourceNote: string
}

export const DEFAULT_UTXO_COINS: readonly UtxoCoin[] = [
  {
    id: "utxo-1",
    label: "Pločica A",
    amountSats: 15_000_000, // 0.15 BTC
    sourceNote: "Primljeno prošli mjesec",
  },
  {
    id: "utxo-2",
    label: "Pločica B",
    amountSats: 40_000_000, // 0.40 BTC
    sourceNote: "Štedna omotnica",
  },
  {
    id: "utxo-3",
    label: "Pločica C",
    amountSats: 80_000_000, // 0.80 BTC
    sourceNote: "Stariji UTXO",
  },
  {
    id: "utxo-4",
    label: "Pločica D",
    amountSats: 5_000_000, // 0.05 BTC
    sourceNote: "Kusur od ranije",
  },
] as const

export const DUST_THRESHOLD_SATS = 546

export type UtxoEvalStatus =
  | "no-inputs"
  | "insufficient"
  | "missing-change-warning"
  | "dust-change"
  | "valid"

export type UtxoEvaluation = {
  status: UtxoEvalStatus
  inputSumSats: number
  recipientSats: number
  estimatedVbytes: number
  recommendedFeeSats: number
  changeSats: number
  effectiveFeeSats: number
  overpaidFeeSats: number
  outputCount: number
}

export function evaluateUtxoTransaction(
  selectedUtxos: readonly UtxoCoin[],
  recipientSats: number,
  feeRateSatVb: number,
  includeChange: boolean
): UtxoEvaluation {
  const inputSumSats = selectedUtxos.reduce(
    (sum, utxo) => sum + utxo.amountSats,
    0
  )
  const inputsCount = selectedUtxos.length

  if (inputsCount === 0) {
    return {
      status: "no-inputs",
      inputSumSats: 0,
      recipientSats,
      estimatedVbytes: 0,
      recommendedFeeSats: 0,
      changeSats: 0,
      effectiveFeeSats: 0,
      overpaidFeeSats: 0,
      outputCount: 0,
    }
  }

  const clampedRate = Math.max(1, Math.round(feeRateSatVb))
  const plannedOutputs = includeChange ? 2 : 1
  const estimatedVbytes = Math.round(
    10.5 + inputsCount * 68 + plannedOutputs * 31
  )
  const recommendedFeeSats = estimatedVbytes * clampedRate
  const remainderAfterRecipient = inputSumSats - recipientSats

  if (remainderAfterRecipient < recommendedFeeSats) {
    return {
      status: "insufficient",
      inputSumSats,
      recipientSats,
      estimatedVbytes,
      recommendedFeeSats,
      changeSats: 0,
      effectiveFeeSats: Math.max(0, remainderAfterRecipient),
      overpaidFeeSats: 0,
      outputCount: plannedOutputs,
    }
  }

  if (!includeChange) {
    const overpaid = Math.max(0, remainderAfterRecipient - recommendedFeeSats)
    return {
      status: overpaid > 10_000 ? "missing-change-warning" : "valid",
      inputSumSats,
      recipientSats,
      estimatedVbytes,
      recommendedFeeSats,
      changeSats: 0,
      effectiveFeeSats: remainderAfterRecipient,
      overpaidFeeSats: overpaid,
      outputCount: 1,
    }
  }

  const rawChange = remainderAfterRecipient - recommendedFeeSats
  if (rawChange === 0) {
    return {
      status: "valid",
      inputSumSats,
      recipientSats,
      estimatedVbytes: Math.round(10.5 + inputsCount * 68 + 31),
      recommendedFeeSats,
      changeSats: 0,
      effectiveFeeSats: recommendedFeeSats,
      overpaidFeeSats: 0,
      outputCount: 1,
    }
  }

  if (rawChange < DUST_THRESHOLD_SATS) {
    return {
      status: "dust-change",
      inputSumSats,
      recipientSats,
      estimatedVbytes,
      recommendedFeeSats,
      changeSats: 0,
      effectiveFeeSats: remainderAfterRecipient,
      overpaidFeeSats: rawChange,
      outputCount: 1,
    }
  }

  return {
    status: "valid",
    inputSumSats,
    recipientSats,
    estimatedVbytes,
    recommendedFeeSats,
    changeSats: rawChange,
    effectiveFeeSats: recommendedFeeSats,
    overpaidFeeSats: 0,
    outputCount: 2,
  }
}

export function formatBtcFromSats(sats: number, digits = 4): string {
  const btc = sats / SATS_PER_BTC
  return (
    btc.toLocaleString("hr-HR", {
      minimumFractionDigits: Math.min(2, digits),
      maximumFractionDigits: digits,
    }) + " BTC"
  )
}

/* -------------------------------------------------------------------------- */
/*                             Mempool Block Packer                           */
/* -------------------------------------------------------------------------- */

export type MempoolCandidateTx = {
  id: string
  label: string
  vbytes: number
  feeRateSatVb: number
  amountDisplay: string
  isUser?: boolean
}

export const DEFAULT_MEMPOOL_TXS: readonly MempoolCandidateTx[] = [
  { id: "m1", label: "Mirovinska štednja", vbytes: 320, feeRateSatVb: 28, amountDisplay: "4,20 BTC" },
  { id: "m2", label: "Isplata fakture", vbytes: 340, feeRateSatVb: 22, amountDisplay: "0,18 BTC" },
  { id: "m3", label: "Otvaranje Lightning kanala", vbytes: 280, feeRateSatVb: 19, amountDisplay: "0,05 BTC" },
  { id: "m4", label: "Konsolidacija trezora", vbytes: 460, feeRateSatVb: 16, amountDisplay: "1,90 BTC" },
  { id: "m5", label: "Dnevno poravnanje", vbytes: 310, feeRateSatVb: 13, amountDisplay: "0,62 BTC" },
  { id: "m6", label: "Obiteljski prijenos", vbytes: 340, feeRateSatVb: 11, amountDisplay: "0,12 BTC" },
  { id: "m7", label: "Batch isplata (12 izlaza)", vbytes: 520, feeRateSatVb: 9, amountDisplay: "2,40 BTC" },
  { id: "m8", label: "Rebalansiranje čvora", vbytes: 360, feeRateSatVb: 7, amountDisplay: "0,09 BTC" },
  { id: "m9", label: "Niskoprioritetni prijenos", vbytes: 480, feeRateSatVb: 5, amountDisplay: "0,35 BTC" },
  { id: "m10", label: "Arhivska konsolidacija", vbytes: 520, feeRateSatVb: 3, amountDisplay: "0,80 BTC" },
  { id: "m11", label: "Vikend prijenos", vbytes: 360, feeRateSatVb: 2, amountDisplay: "0,04 BTC" },
]

export type MempoolPackResult = {
  blocks: [MempoolCandidateTx[], MempoolCandidateTx[], MempoolCandidateTx[]]
  userBlockNumber: 1 | 2 | 3
  minRateForBlock1: number
  block1UsedVb: number
  block2UsedVb: number
}

export function packMempool(
  baseTxs: readonly MempoolCandidateTx[],
  userTx: MempoolCandidateTx,
  blockCapacityVb = 1800
): MempoolPackResult {
  const combined = [...baseTxs, { ...userTx, isUser: true }].sort((a, b) => {
    if (b.feeRateSatVb !== a.feeRateSatVb) {
      return b.feeRateSatVb - a.feeRateSatVb
    }
    if (a.isUser !== b.isUser) return a.isUser ? -1 : 1
    return a.id.localeCompare(b.id)
  })

  const block1: MempoolCandidateTx[] = []
  const block2: MempoolCandidateTx[] = []
  const block3: MempoolCandidateTx[] = []

  let used1 = 0
  let used2 = 0
  let userBlockNumber: 1 | 2 | 3 = 3

  for (const tx of combined) {
    if (used1 + tx.vbytes <= blockCapacityVb) {
      block1.push(tx)
      used1 += tx.vbytes
      if (tx.isUser) userBlockNumber = 1
    } else if (used2 + tx.vbytes <= blockCapacityVb) {
      block2.push(tx)
      used2 += tx.vbytes
      if (tx.isUser) userBlockNumber = 2
    } else {
      block3.push(tx)
      if (tx.isUser) userBlockNumber = 3
    }
  }

  // Minimum fee rate required to displace the lowest-paying tx in Block 1 when full.
  const baseSorted = [...baseTxs].sort((a, b) => b.feeRateSatVb - a.feeRateSatVb)
  let baseUsed = 0
  let lastBlock1Rate = 1
  for (const tx of baseSorted) {
    if (baseUsed + userTx.vbytes <= blockCapacityVb && baseUsed + tx.vbytes <= blockCapacityVb) {
      baseUsed += tx.vbytes
      lastBlock1Rate = tx.feeRateSatVb
    } else {
      lastBlock1Rate = tx.feeRateSatVb
      break
    }
  }

  return {
    blocks: [block1, block2, block3],
    userBlockNumber,
    minRateForBlock1: Math.max(1, lastBlock1Rate),
    block1UsedVb: used1,
    block2UsedVb: used2,
  }
}

/* -------------------------------------------------------------------------- */
/*                         Proof of Work & Blockchain                         */
/* -------------------------------------------------------------------------- */

export function formatBlockHeader(
  blockNumber: number,
  prevHash: string,
  data: string,
  nonce: number
): string {
  return `${blockNumber}|${prevHash}|${data}|${nonce}`
}

export function hashMatchesDifficulty(hashHex: string, zeros: number): boolean {
  if (zeros <= 0) return true
  return hashHex.startsWith("0".repeat(zeros))
}

export type MineBatchResult = {
  found: boolean
  nonce: number
  hash: string
  attempts: number
}

export function mineBlockBatch(
  blockNumber: number,
  prevHash: string,
  data: string,
  startNonce: number,
  batchSize: number,
  zeros: number
): MineBatchResult {
  const safeBatch = Math.max(1, batchSize)
  let nonce = Math.max(0, startNonce)
  let lastHash = ""

  for (let i = 0; i < safeBatch; i += 1) {
    lastHash = sha256Hex(formatBlockHeader(blockNumber, prevHash, data, nonce))
    if (hashMatchesDifficulty(lastHash, zeros)) {
      return {
        found: true,
        nonce,
        hash: lastHash,
        attempts: i + 1,
      }
    }
    nonce += 1
  }

  return {
    found: false,
    nonce: nonce - 1,
    hash: lastHash,
    attempts: safeBatch,
  }
}

export function verifyBlock(
  block: { blockNumber: number; prevHash: string; data: string; nonce: number },
  zeros: number
): { valid: boolean; hash: string; elapsedMs: number } {
  const start = typeof performance !== "undefined" ? performance.now() : Date.now()
  const hash = sha256Hex(
    formatBlockHeader(block.blockNumber, block.prevHash, block.data, block.nonce)
  )
  const end = typeof performance !== "undefined" ? performance.now() : Date.now()
  return {
    valid: hashMatchesDifficulty(hash, zeros),
    hash,
    elapsedMs: Math.max(0.01, Number((end - start).toFixed(3))),
  }
}

export type ChainBlock = {
  blockNumber: number
  prevHash: string
  data: string
  nonce: number
}

export type EvaluatedChainBlock = ChainBlock & {
  expectedPrevHash: string
  computedHash: string
  powValid: boolean
  linkValid: boolean
  valid: boolean
}

export type ChainEvaluation = {
  blocks: EvaluatedChainBlock[]
  allValid: boolean
  firstBrokenIndex: number
}

export function mineCompleteBlock(
  blockNumber: number,
  prevHash: string,
  data: string,
  zeros = 2,
  maxAttempts = 200_000
): ChainBlock & { hash: string } {
  const res = mineBlockBatch(blockNumber, prevHash, data, 0, maxAttempts, zeros)
  return {
    blockNumber,
    prevHash,
    data,
    nonce: res.nonce,
    hash: res.hash,
  }
}

export function createInitialChain(
  customTxData = "Vaša transakcija: 0,50 BTC -> Primatelj",
  zeros = 2
): ChainBlock[] {
  const payloads = [
    "Blok #1 · Coinbase 50 BTC -> Satoshi (Genesis epoha)",
    "Blok #2 · Ana plaća Marku 1,00 BTC",
    `Blok #3 · ${customTxData}`,
    "Blok #4 · Mrežna konsolidacija 2,40 BTC",
  ]

  const blocks: ChainBlock[] = []
  let prevHash = GENESIS_PREV_HASH

  for (let i = 0; i < payloads.length; i += 1) {
    const mined = mineCompleteBlock(i + 1, prevHash, payloads[i], zeros)
    blocks.push({
      blockNumber: mined.blockNumber,
      prevHash: mined.prevHash,
      data: mined.data,
      nonce: mined.nonce,
    })
    prevHash = mined.hash
  }

  return blocks
}

/**
 * Evaluates an ordered chain of blocks. Each block uses the previous block's
 * live computed hash so tampering with an earlier block visibly cascades
 * through every subsequent block in the chain.
 */
export function evaluateChain(
  blocks: readonly ChainBlock[],
  zeros = 2
): ChainEvaluation {
  const evaluated: EvaluatedChainBlock[] = []
  let expectedPrevHash = GENESIS_PREV_HASH
  let firstBrokenIndex = -1

  for (let i = 0; i < blocks.length; i += 1) {
    const block = blocks[i]
    const computedHash = sha256Hex(
      formatBlockHeader(block.blockNumber, expectedPrevHash, block.data, block.nonce)
    )
    const powValid = hashMatchesDifficulty(computedHash, zeros)
    const linkValid = block.prevHash === expectedPrevHash
    const valid = powValid && linkValid && firstBrokenIndex === -1

    if (!valid && firstBrokenIndex === -1) {
      firstBrokenIndex = i
    }

    evaluated.push({
      ...block,
      expectedPrevHash,
      computedHash,
      powValid,
      linkValid,
      valid,
    })

    expectedPrevHash = computedHash
  }

  return {
    blocks: evaluated,
    allValid: firstBrokenIndex === -1,
    firstBrokenIndex,
  }
}

/* -------------------------------------------------------------------------- */
/*                       Difficulty Thermostat & Halving                      */
/* -------------------------------------------------------------------------- */

export type DifficultySimulation = {
  hashrateFactor: number
  preRetargetBlockMinutes: number
  epochDurationDays: number
  rawAdjustmentPercent: number
  clampedAdjustmentPercent: number
  postRetargetBlockMinutes: number
  wasClamped: boolean
}

export function simulateDifficultyAdjustment(
  hashrateFactor: number
): DifficultySimulation {
  const safeFactor = Math.max(0.1, Math.min(8, hashrateFactor))
  const preRetargetBlockMinutes = 10 / safeFactor
  const epochDurationDays = (2016 * preRetargetBlockMinutes) / (60 * 24)

  const rawRatio = safeFactor
  const clampedRatio = Math.max(0.25, Math.min(4, rawRatio))
  const postRetargetBlockMinutes = preRetargetBlockMinutes * clampedRatio

  return {
    hashrateFactor: safeFactor,
    preRetargetBlockMinutes: Number(preRetargetBlockMinutes.toFixed(2)),
    epochDurationDays: Number(epochDurationDays.toFixed(1)),
    rawAdjustmentPercent: Number(((rawRatio - 1) * 100).toFixed(1)),
    clampedAdjustmentPercent: Number(((clampedRatio - 1) * 100).toFixed(1)),
    postRetargetBlockMinutes: Number(postRetargetBlockMinutes.toFixed(2)),
    wasClamped: rawRatio !== clampedRatio,
  }
}

export type HalvingEpochRow = {
  epoch: number
  startBlock: number
  approxYear: number
  subsidyBtc: number
  cumulativeMinedBtc: number
  percentOfCap: number
}

export function buildHalvingSchedule(): {
  epochs: HalvingEpochRow[]
  totalSupplyBtc: number
} {
  const BLOCKS_PER_EPOCH = 210_000n
  const INITIAL_SUBSIDY_SATS = 5_000_000_000n
  const epochs: HalvingEpochRow[] = []
  let totalSats = 0n

  for (let epoch = 0; epoch <= 32; epoch += 1) {
    const subsidySats = INITIAL_SUBSIDY_SATS >> BigInt(epoch)
    const epochIssuedSats = subsidySats * BLOCKS_PER_EPOCH
    totalSats += epochIssuedSats

    const cumulativeMinedBtc = Number(totalSats) / SATS_PER_BTC
    const subsidyBtc = Number(subsidySats) / SATS_PER_BTC
    const percentOfCap = (cumulativeMinedBtc / 21_000_000) * 100

    epochs.push({
      epoch,
      startBlock: epoch * 210_000,
      approxYear: 2009 + epoch * 4,
      subsidyBtc,
      cumulativeMinedBtc,
      percentOfCap,
    })
  }

  return {
    epochs,
    totalSupplyBtc: Number(totalSats) / SATS_PER_BTC,
  }
}

/* -------------------------------------------------------------------------- */
/*                      Full Node Consensus Judgment Game                     */
/* -------------------------------------------------------------------------- */

export type CandidateBlockScenario = {
  id: "valid-block" | "inflated-subsidy" | "double-spend"
  title: string
  height: number
  hashPreview: string
  powOk: boolean
  coinbaseBtc: number
  expectedSubsidyBtc: number
  utxoStatus: "Sve trošene kovanice su slobodne" | "UTXO #4812 već je potrošen u bloku #891.114"
  txSummary: string
  shouldAccept: boolean
  reasonIfAccept: string
  reasonIfReject: string
}

export const CANDIDATE_BLOCKS: readonly CandidateBlockScenario[] = [
  {
    id: "valid-block",
    title: "Kandidat A · Blok #891.204",
    height: 891_204,
    hashPreview: "00000000000000000002a9f4...8c31",
    powOk: true,
    coinbaseBtc: 3.125,
    expectedSubsidyBtc: 3.125,
    utxoStatus: "Sve trošene kovanice su slobodne",
    txSummary: "2.418 transakcija · valjani potpisi · naknade 0,14 BTC",
    shouldAccept: true,
    reasonIfAccept:
      "Ispravno: Proof of Work zadovoljava težinu, subvencija je točno 3,125 BTC (+ naknade) i nema dvostrukog trošenja.",
    reasonIfReject:
      "Ovaj blok poštuje sva pravila konsenzusa — odbacivanjem biste se odvojili od valjane mreže.",
  },
  {
    id: "inflated-subsidy",
    title: "Kandidat B · Blok #891.205",
    height: 891_205,
    hashPreview: "000000000000000000018e0b...44f0",
    powOk: true,
    coinbaseBtc: 50,
    expectedSubsidyBtc: 3.125,
    utxoStatus: "Sve trošene kovanice su slobodne",
    txSummary: "1.902 transakcija · rudar si je u coinbase upisao 50 BTC",
    shouldAccept: false,
    reasonIfAccept:
      "Opasno: rudar je potrošio stvarnu energiju za valjan Proof of Work, ali je prekršio monetarno pravilo (50 umjesto 3,125 BTC). Puni čvor to ne dopušta.",
    reasonIfReject:
      "Ispravno odbijeno! Čak i uz savršeni Proof of Work, rudar ne može ispisati više novih bitcoina nego što pravila dopuštaju.",
  },
  {
    id: "double-spend",
    title: "Kandidat C · Blok #891.206",
    height: 891_206,
    hashPreview: "000000000000000000037d19...92aa",
    powOk: true,
    coinbaseBtc: 3.125,
    expectedSubsidyBtc: 3.125,
    utxoStatus: "UTXO #4812 već je potrošen u bloku #891.114",
    txSummary: "1.640 transakcija · jedna transakcija pokušava ponovno potrošiti stari UTXO",
    shouldAccept: false,
    reasonIfAccept:
      "Opasno: potpis je možda kriptografski ispravan, ali taj je UTXO već potrošen prije 92 bloka. Prihvaćanjem biste dopustili dvostruko trošenje.",
    reasonIfReject:
      "Ispravno odbijeno! Vaš puni čvor čuva vlastiti popis nepotrošenih izlaza (UTXO set) i odmah hvata pokušaj dvostrukog trošenja.",
  },
]

export function validateCandidateBlock(
  block: CandidateBlockScenario,
  decision: "accept" | "reject"
): { correct: boolean; message: string } {
  const accepted = decision === "accept"
  const correct = accepted === block.shouldAccept
  return {
    correct,
    message: accepted ? block.reasonIfAccept : block.reasonIfReject,
  }
}
