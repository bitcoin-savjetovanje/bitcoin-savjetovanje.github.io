import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
} from "react"
import { createPortal } from "react-dom"
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Hand,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react"

import {
  PARAMETERS,
  dailyPriceTail,
  powerLawPrice,
  priceToRoot,
  wavePrice,
} from "../../../public/dugorocni-trend/graf/model.mjs"
import {
  BLOCKS_PER_HALVING,
  GENESIS_DATE,
  MAX_H_VALUE,
  blockForH,
  createBitcoinWaveDateMapper,
  hForBlock,
  isBitcoinWaveDataset,
  powerLawZone,
  type BitcoinWaveDataset,
  type BitcoinWaveDateMapper,
} from "@/lib/bitcoinWaveCalculator"
import {
  ageBitcoinSnapshot,
  fetchBitcoinSnapshot,
} from "@/lib/bitcoinSnapshot"
import { formatDate } from "@/lib/formatDate"

const DATASET_PATH = "/dugorocni-trend/graf/bitcoin-wave-daily-v2.json"
const PRICE_HISTORY_PATH = "/api/bitcoin-price-history"
const SNAPSHOT_REFRESH_MS = 60_000
const MILLISECONDS_PER_DAY = 86_400_000
const FALLBACK_DAYS_PER_H = BLOCKS_PER_HALVING / 144
const MIN_SPAN = 0.35
const MAX_H = PARAMETERS.finalHalving
const DEFAULT_RANGE: [number, number] = [0.22, 5.08]
const DEFAULT_LIVE_H = 4.42
const LOG_MIN_USD = 0.01

type ScaleMode = "root" | "log"
type GestureMode = "scrub" | "pan"
type LayerId = "btc" | "pl0" | "w0" | "bands" | "waveBands"

type RangePreset = {
  id: string
  label: string
  range: [number, number]
}

const RANGE_PRESETS: readonly RangePreset[] = [
  { id: "history-h5", label: "Povijest + H5", range: [0.22, 5.08] },
  { id: "current-cycle", label: "Ovaj ciklus", range: [3.85, 5.08] },
  { id: "two-cycles", label: "2 ciklusa", range: [2.9, 5.08] },
  { id: "to-h7", label: "Do 2036. (H7)", range: [3.0, 7.05] },
  { id: "full", label: "Sve (H0–H12)", range: [0, 12] },
]

const LAYER_CHIPS: readonly { id: LayerId; label: string; swatch: string }[] = [
  { id: "btc", label: "Cijena BTC-a", swatch: "var(--trend-line-btc, #205e96)" },
  { id: "pl0", label: "PL0 trend", swatch: "var(--trend-line-pl0, #24674d)" },
  { id: "w0", label: "Val W0", swatch: "var(--trend-w0, #a21caf)" },
  { id: "bands", label: "PL pojasevi", swatch: "var(--trend-pl2, #967838)" },
  { id: "waveBands", label: "Valni kanal W±2", swatch: "var(--trend-w2, #c97214)" },
]

const PL_BAND_LEVELS = [-5, -3, -2, -1, 1, 2, 3, 5] as const

type PricePoint = {
  h: number
  usd: number
  day: string
}

type LivePointState = {
  h: number
  usd: number | null
  day: string
  block: number
  isLive: boolean
}

type SyncPeriodDetail = {
  ranges?: [number, number][]
  focus?: [number, number] | null
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function normalizeRange(start: number, end: number): [number, number] {
  const rawSpan = Math.max(MIN_SPAN, Math.min(MAX_H, end - start))
  let nextStart = clamp(start, 0, MAX_H - rawSpan)
  let nextEnd = nextStart + rawSpan
  if (nextEnd > MAX_H) {
    nextEnd = MAX_H
    nextStart = Math.max(0, MAX_H - rawSpan)
  }
  return [nextStart, nextEnd]
}

function createFallbackMapper(): BitcoinWaveDateMapper {
  const genesisMs = Date.parse(`${GENESIS_DATE}T00:00:00Z`)
  const toIso = (ms: number) => new Date(ms).toISOString().slice(0, 10)
  const maxDate = toIso(
    genesisMs + MAX_H_VALUE * FALLBACK_DAYS_PER_H * MILLISECONDS_PER_DAY
  )

  return {
    dateForH: (rawH: number) => {
      const h = clamp(rawH, 0, MAX_H_VALUE)
      return toIso(genesisMs + h * FALLBACK_DAYS_PER_H * MILLISECONDS_PER_DAY)
    },
    hForDate: (date: string) => {
      const ms = Date.parse(`${date}T00:00:00Z`)
      if (!Number.isFinite(ms)) return 0
      const days = Math.max(0, (ms - genesisMs) / MILLISECONDS_PER_DAY)
      return clamp(days / FALLBACK_DAYS_PER_H, 0, MAX_H_VALUE)
    },
    dateForDays: (days: number) =>
      toIso(genesisMs + Math.max(0, Math.round(days)) * MILLISECONDS_PER_DAY),
    daysForDate: (date: string) => {
      const ms = Date.parse(`${date}T00:00:00Z`)
      if (!Number.isFinite(ms)) return 0
      return Math.round((ms - genesisMs) / MILLISECONDS_PER_DAY)
    },
    maxDate,
    maxDays: Math.round(MAX_H_VALUE * FALLBACK_DAYS_PER_H),
  }
}

const FALLBACK_MAPPER = createFallbackMapper()

function formatCompactUsd(value: number) {
  if (!Number.isFinite(value) || value <= 0) return "$0"
  if (value < 0.1) return `$${value.toFixed(2).replace(".", ",")}`
  if (value < 10) return `$${value.toFixed(1).replace(".", ",")}`
  if (value < 1_000) return `$${Math.round(value).toLocaleString("hr-HR")}`
  if (value < 1_000_000) {
    const k = value / 1_000
    return `$${(k >= 100 ? Math.round(k) : Number(k.toFixed(1))).toLocaleString("hr-HR")}k`
  }
  if (value < 1_000_000_000) {
    const m = value / 1_000_000
    return `$${(m >= 100 ? Math.round(m) : Number(m.toFixed(1))).toLocaleString("hr-HR")}M`
  }
  const b = value / 1_000_000_000
  return `$${(b >= 100 ? Math.round(b) : Number(b.toFixed(1))).toLocaleString("hr-HR")}B`
}

function formatReadoutUsd(value: number) {
  if (!Number.isFinite(value) || value <= 0) return "—"
  if (value < 1) {
    return new Intl.NumberFormat("hr-HR", {
      style: "currency",
      currency: "USD",
      currencyDisplay: "narrowSymbol",
      maximumSignificantDigits: 3,
    }).format(value)
  }
  if (value < 100) {
    return new Intl.NumberFormat("hr-HR", {
      style: "currency",
      currency: "USD",
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 2,
    }).format(value)
  }
  return new Intl.NumberFormat("hr-HR", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(value)
}

function formatHValue(h: number) {
  return `H${h.toFixed(2).replace(".", ",")}`
}

function formatSignedPercent(ratio: number) {
  const pct = (ratio - 1) * 100
  const sign = pct > 0 ? "+" : ""
  return `${sign}${Math.round(pct).toLocaleString("hr-HR")}%`
}

function toDisplayY(usd: number, scale: ScaleMode) {
  if (scale === "log") {
    return Math.log10(Math.max(LOG_MIN_USD, usd))
  }
  return priceToRoot(Math.max(0, usd))
}

function findClosestObservation(points: PricePoint[], targetH: number) {
  if (points.length === 0) return null
  let low = 0
  let high = points.length - 1
  while (low < high) {
    const mid = (low + high) >> 1
    if (points[mid].h < targetH) low = mid + 1
    else high = mid
  }
  const right = points[low]
  const left = points[Math.max(0, low - 1)]
  if (Math.abs(left.h - targetH) <= Math.abs(right.h - targetH)) {
    return left
  }
  return right
}

function buildLinePath(
  points: readonly { x: number; y: number }[],
  limit = 220
) {
  if (points.length < 2) return ""
  const step = Math.max(1, Math.floor(points.length / limit))
  let d = ""
  for (let i = 0; i < points.length; i += step) {
    const p = points[i]
    d += `${d ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  }
  const last = points[points.length - 1]
  if ((points.length - 1) % step !== 0) {
    d += `L${last.x.toFixed(1)} ${last.y.toFixed(1)}`
  }
  return d
}

function buildBandAreaPath(
  upper: readonly { x: number; y: number }[],
  lower: readonly { x: number; y: number }[]
) {
  if (upper.length < 2 || lower.length < 2) return ""
  let d = ""
  for (let i = 0; i < upper.length; i += 1) {
    const p = upper[i]
    d += `${d ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  }
  for (let i = lower.length - 1; i >= 0; i -= 1) {
    const p = lower[i]
    d += `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  }
  return `${d}Z`
}

function niceRootTickPrices(minRoot: number, maxRoot: number) {
  const candidates = [
    0.01, 0.1, 1, 10, 50, 100, 250, 500, 1_000, 2_500, 5_000, 10_000, 25_000,
    50_000, 100_000, 200_000, 500_000, 1_000_000, 2_500_000, 5_000_000,
    10_000_000, 25_000_000, 50_000_000, 100_000_000, 250_000_000,
  ]
  const inRange = candidates
    .map((usd) => ({ usd, val: priceToRoot(usd) }))
    .filter((item) => item.val >= minRoot && item.val <= maxRoot)

  if (inRange.length <= 6) return inRange

  const picked: typeof inRange = []
  let lastVal = -Infinity
  const minGap = (maxRoot - minRoot) / 5.4
  for (const item of inRange) {
    if (item.val - lastVal >= minGap) {
      picked.push(item)
      lastVal = item.val
    }
  }
  return picked
}

function niceLogTickPrices(minLog: number, maxLog: number) {
  const startPow = Math.ceil(minLog)
  const endPow = Math.floor(maxLog)
  const out: { usd: number; val: number }[] = []
  for (let p = startPow; p <= endPow; p += 1) {
    const usd = 10 ** p
    out.push({ usd, val: p })
  }
  if (out.length > 7) {
    const step = Math.ceil(out.length / 6)
    return out.filter((_, idx) => idx % step === 0)
  }
  if (out.length < 3) {
    const sub: { usd: number; val: number }[] = []
    for (let p = Math.floor(minLog); p <= Math.ceil(maxLog); p += 1) {
      for (const mult of [1, 2, 5]) {
        const usd = mult * 10 ** p
        const val = Math.log10(usd)
        if (val >= minLog && val <= maxLog) sub.push({ usd, val })
      }
    }
    return sub.slice(0, 7)
  }
  return out
}

type MiniZone = "left" | "right" | "window" | "track"

type StageProps = {
  fullscreen: boolean
  scale: ScaleMode
  setScale: (mode: ScaleMode) => void
  gestureMode: GestureMode
  setGestureMode: (mode: GestureMode) => void
  range: [number, number]
  setRange: (next: [number, number]) => void
  activePresetId: string | null
  layers: Record<LayerId, boolean>
  toggleLayer: (id: LayerId) => void
  scrubH: number | null
  setScrubH: (h: number | null) => void
  observations: PricePoint[]
  liveState: LivePointState
  mapper: BitcoinWaveDateMapper
  selectedRanges: [number, number][]
  onOpenFullscreen: () => void
  onCloseFullscreen: () => void
}

function TrendExplorerSurface({
  fullscreen,
  scale,
  setScale,
  gestureMode,
  setGestureMode,
  range,
  setRange,
  activePresetId,
  layers,
  toggleLayer,
  scrubH,
  setScrubH,
  observations,
  liveState,
  mapper,
  selectedRanges,
  onOpenFullscreen,
  onCloseFullscreen,
}: StageProps) {
  const plotWrapRef = useRef<HTMLDivElement>(null)
  const miniRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 356, height: fullscreen ? 360 : 300 })

  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    startRange: [number, number]
    mode: GestureMode
    lockedAxis: "none" | "x" | "y"
  } | null>(null)

  const pinchRef = useRef<{
    startDist: number
    startMidRatio: number
    startRange: [number, number]
  } | null>(null)

  const miniDragRef = useRef<{
    pointerId: number
    zone: MiniZone
    startX: number
    startRange: [number, number]
  } | null>(null)

  useEffect(() => {
    const el = plotWrapRef.current
    if (!el || typeof ResizeObserver === "undefined") return
    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setSize({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        })
      }
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [fullscreen])

  const [startH, endH] = range
  const spanH = Math.max(MIN_SPAN, endH - startH)

  const padLeft = 50
  const padRight = 14
  const padTop = 26
  const padBottom = 26
  const innerW = Math.max(80, size.width - padLeft - padRight)
  const innerH = Math.max(120, size.height - padTop - padBottom)

  const maxObsH = observations.length > 0 ? observations[observations.length - 1].h : 0
  const sampleStartH = Math.max(scale === "log" ? 0.08 : 0.02, startH)
  const sampleCount = 128

  const geometry = useMemo(() => {
    const sampleHs: number[] = []
    for (let i = 0; i <= sampleCount; i += 1) {
      sampleHs.push(sampleStartH + ((endH - sampleStartH) * i) / sampleCount)
    }

    const visibleObs = layers.btc
      ? observations.filter((pt) => pt.h >= sampleStartH && pt.h <= endH)
      : []

    let minY = Infinity
    let maxY = -Infinity
    const includeY = (usd: number) => {
      if (!Number.isFinite(usd) || usd <= 0) return
      const v = toDisplayY(usd, scale)
      if (!Number.isFinite(v)) return
      if (v < minY) minY = v
      if (v > maxY) maxY = v
    }

    for (const h of sampleHs) {
      if (layers.pl0) includeY(powerLawPrice(h, 0))
      if (layers.w0) includeY(wavePrice(h, 0))
      if (layers.bands) {
        includeY(powerLawPrice(h, -5))
        includeY(powerLawPrice(h, 5))
      }
      if (layers.waveBands) {
        includeY(wavePrice(h, -2))
        includeY(wavePrice(h, 2))
      }
    }

    for (const pt of visibleObs) {
      includeY(pt.usd)
    }

    if (!Number.isFinite(minY) || !Number.isFinite(maxY) || minY >= maxY) {
      const lo = powerLawPrice(Math.max(0.2, sampleStartH), -2)
      const hi = powerLawPrice(Math.max(0.5, endH), 2)
      minY = toDisplayY(lo, scale)
      maxY = toDisplayY(hi, scale)
    }

    const spanY = Math.max(0.05, maxY - minY)
    const padLow = scale === "root" && minY < spanY * 0.12 ? 0 : spanY * 0.08
    const domMinY = scale === "root" ? Math.max(0, minY - padLow) : minY - spanY * 0.08
    const domMaxY = maxY + spanY * 0.09
    const domSpanY = Math.max(0.05, domMaxY - domMinY)

    const toX = (h: number) => padLeft + ((h - startH) / spanH) * innerW
    const toY = (usd: number) => {
      const val = toDisplayY(usd, scale)
      return padTop + (1 - (val - domMinY) / domSpanY) * innerH
    }

    const pl0Path = layers.pl0
      ? buildLinePath(
          sampleHs.map((h) => ({ x: toX(h), y: toY(powerLawPrice(h, 0)) })),
          140
        )
      : ""

    const w0Path = layers.w0
      ? buildLinePath(
          sampleHs.map((h) => ({ x: toX(h), y: toY(wavePrice(h, 0)) })),
          140
        )
      : ""

    const btcPath =
      layers.btc && visibleObs.length >= 2
        ? buildLinePath(
            visibleObs.map((pt) => ({ x: toX(pt.h), y: toY(pt.usd) })),
            260
          )
        : ""

    const bandPaths = layers.bands
      ? PL_BAND_LEVELS.map((level) => ({
          level,
          path: buildLinePath(
            sampleHs.map((h) => ({ x: toX(h), y: toY(powerLawPrice(h, level)) })),
            120
          ),
        }))
      : []

    const corridorPath = layers.bands
      ? buildBandAreaPath(
          sampleHs.map((h) => ({ x: toX(h), y: toY(powerLawPrice(h, 5)) })),
          sampleHs.map((h) => ({ x: toX(h), y: toY(powerLawPrice(h, -5)) }))
        )
      : ""

    const waveUpperPath = layers.waveBands
      ? buildLinePath(
          sampleHs.map((h) => ({ x: toX(h), y: toY(wavePrice(h, 2)) })),
          130
        )
      : ""

    const waveLowerPath = layers.waveBands
      ? buildLinePath(
          sampleHs.map((h) => ({ x: toX(h), y: toY(wavePrice(h, -2)) })),
          130
        )
      : ""

    const ticksY =
      scale === "log"
        ? niceLogTickPrices(domMinY, domMaxY)
        : niceRootTickPrices(domMinY, domMaxY)

    const halvings: { h: number; x: number; showLabel: boolean }[] = []
    const labelStep = Math.max(1, Math.ceil(spanH / 6.5))
    for (let h = 1; h <= MAX_H; h += 1) {
      if (h < startH || h > endH) continue
      halvings.push({
        h,
        x: toX(h),
        showLabel: h % labelStep === 0 || h === MAX_H,
      })
    }

    const startYear = Number(mapper.dateForH(startH).slice(0, 4))
    const endYear = Number(mapper.dateForH(endH).slice(0, 4))
    const yearSpan = Math.max(1, endYear - startYear)
    const yearStep =
      yearSpan <= 4
        ? 1
        : yearSpan <= 9
          ? 2
          : yearSpan <= 20
            ? 5
            : yearSpan <= 40
              ? 10
              : 20
    const firstYear = Math.ceil(startYear / yearStep) * yearStep
    const years: { year: number; x: number }[] = []
    for (let y = firstYear; y <= endYear; y += yearStep) {
      const h = mapper.hForDate(`${y}-01-01`)
      if (h < startH || h > endH) continue
      const x = toX(h)
      if (x >= padLeft + 10 && x <= padLeft + innerW - 10) {
        years.push({ year: y, x })
      }
    }

    const highlightBars = selectedRanges
      .map(([a, b]) => {
        const clampedA = Math.max(startH, a)
        const clampedB = Math.min(endH, b)
        if (clampedB <= startH || clampedA >= endH) return null
        const x1 = toX(clampedA)
        const x2 = toX(clampedB)
        return { x: x1, w: Math.max(2, x2 - x1) }
      })
      .filter((item): item is { x: number; w: number } => item !== null)

    return {
      toX,
      toY,
      pl0Path,
      w0Path,
      btcPath,
      bandPaths,
      corridorPath,
      waveUpperPath,
      waveLowerPath,
      ticksY,
      halvings,
      years,
      highlightBars,
      domMinY,
      domMaxY,
    }
  }, [
    endH,
    innerH,
    innerW,
    layers.bands,
    layers.btc,
    layers.pl0,
    layers.w0,
    layers.waveBands,
    mapper,
    observations,
    scale,
    sampleStartH,
    selectedRanges,
    spanH,
    startH,
  ])

  const miniPath = useMemo(() => {
    const pts: { x: number; y: number }[] = []
    const steps = 64
    const maxMiniY = priceToRoot(powerLawPrice(MAX_H, 0))
    for (let i = 0; i <= steps; i += 1) {
      const h = (MAX_H * i) / steps
      const yVal = h <= 0 ? 0 : priceToRoot(powerLawPrice(h, 0))
      pts.push({
        x: (h / MAX_H) * 100,
        y: 28 - (yVal / Math.max(1, maxMiniY)) * 22,
      })
    }
    return buildLinePath(pts, 70)
  }, [])

  const miniBtcPath = useMemo(() => {
    if (observations.length < 2) return ""
    const maxMiniY = priceToRoot(powerLawPrice(MAX_H, 0))
    const step = Math.max(1, Math.floor(observations.length / 80))
    const pts: { x: number; y: number }[] = []
    for (let i = 0; i < observations.length; i += step) {
      const o = observations[i]
      pts.push({
        x: clamp((o.h / MAX_H) * 100, 0, 100),
        y: clamp(28 - (priceToRoot(o.usd) / Math.max(1, maxMiniY)) * 22, 2, 28),
      })
    }
    return buildLinePath(pts, 85)
  }, [observations])

  const activeH = scrubH ?? liveState.h
  const isScrubbing = scrubH !== null
  const activePl0 = activeH > 0 ? powerLawPrice(activeH, 0) : 0
  const activeW0 = activeH > 0 ? wavePrice(activeH, 0) : 0
  const activeObs =
    !isScrubbing && liveState.usd !== null
      ? { h: liveState.h, usd: liveState.usd, day: liveState.day }
      : activeH <= maxObsH + 0.015
        ? findClosestObservation(observations, activeH)
        : null
  const activeDate = activeObs?.day ?? mapper.dateForH(activeH)
  const activeBlock = blockForH(activeH)
  const activeRatio =
    activeObs && activePl0 > 0 ? activeObs.usd / activePl0 : null
  const activeZone =
    activeObs && activeH > 0 ? powerLawZone(activeH, activeObs.usd) : null

  const zoneText = (() => {
    if (!activeZone) return null
    if (activeZone.kind === "below") return `Ispod PL${activeZone.upperLevel}`
    if (activeZone.kind === "above") return `Iznad PL${activeZone.lowerLevel}`
    return `PL${activeZone.lowerLevel} ↔ PL${activeZone.upperLevel}`
  })()

  const hFromClientX = useCallback(
    (clientX: number) => {
      const el = plotWrapRef.current
      if (!el) return startH
      const rect = el.getBoundingClientRect()
      const localX = clamp(clientX - rect.left - padLeft, 0, innerW)
      return clamp(startH + (localX / innerW) * spanH, 0, MAX_H)
    },
    [innerW, spanH, startH]
  )

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pinchRef.current) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startRange: range,
      mode: gestureMode,
      lockedAxis: fullscreen ? "x" : "none",
    }
    if (fullscreen || event.pointerType === "mouse") {
      event.currentTarget.setPointerCapture(event.pointerId)
      if (gestureMode === "scrub") {
        setScrubH(hFromClientX(event.clientX))
      }
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId || pinchRef.current) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (drag.lockedAxis === "none") {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        drag.lockedAxis = "x"
        event.currentTarget.setPointerCapture(event.pointerId)
      } else {
        drag.lockedAxis = "y"
        dragRef.current = null
        return
      }
    }

    if (drag.lockedAxis !== "x") return

    if (drag.mode === "scrub") {
      setScrubH(hFromClientX(event.clientX))
    } else {
      const [r0, r1] = drag.startRange
      const deltaH = (-dx / innerW) * (r1 - r0)
      setRange(normalizeRange(r0 + deltaH, r1 + deltaH))
    }
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    if (
      drag.mode === "scrub" &&
      drag.lockedAxis !== "y" &&
      Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 6
    ) {
      setScrubH(hFromClientX(event.clientX))
    }
    dragRef.current = null
  }

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 2) {
      const el = plotWrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const a = event.touches[0]
      const b = event.touches[1]
      const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)
      const midX = (a.clientX + b.clientX) / 2 - rect.left - padLeft
      pinchRef.current = {
        startDist: Math.max(20, dist),
        startMidRatio: clamp(midX / innerW, 0, 1),
        startRange: range,
      }
      dragRef.current = null
    }
  }

  const handleTouchMove = (event: ReactTouchEvent<HTMLDivElement>) => {
    const pinch = pinchRef.current
    if (!pinch || event.touches.length !== 2) return
    const a = event.touches[0]
    const b = event.touches[1]
    const dist = Math.max(
      20,
      Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)
    )
    const factor = pinch.startDist / dist
    const [r0, r1] = pinch.startRange
    const startSpan = r1 - r0
    const nextSpan = clamp(startSpan * factor, MIN_SPAN, MAX_H)
    const anchorH = r0 + pinch.startMidRatio * startSpan
    setRange(
      normalizeRange(
        anchorH - pinch.startMidRatio * nextSpan,
        anchorH + (1 - pinch.startMidRatio) * nextSpan
      )
    )
  }

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (event.touches.length < 2) {
      pinchRef.current = null
    }
  }

  const panBy = (fraction: number) => {
    const shift = spanH * fraction
    setRange(normalizeRange(startH + shift, endH + shift))
  }

  const zoomBy = (factor: number) => {
    const center =
      scrubH !== null && scrubH >= startH && scrubH <= endH
        ? scrubH
        : (startH + endH) / 2
    const nextSpan = clamp(spanH * factor, MIN_SPAN, MAX_H)
    const ratio = (center - startH) / spanH
    setRange(
      normalizeRange(center - ratio * nextSpan, center + (1 - ratio) * nextSpan)
    )
  }

  const handleMiniPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = miniRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const frac = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    const targetH = frac * MAX_H
    const leftEdgePx = (startH / MAX_H) * rect.width
    const rightEdgePx = (endH / MAX_H) * rect.width
    const localX = event.clientX - rect.left

    let zone: MiniZone = "track"
    if (Math.abs(localX - leftEdgePx) <= 18) zone = "left"
    else if (Math.abs(localX - rightEdgePx) <= 18) zone = "right"
    else if (localX > leftEdgePx && localX < rightEdgePx) zone = "window"

    if (zone === "track") {
      setRange(normalizeRange(targetH - spanH / 2, targetH + spanH / 2))
      return
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    miniDragRef.current = {
      pointerId: event.pointerId,
      zone,
      startX: event.clientX,
      startRange: range,
    }
  }

  const handleMiniPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = miniDragRef.current
    const el = miniRef.current
    if (!drag || !el || drag.pointerId !== event.pointerId) return
    const rect = el.getBoundingClientRect()
    const deltaH = ((event.clientX - drag.startX) / rect.width) * MAX_H
    const [r0, r1] = drag.startRange
    if (drag.zone === "window") {
      setRange(normalizeRange(r0 + deltaH, r1 + deltaH))
    } else if (drag.zone === "left") {
      const nextStart = clamp(r0 + deltaH, 0, r1 - MIN_SPAN)
      setRange([nextStart, r1])
    } else if (drag.zone === "right") {
      const nextEnd = clamp(r1 + deltaH, r0 + MIN_SPAN, MAX_H)
      setRange([r0, nextEnd])
    }
  }

  const handleMiniPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (miniDragRef.current?.pointerId === event.pointerId) {
      miniDragRef.current = null
    }
  }

  const activeCrossX =
    activeH >= startH && activeH <= endH ? geometry.toX(activeH) : null
  const activeDotY =
    activeObs && activeCrossX !== null ? geometry.toY(activeObs.usd) : null
  const liveDotX =
    liveState.h >= startH && liveState.h <= endH
      ? geometry.toX(liveState.h)
      : null
  const liveDotY =
    liveState.usd !== null && liveDotX !== null
      ? geometry.toY(liveState.usd)
      : null

  const clipId = fullscreen ? "mte-clip-full" : "mte-clip-inline"

  return (
    <div
      className={
        fullscreen
          ? "flex h-full min-h-0 flex-col bg-background text-foreground"
          : "flex flex-col bg-card text-foreground"
      }
    >
      {/* Fixed readout bar above plot (never covers lines under thumb) */}
      <div className="shrink-0 border-b border-border/75 bg-card/95 px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium text-muted-foreground tabular-nums">
            <span
              className={`inline-block size-2 shrink-0 rounded-full ${
                isScrubbing ? "bg-primary" : "bg-emerald-500"
              }`}
              aria-hidden="true"
            />
            <span className="truncate font-semibold text-foreground">
              {formatDate(activeDate)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{formatHValue(activeH)}</span>
            <span className="hidden min-[380px]:inline">
              · blok {activeBlock.toLocaleString("hr-HR")}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {isScrubbing ? (
              <button
                type="button"
                onClick={() => setScrubH(null)}
                className="inline-flex min-h-7 items-center gap-1 rounded-full border border-border bg-background px-2.5 text-[11px] font-semibold text-foreground transition-colors active:scale-[0.96]"
              >
                <RotateCcw className="size-3" aria-hidden="true" />
                Danas
              </button>
            ) : (
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                {liveState.isLive ? "Uživo" : "Snimka"}
              </span>
            )}
            {fullscreen ? (
              <button
                type="button"
                onClick={onCloseFullscreen}
                aria-label="Zatvori prikaz preko cijelog zaslona"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors active:scale-[0.96]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-1.5 grid grid-cols-3 gap-2 tabular-nums">
          <div className="min-w-0">
            <span className="block text-[10px] font-medium text-muted-foreground">
              Cijena BTC-a
            </span>
            <strong className="block truncate text-sm font-semibold text-[var(--trend-btc,#205e96)]">
              {activeObs ? formatReadoutUsd(activeObs.usd) : "Projekcija"}
            </strong>
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] font-medium text-muted-foreground">
              PL0 trend
            </span>
            <div className="flex items-baseline gap-1">
              <strong className="truncate text-sm font-semibold text-[var(--trend-pl0,#24674d)]">
                {formatReadoutUsd(activePl0)}
              </strong>
              {activeRatio !== null ? (
                <span className="shrink-0 text-[10px] font-semibold text-muted-foreground">
                  {formatSignedPercent(activeRatio)}
                </span>
              ) : null}
            </div>
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] font-medium text-muted-foreground">
              {layers.w0 ? "Val W0" : "Zona"}
            </span>
            <strong className="block truncate text-sm font-semibold text-[var(--trend-w0,#a21caf)]">
              {layers.w0
                ? formatReadoutUsd(activeW0)
                : (zoneText ?? "—")}
            </strong>
          </div>
        </div>
      </div>

      {/* Time-window preset pills */}
      <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-border/60 bg-background/80 px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {RANGE_PRESETS.map((preset) => {
          const active = activePresetId === preset.id
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={active}
              onClick={() => setRange([...preset.range] as [number, number])}
              className={`inline-flex min-h-10 shrink-0 items-center rounded-full border px-3 text-xs font-semibold transition-[background-color,border-color,color,scale] duration-150 active:scale-[0.96] ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground"
              }`}
            >
              {preset.label}
            </button>
          )
        })}
      </div>

      {/* Main interactive SVG plot */}
      <div
        ref={plotWrapRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`relative w-full select-none ${
          fullscreen
            ? "min-h-[240px] flex-1 touch-none"
            : "h-[300px] touch-pan-y"
        }`}
        aria-label="Interaktivni mobilni graf dugoročnog trenda Bitcoina"
        role="img"
      >
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          className="block h-full w-full"
        >
          <defs>
            <clipPath id={clipId}>
              <rect x={padLeft} y={padTop} width={innerW} height={innerH} />
            </clipPath>
          </defs>

          {/* Horizontal Y gridlines and $ labels */}
          {geometry.ticksY.map((tick) => {
            const y = geometry.toY(tick.usd)
            if (y < padTop - 2 || y > padTop + innerH + 2) return null
            return (
              <g key={tick.usd}>
                <line
                  x1={padLeft}
                  x2={padLeft + innerW}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity={0.12}
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 6}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fill="currentColor"
                  fillOpacity={0.68}
                  className="tabular-nums"
                >
                  {formatCompactUsd(tick.usd)}
                </text>
              </g>
            )
          })}

          {/* Halving dashed guides */}
          {geometry.halvings.map((mark) => (
            <g key={mark.h}>
              <line
                x1={mark.x}
                x2={mark.x}
                y1={padTop}
                y2={padTop + innerH}
                stroke="currentColor"
                strokeOpacity={0.22}
                strokeDasharray="3 3"
                strokeWidth={1}
              />
              {mark.showLabel ? (
                <text
                  x={mark.x}
                  y={padTop - 8}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="currentColor"
                  fillOpacity={0.62}
                  className="tabular-nums"
                >
                  H{mark.h}
                </text>
              ) : null}
            </g>
          ))}

          {/* Calendar year bottom labels */}
          {geometry.years.map((mark) => (
            <text
              key={mark.year}
              x={mark.x}
              y={size.height - 8}
              textAnchor="middle"
              fontSize="10"
              fill="currentColor"
              fillOpacity={0.62}
              className="tabular-nums"
            >
              {mark.year}
            </text>
          ))}

          {/* Highlighted HistoryPeriods bars */}
          {geometry.highlightBars.map((bar, idx) => (
            <rect
              key={`${bar.x}-${idx}`}
              x={bar.x}
              y={padTop - 4}
              width={bar.w}
              height={4}
              rx={1}
              fill="#ba7821"
            />
          ))}

          {/* Series curves inside plot clip box */}
          <g clipPath={`url(#${clipId})`}>
            {geometry.corridorPath ? (
              <path
                d={geometry.corridorPath}
                fill="var(--trend-pl2, #967838)"
                fillOpacity={0.08}
              />
            ) : null}

            {geometry.bandPaths.map(({ level, path }) => (
              <path
                key={level}
                d={path}
                fill="none"
                stroke={
                  level > 0
                    ? `var(--trend-pl${level}, #967838)`
                    : `var(--trend-pl${level}, #46758b)`
                }
                strokeOpacity={Math.abs(level) === 5 ? 0.65 : 0.4}
                strokeWidth={Math.abs(level) === 5 ? 1.2 : 0.9}
              />
            ))}

            {geometry.waveUpperPath ? (
              <path
                d={geometry.waveUpperPath}
                fill="none"
                stroke="var(--trend-w2, #c97214)"
                strokeOpacity={0.75}
                strokeWidth={1.15}
                strokeDasharray="4 3"
              />
            ) : null}

            {geometry.waveLowerPath ? (
              <path
                d={geometry.waveLowerPath}
                fill="none"
                stroke="var(--trend-w-2, #0f766e)"
                strokeOpacity={0.75}
                strokeWidth={1.15}
                strokeDasharray="4 3"
              />
            ) : null}

            {geometry.pl0Path ? (
              <path
                d={geometry.pl0Path}
                fill="none"
                stroke="var(--trend-line-pl0, #24674d)"
                strokeWidth={2.2}
                strokeLinejoin="round"
              />
            ) : null}

            {geometry.w0Path ? (
              <path
                d={geometry.w0Path}
                fill="none"
                stroke="var(--trend-w0, #a21caf)"
                strokeWidth={1.45}
                strokeOpacity={0.85}
                strokeLinejoin="round"
              />
            ) : null}

            {geometry.btcPath ? (
              <path
                d={geometry.btcPath}
                fill="none"
                stroke="var(--trend-line-btc, #205e96)"
                strokeWidth={1.9}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ) : null}

            {/* Live BTC dot */}
            {liveDotX !== null && liveDotY !== null && layers.btc ? (
              <g>
                <circle
                  cx={liveDotX}
                  cy={liveDotY}
                  r={7}
                  fill="var(--trend-line-btc, #205e96)"
                  fillOpacity={0.22}
                />
                <circle
                  cx={liveDotX}
                  cy={liveDotY}
                  r={3.5}
                  fill="var(--trend-line-btc, #205e96)"
                  stroke="var(--card, #fff)"
                  strokeWidth={1.5}
                />
              </g>
            ) : null}

            {/* Scrub crosshair */}
            {activeCrossX !== null && isScrubbing ? (
              <g>
                <line
                  x1={activeCrossX}
                  x2={activeCrossX}
                  y1={padTop}
                  y2={padTop + innerH}
                  stroke="currentColor"
                  strokeOpacity={0.48}
                  strokeWidth={1}
                  strokeDasharray="3 2"
                />
                {activeDotY !== null && layers.btc ? (
                  <circle
                    cx={activeCrossX}
                    cy={activeDotY}
                    r={4.5}
                    fill="var(--trend-line-btc, #205e96)"
                    stroke="var(--card, #fff)"
                    strokeWidth={1.8}
                  />
                ) : null}
              </g>
            ) : null}
          </g>

          {/* Baseline plot border */}
          <rect
            x={padLeft}
            y={padTop}
            width={innerW}
            height={innerH}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.18}
            strokeWidth={1}
          />
        </svg>
      </div>

      {/* Mode toggle + Range Navigator + 44x44px Controls */}
      <div className="shrink-0 space-y-2.5 border-t border-border/70 bg-card/90 px-3 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex rounded-full border border-border bg-muted/60 p-0.5"
            role="group"
            aria-label="Način dodira na grafu"
          >
            <button
              type="button"
              aria-pressed={gestureMode === "scrub"}
              onClick={() => setGestureMode("scrub")}
              className={`inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-colors ${
                gestureMode === "scrub"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground"
              }`}
            >
              <Crosshair className="size-3.5" aria-hidden="true" />
              Očitanje
            </button>
            <button
              type="button"
              aria-pressed={gestureMode === "pan"}
              onClick={() => setGestureMode("pan")}
              className={`inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-colors ${
                gestureMode === "pan"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground"
              }`}
            >
              <Hand className="size-3.5" aria-hidden="true" />
              Pomicanje
            </button>
          </div>

          <div
            className="inline-flex rounded-full border border-border bg-muted/60 p-0.5"
            role="group"
            aria-label="Skala cijene"
          >
            <button
              type="button"
              aria-pressed={scale === "root"}
              onClick={() => setScale("root")}
              className={`inline-flex min-h-9 items-center rounded-full px-2.5 text-xs font-semibold transition-colors ${
                scale === "root"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground"
              }`}
            >
              Korijenska
            </button>
            <button
              type="button"
              aria-pressed={scale === "log"}
              onClick={() => setScale("log")}
              className={`inline-flex min-h-9 items-center rounded-full px-2.5 text-xs font-semibold transition-colors ${
                scale === "log"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground"
              }`}
            >
              Logaritamska
            </button>
          </div>
        </div>

        {/* Mini H0-H12 range scrubber */}
        <div
          ref={miniRef}
          onPointerDown={handleMiniPointerDown}
          onPointerMove={handleMiniPointerMove}
          onPointerUp={handleMiniPointerUp}
          onPointerCancel={handleMiniPointerUp}
          className="relative h-8 w-full touch-none overflow-hidden rounded-lg border border-border bg-muted/45 select-none"
          aria-label="Mini navigator vremenskog raspona od H0 do H12"
          role="group"
        >
          <svg
            viewBox="0 0 100 32"
            preserveAspectRatio="none"
            className="pointer-events-none block h-full w-full"
            aria-hidden="true"
          >
            <path
              d={miniPath}
              fill="none"
              stroke="var(--trend-line-pl0, #24674d)"
              strokeOpacity={0.5}
              strokeWidth={1.2}
            />
            {miniBtcPath ? (
              <path
                d={miniBtcPath}
                fill="none"
                stroke="var(--trend-line-btc, #205e96)"
                strokeWidth={1.2}
              />
            ) : null}
          </svg>
          <div
            className="pointer-events-none absolute inset-y-0 border-x-2 border-primary bg-primary/14"
            style={{
              left: `${(startH / MAX_H) * 100}%`,
              width: `${Math.max(4, (spanH / MAX_H) * 100)}%`,
            }}
          />
          <span className="pointer-events-none absolute bottom-0.5 left-1.5 text-[9px] font-semibold text-muted-foreground tabular-nums">
            H0
          </span>
          <span className="pointer-events-none absolute right-1.5 bottom-0.5 text-[9px] font-semibold text-muted-foreground tabular-nums">
            H12
          </span>
        </div>

        {/* 44x44px pan/zoom buttons + Fullscreen */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => panBy(-0.25)}
              disabled={startH <= 0.001}
              aria-label="Pomakni graf ulijevo"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground disabled:opacity-40 active:scale-[0.95]"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => zoomBy(1.45)}
              disabled={spanH >= MAX_H - 0.01}
              aria-label="Udalji graf"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground disabled:opacity-40 active:scale-[0.95]"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => zoomBy(1 / 1.45)}
              disabled={spanH <= MIN_SPAN + 0.01}
              aria-label="Približi graf"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground disabled:opacity-40 active:scale-[0.95]"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => panBy(0.25)}
              disabled={endH >= MAX_H - 0.001}
              aria-label="Pomakni graf udesno"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground disabled:opacity-40 active:scale-[0.95]"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          {!fullscreen ? (
            <button
              type="button"
              onClick={onOpenFullscreen}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-semibold text-foreground active:scale-[0.96]"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              Puni zaslon
            </button>
          ) : (
            <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
              {formatHValue(startH)}–{formatHValue(endH)}
            </span>
          )}
        </div>

        {/* Layer chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {LAYER_CHIPS.map((chip) => {
            const active = layers[chip.id]
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleLayer(chip.id)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-[background-color,border-color,color,scale] duration-150 active:scale-[0.96] ${
                  active
                    ? "border-foreground/30 bg-muted text-foreground"
                    : "border-border bg-background text-muted-foreground opacity-80"
                }`}
              >
                <span
                  className="inline-block size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: chip.swatch }}
                  aria-hidden="true"
                />
                {chip.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function MobileTrendExplorer() {
  const [scale, setScale] = useState<ScaleMode>("root")
  const [gestureMode, setGestureMode] = useState<GestureMode>("scrub")
  const [range, setRange] = useState<[number, number]>(DEFAULT_RANGE)
  const [scrubH, setScrubH] = useState<number | null>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [layers, setLayers] = useState<Record<LayerId, boolean>>({
    btc: true,
    pl0: true,
    w0: true,
    bands: false,
    waveBands: false,
  })
  const [dataset, setDataset] = useState<BitcoinWaveDataset | null>(null)
  const [closes, setCloses] = useState<{ closedAt: string; usd: number }[]>([])
  const [liveState, setLiveState] = useState<LivePointState>({
    h: DEFAULT_LIVE_H,
    usd: null,
    day: "2026-01-01",
    block: blockForH(DEFAULT_LIVE_H),
    isLive: false,
  })
  const [selectedRanges, setSelectedRanges] = useState<[number, number][]>([])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const res = await fetch(DATASET_PATH, { signal: controller.signal })
        if (!res.ok) return
        const json: unknown = await res.json()
        if (isBitcoinWaveDataset(json) && !controller.signal.aborted) {
          setDataset(json)
        }
      } catch {
        // Pure model curves remain interactive when offline.
      }
    }

    async function loadHistory() {
      try {
        const res = await fetch(PRICE_HISTORY_PATH, {
          cache: "no-store",
          signal: controller.signal,
        })
        if (!res.ok) return
        const data = (await res.json()) as {
          points?: { closedAt: string; usd: number }[]
        }
        if (Array.isArray(data.points) && !controller.signal.aborted) {
          setCloses(data.points)
        }
      } catch {
        // Static dataset observations remain available.
      }
    }

    async function refreshSnapshot() {
      if (document.visibilityState === "hidden") return
      try {
        const snap = ageBitcoinSnapshot(
          await fetchBitcoinSnapshot(controller.signal),
          Date.now()
        )
        const height = snap.chain.value?.height
        const priceUsd = snap.price.value?.usd
        if (
          !controller.signal.aborted &&
          typeof height === "number" &&
          Number.isInteger(height) &&
          typeof priceUsd === "number" &&
          Number.isFinite(priceUsd) &&
          priceUsd > 0
        ) {
          setLiveState({
            h: hForBlock(height),
            usd: priceUsd,
            day:
              snap.price.asOf?.slice(0, 10) ??
              snap.generatedAt.slice(0, 10),
            block: height,
            isLive: true,
          })
        }
      } catch {
        // Keep last valid live point or static observation.
      }
    }

    void load()
    void loadHistory()
    void refreshSnapshot()
    const timer = window.setInterval(() => void refreshSnapshot(), SNAPSHOT_REFRESH_MS)
    document.addEventListener("visibilitychange", refreshSnapshot)

    return () => {
      controller.abort()
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", refreshSnapshot)
    }
  }, [])

  useEffect(() => {
    const onSync = (event: Event) => {
      const detail = (event as CustomEvent<SyncPeriodDetail>).detail
      if (!detail) return
      if (Array.isArray(detail.ranges)) {
        setSelectedRanges(detail.ranges)
      }
      if (
        Array.isArray(detail.focus) &&
        detail.focus.length === 2 &&
        Number.isFinite(detail.focus[0]) &&
        Number.isFinite(detail.focus[1])
      ) {
        const [f0, f1] = detail.focus
        const pad = Math.max(0.08, (f1 - f0) * 0.14)
        setRange(normalizeRange(f0 - pad, f1 + pad))
      }
    }
    window.addEventListener("trend-periods-sync", onSync)
    return () => window.removeEventListener("trend-periods-sync", onSync)
  }, [])

  useEffect(() => {
    if (!fullscreen) return
    const rootEl = document.documentElement
    const prevOverflow = rootEl.style.overflow
    rootEl.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFullscreen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      rootEl.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [fullscreen])

  const mapper = useMemo<BitcoinWaveDateMapper>(() => {
    if (!dataset) return FALLBACK_MAPPER
    try {
      return createBitcoinWaveDateMapper(dataset.modelDates)
    } catch {
      return FALLBACK_MAPPER
    }
  }, [dataset])

  const observations = useMemo<PricePoint[]>(() => {
    if (!dataset) return []
    const live =
      liveState.isLive && liveState.usd !== null
        ? { day: liveState.day, h: liveState.h, usd: liveState.usd }
        : null
    const tail = dailyPriceTail(dataset, closes, live)
    const rows = [...dataset.observations, ...tail]
    const out: PricePoint[] = []
    for (const [h, usd, root, day] of rows) {
      const price = !day && usd < 1 && root > 0 ? root ** PARAMETERS.rootExponent : usd
      if (h > 0 && Number.isFinite(price) && price > 0) {
        out.push({ h, usd: price, day: day ?? mapper.dateForH(h) })
      }
    }
    return out
  }, [closes, dataset, liveState, mapper])

  const effectiveLiveState = useMemo<LivePointState>(() => {
    if (liveState.isLive && liveState.usd !== null) return liveState
    const last = observations[observations.length - 1]
    if (!last) return liveState
    return {
      h: last.h,
      usd: last.usd,
      day: last.day,
      block: blockForH(last.h),
      isLive: false,
    }
  }, [liveState, observations])

  const activePresetId = useMemo(() => {
    const match = RANGE_PRESETS.find(
      (p) =>
        Math.abs(p.range[0] - range[0]) < 0.04 &&
        Math.abs(p.range[1] - range[1]) < 0.04
    )
    return match?.id ?? null
  }, [range])

  const toggleLayer = (id: LayerId) => {
    setLayers((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const sharedProps: Omit<StageProps, "fullscreen"> = {
    scale,
    setScale,
    gestureMode,
    setGestureMode,
    range,
    setRange,
    activePresetId,
    layers,
    toggleLayer,
    scrubH,
    setScrubH,
    observations,
    liveState: effectiveLiveState,
    mapper,
    selectedRanges,
    onOpenFullscreen: () => setFullscreen(true),
    onCloseFullscreen: () => setFullscreen(false),
  }

  return (
    <>
      <TrendExplorerSurface {...sharedProps} fullscreen={false} />
      {fullscreen && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Interaktivni graf dugoročnog trenda preko cijelog zaslona"
              className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col bg-background pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]"
            >
              <TrendExplorerSurface {...sharedProps} fullscreen={true} />
            </div>,
            document.body
          )
        : null}
    </>
  )
}
