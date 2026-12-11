import { useEffect, useMemo, useState } from "react"
import { Anchor, ArrowUpRight, Radio } from "lucide-react"

import type { BitcoinSnapshot } from "@/lib/bitcoinSnapshot"
import {
  DEFAULT_MEMPOOL_TXS,
  packMempool,
} from "@/lib/howBitcoinWorks"
import type { MempoolVisualState } from "./exhibits/MempoolExhibit3D"

type MempoolLabProps = {
  unlocked: boolean
  userVbytes: number
  userFeeRateSatVb: number
  onFeeRateChange: (rate: number) => void
  snapshot: BitcoinSnapshot | null
  onUnlock: () => void
  onVisualStateChange?: (state: MempoolVisualState) => void
}

const BLOCK_CAPACITY_VB = 1800

export function MempoolLab({
  unlocked,
  userVbytes,
  userFeeRateSatVb,
  onFeeRateChange,
  snapshot,
  onUnlock,
  onVisualStateChange,
}: MempoolLabProps) {
  const [txAmountBtc, setTxAmountBtc] = useState<"0,01 BTC" | "50,00 BTC">(
    "0,01 BTC"
  )
  const [hasAdjustedSlider, setHasAdjustedSlider] = useState(false)

  const packed = useMemo(
    () =>
      packMempool(
        DEFAULT_MEMPOOL_TXS,
        {
          id: "user-tx",
          label: "Vaša transakcija",
          vbytes: userVbytes,
          feeRateSatVb: userFeeRateSatVb,
          amountDisplay: txAmountBtc,
          isUser: true,
        },
        BLOCK_CAPACITY_VB
      ),
    [userVbytes, userFeeRateSatVb, txAmountBtc]
  )

  useEffect(() => {
    if (
      !unlocked &&
      hasAdjustedSlider &&
      packed.userBlockNumber === 1 &&
      userFeeRateSatVb <= packed.minRateForBlock1 + 10
    ) {
      onUnlock()
    }
  }, [unlocked, hasAdjustedSlider, packed, userFeeRateSatVb, onUnlock])

  useEffect(() => {
    onVisualStateChange?.({
      userFeeRateSatVb,
      userVbytes,
      userBlockNumber: packed.userBlockNumber,
      minRateForBlock1: packed.minRateForBlock1,
      block1FillRatio: Math.min(1, packed.block1UsedVb / BLOCK_CAPACITY_VB),
      block2FillRatio: Math.min(1, packed.block2UsedVb / BLOCK_CAPACITY_VB),
      txAmountBtc,
      block1Count: packed.blocks[0].length,
      block2Count: packed.blocks[1].length,
    })
  }, [userFeeRateSatVb, userVbytes, packed, txAmountBtc, onVisualStateChange])

  const liveFees = snapshot?.fees.value
  const totalFeeSats = userVbytes * userFeeRateSatVb

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
          <label className="block">
            <span className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold text-foreground">
              <span>Odaberite naknadu za svoju transakciju ({userVbytes} vB)</span>
              <strong className="tabular-nums text-[var(--hbw-copper)]">
                {userFeeRateSatVb} sat/vB · ukupno{" "}
                {totalFeeSats.toLocaleString("hr-HR")} sat
              </strong>
            </span>
            <input
              type="range"
              min={1}
              max={35}
              step={1}
              value={userFeeRateSatVb}
              aria-valuetext={`${userFeeRateSatVb} satoshija po virtualnom bajtu`}
              onChange={(event) => {
                setHasAdjustedSlider(true)
                onFeeRateChange(event.currentTarget.valueAsNumber)
              }}
              className="mt-2 block h-11 w-full cursor-pointer accent-primary"
            />
          </label>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-muted-foreground">
              Iznos koji šaljete (provjerite mijenja li cijenu karte):
            </span>
            <div className="flex gap-2" role="group" aria-label="Iznos prijenosa">
              {(["0,01 BTC", "50,00 BTC"] as const).map((amount) => (
                <button
                  key={amount}
                  type="button"
                  aria-pressed={txAmountBtc === amount}
                  onClick={() => setTxAmountBtc(amount)}
                  className={`min-h-10 rounded-lg border px-3 text-xs font-semibold tabular-nums ${
                    txAmountBtc === amount
                      ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                      : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  {amount}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-xs leading-5 text-muted-foreground" aria-live="polite">
            {packed.userBlockNumber === 1 ? (
              <>
                <strong className="text-[var(--hbw-valid)]">
                  Ukrcano na sljedeći trajekt (Blok #1).
                </strong>{" "}
                Minimalna konkurentna stopa za Blok #1 je oko{" "}
                <strong className="tabular-nums">{packed.minRateForBlock1} sat/vB</strong>.
              </>
            ) : (
              <>
                Pri stopi od{" "}
                <strong className="tabular-nums">{userFeeRateSatVb} sat/vB</strong>{" "}
                vaša transakcija čeka u{" "}
                <strong>Bloku #{packed.userBlockNumber}</strong>. Podižite stopu
                prema{" "}
                <strong className="tabular-nums">{packed.minRateForBlock1} sat/vB</strong>{" "}
                da uđete u prvi blok bez preplaćivanja.
              </>
            )}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              <Radio className="size-3.5 text-[var(--hbw-valid)]" aria-hidden="true" />
              Stvarna Bitcoin mreža upravo sada
            </span>
            <a
              href="/bitcoin-danas/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline underline-offset-4"
            >
              Bitcoin danas
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          {liveFees ? (
            <dl className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4 lg:grid-cols-2">
              <div className="rounded-lg bg-muted/40 p-2.5">
                <dt className="text-muted-foreground">Brzo (sljedeći blok)</dt>
                <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                  {liveFees.fastest} sat/vB
                </dd>
              </div>
              <div className="rounded-lg bg-muted/40 p-2.5">
                <dt className="text-muted-foreground">~30 minuta</dt>
                <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                  {liveFees.halfHour} sat/vB
                </dd>
              </div>
              <div className="rounded-lg bg-muted/40 p-2.5">
                <dt className="text-muted-foreground">Ekonomično</dt>
                <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                  {liveFees.economy} sat/vB
                </dd>
              </div>
              <div className="rounded-lg bg-muted/40 p-2.5">
                <dt className="text-muted-foreground">U čekaonici</dt>
                <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                  {liveFees.mempoolTransactions.toLocaleString("hr-HR")} tx
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              U stvarnoj mreži naknada se izražava u satoshijima po virtualnom
              bajtu (sat/vB). Prijenos od 10 € i 10 milijuna € zauzima isti
              prostor na palubi ako ima isti broj ulaza i izlaza.
            </p>
          )}
        </div>
      </div>

      {/* Visual Proportional Block Decks */}
      <div className="grid gap-4 md:grid-cols-3">
        {(
          [
            {
              num: 1,
              title: "Sljedeći blok (#1)",
              subtitle: `${packed.block1UsedVb} / ${BLOCK_CAPACITY_VB} vB`,
            },
            {
              num: 2,
              title: "Drugi blok (#2)",
              subtitle: `${packed.block2UsedVb} / ${BLOCK_CAPACITY_VB} vB`,
            },
            {
              num: 3,
              title: "Ostatak čekaonice",
              subtitle: "Čeka mirniji promet",
            },
          ] as const
        ).map((slot, index) => (
          <div key={slot.num} className="hbw-mempool-slot">
            <div className="flex items-center justify-between gap-2 pb-2">
              <div className="flex items-center gap-2">
                <Anchor className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
                <strong className="text-sm font-semibold text-foreground">
                  {slot.title}
                </strong>
              </div>
              <span className="text-xs tabular-nums text-muted-foreground">
                {slot.subtitle}
              </span>
            </div>

            {/* Proportional visual deck bar */}
            <div
              className="mb-3 flex h-4 w-full overflow-hidden rounded-md border border-border bg-card p-0.5"
              aria-hidden="true"
            >
              {packed.blocks[index].map((tx) => {
                const widthPct = Math.max(
                  6,
                  Math.round((tx.vbytes / BLOCK_CAPACITY_VB) * 100)
                )
                return (
                  <span
                    key={tx.id}
                    style={{ width: `${widthPct}%` }}
                    title={`${tx.label}: ${tx.vbytes} vB @ ${tx.feeRateSatVb} sat/vB`}
                    className={`mr-0.5 h-full rounded-[2px] ${
                      tx.isUser
                        ? "bg-[var(--hbw-copper)]"
                        : slot.num === 1
                          ? "bg-[var(--hbw-valid)] opacity-75"
                          : "bg-muted-foreground/35"
                    }`}
                  />
                )
              })}
            </div>

            <ul className="space-y-1.5">
              {packed.blocks[index].map((tx) => (
                <li
                  key={tx.id}
                  data-user={tx.isUser ? "true" : "false"}
                  className="hbw-mempool-tx"
                >
                  <span className="truncate">
                    {tx.label}
                    {tx.isUser ? ` (${tx.amountDisplay})` : ""}
                  </span>
                  <span className="hbw-mono shrink-0 text-xs tabular-nums">
                    {tx.feeRateSatVb} sat/vB
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
