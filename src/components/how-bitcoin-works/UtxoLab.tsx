import { useEffect, useMemo, useState } from "react"
import { AlertTriangle, CheckCircle2, Coins } from "lucide-react"

import {
  DEFAULT_UTXO_COINS,
  SATS_PER_BTC,
  evaluateUtxoTransaction,
  formatBtcFromSats,
} from "@/lib/howBitcoinWorks"
import type { UtxoVisualState } from "./exhibits/UtxoExhibit3D"

type UtxoLabProps = {
  unlocked: boolean
  recipient?: string
  amountBtc?: number
  onTxConfigured: (info: {
    summary: string
    vbytes: number
    feeRateSatVb: number
  }) => void
  onUnlock: () => void
  onVisualStateChange?: (state: UtxoVisualState) => void
}

const DEFAULT_TARGET_RECIPIENT_SATS = 50_000_000 // 0.50 BTC
const MAX_PLAYABLE_TARGET_SATS = 135_000_000 // 1.35 BTC (available tiles sum to 1.40 BTC)

export function UtxoLab({
  unlocked,
  recipient,
  amountBtc,
  onTxConfigured,
  onUnlock,
  onVisualStateChange,
}: UtxoLabProps) {
  const activeRecipient = recipient?.trim() || "Primatelj"
  const hasSignedTx =
    Boolean(recipient?.trim()) ||
    (typeof amountBtc === "number" && Number.isFinite(amountBtc) && amountBtc > 0)
  const targetRecipientSats =
    typeof amountBtc === "number" && Number.isFinite(amountBtc) && amountBtc > 0
      ? Math.min(MAX_PLAYABLE_TARGET_SATS, Math.max(5_000_000, Math.round(amountBtc * SATS_PER_BTC)))
      : DEFAULT_TARGET_RECIPIENT_SATS

  const [selectedIds, setSelectedIds] = useState<string[]>(["utxo-1"])
  const [feeRateSatVb, setFeeRateSatVb] = useState(14)
  const [includeChange, setIncludeChange] = useState(true)
  const [hasInteracted, setHasInteracted] = useState(false)

  const selectedUtxos = useMemo(
    () => DEFAULT_UTXO_COINS.filter((u) => selectedIds.includes(u.id)),
    [selectedIds]
  )

  const evaluation = useMemo(
    () =>
      evaluateUtxoTransaction(
        selectedUtxos,
        targetRecipientSats,
        feeRateSatVb,
        includeChange
      ),
    [selectedUtxos, targetRecipientSats, feeRateSatVb, includeChange]
  )

  useEffect(() => {
    if (evaluation.status === "valid") {
      onTxConfigured({
        summary: `${formatBtcFromSats(targetRecipientSats, 2)} -> ${activeRecipient} · kusur ${formatBtcFromSats(evaluation.changeSats)} · ${evaluation.estimatedVbytes} vB`,
        vbytes: evaluation.estimatedVbytes,
        feeRateSatVb,
      })
    }
  }, [
    evaluation,
    feeRateSatVb,
    targetRecipientSats,
    activeRecipient,
    onTxConfigured,
  ])

  useEffect(() => {
    if (
      !unlocked &&
      hasInteracted &&
      evaluation.status === "valid" &&
      includeChange &&
      evaluation.changeSats > 0
    ) {
      onUnlock()
    }
  }, [unlocked, hasInteracted, evaluation, includeChange, onUnlock])

  useEffect(() => {
    onVisualStateChange?.({
      selectedAmountsBtc: selectedUtxos.map((u) => u.amountSats / SATS_PER_BTC),
      inputBtc: evaluation.inputSumSats / SATS_PER_BTC,
      recipientBtc: targetRecipientSats / SATS_PER_BTC,
      changeBtc: evaluation.changeSats / SATS_PER_BTC,
      feeSats: evaluation.effectiveFeeSats,
      includeChange,
      status: evaluation.status,
      recipientLabel: activeRecipient,
    })
  }, [
    selectedUtxos,
    evaluation,
    targetRecipientSats,
    includeChange,
    activeRecipient,
    onVisualStateChange,
  ])

  const toggleUtxo = (id: string) => {
    setHasInteracted(true)
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // Proportional bar widths for visual balance flow
  const totalOut = Math.max(1, evaluation.inputSumSats)
  const recipientPct =
    evaluation.status === "insufficient" || evaluation.status === "no-inputs"
      ? 0
      : Math.max(6, Math.round((targetRecipientSats / totalOut) * 100))
  const changePct =
    evaluation.changeSats > 0
      ? Math.max(6, Math.round((evaluation.changeSats / totalOut) * 100))
      : 0
  const feePct =
    evaluation.status === "insufficient" || evaluation.status === "no-inputs"
      ? 0
      : Math.max(3, 100 - recipientPct - changePct)

  return (
    <div className="space-y-6">
      {hasSignedTx ? (
        <p className="rounded-xl border border-[var(--hbw-copper-border)] bg-[var(--hbw-copper-soft)] px-4 py-2.5 text-xs font-medium text-foreground">
          Nastavak transakcije iz 3. koraka:{" "}
          <strong className="tabular-nums">
            {formatBtcFromSats(targetRecipientSats, 2)}
          </strong>{" "}
          za primatelja <strong>{activeRecipient}</strong>.
        </p>
      ) : null}

      {/* Proportional UTXO Input -> Output Bar Flow */}
      <div className="rounded-xl border border-border bg-muted/25 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
          <span>Proporcionalni tok transakcije (ulazi = izlazi + naknada)</span>
          <span className="tabular-nums text-foreground">
            Ulazi: {formatBtcFromSats(evaluation.inputSumSats, 2)}
          </span>
        </div>
        <div
          className="mt-3 flex h-7 w-full overflow-hidden rounded-lg border border-border bg-card"
          role="img"
          aria-label="Proporcionalna raspodjela ulaza između primatelja, vašeg kusura i naknade rudaru"
        >
          {evaluation.status === "insufficient" ||
          evaluation.status === "no-inputs" ? (
            <div className="flex w-full items-center justify-center bg-muted px-2 text-xs font-medium text-muted-foreground">
              {evaluation.status === "no-inputs"
                ? "Odaberite barem jednu pločicu ispod"
                : `Nedostaje još ${formatBtcFromSats(targetRecipientSats + evaluation.recommendedFeeSats - evaluation.inputSumSats, 4)}`}
            </div>
          ) : (
            <>
              <div
                style={{ width: `${recipientPct}%` }}
                className="flex items-center justify-center truncate bg-[var(--btcp-navy)] px-2 text-[11px] font-semibold text-white"
              >
                {activeRecipient} {formatBtcFromSats(targetRecipientSats, 2)}
              </div>
              {changePct > 0 ? (
                <div
                  style={{ width: `${changePct}%` }}
                  className="flex items-center justify-center truncate bg-[var(--hbw-valid)] px-2 text-[11px] font-semibold text-white dark:text-[#102019]"
                >
                  Kusur
                </div>
              ) : null}
              <div
                style={{ width: `${feePct}%` }}
                className={`flex items-center justify-center truncate px-1 text-[11px] font-semibold text-white ${
                  evaluation.status === "missing-change-warning"
                    ? "bg-[var(--hbw-invalid)]"
                    : "bg-[var(--hbw-copper)]"
                }`}
              >
                {evaluation.status === "missing-change-warning"
                  ? "Preplaćena naknada!"
                  : "Naknada"}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-foreground">
            1. Odaberite postojeće UTXO pločice za plaćanje{" "}
            <span className="tabular-nums">
              {formatBtcFromSats(targetRecipientSats, 2)}
            </span>{" "}
            ({activeRecipient})
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Ne možete odlomiti pola pločice — u transakciju unosite cijelu
            pločicu, a višak vraćate sebi kao novi UTXO (kusur).
          </p>
          <div
            role="group"
            aria-label="Dostupni UTXO ulazi"
            className="mt-3 grid grid-cols-2 gap-3"
          >
            {DEFAULT_UTXO_COINS.map((utxo) => {
              const pressed = selectedIds.includes(utxo.id)
              return (
                <button
                  key={utxo.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleUtxo(utxo.id)}
                  className="hbw-utxo-tile"
                >
                  <span className="flex w-full items-center justify-between text-xs font-semibold text-muted-foreground">
                    <span>{utxo.label}</span>
                    <Coins className="size-3.5 text-[var(--hbw-copper)]" aria-hidden="true" />
                  </span>
                  <strong className="text-lg font-semibold tabular-nums text-foreground">
                    {formatBtcFromSats(utxo.amountSats, 2)}
                  </strong>
                  <span className="text-xs text-muted-foreground">
                    {utxo.sourceNote}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-muted/35 p-4">
            <label className="block">
              <span className="flex items-baseline justify-between gap-2 text-sm font-semibold text-foreground">
                <span>2. Stopa naknade rudaru</span>
                <strong className="tabular-nums text-[var(--hbw-copper)]">
                  {feeRateSatVb} sat/vB
                </strong>
              </span>
              <input
                type="range"
                min={2}
                max={40}
                step={1}
                value={feeRateSatVb}
                aria-valuetext={`${feeRateSatVb} satoshija po virtualnom bajtu`}
                onChange={(event) => {
                  setHasInteracted(true)
                  setFeeRateSatVb(event.currentTarget.valueAsNumber)
                }}
                className="mt-2 block h-11 w-full cursor-pointer accent-primary"
              />
            </label>

            <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                checked={includeChange}
                onChange={(event) => {
                  setHasInteracted(true)
                  setIncludeChange(event.currentTarget.checked)
                }}
                className="size-4 accent-primary"
              />
              <span>Dodajte izlaz za kusur (povrat na vašu novu adresu)</span>
            </label>
          </div>

          <div
            className="rounded-xl border border-border bg-card p-4"
            aria-live="polite"
          >
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Rezultat transakcije ({evaluation.estimatedVbytes} vB)
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-muted/40 p-3">
                <dt className="text-xs text-muted-foreground">Ukupni ulazi</dt>
                <dd className="mt-0.5 font-semibold tabular-nums text-foreground">
                  {formatBtcFromSats(evaluation.inputSumSats, 4)}
                </dd>
              </div>
              <div className="rounded-lg bg-muted/40 p-3">
                <dt className="text-xs text-muted-foreground">
                  Za {activeRecipient}
                </dt>
                <dd className="mt-0.5 font-semibold tabular-nums text-foreground">
                  {formatBtcFromSats(targetRecipientSats, 4)}
                </dd>
              </div>
              <div className="rounded-lg bg-muted/40 p-3">
                <dt className="text-xs text-muted-foreground">
                  Vaš novi UTXO (kusur)
                </dt>
                <dd className="mt-0.5 font-semibold tabular-nums text-[var(--hbw-valid)]">
                  {formatBtcFromSats(evaluation.changeSats, 6)}
                </dd>
              </div>
              <div className="rounded-lg bg-muted/40 p-3">
                <dt className="text-xs text-muted-foreground">
                  Naknada rudaru (ostatak)
                </dt>
                <dd
                  className={`mt-0.5 font-semibold tabular-nums ${
                    evaluation.status === "missing-change-warning"
                      ? "text-[var(--hbw-invalid)]"
                      : "text-foreground"
                  }`}
                >
                  {evaluation.effectiveFeeSats.toLocaleString("hr-HR")} sat
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div
        className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
          evaluation.status === "valid"
            ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
            : "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]"
        }`}
        aria-live="polite"
      >
        {evaluation.status === "valid" ? (
          <>
            <CheckCircle2
              className="mt-0.5 size-5 shrink-0 text-[var(--hbw-valid)]"
              aria-hidden="true"
            />
            <p>
              <strong>Valjana UTXO transakcija:</strong> stari odabrani ulazi
              se trajno troše, a nastaju novi izlazi za primatelja i za vaš
              kusur.
            </p>
          </>
        ) : evaluation.status === "missing-change-warning" ? (
          <>
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0 text-[var(--hbw-invalid)]"
              aria-hidden="true"
            />
            <p>
              <strong>Oprez — zaboravljen kusur!</strong> U Bitcoinu je
              naknada sve ono od ulaza što niste izričito poslali nekamo. Bez
              izlaza za kusur,{" "}
              <strong className="tabular-nums">
                {formatBtcFromSats(evaluation.overpaidFeeSats, 4)}
              </strong>{" "}
              viška otišlo bi izravno rudaru!
            </p>
          </>
        ) : evaluation.status === "insufficient" ? (
          <>
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0 text-[var(--hbw-invalid)]"
              aria-hidden="true"
            />
            <p>
              Odabrani ulazi nisu dovoljni za{" "}
              {formatBtcFromSats(targetRecipientSats, 2)} i naknadu. Odaberite
              dodatnu UTXO pločicu.
            </p>
          </>
        ) : (
          <>
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0 text-[var(--hbw-invalid)]"
              aria-hidden="true"
            />
            <p>Odaberite barem jednu UTXO pločicu za početak transakcije.</p>
          </>
        )}
      </div>
    </div>
  )
}
