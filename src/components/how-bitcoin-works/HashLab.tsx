import { useEffect, useMemo, useState } from "react"
import { ArrowLeftRight, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  countDifferingBits,
  sha256Bits,
  sha256Hex,
} from "@/lib/howBitcoinWorks"
import type { HashVisualState } from "./exhibits/HashExhibit3D"

type HashLabProps = {
  unlocked: boolean
  onUnlock: () => void
  onVisualStateChange?: (state: HashVisualState) => void
}

const DEFAULT_TEXT = "Plaćam Ani 1,00 BTC #1"

export function HashLab({
  unlocked,
  onUnlock,
  onVisualStateChange,
}: HashLabProps) {
  const [text, setText] = useState(DEFAULT_TEXT)
  const [baselineText, setBaselineText] = useState("Plaćam Ani 1,00 BTC #0")
  const [counter, setCounter] = useState(1)
  const [pressSeq, setPressSeq] = useState(0)

  const hash = useMemo(() => sha256Hex(text), [text])
  const baselineHash = useMemo(() => sha256Hex(baselineText), [baselineText])

  const bits = useMemo(() => sha256Bits(hash), [hash])
  const baseBits = useMemo(() => sha256Bits(baselineHash), [baselineHash])
  const changedBits = useMemo(
    () => countDifferingBits(hash, baselineHash),
    [hash, baselineHash]
  )
  const changedPct = Math.round((changedBits / 256) * 100)
  const startsWithZero = hash.startsWith("0")

  useEffect(() => {
    if (!unlocked && startsWithZero) {
      onUnlock()
    }
  }, [unlocked, startsWithZero, onUnlock])

  useEffect(() => {
    onVisualStateChange?.({
      text,
      hash,
      bits,
      baseBits,
      changedBits,
      startsWithZero,
      pressSeq,
    })
  }, [
    text,
    hash,
    bits,
    baseBits,
    changedBits,
    startsWithZero,
    pressSeq,
    onVisualStateChange,
  ])

  const incrementSample = () => {
    const next = counter + 1
    setCounter(next)
    setBaselineText(text)
    setText(`Plaćam Ani 1,00 BTC #${next}`)
    setPressSeq((seq) => seq + 1)
  }

  const tweakOneChar = () => {
    setBaselineText(text)
    if (text.endsWith(".")) {
      setText(text.slice(0, -1))
    } else {
      setText(`${text}.`)
    }
    setPressSeq((seq) => seq + 1)
  }

  const gaugeRadius = 48
  const gaugeAngle = Math.PI - (Math.min(100, Math.max(0, changedPct)) / 100) * Math.PI
  const needleX = 70 + Math.cos(gaugeAngle) * 38
  const needleY = 66 - Math.sin(gaugeAngle) * 38

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-foreground">
              Upišite bilo kakav tekst ili poruku
            </span>
            <textarea
              rows={3}
              value={text}
              onChange={(event) => setText(event.currentTarget.value)}
              className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={tweakOneChar}
              className="min-h-11 gap-2"
            >
              <ArrowLeftRight className="size-4" aria-hidden="true" />
              Dodajte ili maknite točku
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={incrementSample}
              className="min-h-11 gap-2"
            >
              <Sparkles className="size-4" aria-hidden="true" />
              Isprobajte sljedeći broj (#{counter + 1})
            </Button>
          </div>

          <div className="rounded-xl border border-border bg-muted/40 p-4" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Stvarni SHA-256 otisak (256 bitova)
              </span>
              <span
                className={`hbw-badge ${
                  startsWithZero ? "hbw-badge--valid" : "hbw-badge--copper"
                }`}
              >
                {startsWithZero
                  ? "Počinje nulom 0..."
                  : `Prvi znak: "${hash[0]}" (tražimo "0")`}
              </span>
            </div>
            <p className="hbw-mono mt-2 break-all text-sm leading-6 text-foreground">
              <span
                className={
                  startsWithZero
                    ? "rounded bg-[var(--hbw-valid-soft)] px-1 font-bold text-[var(--hbw-valid)]"
                    : "rounded bg-[var(--hbw-copper-soft)] px-1 font-bold text-[var(--hbw-copper)]"
                }
              >
                {hash.slice(0, 4)}
              </span>
              {hash.slice(4)}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-border/70 pt-3">
              <svg
                viewBox="0 0 140 78"
                className="h-16 w-32 shrink-0"
                aria-hidden="true"
              >
                <path
                  d={`M ${70 - gaugeRadius} 66 A ${gaugeRadius} ${gaugeRadius} 0 0 1 ${70 + gaugeRadius} 66`}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M 41 27 A 48 48 0 0 1 99 27"
                  fill="none"
                  stroke="var(--hbw-valid)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                <line
                  x1="70"
                  y1="66"
                  x2={needleX}
                  y2={needleY}
                  stroke="var(--hbw-copper)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="70" cy="66" r="4.5" fill="var(--hbw-copper)" />
                <text x="16" y="75" fontSize="9" fill="currentColor" opacity="0.6">
                  0%
                </text>
                <text x="61" y="13" fontSize="9" fill="currentColor" opacity="0.75">
                  50%
                </text>
                <text x="114" y="75" fontSize="9" fill="currentColor" opacity="0.6">
                  100%
                </text>
              </svg>
              <p className="text-xs leading-5 text-muted-foreground">
                Mjerač lavine: u usporedbi s prethodnim unosom promijenilo se{" "}
                <strong className="text-foreground tabular-nums">
                  {changedBits} od 256 bitova ({changedPct} %)
                </strong>
                . Idealni kriptografski otisak okreće oko 50 % bitova na najmanju
                promjenu.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-foreground">
              Vizualna matrica 256 bitova
            </span>
            <span className="text-xs text-muted-foreground">
              Zeleni obrub = bit se okrenuo
            </span>
          </div>
          <div
            className="hbw-bit-grid mt-2"
            role="img"
            aria-label={`Matrica od 256 bitova za trenutačni SHA-256 otisak; ${changedBits} bitova promijenjeno`}
          >
            {bits.map((bit, index) => (
              <span
                key={index}
                className="hbw-bit-cell"
                data-on={bit ? "true" : "false"}
                data-changed={bit !== baseBits[index] ? "true" : "false"}
              />
            ))}
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Svaki kvadratić je jedan bit (0 ili 1). Čak i minimalna promjena u
            tekstu izokrene približno polovicu cijele matrice — zato se otisak
            ne može „podešavati” unatrag.
          </p>
        </div>
      </div>
    </div>
  )
}
