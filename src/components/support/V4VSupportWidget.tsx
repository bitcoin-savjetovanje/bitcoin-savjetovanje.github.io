import {
  ArrowUpRight,
  Bitcoin,
  Check,
  Copy,
  Landmark,
  Mail,
  QrCode,
  Zap,
} from "lucide-react"
import { useEffect, useId, useMemo, useRef, useState } from "react"

import { EMAIL } from "@/content/site"
import { hasDirectV4VChannel, v4vConfig } from "@/content/v4vConfig"
import { fetchBitcoinSnapshot, formatSnapshotInteger } from "@/lib/bitcoinSnapshot"

const SATS_PRESETS = [2100, 21000, 50000, 100000] as const

const SUPPORT_CONTEXTS = [
  { id: "vodic", label: "Vodič ili alat" },
  { id: "razgovor", label: "Razgovor ili suradnja" },
  { id: "knjiga", label: "Knjiga i otvoreni rad" },
] as const

type SupportContextId = (typeof SUPPORT_CONTEXTS)[number]["id"]

const hrEurDecimalFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

// ---------------------------------------------------------------------------
// Pure-TypeScript QR Code Generator (ISO/IEC 18004, Byte mode, EC Level M)
// Supports Versions 1–10 (up to 213 UTF-8 bytes) with zero external services.
// ---------------------------------------------------------------------------

type QrVersionSpec = {
  readonly version: number
  readonly totalDataCodewords: number
  readonly ecCodewordsPerBlock: number
  readonly group1Blocks: number
  readonly group1DataCodewords: number
  readonly group2Blocks: number
  readonly group2DataCodewords: number
  readonly alignmentCenters: readonly number[]
}

const QR_LEVEL_M_SPECS: readonly QrVersionSpec[] = [
  {
    version: 1,
    totalDataCodewords: 16,
    ecCodewordsPerBlock: 10,
    group1Blocks: 1,
    group1DataCodewords: 16,
    group2Blocks: 0,
    group2DataCodewords: 0,
    alignmentCenters: [],
  },
  {
    version: 2,
    totalDataCodewords: 28,
    ecCodewordsPerBlock: 16,
    group1Blocks: 1,
    group1DataCodewords: 28,
    group2Blocks: 0,
    group2DataCodewords: 0,
    alignmentCenters: [6, 18],
  },
  {
    version: 3,
    totalDataCodewords: 44,
    ecCodewordsPerBlock: 26,
    group1Blocks: 1,
    group1DataCodewords: 44,
    group2Blocks: 0,
    group2DataCodewords: 0,
    alignmentCenters: [6, 22],
  },
  {
    version: 4,
    totalDataCodewords: 64,
    ecCodewordsPerBlock: 18,
    group1Blocks: 2,
    group1DataCodewords: 32,
    group2Blocks: 0,
    group2DataCodewords: 0,
    alignmentCenters: [6, 26],
  },
  {
    version: 5,
    totalDataCodewords: 86,
    ecCodewordsPerBlock: 24,
    group1Blocks: 2,
    group1DataCodewords: 43,
    group2Blocks: 0,
    group2DataCodewords: 0,
    alignmentCenters: [6, 30],
  },
  {
    version: 6,
    totalDataCodewords: 108,
    ecCodewordsPerBlock: 16,
    group1Blocks: 4,
    group1DataCodewords: 27,
    group2Blocks: 0,
    group2DataCodewords: 0,
    alignmentCenters: [6, 34],
  },
  {
    version: 7,
    totalDataCodewords: 124,
    ecCodewordsPerBlock: 18,
    group1Blocks: 4,
    group1DataCodewords: 31,
    group2Blocks: 0,
    group2DataCodewords: 0,
    alignmentCenters: [6, 22, 38],
  },
  {
    version: 8,
    totalDataCodewords: 154,
    ecCodewordsPerBlock: 22,
    group1Blocks: 2,
    group1DataCodewords: 38,
    group2Blocks: 2,
    group2DataCodewords: 39,
    alignmentCenters: [6, 24, 42],
  },
  {
    version: 9,
    totalDataCodewords: 182,
    ecCodewordsPerBlock: 22,
    group1Blocks: 3,
    group1DataCodewords: 36,
    group2Blocks: 2,
    group2DataCodewords: 37,
    alignmentCenters: [6, 26, 46],
  },
  {
    version: 10,
    totalDataCodewords: 216,
    ecCodewordsPerBlock: 26,
    group1Blocks: 4,
    group1DataCodewords: 43,
    group2Blocks: 1,
    group2DataCodewords: 44,
    alignmentCenters: [6, 28, 50],
  },
]

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)
{
  let value = 1
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = value
    GF_LOG[value] = i
    value <<= 1
    if (value & 0x100) {
      value ^= 0x11d
    }
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255]
  }
}

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) {
    return 0
  }
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1])
  for (let i = 0; i < degree; i += 1) {
    const next = new Uint8Array(poly.length + 1)
    const factor = GF_EXP[i]
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], factor)
    }
    poly = next
  }
  return poly
}

function rsComputeEc(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount)
  const buffer = new Uint8Array(data.length + ecCount)
  buffer.set(data)
  for (let i = 0; i < data.length; i += 1) {
    const lead = buffer[i]
    if (lead !== 0) {
      for (let j = 1; j < gen.length; j += 1) {
        buffer[i + j] ^= gfMul(gen[j], lead)
      }
    }
  }
  return buffer.slice(data.length)
}

function pushBits(bits: number[], value: number, length: number) {
  for (let i = length - 1; i >= 0; i -= 1) {
    bits.push((value >>> i) & 1)
  }
}

function encodeQrMatrix(text: string): boolean[][] | null {
  const bytes = new TextEncoder().encode(text)
  const spec = QR_LEVEL_M_SPECS.find((candidate) => {
    const countBits = candidate.version >= 10 ? 16 : 8
    const headerBits = 4 + countBits
    const requiredBytes = Math.ceil((headerBits + bytes.length * 8) / 8)
    return requiredBytes <= candidate.totalDataCodewords
  })

  if (!spec) {
    return null
  }

  const bits: number[] = []
  pushBits(bits, 0b0100, 4) // Byte mode
  pushBits(bits, bytes.length, spec.version >= 10 ? 16 : 8)
  for (const byte of bytes) {
    pushBits(bits, byte, 8)
  }

  const maxDataBits = spec.totalDataCodewords * 8
  const terminatorLen = Math.min(4, maxDataBits - bits.length)
  for (let i = 0; i < terminatorLen; i += 1) {
    bits.push(0)
  }
  while (bits.length % 8 !== 0) {
    bits.push(0)
  }

  const dataCodewords: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0
    for (let j = 0; j < 8; j += 1) {
      byte = (byte << 1) | bits[i + j]
    }
    dataCodewords.push(byte)
  }

  let padToggle = 0
  while (dataCodewords.length < spec.totalDataCodewords) {
    dataCodewords.push(padToggle % 2 === 0 ? 0xec : 0x11)
    padToggle += 1
  }

  const dataBlocks: Uint8Array[] = []
  const ecBlocks: Uint8Array[] = []
  let offset = 0

  for (let b = 0; b < spec.group1Blocks; b += 1) {
    const block = Uint8Array.from(
      dataCodewords.slice(offset, offset + spec.group1DataCodewords)
    )
    offset += spec.group1DataCodewords
    dataBlocks.push(block)
    ecBlocks.push(rsComputeEc(block, spec.ecCodewordsPerBlock))
  }
  for (let b = 0; b < spec.group2Blocks; b += 1) {
    const block = Uint8Array.from(
      dataCodewords.slice(offset, offset + spec.group2DataCodewords)
    )
    offset += spec.group2DataCodewords
    dataBlocks.push(block)
    ecBlocks.push(rsComputeEc(block, spec.ecCodewordsPerBlock))
  }

  const interleaved: number[] = []
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length))
  for (let i = 0; i < maxDataLen; i += 1) {
    for (const block of dataBlocks) {
      if (i < block.length) {
        interleaved.push(block[i])
      }
    }
  }
  for (let i = 0; i < spec.ecCodewordsPerBlock; i += 1) {
    for (const block of ecBlocks) {
      interleaved.push(block[i])
    }
  }

  const size = spec.version * 4 + 17
  const modules: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false)
  )
  const isFunction: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false)
  )

  const setFunctionModule = (r: number, c: number, dark: boolean) => {
    modules[r][c] = dark
    isFunction[r][c] = true
  }

  const drawFinder = (top: number, left: number) => {
    for (let dy = -1; dy <= 7; dy += 1) {
      for (let dx = -1; dx <= 7; dx += 1) {
        const r = top + dy
        const c = left + dx
        if (r < 0 || r >= size || c < 0 || c >= size) {
          continue
        }
        const inOuter = dy >= 0 && dy <= 6 && dx >= 0 && dx <= 6
        const dark =
          inOuter &&
          (dy === 0 ||
            dy === 6 ||
            dx === 0 ||
            dx === 6 ||
            (dy >= 2 && dy <= 4 && dx >= 2 && dx <= 4))
        setFunctionModule(r, c, dark)
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, size - 7)
  drawFinder(size - 7, 0)

  for (let i = 8; i < size - 8; i += 1) {
    setFunctionModule(6, i, i % 2 === 0)
    setFunctionModule(i, 6, i % 2 === 0)
  }

  const centers = spec.alignmentCenters
  for (const cy of centers) {
    for (const cx of centers) {
      if (
        (cy === 6 && cx === 6) ||
        (cy === 6 && cx === size - 7) ||
        (cy === size - 7 && cx === 6)
      ) {
        continue
      }
      for (let dy = -2; dy <= 2; dy += 1) {
        for (let dx = -2; dx <= 2; dx += 1) {
          const dark = Math.max(Math.abs(dy), Math.abs(dx)) !== 1
          setFunctionModule(cy + dy, cx + dx, dark)
        }
      }
    }
  }

  // Reserve format info cells
  for (let i = 0; i < 9; i += 1) {
    if (i !== 6) {
      isFunction[8][i] = true
      isFunction[i][8] = true
    }
  }
  for (let i = 0; i < 8; i += 1) {
    isFunction[8][size - 1 - i] = true
    if (i < 7) {
      isFunction[size - 1 - i][8] = true
    }
  }
  setFunctionModule(size - 8, 8, true) // Dark module

  // Reserve version info for v >= 7
  if (spec.version >= 7) {
    let rem = spec.version
    for (let i = 0; i < 12; i += 1) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25)
    }
    const versionBits = (spec.version << 12) | rem
    for (let i = 0; i < 18; i += 1) {
      const dark = ((versionBits >>> i) & 1) === 1
      const a = size - 11 + (i % 3)
      const b = Math.floor(i / 3)
      setFunctionModule(a, b, dark)
      setFunctionModule(b, a, dark)
    }
  }

  const allBits: number[] = []
  for (const byte of interleaved) {
    pushBits(allBits, byte, 8)
  }

  let bitIndex = 0
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) {
      right = 5
    }
    for (let vert = 0; vert < size; vert += 1) {
      for (let j = 0; j < 2; j += 1) {
        const x = right - j
        const upward = ((right + 1) & 2) === 0
        const y = upward ? size - 1 - vert : vert
        if (!isFunction[y][x] && bitIndex < allBits.length) {
          modules[y][x] = allBits[bitIndex] === 1
          bitIndex += 1
        }
      }
    }
  }

  const applyMask = (pattern: number): boolean[][] => {
    const masked = modules.map((row) => [...row])
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        if (isFunction[y][x]) {
          continue
        }
        let invert = false
        switch (pattern) {
          case 0:
            invert = (y + x) % 2 === 0
            break
          case 1:
            invert = y % 2 === 0
            break
          case 2:
            invert = x % 3 === 0
            break
          case 3:
            invert = (y + x) % 3 === 0
            break
          case 4:
            invert = (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0
            break
          case 5:
            invert = ((y * x) % 2) + ((y * x) % 3) === 0
            break
          case 6:
            invert = (((y * x) % 2) + ((y * x) % 3)) % 2 === 0
            break
          case 7:
            invert = (((y + x) % 2) + ((y * x) % 3)) % 2 === 0
            break
        }
        if (invert) {
          masked[y][x] = !masked[y][x]
        }
      }
    }

    // Format info for EC Level M (0b00) + mask pattern
    const data = (0b00 << 3) | pattern
    let rem = data
    for (let i = 0; i < 10; i += 1) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537)
    }
    const formatBits = ((data << 10) | rem) ^ 0x5412

    for (let i = 0; i <= 5; i += 1) {
      masked[8][i] = ((formatBits >>> i) & 1) === 1
    }
    masked[8][7] = ((formatBits >>> 6) & 1) === 1
    masked[8][8] = ((formatBits >>> 7) & 1) === 1
    masked[7][8] = ((formatBits >>> 8) & 1) === 1
    for (let i = 9; i < 15; i += 1) {
      masked[14 - i][8] = ((formatBits >>> i) & 1) === 1
    }
    for (let i = 0; i < 8; i += 1) {
      masked[8][size - 1 - i] = ((formatBits >>> i) & 1) === 1
    }
    for (let i = 8; i < 15; i += 1) {
      masked[size - 15 + i][8] = ((formatBits >>> i) & 1) === 1
    }

    return masked
  }

  const penaltyScore = (grid: boolean[][]): number => {
    let score = 0
    for (let y = 0; y < size; y += 1) {
      let runLen = 1
      for (let x = 1; x < size; x += 1) {
        if (grid[y][x] === grid[y][x - 1]) {
          runLen += 1
        } else {
          if (runLen >= 5) {
            score += runLen - 2
          }
          runLen = 1
        }
      }
      if (runLen >= 5) {
        score += runLen - 2
      }
    }
    for (let x = 0; x < size; x += 1) {
      let runLen = 1
      for (let y = 1; y < size; y += 1) {
        if (grid[y][x] === grid[y - 1][x]) {
          runLen += 1
        } else {
          if (runLen >= 5) {
            score += runLen - 2
          }
          runLen = 1
        }
      }
      if (runLen >= 5) {
        score += runLen - 2
      }
    }
    for (let y = 0; y < size - 1; y += 1) {
      for (let x = 0; x < size - 1; x += 1) {
        const cell = grid[y][x]
        if (
          cell === grid[y][x + 1] &&
          cell === grid[y + 1][x] &&
          cell === grid[y + 1][x + 1]
        ) {
          score += 3
        }
      }
    }
    return score
  }

  let bestGrid = applyMask(0)
  let bestScore = penaltyScore(bestGrid)
  for (let mask = 1; mask < 8; mask += 1) {
    const candidate = applyMask(mask)
    const candidateScore = penaltyScore(candidate)
    if (candidateScore < bestScore) {
      bestScore = candidateScore
      bestGrid = candidate
    }
  }

  return bestGrid
}

function QrSvg({ value, label }: { value: string; label: string }) {
  const matrix = useMemo(() => encodeQrMatrix(value), [value])

  if (!matrix) {
    return null
  }

  const quiet = 4
  const dimension = matrix.length + quiet * 2

  const rects: Array<{ x: number; y: number }> = []
  matrix.forEach((row, y) => {
    row.forEach((dark, x) => {
      if (dark) {
        rects.push({ x: x + quiet, y: y + quiet })
      }
    })
  })

  return (
    <svg
      className="v4v-qr-svg"
      role="img"
      aria-label={label}
      viewBox={`0 0 ${dimension} ${dimension}`}
      width="176"
      height="176"
      shapeRendering="crispEdges"
    >
      <rect width={dimension} height={dimension} fill="#ffffff" />
      {rects.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width="1"
          height="1"
          fill="#171612"
        />
      ))}
    </svg>
  )
}

export function V4VSupportWidget() {
  const [selectedPreset, setSelectedPreset] = useState<number>(21000)
  const [customSats, setCustomSats] = useState<string>("")
  const [contextId, setContextId] = useState<SupportContextId>("vodic")
  const [eurRate, setEurRate] = useState<number | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [copyStatus, setCopyStatus] = useState<string>("")
  const customInputId = useId()
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    fetchBitcoinSnapshot(controller.signal)
      .then((snapshot) => {
        const eur = snapshot.price.value?.eur
        if (typeof eur === "number" && Number.isFinite(eur) && eur > 0) {
          setEurRate(eur)
        }
      })
      .catch(() => {
        // Live EUR rate is optional; widget works without network snapshot.
      })

    return () => {
      controller.abort()
    }
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const parsedCustom = Number.parseInt(customSats.replace(/\D+/g, ""), 10)
  const activeSats =
    customSats.trim() && Number.isFinite(parsedCustom) && parsedCustom > 0
      ? Math.min(parsedCustom, 100_000_000)
      : selectedPreset

  const eurEstimate =
    eurRate !== null ? (activeSats / 100_000_000) * eurRate : null
  const formattedSats = `${formatSnapshotInteger(activeSats)} sats`
  const formattedEur =
    eurEstimate !== null ? hrEurDecimalFormatter.format(eurEstimate) : null

  const activeContext =
    SUPPORT_CONTEXTS.find((item) => item.id === contextId) ??
    SUPPORT_CONTEXTS[0]

  const directEnabled = hasDirectV4VChannel(v4vConfig)

  const cryptoInquiryMessage = `Pozdrav Pavao, želio bih podržati vaš rad (${activeContext.label}) u vrijednosti od ${formattedSats}${formattedEur ? ` (oko ${formattedEur})` : ""}. Molim vas svježu on-chain adresu iz watch-only deskriptora ili Lightning račun.`
  const sepaInquiryMessage = `Pozdrav Pavao, želio bih podržati vaš rad (${activeContext.label}) SEPA uplatom u vrijednosti od ${formattedEur ?? `protuvrijednosti ${formattedSats}`}. Molim vas aktualne podatke za uplatu.`

  const cryptoMailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Value for Value podrška · ${formattedSats}`
  )}&body=${encodeURIComponent(cryptoInquiryMessage)}`

  const sepaMailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Value for Value SEPA podrška · ${formattedEur ?? formattedSats}`
  )}&body=${encodeURIComponent(sepaInquiryMessage)}`

  async function handleCopy(id: string, text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setCopyStatus(`${label} kopirano u međuspremnik.`)
    } catch {
      setCopiedId(null)
      setCopyStatus(
        "Automatsko kopiranje nije dostupno — označite tekst i kopirajte ručno."
      )
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null)
      setCopyStatus("")
    }, 2400)
  }

  return (
    <div className="v4v-widget" aria-labelledby="v4v-widget-heading">
      <div className="v4v-widget__header">
        <div>
          <p className="op-eyebrow">INTERAKTIVNI V4V KALKULATOR</p>
          <h3 id="v4v-widget-heading">
            Odaberite vrijednost i način na koji želite uzvratiti
          </h3>
        </div>
        <div className="v4v-widget__summary" aria-live="polite">
          <span className="v4v-widget__sats tabular-nums">{formattedSats}</span>
          <span className="v4v-widget__eur tabular-nums">
            {formattedEur
              ? `≈ ${formattedEur} (okvirni tečaj)`
              : "Preračun u EUR po aktualnom tečaju"}
          </span>
        </div>
      </div>

      <div className="v4v-widget__controls">
        <div className="v4v-widget__group">
          <p className="v4v-widget__label">1. Kontekst podrške</p>
          <div
            className="v4v-widget__pills"
            role="group"
            aria-label="Odaberite kontekst podrške"
          >
            {SUPPORT_CONTEXTS.map((item) => {
              const active = item.id === contextId
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`v4v-chip ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => setContextId(item.id)}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="v4v-widget__group">
          <p className="v4v-widget__label">2. Iznos u satsima</p>
          <div className="v4v-widget__amount-row">
            <div
              className="v4v-widget__pills"
              role="group"
              aria-label="Predloženi iznosi u satsima"
            >
              {SATS_PRESETS.map((preset) => {
                const active = !customSats.trim() && selectedPreset === preset
                return (
                  <button
                    key={preset}
                    type="button"
                    className={`v4v-chip tabular-nums ${active ? "is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedPreset(preset)
                      setCustomSats("")
                    }}
                  >
                    {formatSnapshotInteger(preset)} sats
                  </button>
                )
              })}
            </div>

            <div className="v4v-widget__custom">
              <label htmlFor={customInputId}>Slobodni unos (sats)</label>
              <input
                id={customInputId}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="npr. 35000"
                value={customSats}
                onChange={(event) => {
                  const digits = event.target.value.replace(/\D+/g, "")
                  setCustomSats(digits)
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {directEnabled ? (
        <div className="v4v-widget__direct-grid">
          {v4vConfig.bitcoinCheckoutUrl ? (
            <div className="v4v-channel-card">
              <div className="v4v-channel-card__body">
                <p className="v4v-channel-card__kicker">
                  <Bitcoin aria-hidden="true" />
                  Bitcoin &amp; Lightning · izravno
                </p>
                <h4>Podržite rad u Bitcoinu</h4>
                <p>
                  Uplatite u Bitcoinu (on-chain ili putem Lightninga) kroz
                  povezanu OpenNode stranicu — bez registracije i pretplate.
                  Odabrani orijentir iznad iznosi{" "}
                  <strong className="tabular-nums">{formattedSats}</strong>
                  {formattedEur ? ` (oko ${formattedEur})` : ""}.
                </p>
                <div className="v4v-channel-card__actions">
                  <a
                    href={v4vConfig.bitcoinCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="v4v-support-bitcoin-checkout"
                    className="v4v-action-primary"
                  >
                    <Bitcoin aria-hidden="true" />
                    <span>Podržite u Bitcoinu</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="v4v-action-secondary"
                    onClick={() =>
                      void handleCopy(
                        "bitcoin-checkout-url",
                        v4vConfig.bitcoinCheckoutUrl,
                        "Poveznica za podršku u Bitcoinu"
                      )
                    }
                  >
                    {copiedId === "bitcoin-checkout-url" ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <Copy aria-hidden="true" />
                    )}
                    <span>
                      {copiedId === "bitcoin-checkout-url"
                        ? "Poveznica kopirana"
                        : "Kopirajte poveznicu"}
                    </span>
                  </button>
                </div>
              </div>
              <div className="v4v-channel-card__qr">
                <QrSvg
                  value={v4vConfig.bitcoinCheckoutUrl}
                  label="QR kod za Value for Value podršku u Bitcoinu"
                />
                <span>
                  <QrCode aria-hidden="true" />
                  Lokalno generirani SVG QR
                </span>
              </div>
            </div>
          ) : null}

          {v4vConfig.lightningAddress ? (
            <div className="v4v-channel-card">
              <div className="v4v-channel-card__body">
                <p className="v4v-channel-card__kicker">
                  <Zap aria-hidden="true" />
                  Lightning adresa
                </p>
                <h4>Instant Lightning uplata</h4>
                <p>
                  Skenirajte QR kod ili otvorite svoj novčanik za{" "}
                  <strong className="tabular-nums">{formattedSats}</strong>
                  {formattedEur ? ` (${formattedEur})` : ""}.
                </p>
                <code className="v4v-channel-card__code">
                  {v4vConfig.lightningAddress}
                </code>
                <div className="v4v-channel-card__actions">
                  <a
                    href={`lightning:${v4vConfig.lightningAddress}`}
                    className="v4v-action-primary"
                  >
                    <Zap aria-hidden="true" />
                    <span>Otvorite Lightning novčanik</span>
                  </a>
                  <button
                    type="button"
                    className="v4v-action-secondary"
                    onClick={() =>
                      void handleCopy(
                        "ln-address",
                        v4vConfig.lightningAddress,
                        "Lightning adresa"
                      )
                    }
                  >
                    {copiedId === "ln-address" ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <Copy aria-hidden="true" />
                    )}
                    <span>
                      {copiedId === "ln-address"
                        ? "Adresa kopirana"
                        : "Kopirajte adresu"}
                    </span>
                  </button>
                </div>
              </div>
              <div className="v4v-channel-card__qr">
                <QrSvg
                  value={`lightning:${v4vConfig.lightningAddress}`}
                  label={`QR kod za Lightning adresu ${v4vConfig.lightningAddress}`}
                />
                <span>
                  <QrCode aria-hidden="true" />
                  Lokalno generirani SVG QR
                </span>
              </div>
            </div>
          ) : null}

          {v4vConfig.bolt12Offer ? (
            <div className="v4v-channel-card">
              <div className="v4v-channel-card__body">
                <p className="v4v-channel-card__kicker">
                  <Bitcoin aria-hidden="true" />
                  BOLT12 ponuda
                </p>
                <h4>Višekratna BOLT12 ponuda</h4>
                <p>
                  Podržani Lightning novčanici mogu platiti izravno bez web
                  poslužitelja i računa.
                </p>
                <code className="v4v-channel-card__code">
                  {v4vConfig.bolt12Offer}
                </code>
                <div className="v4v-channel-card__actions">
                  <a
                    href={`bitcoin:?lno=${encodeURIComponent(v4vConfig.bolt12Offer)}`}
                    className="v4v-action-primary"
                  >
                    <Bitcoin aria-hidden="true" />
                    <span>Otvorite BOLT12</span>
                  </a>
                  <button
                    type="button"
                    className="v4v-action-secondary"
                    onClick={() =>
                      void handleCopy(
                        "bolt12",
                        v4vConfig.bolt12Offer,
                        "BOLT12 ponuda"
                      )
                    }
                  >
                    {copiedId === "bolt12" ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <Copy aria-hidden="true" />
                    )}
                    <span>
                      {copiedId === "bolt12"
                        ? "Ponuda kopirana"
                        : "Kopirajte BOLT12"}
                    </span>
                  </button>
                </div>
              </div>
              <div className="v4v-channel-card__qr">
                <QrSvg
                  value={v4vConfig.bolt12Offer}
                  label="QR kod za BOLT12 ponudu"
                />
                <span>
                  <QrCode aria-hidden="true" />
                  Lokalno generirani SVG QR
                </span>
              </div>
            </div>
          ) : null}

          {v4vConfig.btcPayUrl ? (
            <div className="v4v-channel-card v4v-channel-card--compact">
              <div className="v4v-channel-card__body">
                <p className="v4v-channel-card__kicker">
                  <Bitcoin aria-hidden="true" />
                  BTCPay poslužitelj
                </p>
                <h4>Vlastiti BTCPay prolaz</h4>
                <p>
                  Za svježu on-chain ili Lightning uplatu bez trećih posrednika
                  otvorite povezani BTCPay obrazac.
                </p>
                <div className="v4v-channel-card__actions">
                  <a
                    href={v4vConfig.btcPayUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="v4v-action-primary"
                  >
                    <span>Otvorite BTCPay</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : null}

          <article className="v4v-fallback-card">
            <div className="v4v-fallback-card__head">
              <Landmark aria-hidden="true" />
              <h4>Alternativno: uplata u eurima (SEPA)</h4>
            </div>
            <p className="v4v-channel-card__alt-copy">
              Ako radije uzvraćate vrijednost u eurima, javite se kratkom
              porukom i dobit ćete aktualne podatke za uplatu.
            </p>
            <p className="v4v-fallback-card__preview">{sepaInquiryMessage}</p>
            <div className="v4v-channel-card__actions">
              <a
                href={sepaMailto}
                data-cta="v4v-support-eur-email"
                className="v4v-action-primary"
              >
                <Mail aria-hidden="true" />
                <span>Pošaljite e-poštom</span>
              </a>
              <button
                type="button"
                className="v4v-action-secondary"
                onClick={() =>
                  void handleCopy(
                    "sepa-msg",
                    sepaInquiryMessage,
                    "Poruka za uplatu u eurima"
                  )
                }
              >
                {copiedId === "sepa-msg" ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
                <span>
                  {copiedId === "sepa-msg"
                    ? "Poruka kopirana"
                    : "Kopirajte poruku"}
                </span>
              </button>
            </div>
          </article>
        </div>
      ) : (
        <div className="v4v-widget__fallback">
          <div className="v4v-widget__privacy-note">
            <Bitcoin aria-hidden="true" />
            <p>
              <strong>Zašto ovdje ne stoji jedna statična adresa:</strong>{" "}
              statične on-chain adrese ruše privatnost i pošiljatelja i
              primatelja te vremenom zastarijevaju. Odaberite iznos iznad i u
              jednom kliku kopirajte ili pošaljite pred-ispunjeni zahtjev za{" "}
              <strong>
                svježu on-chain adresu iz watch-only deskriptora
              </strong>
              , Lightning račun ili <strong>SEPA EUR podatke</strong>.
            </p>
          </div>

          <div className="v4v-widget__fallback-grid">
            <article className="v4v-fallback-card">
              <div className="v4v-fallback-card__head">
                <Zap aria-hidden="true" />
                <h4>Bitcoin ili Lightning (svježa adresa)</h4>
              </div>
              <p className="v4v-fallback-card__preview">
                {cryptoInquiryMessage}
              </p>
              <div className="v4v-channel-card__actions">
                <button
                  type="button"
                  className="v4v-action-primary"
                  onClick={() =>
                    void handleCopy(
                      "crypto-msg",
                      cryptoInquiryMessage,
                      "Poruka za Bitcoin/Lightning"
                    )
                  }
                >
                  {copiedId === "crypto-msg" ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                  <span>
                    {copiedId === "crypto-msg"
                      ? "Poruka kopirana"
                      : "Kopirajte poruku"}
                  </span>
                </button>
                <a href={cryptoMailto} className="v4v-action-secondary">
                  <Mail aria-hidden="true" />
                  <span>Pošaljite e-poštom</span>
                </a>
              </div>
            </article>

            <article className="v4v-fallback-card">
              <div className="v4v-fallback-card__head">
                <Landmark aria-hidden="true" />
                <h4>SEPA uplata u eurima</h4>
              </div>
              <p className="v4v-fallback-card__preview">{sepaInquiryMessage}</p>
              <div className="v4v-channel-card__actions">
                <button
                  type="button"
                  className="v4v-action-primary"
                  onClick={() =>
                    void handleCopy(
                      "sepa-msg",
                      sepaInquiryMessage,
                      "Poruka za SEPA EUR"
                    )
                  }
                >
                  {copiedId === "sepa-msg" ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                  <span>
                    {copiedId === "sepa-msg"
                      ? "Poruka kopirana"
                      : "Kopirajte poruku"}
                  </span>
                </button>
                <a href={sepaMailto} className="v4v-action-secondary">
                  <Mail aria-hidden="true" />
                  <span>Pošaljite e-poštom</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      )}

      <p className="v4v-widget__status" role="status">
        {copyStatus}
      </p>
    </div>
  )
}
