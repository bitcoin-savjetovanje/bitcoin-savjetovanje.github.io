import { useEffect, useMemo, useRef, useState } from "react"
import { CheckCircle2, Cpu, Hammer, Play, ShieldCheck, Square } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  GENESIS_PREV_HASH,
  formatBlockHeader,
  hashMatchesDifficulty,
  mineBlockBatch,
  sha256Hex,
  verifyBlock,
} from "@/lib/howBitcoinWorks"
import type { MinedBlockRecord } from "@/lib/howBitcoinWorksProgress"
import type { MiningVisualState } from "./exhibits/MiningExhibit3D"

type MiningLabProps = {
  unlocked: boolean
  blockPayload: string
  savedMinedBlock: MinedBlockRecord | null
  onMinedBlock: (record: MinedBlockRecord) => void
  onUnlock: () => void
  onVisualStateChange?: (state: MiningVisualState) => void
}

export function MiningLab({
  unlocked,
  blockPayload,
  savedMinedBlock,
  onMinedBlock,
  onUnlock,
  onVisualStateChange,
}: MiningLabProps) {
  const [difficulty, setDifficulty] = useState<2 | 3 | 4>(3)
  const [nonce, setNonce] = useState(savedMinedBlock?.nonce ?? 0)
  const [mining, setMining] = useState(false)
  const [attempts, setAttempts] = useState(savedMinedBlock?.attempts ?? 0)
  const [elapsedMs, setElapsedMs] = useState<number>(0)
  const [verificationResult, setVerificationResult] = useState<{
    valid: boolean
    elapsedMs: number
  } | null>(null)

  const miningActiveRef = useRef(false)
  const timerRef = useRef<number | null>(null)
  const prevHash = useMemo(() => `${GENESIS_PREV_HASH.slice(0, 16)}8b4e`, [])

  const currentHash = useMemo(
    () => sha256Hex(formatBlockHeader(891204, prevHash, blockPayload, nonce)),
    [prevHash, blockPayload, nonce]
  )
  const isValid = hashMatchesDifficulty(currentHash, difficulty)

  useEffect(() => {
    return () => {
      miningActiveRef.current = false
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (
      !unlocked &&
      isValid &&
      difficulty >= 3 &&
      verificationResult?.valid === true
    ) {
      onUnlock()
    }
  }, [unlocked, isValid, difficulty, verificationResult, onUnlock])

  useEffect(() => {
    onVisualStateChange?.({
      difficulty,
      nonce,
      attempts,
      mining,
      isValid,
      verifiedValid: verificationResult ? verificationResult.valid : null,
      currentHashPrefix: currentHash.slice(0, 8),
    })
  }, [
    difficulty,
    nonce,
    attempts,
    mining,
    isValid,
    verificationResult,
    currentHash,
    onVisualStateChange,
  ])

  const stopMining = () => {
    miningActiveRef.current = false
    setMining(false)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  const startMining = () => {
    if (miningActiveRef.current) return
    setVerificationResult(null)
    setMining(true)
    miningActiveRef.current = true
    const startTime = performance.now()
    let cursorNonce = isValid ? 0 : nonce
    let totalAttempts = 0

    const stepBatch = () => {
      if (!miningActiveRef.current) return
      const batch = mineBlockBatch(
        891204,
        prevHash,
        blockPayload,
        cursorNonce,
        1400,
        difficulty
      )
      totalAttempts += batch.attempts
      setNonce(batch.nonce)
      setAttempts(totalAttempts)
      setElapsedMs(Math.round(performance.now() - startTime))

      if (batch.found) {
        miningActiveRef.current = false
        setMining(false)
        onMinedBlock({
          nonce: batch.nonce,
          hash: batch.hash,
          attempts: totalAttempts,
          difficulty,
        })
        return
      }

      cursorNonce = batch.nonce + 1
      timerRef.current = window.setTimeout(stepBatch, 0)
    }

    stepBatch()
  }

  const handleManualStep = () => {
    stopMining()
    setVerificationResult(null)
    setNonce((prev) => prev + 1)
    setAttempts((prev) => prev + 1)
  }

  const handleVerifyOnce = () => {
    const result = verifyBlock(
      { blockNumber: 891204, prevHash, data: blockPayload, nonce },
      difficulty
    )
    setVerificationResult({ valid: result.valid, elapsedMs: result.elapsedMs })
  }

  const hashRatePerSec =
    elapsedMs > 20 ? Math.round((attempts / elapsedMs) * 1000) : 0

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Zaglavlje bloka #891.204
          </p>
          <dl className="mt-3 space-y-2 text-xs">
            <div>
              <dt className="font-semibold text-muted-foreground">
                Transakcija u bloku:
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-foreground">
                {blockPayload}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-muted-foreground">
                Prethodni pečat:
              </dt>
              <dd className="hbw-mono mt-0.5 text-muted-foreground">
                {prevHash}
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <span className="font-semibold text-muted-foreground">
                Traženi početak (težina):
              </span>
              <div className="flex gap-2" role="group" aria-label="Odaberite težinu rudarenja">
                {([2, 3, 4] as const).map((zeros) => (
                  <button
                    key={zeros}
                    type="button"
                    aria-pressed={difficulty === zeros}
                    onClick={() => {
                      stopMining()
                      setVerificationResult(null)
                      setDifficulty(zeros)
                    }}
                    className={`min-h-10 rounded-lg border px-3 text-xs font-semibold hbw-mono ${
                      difficulty === zeros
                        ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {"0".repeat(zeros)}...
                  </button>
                ))}
              </div>
            </div>
          </dl>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleManualStep}
              disabled={mining}
              className="min-h-11 gap-2"
            >
              <Hammer className="size-4" aria-hidden="true" />
              Nonce +1 (ručno)
            </Button>
            {mining ? (
              <Button
                type="button"
                variant="destructive"
                onClick={stopMining}
                className="min-h-11 gap-2"
              >
                <Square className="size-4" aria-hidden="true" />
                Zaustavite
              </Button>
            ) : (
              <Button
                type="button"
                onClick={startMining}
                className="min-h-11 gap-2"
              >
                <Play className="size-4" aria-hidden="true" />
                Pokrenite rudarenje
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div
            className={`rounded-xl border p-4 sm:p-5 ${
              isValid
                ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
                : "border-border bg-card"
            }`}
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                <Cpu className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
                Rezultat SHA-256 pokušaja
              </span>
              <span
                className={`hbw-badge ${
                  isValid ? "hbw-badge--valid" : "hbw-badge--copper"
                }`}
              >
                {isValid
                  ? `Pronađen valjani pečat (${"0".repeat(difficulty)}...)`
                  : `Tražimo ${"0".repeat(difficulty)}...`}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg bg-background/70 p-2.5">
                <span className="text-muted-foreground">Nonce</span>
                <strong className="hbw-mono mt-0.5 block text-base text-foreground">
                  {nonce.toLocaleString("hr-HR")}
                </strong>
              </div>
              <div className="rounded-lg bg-background/70 p-2.5">
                <span className="text-muted-foreground">Pokušaja</span>
                <strong className="hbw-mono mt-0.5 block text-base text-foreground">
                  {attempts.toLocaleString("hr-HR")}
                </strong>
              </div>
              <div className="rounded-lg bg-background/70 p-2.5">
                <span className="text-muted-foreground">Brzina</span>
                <strong className="hbw-mono mt-0.5 block text-base text-foreground">
                  {hashRatePerSec > 0
                    ? `${hashRatePerSec.toLocaleString("hr-HR")}/s`
                    : "—"}
                </strong>
              </div>
            </div>

            <p className="hbw-mono mt-3 break-all text-xs leading-5 text-foreground">
              <strong
                className={
                  isValid
                    ? "text-[var(--hbw-valid)]"
                    : "text-[var(--hbw-copper)]"
                }
              >
                {currentHash.slice(0, difficulty)}
              </strong>
              {currentHash.slice(difficulty)}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/35 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs leading-5 text-muted-foreground">
                <strong className="block text-sm text-foreground">
                  Asimetrija dokaza i provjere
                </strong>
                Pronalazak je tražio {attempts.toLocaleString("hr-HR")} bacanja
                kockice. Provjera traži samo jedno računanje.
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={handleVerifyOnce}
                className="min-h-11 gap-2"
              >
                <ShieldCheck className="size-4" aria-hidden="true" />
                Provjerite blok jednim klikom
              </Button>
            </div>

            <div className="space-y-1.5 text-[11px]" aria-hidden="true">
              <div className="flex items-center gap-2">
                <span className="w-24 shrink-0 text-muted-foreground">
                  Rudarenje
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-card">
                  <div
                    className="h-full rounded-full bg-[var(--hbw-copper)] transition-[width] duration-200"
                    style={{
                      width: `${Math.min(100, Math.max(8, Math.log10(Math.max(10, attempts)) * 24))}%`,
                    }}
                  />
                </div>
                <span className="hbw-mono w-20 text-right text-foreground">
                  {attempts.toLocaleString("hr-HR")}×
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-24 shrink-0 text-muted-foreground">
                  Provjera
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-card">
                  <div className="h-full w-2 rounded-full bg-[var(--hbw-valid)]" />
                </div>
                <span className="hbw-mono w-20 text-right text-[var(--hbw-valid)]">
                  1× (&lt;1 ms)
                </span>
              </div>
            </div>
          </div>

          {verificationResult ? (
            <div
              className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-sm ${
                verificationResult.valid
                  ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
                  : "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]"
              }`}
              aria-live="polite"
            >
              <CheckCircle2
                className={`size-4 shrink-0 ${
                  verificationResult.valid
                    ? "text-[var(--hbw-valid)]"
                    : "text-[var(--hbw-invalid)]"
                }`}
                aria-hidden="true"
              />
              <span>
                {verificationResult.valid
                  ? `Valjano! Svaki čvor na svijetu ovo potvrđuje za ${verificationResult.elapsedMs} ms.`
                  : `Nevaljano (${verificationResult.elapsedMs} ms): hash još ne počinje s "${"0".repeat(difficulty)}".`}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
