import { useEffect, useState } from "react"
import { CheckCircle2, KeyRound, RefreshCw, ShieldAlert, Signature } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  createSigningIdentity,
  signTransactionText,
  verifyTransactionSignature,
  type SigningIdentity,
} from "@/lib/howBitcoinWorks"
import type { SignatureVisualState } from "./exhibits/SignatureExhibit3D"

type SignatureLabProps = {
  unlocked: boolean
  initialTxSummary: string
  onValidSignedTx: (
    txSummary: string,
    details: { recipient: string; amountBtc: number }
  ) => void
  onUnlock: () => void
  onVisualStateChange?: (state: SignatureVisualState) => void
  hideDiagram?: boolean
}

function parseTxSummary(summary: string): {
  recipient: string
  amountBtc: number
} {
  const amountMatch = summary.match(/(\d+(?:[.,]\d+)?)\s*BTC/i)
  const recipientMatch = summary.match(/(?:->|→)\s*([^·\n]+)$/)
  const parsedAmount = amountMatch
    ? Number.parseFloat(amountMatch[1].replace(",", "."))
    : 0.25
  const amountBtc =
    Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0.25
  const recipient = recipientMatch?.[1]?.trim() || "Ana"
  return { recipient, amountBtc }
}

function formatTxMessage(amountBtc: number, recipient: string): string {
  const formattedAmount = amountBtc.toLocaleString("hr-HR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `Šaljem ${formattedAmount} BTC -> ${recipient.trim() || "Ana"}`
}

export function SignatureLab({
  unlocked,
  initialTxSummary,
  onValidSignedTx,
  onUnlock,
  onVisualStateChange,
  hideDiagram = false,
}: SignatureLabProps) {
  const initialParsed = parseTxSummary(initialTxSummary)
  const [identity, setIdentity] = useState<SigningIdentity | null>(null)
  const [recipient, setRecipient] = useState(initialParsed.recipient)
  const [amountBtc, setAmountBtc] = useState(initialParsed.amountBtc)
  const [draftMessage, setDraftMessage] = useState(initialTxSummary)
  const [signatureHex, setSignatureHex] = useState("")
  const [signedOriginalMessage, setSignedOriginalMessage] = useState("")
  const [networkReceivedMessage, setNetworkReceivedMessage] =
    useState(initialTxSummary)
  const [isValid, setIsValid] = useState<boolean | null>(null)
  const [hasTestedTamper, setHasTestedTamper] = useState(false)
  const [keyGenSeq, setKeyGenSeq] = useState(0)

  useEffect(() => {
    let active = true
    void createSigningIdentity("initial-bitcoin-identity").then((created) => {
      if (active) setIdentity(created)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!identity || !signatureHex) {
      return
    }
    let active = true
    void verifyTransactionSignature(
      identity,
      networkReceivedMessage,
      signatureHex
    ).then((result) => {
      if (!active) return
      setIsValid(result)
      if (!result && networkReceivedMessage !== signedOriginalMessage) {
        setHasTestedTamper(true)
      }
    })
    return () => {
      active = false
    }
  }, [identity, signatureHex, networkReceivedMessage, signedOriginalMessage])

  useEffect(() => {
    if (!unlocked && signatureHex && hasTestedTamper) {
      onUnlock()
    }
  }, [unlocked, signatureHex, hasTestedTamper, onUnlock])

  const handleRegenerateKeys = async () => {
    const fresh = await createSigningIdentity()
    setIdentity(fresh)
    setSignatureHex("")
    setSignedOriginalMessage("")
    setIsValid(null)
    setKeyGenSeq((seq) => seq + 1)
  }

  const handleSign = async () => {
    if (!identity) return
    const sig = await signTransactionText(identity, draftMessage)
    const parsed = parseTxSummary(draftMessage)
    setSignatureHex(sig)
    setSignedOriginalMessage(draftMessage)
    setNetworkReceivedMessage(draftMessage)
    onValidSignedTx(draftMessage, {
      recipient: recipient.trim() || parsed.recipient,
      amountBtc: Number.isFinite(amountBtc) && amountBtc > 0 ? amountBtc : parsed.amountBtc,
    })
  }

  const handleRecipientChange = (nextRecipient: string) => {
    setRecipient(nextRecipient)
    setDraftMessage(formatTxMessage(amountBtc, nextRecipient))
  }

  const handleAmountChange = (nextAmount: number) => {
    const safeAmount =
      Number.isFinite(nextAmount) && nextAmount > 0
        ? Math.min(1.25, Math.max(0.05, Math.round(nextAmount * 100) / 100))
        : 0.25
    setAmountBtc(safeAmount)
    setDraftMessage(formatTxMessage(safeAmount, recipient))
  }

  const handleDraftMessageChange = (nextMessage: string) => {
    setDraftMessage(nextMessage)
    const parsed = parseTxSummary(nextMessage)
    setRecipient(parsed.recipient)
    setAmountBtc(parsed.amountBtc)
  }

  const simulateTamper = () => {
    if (!signatureHex) return
    setNetworkReceivedMessage((prev) => {
      const parsed = parseTxSummary(prev)
      if (parsed.recipient !== "Ivan") {
        return prev.replace(parsed.recipient, "Ivan")
      }
      if (!prev.includes("9,99")) {
        return prev.replace(/(\d+(?:[.,]\d+)?)\s*BTC/i, "9,99 BTC")
      }
      return `${prev} (izmijenjeno)`
    })
  }

  const displayedValid = !identity || !signatureHex ? null : isValid

  useEffect(() => {
    onVisualStateChange?.({
      hasKeys: Boolean(identity),
      isSigned: Boolean(signatureHex),
      isValid: displayedValid,
      isTampered:
        Boolean(signatureHex) && networkReceivedMessage !== signedOriginalMessage,
      recipient,
      amountBtc,
      keyGenSeq,
    })
  }, [
    identity,
    signatureHex,
    displayedValid,
    networkReceivedMessage,
    signedOriginalMessage,
    recipient,
    amountBtc,
    keyGenSeq,
    onVisualStateChange,
  ])

  const sealStroke =
    displayedValid === true
      ? "var(--hbw-valid)"
      : displayedValid === false
        ? "var(--hbw-invalid)"
        : "var(--border)"

  return (
    <div className="space-y-6">
      {/* Visual Signing vs Verification Diagram */}
      {!hideDiagram ? (
      <svg
        viewBox="0 0 680 120"
        className="w-full rounded-xl border border-border bg-muted/25 p-2"
        role="img"
        aria-label="Shema potpisivanja privatnim ključem i provjere javnim ključem na mreži"
      >
        <line x1="175" y1="60" x2="250" y2="60" stroke="var(--hbw-copper)" strokeWidth="2.5" />
        <line x1="415" y1="60" x2="490" y2="60" stroke={sealStroke} strokeWidth="2.5" strokeDasharray={displayedValid === false ? "5 5" : undefined} />

        <rect x="20" y="24" width="155" height="72" rx="12" fill="var(--card)" stroke="var(--hbw-copper-border)" strokeWidth="1.5" />
        <text x="97" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
          Privatni ključ + Poruka
        </text>
        <text x="97" y="72" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.7">
          {signatureHex ? "Potpisano ✓" : "Čeka potpis"}
        </text>

        <rect x="250" y="24" width="165" height="72" rx="12" fill="var(--hbw-copper-soft)" stroke="var(--hbw-copper)" strokeWidth="1.5" />
        <text x="332" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
          Digitalni potpis
        </text>
        <text x="332" y="72" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">
          {signatureHex ? `${signatureHex.slice(0, 14)}...` : "Bez otkrivanja tajne"}
        </text>

        <rect
          x="490"
          y="24"
          width="170"
          height="72"
          rx="12"
          fill={
            displayedValid === true
              ? "var(--hbw-valid-soft)"
              : displayedValid === false
                ? "var(--hbw-invalid-soft)"
                : "var(--card)"
          }
          stroke={sealStroke}
          strokeWidth="1.5"
        />
        <text x="575" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
          Provjera na mreži
        </text>
        <text x="575" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill={sealStroke}>
          {displayedValid === true
            ? "Pečat VALJAN ✓"
            : displayedValid === false
              ? "Pečat SLOMLJEN ✕"
              : "Čeka poruku"}
        </text>
      </svg>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/35 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <KeyRound className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
              Vaš par ključeva
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRegenerateKeys}
              className="min-h-10 gap-1.5 text-xs"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              Novi ključevi
            </Button>
          </div>
          <dl className="mt-3 space-y-2 text-xs">
            <div>
              <dt className="font-semibold text-muted-foreground">
                Privatni ključ (tajna):
              </dt>
              <dd className="hbw-mono mt-0.5 text-foreground">
                {identity?.privatePreview ?? "Generiranje..."}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-muted-foreground">
                Javna adresa (svi je smiju vidjeti):
              </dt>
              <dd className="hbw-mono mt-0.5 break-all text-foreground">
                {identity?.addressPreview ?? "Generiranje..."}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-border bg-muted/35 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">
                Primatelj
              </span>
              <input
                type="text"
                value={recipient}
                maxLength={28}
                onChange={(event) => handleRecipientChange(event.currentTarget.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">
                Iznos (BTC)
              </span>
              <input
                type="number"
                min={0.05}
                max={1.25}
                step={0.05}
                value={amountBtc}
                onChange={(event) =>
                  handleAmountChange(event.currentTarget.valueAsNumber)
                }
                className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm tabular-nums text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>
          <label className="mt-3 block">
            <span className="text-sm font-semibold text-foreground">
              1. Poruka transakcije koju potpisujete
            </span>
            <input
              type="text"
              value={draftMessage}
              onChange={(event) =>
                handleDraftMessageChange(event.currentTarget.value)
              }
              className="mt-2 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              onClick={handleSign}
              disabled={!identity}
              className="min-h-11 gap-2"
            >
              <Signature className="size-4" aria-hidden="true" />
              Potpišite privatnim ključem
            </Button>
          </div>
          {signatureHex ? (
            <p className="hbw-mono mt-3 break-all text-xs leading-5 text-muted-foreground">
              Potpis: {signatureHex.slice(0, 72)}...
            </p>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-foreground">
              2. Provjera na mreži (isprobajte ulogu napadača)
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Nakon potpisivanja izmijenite jedno slovo ili znamenku u poruci
              koja putuje mrežom — potpis ostaje isti, a provjera pada.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!signatureHex}
            onClick={simulateTamper}
            className="min-h-11"
          >
            Krivotvorite primatelja/iznos
          </Button>
        </div>

        <label className="mt-3 block">
          <span className="sr-only">Poruka koju primaju čvorovi na mreži</span>
          <input
            type="text"
            value={networkReceivedMessage}
            onChange={(event) =>
              setNetworkReceivedMessage(event.currentTarget.value)
            }
            disabled={!signatureHex}
            className="min-h-11 w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground disabled:opacity-60"
          />
        </label>

        <div
          className={`mt-4 flex items-start gap-3 rounded-xl border p-4 text-sm ${
            displayedValid === true
              ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
              : displayedValid === false
                ? "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]"
                : "border-border bg-muted/35"
          }`}
          aria-live="polite"
        >
          {displayedValid === true ? (
            <>
              <CheckCircle2
                className="mt-0.5 size-5 shrink-0 text-[var(--hbw-valid)]"
                aria-hidden="true"
              />
              <p>
                <strong>Potpis je VALJAN.</strong> Mreža matematički potvrđuje
                da je poruku odobrio vlasnik privatnog ključa — bez otkrivanja
                samog ključa.
              </p>
            </>
          ) : displayedValid === false ? (
            <>
              <ShieldAlert
                className="mt-0.5 size-5 shrink-0 text-[var(--hbw-invalid)]"
                aria-hidden="true"
              />
              <p>
                <strong>Potpis je NEVALJAN!</strong> Poruka na mreži ne
                odgovara potpisanom zapisu. Čvorovi odmah odbijaju transakciju.
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">
              Najprije potpišite transakciju iznad kako bi mreža mogla provjeriti
              potpis.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
