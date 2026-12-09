import assert from "node:assert/strict"
import test from "node:test"

import {
  CANDIDATE_BLOCKS,
  DEFAULT_MEMPOOL_TXS,
  DEFAULT_UTXO_COINS,
  buildHalvingSchedule,
  countDifferingBits,
  createInitialChain,
  createSigningIdentity,
  evaluateChain,
  evaluateUtxoTransaction,
  mineBlockBatch,
  packMempool,
  sha256Bits,
  sha256Hex,
  signTransactionText,
  simulateDifficultyAdjustment,
  validateCandidateBlock,
  verifyBlock,
  verifyTransactionSignature,
} from "./howBitcoinWorks.ts"
import {
  HOW_BITCOIN_CHAPTERS,
  getMasteryRank,
} from "./howBitcoinWorksProgress.ts"

test("sha256Hex matches standard NIST vectors and handles Croatian UTF-8", () => {
  assert.equal(
    sha256Hex(""),
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  )
  assert.equal(
    sha256Hex("abc"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
  )

  const hrA = sha256Hex("Bitcoin savjetovanje — čćžšđ")
  const hrB = sha256Hex("Bitcoin savjetovanje — čćžšđ.")
  assert.equal(hrA.length, 64)
  assert.equal(sha256Bits(hrA).length, 256)
  assert.notEqual(hrA, hrB)
  const bitDiff = countDifferingBits(hrA, hrB)
  assert.ok(bitDiff > 80 && bitDiff < 180, `Unexpected avalanche diff: ${bitDiff}`)
})

test("digital signing detects tampering with even a single character", async () => {
  const identity = await createSigningIdentity("test-seed-1")
  const message = "Šaljem 0,25 BTC -> Ana"
  const signature = await signTransactionText(identity, message)

  assert.equal(await verifyTransactionSignature(identity, message, signature), true)
  assert.equal(
    await verifyTransactionSignature(identity, "Šaljem 0,25 BTC -> Ivan", signature),
    false
  )
  assert.equal(
    await verifyTransactionSignature(identity, "Šaljem 2,50 BTC -> Ana", signature),
    false
  )
})

test("UTXO evaluator catches insufficient funds and missing change warnings", () => {
  const smallOnly = [DEFAULT_UTXO_COINS[0]] // 0.15 BTC
  const insufficient = evaluateUtxoTransaction(smallOnly, 50_000_000, 10, true)
  assert.equal(insufficient.status, "insufficient")

  const big = [DEFAULT_UTXO_COINS[2]] // 0.80 BTC
  const noChange = evaluateUtxoTransaction(big, 50_000_000, 10, false)
  assert.equal(noChange.status, "missing-change-warning")
  assert.ok(noChange.overpaidFeeSats > 29_000_000)

  const valid = evaluateUtxoTransaction(big, 50_000_000, 10, true)
  assert.equal(valid.status, "valid")
  assert.equal(valid.outputCount, 2)
  assert.equal(valid.recipientSats + valid.changeSats + valid.effectiveFeeSats, big[0].amountSats)
})

test("packMempool orders transactions by fee rate regardless of BTC value", () => {
  const lowFee = packMempool(DEFAULT_MEMPOOL_TXS, {
    id: "user",
    label: "Vaša transakcija",
    vbytes: 210,
    feeRateSatVb: 2,
    amountDisplay: "100 BTC",
  })
  assert.equal(lowFee.userBlockNumber, 3)

  const highFee = packMempool(DEFAULT_MEMPOOL_TXS, {
    id: "user",
    label: "Vaša transakcija",
    vbytes: 210,
    feeRateSatVb: 35,
    amountDisplay: "0,01 BTC",
  })
  assert.equal(highFee.userBlockNumber, 1)
  assert.equal(highFee.blocks[0][0].isUser, true)
})

test("mining finds valid PoW nonce and chain tampering breaks downstream blocks", () => {
  const mined = mineBlockBatch(1, "0".repeat(64), "test", 0, 50_000, 2)
  assert.equal(mined.found, true)
  assert.ok(mined.hash.startsWith("00"))

  const checked = verifyBlock(
    { blockNumber: 1, prevHash: "0".repeat(64), data: "test", nonce: mined.nonce },
    2
  )
  assert.equal(checked.valid, true)

  const chain = createInitialChain("Vaša testna transakcija", 2)
  const initialEval = evaluateChain(chain, 2)
  assert.equal(initialEval.allValid, true)
  assert.equal(initialEval.firstBrokenIndex, -1)

  const tampered = chain.map((b, idx) =>
    idx === 1 ? { ...b, data: "Blok #2 · Ana plaća Marku 999,00 BTC" } : b
  )
  const brokenEval = evaluateChain(tampered, 2)
  assert.equal(brokenEval.allValid, false)
  assert.equal(brokenEval.firstBrokenIndex, 1)
  assert.equal(brokenEval.blocks[0].valid, true)
  assert.equal(brokenEval.blocks[1].valid, false)
  assert.equal(brokenEval.blocks[2].valid, false)
  assert.equal(brokenEval.blocks[3].valid, false)
})

test("difficulty adjustment and halving schedule match Bitcoin protocol invariants", () => {
  const halved = simulateDifficultyAdjustment(0.5)
  assert.equal(halved.preRetargetBlockMinutes, 20)
  assert.equal(halved.clampedAdjustmentPercent, -50)
  assert.equal(halved.postRetargetBlockMinutes, 10)

  const extreme = simulateDifficultyAdjustment(6)
  assert.equal(extreme.wasClamped, true)
  assert.equal(extreme.clampedAdjustmentPercent, 300)

  const schedule = buildHalvingSchedule()
  assert.equal(schedule.epochs.length, 33)
  assert.equal(schedule.epochs[0].subsidyBtc, 50)
  assert.equal(schedule.epochs[4].subsidyBtc, 3.125)
  assert.ok(
    schedule.totalSupplyBtc > 20_999_999 && schedule.totalSupplyBtc < 21_000_000
  )
})

test("full node validation accepts valid block and rejects inflation or double spend", () => {
  assert.equal(validateCandidateBlock(CANDIDATE_BLOCKS[0], "accept").correct, true)
  assert.equal(validateCandidateBlock(CANDIDATE_BLOCKS[1], "reject").correct, true)
  assert.equal(validateCandidateBlock(CANDIDATE_BLOCKS[1], "accept").correct, false)
  assert.equal(validateCandidateBlock(CANDIDATE_BLOCKS[2], "reject").correct, true)
})

test("mastery rank and 4-layer block progress scale across seals and quizzes", () => {
  const initial = getMasteryRank([], [])
  assert.equal(initial.level, 1)
  assert.equal(initial.title, "Promatrač")
  assert.equal(initial.scorePct, 0)
  assert.deepEqual(initial.blockLayersUnlocked, [false, false, false, false])

  const mid = getMasteryRank(
    ["double-spend", "hash", "signature", "utxo"],
    ["double-spend", "hash"]
  )
  assert.equal(mid.level, 2)
  assert.equal(mid.title, "Graditelj transakcija")
  assert.deepEqual(mid.blockLayersUnlocked, [true, true, false, false])

  const allIds = HOW_BITCOIN_CHAPTERS.map((c) => c.id)
  const master = getMasteryRank(allIds, allIds)
  assert.equal(master.level, 4)
  assert.equal(master.title, "Suvereni verifikator")
  assert.equal(master.scorePct, 100)
  assert.deepEqual(master.blockLayersUnlocked, [true, true, true, true])
})
