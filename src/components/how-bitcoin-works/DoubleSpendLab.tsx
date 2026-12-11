import { useEffect, useState } from "react"
import { AlertTriangle, Building2, CheckCircle2, Copy, Network, RotateCcw, ShieldBan } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { ProblemVisualState } from "./exhibits/ProblemExhibit3D"

type LedgerMode = "file" | "bank" | "bitcoin"

type DoubleSpendLabProps = {
  unlocked: boolean
  onUnlock: () => void
  onVisualStateChange?: (state: ProblemVisualState) => void
  hideDiagram?: boolean
}

export function DoubleSpendLab({
  unlocked,
  onUnlock,
  onVisualStateChange,
  hideDiagram = false,
}: DoubleSpendLabProps) {
  const [mode, setMode] = useState<LedgerMode>("file")
  const [sentToAna, setSentToAna] = useState(false)
  const [sentToMarko, setSentToMarko] = useState(false)
  const [bankBlocked, setBankBlocked] = useState(false)
  const [rejectedDoubleSpend, setRejectedDoubleSpend] = useState(false)
  const [hasAttemptedBitcoinDoubleSpend, setHasAttemptedBitcoinDoubleSpend] =
    useState(false)
  const [triedModes, setTriedModes] = useState<Record<LedgerMode, boolean>>({
    file: true,
    bank: false,
    bitcoin: false,
  })
  const [statusMessage, setStatusMessage] = useState(
    "Imate digitalnu novčanicu od 1,00 jedinice. Pokušajte je poslati i Ani i Marku."
  )

  const resetRound = (nextMode: LedgerMode) => {
    setMode(nextMode)
    setSentToAna(false)
    setSentToMarko(false)
    setBankBlocked(false)
    setRejectedDoubleSpend(false)
    setTriedModes((prev) => ({ ...prev, [nextMode]: true }))

    if (nextMode === "file") {
      setStatusMessage(
        "Način 1 (obična datoteka): svako slanje stvara kopiju. Pokušajte poslati istu datoteku objema osobama."
      )
    } else if (nextMode === "bank") {
      setStatusMessage(
        "Način 2 (središnja banka): banka vodi jednu knjigu, ali ima potpunu vlast nad vašim računom."
      )
    } else {
      setStatusMessage(
        "Način 3 (zajednička knjiga mreže): nitko ne posjeduje knjigu, ali svi vide redoslijed zapisa."
      )
    }
  }

  const sendTo = (recipient: "ana" | "marko") => {
    if (mode === "bank" && bankBlocked) {
      setStatusMessage(
        "Banka je zamrznula račun — nijedna transakcija ne prolazi bez njezina dopuštenja."
      )
      return
    }

    if (recipient === "ana") {
      if (mode === "bitcoin" && sentToMarko) {
        setRejectedDoubleSpend(true)
        setHasAttemptedBitcoinDoubleSpend(true)
        setStatusMessage(
          "Mreža odbija slanje Ani: novac je već zabilježen na Marka. Dvostruko trošenje je spriječeno bez posrednika."
        )
        return
      }
      setSentToAna(true)
      if (mode === "file" && sentToMarko) {
        setStatusMessage(
          "Uspjeli ste poslati istu datoteku i Marku i Ani — novac sada postoji dvaput i postaje bezvrijedan."
        )
      } else {
        setStatusMessage("Zabilježeno: 1,00 jedinica poslana je Ani.")
      }
    } else {
      if ((mode === "bank" || mode === "bitcoin") && sentToAna) {
        setRejectedDoubleSpend(true)
        if (mode === "bitcoin") {
          setHasAttemptedBitcoinDoubleSpend(true)
        }
        setStatusMessage(
          mode === "bank"
            ? "Banka je odbila drugi prijenos Marku jer u svojoj tablici vidi da ste novac već poslali Ani."
            : "Svi puni čvorovi odbijaju prijenos Marku: ta je jedinica već potrošena u zapisu prema Ani!"
        )
        return
      }
      setSentToMarko(true)
      if (mode === "file" && sentToAna) {
        setStatusMessage(
          "Uspjeli ste poslati istu datoteku i Ani i Marku — to je problem dvostrukog trošenja."
        )
      } else {
        setStatusMessage("Zabilježeno: 1,00 jedinica poslana je Marku.")
      }
    }
  }

  useEffect(() => {
    if (
      !unlocked &&
      triedModes.file &&
      triedModes.bank &&
      triedModes.bitcoin &&
      hasAttemptedBitcoinDoubleSpend
    ) {
      onUnlock()
    }
  }, [
    unlocked,
    triedModes,
    hasAttemptedBitcoinDoubleSpend,
    onUnlock,
  ])

  useEffect(() => {
    onVisualStateChange?.({
      mode,
      sentToAna,
      sentToMarko,
      bankBlocked,
      rejectedDoubleSpend,
    })
  }, [
    mode,
    sentToAna,
    sentToMarko,
    bankBlocked,
    rejectedDoubleSpend,
    onVisualStateChange,
  ])

  const middleLabel =
    mode === "file"
      ? "Izravno kopiranje"
      : mode === "bank"
        ? bankBlocked
          ? "Račun blokiran"
          : "Središnja banka"
        : "Javna knjiga mreže"

  const anaLineColor = sentToAna
    ? mode === "file" && sentToMarko
      ? "var(--hbw-invalid)"
      : "var(--hbw-valid)"
    : "var(--border)"
  const markoLineColor = sentToMarko
    ? mode === "file" && sentToAna
      ? "var(--hbw-invalid)"
      : "var(--hbw-valid)"
    : rejectedDoubleSpend
      ? "var(--hbw-invalid)"
      : "var(--border)"

  return (
    <div className="space-y-6">
      <div
        role="group"
        aria-label="Odaberite model zapisa vlasništva"
        className="grid gap-3 md:grid-cols-3"
      >
        <button
          type="button"
          aria-pressed={mode === "file"}
          onClick={() => resetRound("file")}
          className={`flex min-h-11 flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors ${
            mode === "file"
              ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)]"
              : "border-border bg-muted/35 hover:bg-muted/60"
          }`}
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Copy className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
            1. Obična datoteka
          </span>
          <span className="text-xs text-muted-foreground">
            Slanje kao fotografija na e-mailu
          </span>
        </button>

        <button
          type="button"
          aria-pressed={mode === "bank"}
          onClick={() => resetRound("bank")}
          className={`flex min-h-11 flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors ${
            mode === "bank"
              ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)]"
              : "border-border bg-muted/35 hover:bg-muted/60"
          }`}
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Building2 className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
            2. Središnja banka
          </span>
          <span className="text-xs text-muted-foreground">
            Jedan čuvar knjige s ovlasti blokade
          </span>
        </button>

        <button
          type="button"
          aria-pressed={mode === "bitcoin"}
          onClick={() => resetRound("bitcoin")}
          className={`flex min-h-11 flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors ${
            mode === "bitcoin"
              ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)]"
              : "border-border bg-muted/35 hover:bg-muted/60"
          }`}
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Network className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
            3. Zajednička knjiga
          </span>
          <span className="text-xs text-muted-foreground">
            Javni redoslijed bez središnjeg vlasnika
          </span>
        </button>
      </div>

      {/* Visual Flow Diagram */}
      {!hideDiagram ? (
      <svg
        viewBox="0 0 680 150"
        className="w-full rounded-xl border border-border bg-muted/25 p-2"
        role="img"
        aria-label="Vizualni tijek slanja digitalnog novca prema Ani i Marku"
      >
        <line
          x1="150"
          y1="75"
          x2="258"
          y2="75"
          stroke={bankBlocked ? "var(--hbw-invalid)" : "var(--hbw-copper)"}
          strokeWidth="3"
          strokeDasharray={bankBlocked ? "6 6" : undefined}
        />
        <line
          x1="418"
          y1="65"
          x2="515"
          y2="38"
          stroke={anaLineColor}
          strokeWidth="3"
        />
        <line
          x1="418"
          y1="85"
          x2="515"
          y2="112"
          stroke={markoLineColor}
          strokeWidth="3"
          strokeDasharray={rejectedDoubleSpend ? "5 5" : undefined}
        />

        <rect
          x="20"
          y="42"
          width="130"
          height="66"
          rx="12"
          fill="var(--card)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        <text x="85" y="68" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.65">
          Pošiljatelj
        </text>
        <text x="85" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">
          {mode === "file"
            ? "1,00 (kopija)"
            : sentToAna || sentToMarko
              ? "0,00"
              : "1,00"}
        </text>

        <rect
          x="258"
          y="42"
          width="160"
          height="66"
          rx="12"
          fill={bankBlocked ? "var(--hbw-invalid-soft)" : "var(--hbw-copper-soft)"}
          stroke={bankBlocked ? "var(--hbw-invalid)" : "var(--hbw-copper)"}
          strokeWidth="1.5"
        />
        <text x="338" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
          {middleLabel}
        </text>

        <rect
          x="515"
          y="14"
          width="145"
          height="50"
          rx="10"
          fill={sentToAna ? "var(--hbw-valid-soft)" : "var(--card)"}
          stroke={anaLineColor}
          strokeWidth="1.5"
        />
        <text x="588" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
          Ana · {sentToAna ? "1,00 ✓" : "0,00"}
        </text>

        <rect
          x="515"
          y="86"
          width="145"
          height="50"
          rx="10"
          fill={
            rejectedDoubleSpend
              ? "var(--hbw-invalid-soft)"
              : sentToMarko
                ? "var(--hbw-valid-soft)"
                : "var(--card)"
          }
          stroke={markoLineColor}
          strokeWidth="1.5"
        />
        <text x="588" y="115" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
          Marko · {rejectedDoubleSpend ? "Odbijeno ✕" : sentToMarko ? "1,00" : "0,00"}
        </text>
      </svg>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <div className="rounded-xl border border-border bg-muted/35 p-4">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Vaš saldo za slanje
          </p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
            {mode === "file"
              ? "1,00 (kopirljivo)"
              : sentToAna || sentToMarko
                ? "0,00"
                : "1,00"}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => sendTo("ana")}
              className="min-h-11"
            >
              Pošaljite Ani (1,00)
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => sendTo("marko")}
              className="min-h-11"
            >
              Pošaljite Marku (1,00)
            </Button>
            {mode === "bank" ? (
              <Button
                type="button"
                size="sm"
                variant={bankBlocked ? "destructive" : "outline"}
                onClick={() => {
                  setBankBlocked((prev) => !prev)
                  setStatusMessage(
                    !bankBlocked
                      ? "Banka je zaustavila vaš račun. Nitko više ne može trošiti."
                      : "Banka je ponovno odobrila pristup računu."
                  )
                }}
                className="min-h-11 gap-1.5"
              >
                <ShieldBan className="size-4" aria-hidden="true" />
                {bankBlocked ? "Odblokirajte račun" : "Simulirajte blokadu banke"}
              </Button>
            ) : null}
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => resetRound(mode)}
              className="min-h-11 gap-1.5"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Ponovite
            </Button>
          </div>
        </div>

        <div className="hidden text-center text-sm font-semibold text-muted-foreground lg:block">
          →
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div
            className={`rounded-xl border p-4 ${
              sentToAna
                ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
                : "border-border bg-muted/25"
            }`}
          >
            <p className="text-xs font-semibold text-muted-foreground">Primatelj A</p>
            <p className="mt-1 text-base font-semibold text-foreground">Ana</p>
            <p className="mt-2 text-lg font-semibold tabular-nums">
              {sentToAna ? "1,00 primljeno" : "0,00"}
            </p>
          </div>
          <div
            className={`rounded-xl border p-4 ${
              sentToMarko
                ? mode === "file" && sentToAna
                  ? "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]"
                  : "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
                : rejectedDoubleSpend
                  ? "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]"
                  : "border-border bg-muted/25"
            }`}
          >
            <p className="text-xs font-semibold text-muted-foreground">Primatelj B</p>
            <p className="mt-1 text-base font-semibold text-foreground">Marko</p>
            <p className="mt-2 text-lg font-semibold tabular-nums">
              {rejectedDoubleSpend
                ? "Odbijeno"
                : sentToMarko
                  ? "1,00 primljeno"
                  : "0,00"}
            </p>
          </div>
        </div>
      </div>

      <div
        className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
          mode === "file" && sentToAna && sentToMarko
            ? "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]"
            : "border-border bg-muted/40"
        }`}
        aria-live="polite"
      >
        {mode === "file" && sentToAna && sentToMarko ? (
          <AlertTriangle
            className="mt-0.5 size-5 shrink-0 text-[var(--hbw-invalid)]"
            aria-hidden="true"
          />
        ) : (
          <CheckCircle2
            className="mt-0.5 size-5 shrink-0 text-[var(--hbw-copper)]"
            aria-hidden="true"
          />
        )}
        <p className="text-foreground">
          {statusMessage}
          {!unlocked ? (
            <span className="mt-1 block text-xs text-muted-foreground">
              Za dovršetak laboratorija isprobajte sva tri modela i u zajedničkoj
              knjizi pokušajte poslati istu jedinicu i Ani i Marku tako da drugi
              prijenos bude odbijen.
            </span>
          ) : null}
        </p>
      </div>
    </div>
  )
}
