import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import { ArrowLeft, ArrowRight, Expand, RefreshCw } from "lucide-react"

import { Seo, type SeoProps } from "@/components/Seo"
import { Button } from "@/components/ui/button"
import { OG_IMAGE_URL, SITE_URL } from "@/content/site"
import {
  MAX_GOLD_MODEL_H,
  SATS_PER_BTC,
  findNearestByH,
  fitPowerLaw,
  goldGramsToBtc,
  goldGramsToSats,
  modelPrice,
  normalizeGoldDataset,
  prepareGoldChartData,
  type GoldChartModelPoint,
  type GoldChartPreparedData,
  type GoldChartSamplePoint,
  type GoldDataset,
  type PowerLawFit,
} from "@/lib/bitcoinGoldModel"
import { formatDate } from "@/lib/formatDate"

const API_PATH = "/api/bitcoin-gold"
const FALLBACK_DATA_PATH = "/dugorocni-trend/zlato/btc-gold.json"
const FALLBACK_FX_PATH = "/dugorocni-trend/zlato/eur-usd.json"
const FULLSCREEN_CHART_PATH = "/dugorocni-trend/zlato/graf.html"
const LONG_TERM_TREND_PATH = "/dugorocni-trend/"
const CONVERSATION_ASSET_PATH = "/razgovor/?tema=imovina"

const bitcoinGoldSeo: SeoProps = {
  title: "Bitcoin i zlato: dugoročni trend demonetizacije | Bitcoin Savjetovanje",
  description:
    "Dugoročni odnos Bitcoina i zlata u gramima zlata i satoshijima s modelom zakona potencije (power-law) na logaritamskoj skali do H12.",
  canonical: `${SITE_URL}/dugorocni-trend/zlato/`,
  ogType: "website",
  ogImage: OG_IMAGE_URL,
  ogImageWidth: 1536,
  ogImageHeight: 1024,
}

const integerFormatter = new Intl.NumberFormat("hr-HR", {
  maximumFractionDigits: 0,
})

const percentFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const r2Formatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
})

function formatNumber(value: number, maximumFractionDigits = 2) {
  return value.toLocaleString("hr-HR", { maximumFractionDigits })
}

function formatGrams(value: number) {
  if (value >= 100) return formatNumber(value, 1)
  if (value >= 1) return formatNumber(value, 2)
  if (value >= 0.01) return formatNumber(value, 4)
  return formatNumber(value, 6)
}

function formatBtc(value: number) {
  if (value >= 1) return formatNumber(value, 2)
  if (value >= 0.0001) return formatNumber(value, 8)
  return formatNumber(value, 10)
}

function formatLogTick(value: number, perspective: GoldChartPreparedData["perspective"]) {
  if (perspective === "btc-in-gold") {
    if (value >= 1000) return `${integerFormatter.format(value)} g`
    if (value >= 1) return `${formatNumber(value, 0)} g`
    return `${formatNumber(value, 4)} g`
  }
  if (value >= 1) return `${formatNumber(value, 0)} BTC`
  const decimals = Math.min(8, Math.max(2, Math.ceil(-Math.log10(value))))
  return `${formatNumber(value, decimals)} BTC`
}

function formatDeviation(ratio: number) {
  const pct = (ratio - 1) * 100
  const sign = pct > 0 ? "+" : pct < 0 ? "−" : ""
  return `${sign}${percentFormatter.format(Math.abs(pct))} %`
}

function downsamplePathPoints<T extends { h: number; logValue: number }>(
  points: ReadonlyArray<T>,
  maxPoints = 420
): T[] {
  if (points.length <= maxPoints) return [...points]
  const sampled: T[] = [points[0]]
  const step = (points.length - 1) / (maxPoints - 1)
  for (let i = 1; i < maxPoints - 1; i++) {
    sampled.push(points[Math.round(i * step)])
  }
  sampled.push(points[points.length - 1])
  return sampled
}

type LoadResult = {
  dataset: GoldDataset
  source: "api" | "fallback"
}

async function fetchJsonWithTimeout(
  url: string,
  signal: AbortSignal,
  timeoutMs = 15_000
): Promise<unknown> {
  const controller = new AbortController()
  const onParentAbort = () => controller.abort()
  signal.addEventListener("abort", onParentAbort, { once: true })
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }
    return await response.json()
  } finally {
    window.clearTimeout(timer)
    signal.removeEventListener("abort", onParentAbort)
  }
}

async function loadFallbackGoldData(signal: AbortSignal): Promise<LoadResult> {
  const [dataResult, fxResult] = await Promise.allSettled([
    fetchJsonWithTimeout(FALLBACK_DATA_PATH, signal, 15_000),
    fetchJsonWithTimeout(FALLBACK_FX_PATH, signal, 10_000),
  ])

  if (dataResult.status !== "fulfilled") {
    throw new Error("Podaci o odnosu Bitcoina i zlata trenutačno nisu dostupni.")
  }

  let fallbackRates: Record<string, number> | undefined
  if (
    fxResult.status === "fulfilled" &&
    fxResult.value !== null &&
    typeof fxResult.value === "object" &&
    "rates" in fxResult.value &&
    fxResult.value.rates !== null &&
    typeof fxResult.value.rates === "object"
  ) {
    fallbackRates = fxResult.value.rates as Record<string, number>
  }

  return {
    dataset: normalizeGoldDataset(dataResult.value, fallbackRates),
    source: "fallback",
  }
}

async function loadApiGoldData(signal: AbortSignal): Promise<LoadResult> {
  const apiPayload = await fetchJsonWithTimeout(API_PATH, signal, 12_000)
  return {
    dataset: normalizeGoldDataset(apiPayload),
    source: "api",
  }
}

type ActiveTooltip = {
  h: number
  modelPoint: GoldChartModelPoint
  historicalPoint: GoldChartSamplePoint | null
}

function GoldLogChart({
  title,
  subtitle,
  ariaLabel,
  fullscreenHref,
  prepared,
}: {
  title: string
  subtitle: string
  ariaLabel: string
  fullscreenHref: string
  prepared: GoldChartPreparedData
}) {
  const headingId = useId()
  const descId = useId()
  const stageRef = useRef<HTMLDivElement>(null)
  const [hoverH, setHoverH] = useState<number | null>(null)

  const width = 880
  const height = 400
  const padLeft = 86
  const padRight = 22
  const padTop = 28
  const padBottom = 40
  const innerWidth = width - padLeft - padRight
  const innerHeight = height - padTop - padBottom

  const hSpan = Math.max(0.001, prepared.maxH - prepared.minH)
  const logSpan = Math.max(0.001, prepared.maxLogY - prepared.minLogY)

  const toX = useCallback(
    (h: number) => padLeft + ((h - prepared.minH) / hSpan) * innerWidth,
    [hSpan, innerWidth, padLeft, prepared.minH]
  )

  const toY = useCallback(
    (logValue: number) =>
      padTop + (1 - (logValue - prepared.minLogY) / logSpan) * innerHeight,
    [innerHeight, logSpan, padTop, prepared.minLogY]
  )

  const historicalPath = useMemo(() => {
    const sampled = downsamplePathPoints(prepared.historical, 460)
    return sampled
      .map((point, index) => {
        const x = toX(point.h).toFixed(2)
        const y = toY(point.logValue).toFixed(2)
        return `${index === 0 ? "M" : "L"}${x} ${y}`
      })
      .join(" ")
  }, [prepared.historical, toX, toY])

  const modelPath = useMemo(() => {
    const sampled = downsamplePathPoints(prepared.model, 360)
    return sampled
      .map((point, index) => {
        const x = toX(point.h).toFixed(2)
        const y = toY(point.logValue).toFixed(2)
        return `${index === 0 ? "M" : "L"}${x} ${y}`
      })
      .join(" ")
  }, [prepared.model, toX, toY])

  const lastHistoricalH =
    prepared.historical[prepared.historical.length - 1]?.h ?? prepared.minH

  const activeTooltip = useMemo<ActiveTooltip | null>(() => {
    if (hoverH === null) return null
    const clampedH = Math.min(prepared.maxH, Math.max(prepared.minH, hoverH))
    const modelPoint = findNearestByH(prepared.model, clampedH)
    if (!modelPoint) return null
    const historicalPoint =
      clampedH <= lastHistoricalH + 0.015
        ? findNearestByH(prepared.historical, clampedH)
        : null
    return {
      h: historicalPoint ? historicalPoint.h : modelPoint.h,
      modelPoint,
      historicalPoint,
    }
  }, [hoverH, lastHistoricalH, prepared.historical, prepared.maxH, prepared.minH, prepared.model])

  const updatePointer = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const relX = ((event.clientX - rect.left) / rect.width) * width
    const fraction = Math.min(1, Math.max(0, (relX - padLeft) / innerWidth))
    setHoverH(prepared.minH + fraction * hSpan)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.02 : 0.2
    const current = hoverH ?? lastHistoricalH
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      setHoverH(Math.max(prepared.minH, current - step))
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      setHoverH(Math.min(prepared.maxH, current + step))
    } else if (event.key === "Home") {
      event.preventDefault()
      setHoverH(prepared.minH)
    } else if (event.key === "End") {
      event.preventDefault()
      setHoverH(prepared.maxH)
    } else if (event.key === "Escape") {
      setHoverH(null)
    }
  }

  const formatMetric =
    prepared.perspective === "btc-in-gold" ? formatGrams : formatBtc

  const visibleYearTicks = prepared.yearTicks.filter(
    (tick) => tick.year % 5 === 0
  )

  return (
    <article
      className="bitcoin-gold-chart-card"
      aria-labelledby={headingId}
    >
      <div className="bitcoin-gold-chart-header">
        <div>
          <h2 id={headingId}>{title}</h2>
          <p className="bitcoin-gold-chart-subtitle">{subtitle}</p>
        </div>

        <a
          className="bitcoin-gold-fullscreen-link"
          href={fullscreenHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          Otvorite graf preko cijelog prozora
          <Expand className="size-4" aria-hidden="true" />
        </a>
      </div>

      <div
        ref={stageRef}
        className="bitcoin-gold-chart-stage"
        tabIndex={0}
        role="group"
        aria-label={`${ariaLabel}. Koristite pokazivač miša ili tipke lijevo i desno za pregled vrijednosti po datumu.`}
        onKeyDown={handleKeyDown}
        onBlur={() => setHoverH(null)}
      >
        <svg
          className="bitcoin-gold-svg"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={`${headingId} ${descId}`}
          onPointerMove={updatePointer}
          onPointerDown={updatePointer}
          onPointerLeave={() => setHoverH(null)}
        >
          <desc id={descId}>{ariaLabel}</desc>

          {prepared.logTicks.map((tick) => {
            const y = toY(tick.logValue)
            return (
              <g key={tick.exponent}>
                <line
                  x1={padLeft}
                  x2={width - padRight}
                  y1={y}
                  y2={y}
                  stroke="var(--bg-grid-line)"
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="bitcoin-gold-axis-text"
                >
                  {formatLogTick(tick.value, prepared.perspective)}
                </text>
              </g>
            )
          })}

          {prepared.halvingMarks.map((hMark) => {
            const x = toX(hMark)
            return (
              <g key={hMark}>
                <line
                  x1={x}
                  x2={x}
                  y1={padTop}
                  y2={height - padBottom}
                  stroke="var(--bg-halving-line)"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                />
                {hMark % 2 === 0 || hMark === 1 || hMark === 5 ? (
                  <text
                    x={x}
                    y={padTop - 8}
                    textAnchor="middle"
                    className="bitcoin-gold-halving-label"
                  >
                    H{hMark}
                  </text>
                ) : null}
              </g>
            )
          })}

          {visibleYearTicks.map((tick) => {
            const x = toX(tick.h)
            return (
              <text
                key={tick.year}
                x={x}
                y={height - 14}
                textAnchor="middle"
                className="bitcoin-gold-axis-text"
              >
                {tick.year}
              </text>
            )
          })}

          <path
            d={modelPath}
            fill="none"
            stroke="var(--bg-model-line)"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d={historicalPath}
            fill="none"
            stroke="var(--bg-series-line)"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {activeTooltip ? (
            <g pointerEvents="none">
              <line
                x1={toX(activeTooltip.h)}
                x2={toX(activeTooltip.h)}
                y1={padTop}
                y2={height - padBottom}
                stroke="var(--foreground)"
                strokeOpacity={0.35}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <circle
                cx={toX(activeTooltip.modelPoint.h)}
                cy={toY(activeTooltip.modelPoint.logValue)}
                r={4.5}
                fill="var(--bg-model-line)"
                stroke="var(--paper)"
                strokeWidth={2}
              />
              {activeTooltip.historicalPoint ? (
                <circle
                  cx={toX(activeTooltip.historicalPoint.h)}
                  cy={toY(activeTooltip.historicalPoint.logValue)}
                  r={5}
                  fill="var(--bg-series-line)"
                  stroke="var(--paper)"
                  strokeWidth={2}
                />
              ) : null}
            </g>
          ) : null}
        </svg>

        <div className="bitcoin-gold-tooltip" aria-live="polite">
          {activeTooltip ? (
            activeTooltip.historicalPoint ? (
              <>
                <div>
                  <strong>
                    {formatDate(activeTooltip.historicalPoint.date)}
                  </strong>{" "}
                  <span>· H {formatNumber(activeTooltip.historicalPoint.h, 2)}</span>
                </div>
                <div>
                  <span>Tržišno: </span>
                  <strong>
                    {formatMetric(activeTooltip.historicalPoint.value)}{" "}
                    {prepared.unitLabel}
                  </strong>
                  <span>
                    {" "}
                    · Model:{" "}
                    <strong>
                      {formatMetric(activeTooltip.historicalPoint.modelValue)}{" "}
                      {prepared.unitLabel}
                    </strong>{" "}
                    (
                    {formatDeviation(
                      activeTooltip.historicalPoint.value /
                        activeTooltip.historicalPoint.modelValue
                    )}
                    )
                  </span>
                </div>
                <div>
                  <span>
                    BTC: {formatNumber(activeTooltip.historicalPoint.btcEur, 0)} EUR ·
                    Zlato:{" "}
                    {formatNumber(activeTooltip.historicalPoint.goldEurPerGram, 2)}{" "}
                    EUR/g · ESB tečaj:{" "}
                    {formatDate(activeTooltip.historicalPoint.fxDate)}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div>
                  <strong>{formatDate(activeTooltip.modelPoint.date)}</strong>{" "}
                  <span>
                    · H {formatNumber(activeTooltip.modelPoint.h, 2)} · procjena
                    datuma
                  </span>
                </div>
                <div>
                  <span>Projekcija zakona potencije: </span>
                  <strong>
                    {formatMetric(activeTooltip.modelPoint.value)}{" "}
                    {prepared.unitLabel}
                  </strong>
                </div>
              </>
            )
          ) : (
            <span>
              Prelaskom miša ili tipkama lijevo/desno istražite dnevne
              vrijednosti i projekciju modela sve do H12.
            </span>
          )}
        </div>
      </div>

      <div className="bitcoin-gold-legend" aria-label="Legenda grafa">
        <span className="bitcoin-gold-legend-item">
          <span
            className="bitcoin-gold-legend-swatch bitcoin-gold-legend-swatch--series"
            aria-hidden="true"
          />
          {prepared.seriesLabel}
        </span>
        <span className="bitcoin-gold-legend-item">
          <span
            className="bitcoin-gold-legend-swatch bitcoin-gold-legend-swatch--model"
            aria-hidden="true"
          />
          {prepared.perspective === "btc-in-gold"
            ? "Zakon potencije"
            : "Obrnuti zakon potencije"}
        </span>
        <span>Logaritamska skala · H1–H12</span>
      </div>
    </article>
  )
}

function startGoldLoad(
  activeRequest: { current: AbortController | null },
  callbacks: {
    onData: (dataset: GoldDataset, source: "api" | "fallback") => void
    onError: (message: string) => void
    onDone: () => void
  }
) {
  activeRequest.current?.abort()
  const controller = new AbortController()
  activeRequest.current = controller

  let apiResolved = false

  const fallbackPromise = loadFallbackGoldData(controller.signal)
    .then((result) => {
      if (controller.signal.aborted || activeRequest.current !== controller) {
        return { ok: true as const }
      }
      if (!apiResolved) {
        callbacks.onData(result.dataset, result.source)
      }
      return { ok: true as const }
    })
    .catch((err: unknown) => ({ ok: false as const, error: err }))

  const apiPromise = loadApiGoldData(controller.signal)
    .then((result) => {
      if (controller.signal.aborted || activeRequest.current !== controller) {
        return { ok: true as const }
      }
      apiResolved = true
      callbacks.onData(result.dataset, result.source)
      return { ok: true as const }
    })
    .catch((err: unknown) => ({ ok: false as const, error: err }))

  void Promise.all([fallbackPromise, apiPromise]).then(
    ([fallbackOutcome, apiOutcome]) => {
      if (controller.signal.aborted || activeRequest.current !== controller) {
        return
      }
      if (!fallbackOutcome.ok && !apiOutcome.ok) {
        const loadError = apiOutcome.error ?? fallbackOutcome.error
        callbacks.onError(
          loadError instanceof Error
            ? loadError.message
            : "Podaci za graf trenutačno nisu dostupni."
        )
      }
      activeRequest.current = null
      callbacks.onDone()
    }
  )

  return controller
}

export function BitcoinGold() {
  const [dataset, setDataset] = useState<GoldDataset | null>(null)
  const [dataSource, setDataSource] = useState<"api" | "fallback" | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const activeRequest = useRef<AbortController | null>(null)

  const handleData = useCallback(
    (nextDataset: GoldDataset, nextSource: "api" | "fallback") => {
      setDataset(nextDataset)
      setDataSource(nextSource)
      setError(null)
      setLoading(false)
    },
    []
  )

  useEffect(() => {
    const controller = startGoldLoad(activeRequest, {
      onData: handleData,
      onError: setError,
      onDone: () => setLoading(false),
    })
    return () => controller.abort()
  }, [handleData])

  const handleReload = () => {
    setLoading(true)
    setError(null)
    startGoldLoad(activeRequest, {
      onData: handleData,
      onError: setError,
      onDone: () => setLoading(false),
    })
  }

  const analysis = useMemo<{
    fit: PowerLawFit
    forward: GoldChartPreparedData
    inverse: GoldChartPreparedData
    currentGramsPerBtc: number
    currentModelGramsPerBtc: number
    satsPerGram: number
    btcPerGram: number
    modelSatsPerGram: number
    h5Grams: number
    h12Grams: number
    firstDate: string
    lastDate: string
  } | null>(() => {
    if (!dataset || dataset.points.length === 0) return null
    const fit = fitPowerLaw(dataset.points, "grams")
    const forward = prepareGoldChartData(
      dataset.points,
      fit,
      dataset.yearMarks,
      "btc-in-gold",
      MAX_GOLD_MODEL_H
    )
    const inverse = prepareGoldChartData(
      dataset.points,
      fit,
      dataset.yearMarks,
      "gold-in-btc",
      MAX_GOLD_MODEL_H
    )
    const lastPoint = dataset.points[dataset.points.length - 1]
    const currentGramsPerBtc = lastPoint.grams
    const currentModelGramsPerBtc = modelPrice(lastPoint.h, fit)
    const satsPerGram =
      goldGramsToSats(1, currentGramsPerBtc) ?? SATS_PER_BTC / currentGramsPerBtc
    const btcPerGram = goldGramsToBtc(1, currentGramsPerBtc) ?? 1 / currentGramsPerBtc
    const modelSatsPerGram =
      goldGramsToSats(1, currentModelGramsPerBtc) ??
      SATS_PER_BTC / currentModelGramsPerBtc

    return {
      fit,
      forward,
      inverse,
      currentGramsPerBtc,
      currentModelGramsPerBtc,
      satsPerGram,
      btcPerGram,
      modelSatsPerGram,
      h5Grams: modelPrice(5, fit),
      h12Grams: modelPrice(12, fit),
      firstDate: dataset.points[0].date,
      lastDate: lastPoint.date,
    }
  }, [dataset])

  const statusText = useMemo(() => {
    if (loading && !dataset) {
      return "Učitavanje dnevnih podataka Bitcoina, zlata i ESB tečaja…"
    }
    if (error && !dataset) {
      return error
    }
    if (!analysis) {
      return "Podaci za prikaz trenutačno nisu dostupni."
    }
    if (dataSource === "api" && dataset?.update?.status === "fresh") {
      return `Podaci uživo (/api/bitcoin-gold) · dnevna serija do ${formatDate(
        analysis.lastDate
      )}`
    }
    return `Lokalna arhiva podataka · dnevna serija do ${formatDate(
      analysis.lastDate
    )}`
  }, [analysis, dataSource, dataset, error, loading])

  return (
    <>
      <Seo {...bitcoinGoldSeo} />

      <div className="bitcoin-gold-page">
        <header className="bitcoin-gold-hero-stage">
          <div className="bitcoin-gold-shell bitcoin-gold-hero__grid">
            <div className="bitcoin-gold-hero__copy">
              <a
                className="bitcoin-gold-breadcrumb"
                href={LONG_TERM_TREND_PATH}
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Povratak na Dugoročni trend Bitcoina
              </a>

              <p className="bitcoin-gold-eyebrow">
                MATERIJALNO MJERILO · ZAKON POTENCIJE
              </p>
              <h1>Bitcoin i zlato: dugoročni trend demonetizacije</h1>
              <p className="bitcoin-gold-lead">
                Kad cijenu Bitcoina mjerite u gramima zlata umjesto u eurima ili
                dolarima, uklanjate inflaciju fiat valuta i promatrate čistu
                dugoročnu promjenu monetarne premije između dvaju oskudnih
                dobara.
              </p>
            </div>

            <figure className="bitcoin-gold-hero__visual">
              <img
                src="/images/bitcoin-zlato-hero-20261210.webp"
                alt="Mjedena vaga s polugom zlata i klesanim kamenim znakom Bitcoina uz pješčani sat i maslinovu grančicu na mediteranskoj terasi."
                width="1536"
                height="1024"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </figure>
          </div>
        </header>

        <section className="bitcoin-gold-kpis" aria-label="Aktualni pokazatelji">
          <div className="bitcoin-gold-shell">
            <div className="bitcoin-gold-status-bar" aria-live="polite">
              <div className="bitcoin-gold-status-text">
                <span
                  className="bitcoin-gold-status-dot"
                  data-mode={dataSource === "api" ? "api" : "fallback"}
                  aria-hidden="true"
                />
                <span>{statusText}</span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-h-10 gap-2"
                onClick={handleReload}
                disabled={loading}
              >
                <RefreshCw
                  className={`size-4 ${loading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                {loading ? "Učitavam…" : "Osvježite podatke"}
              </Button>
            </div>

            {analysis ? (
              <div className="bitcoin-gold-kpi-grid">
                <article className="bitcoin-gold-kpi-card">
                  <span className="bitcoin-gold-kpi-label">
                    1 BTC u gramima zlata
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {formatGrams(analysis.currentGramsPerBtc)} g
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    Model: {formatGrams(analysis.currentModelGramsPerBtc)} g ·{" "}
                    {formatDeviation(
                      analysis.currentGramsPerBtc /
                        analysis.currentModelGramsPerBtc
                    )}
                  </span>
                </article>

                <article className="bitcoin-gold-kpi-card">
                  <span className="bitcoin-gold-kpi-label">
                    1 gram zlata u satsima
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {integerFormatter.format(Math.round(analysis.satsPerGram))}{" "}
                    sats
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    {formatBtc(analysis.btcPerGram)} BTC · model{" "}
                    {integerFormatter.format(
                      Math.round(analysis.modelSatsPerGram)
                    )}{" "}
                    sats
                  </span>
                </article>

                <article className="bitcoin-gold-kpi-card">
                  <span className="bitcoin-gold-kpi-label">
                    R² modela dugoročnog trenda
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {r2Formatter.format(analysis.fit.rSquared)}
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    g/BTC = {formatNumber(10 ** analysis.fit.intercept, 4)} × H^
                    {formatNumber(analysis.fit.slope, 2)} ·{" "}
                    {integerFormatter.format(analysis.fit.n)} dana
                  </span>
                </article>

                <article className="bitcoin-gold-kpi-card">
                  <span className="bitcoin-gold-kpi-label">
                    Projekcija modela (H5 · H12)
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {integerFormatter.format(Math.round(analysis.h5Grams))} g
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    H5 (~2028.) · do{" "}
                    {integerFormatter.format(Math.round(analysis.h12Grams))} g na
                    H12 (~2056.)
                  </span>
                </article>
              </div>
            ) : null}
          </div>
        </section>

        <section className="bitcoin-gold-section">
          <div className="bitcoin-gold-shell">
            {analysis ? (
              <div className="bitcoin-gold-charts-stack">
                <GoldLogChart
                  title="Bitcoin u gramima zlata"
                  subtitle={`1 BTC = ${formatGrams(analysis.currentGramsPerBtc)} g zlata · model ${formatGrams(analysis.currentModelGramsPerBtc)} g (${formatDeviation(analysis.currentGramsPerBtc / analysis.currentModelGramsPerBtc)}) · ${formatDate(analysis.lastDate)}`}
                  ariaLabel="Logaritamski graf cijene Bitcoina izražene u gramima zlata i zakona potencije do H12"
                  fullscreenHref={FULLSCREEN_CHART_PATH}
                  prepared={analysis.forward}
                />

                <GoldLogChart
                  title="Gram zlata u Bitcoinu"
                  subtitle={`1 g zlata = ${formatBtc(analysis.btcPerGram)} BTC (${integerFormatter.format(Math.round(analysis.satsPerGram))} sats) · model ${formatBtc(1 / analysis.currentModelGramsPerBtc)} BTC · ${formatDate(analysis.lastDate)}`}
                  ariaLabel="Logaritamski graf vrijednosti jednog grama zlata u Bitcoinima i obrnuti zakon potencije do H12"
                  fullscreenHref={`${FULLSCREEN_CHART_PATH}?view=inverse`}
                  prepared={analysis.inverse}
                />
              </div>
            ) : (
              <div
                className="bitcoin-gold-chart-card"
                role="status"
                aria-live="polite"
              >
                <p className="m-0 text-sm text-muted-foreground">
                  {loading
                    ? "Učitavamo povijesne podatke za izradu logaritamskih grafova…"
                    : error ?? "Grafovi trenutačno nisu dostupni."}
                </p>
              </div>
            )}

            <aside className="bitcoin-gold-bridge">
              <div>
                <h2>
                  Što dugoročni odnos Bitcoina i zlata znači za vašu imovinu?
                </h2>
                <p>
                  Model pomaže razumjeti dugoročnu monetarnu dinamiku, ali
                  odluka o raspodjeli između likvidnosti, zlata i Bitcoina
                  uvijek ovisi o vašim obvezama, vremenskom horizontu i
                  sigurnosnom planu.
                </p>
              </div>

              <Button asChild size="lg" className="min-h-11 gap-2 px-5">
                <a href={CONVERSATION_ASSET_PATH}>
                  Razgovarajte o svojoj imovini
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </aside>

            <footer className="bitcoin-gold-method">
              {analysis ? (
                <p>
                  <strong>Razdoblje uzorka:</strong>{" "}
                  {formatDate(analysis.firstDate)} –{" "}
                  {formatDate(analysis.lastDate)} (
                  {integerFormatter.format(analysis.fit.n)} dnevnih vrijednosti).
                </p>
              ) : null}
              <p>
                <strong>Metodologija:</strong> Bitcoin se prikazuje dan za
                danom prema dnevnoj cijeni i kumulativnoj visini bloka (H =
                blokovi / 210.000). Kad nema nove objave za zlato ili tečaj
                ESB-a, primjerice vikendom i blagdanima, koristi se posljednja
                dostupna vrijednost (najviše 7 kalendarskih dana za zlato).
                Koeficijenti zakona potencije računaju se metodom najmanjih
                kvadrata u logaritamskom prostoru.
              </p>
              <p>
                Izvori i poveznice:{" "}
                <a href={API_PATH}>Podaci grafa (/api/bitcoin-gold)</a> ·{" "}
                <a
                  href="https://docs.coinmetrics.io/asset-metrics/market/priceusd"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Coin Metrics
                </a>{" "}
                ·{" "}
                <a
                  href="https://www.gold.org/goldhub/data/gold-prices"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  World Gold Council
                </a>{" "}
                · <a href={FALLBACK_FX_PATH}>Povijesni tečajevi ESB-a</a> ·{" "}
                <a href={LONG_TERM_TREND_PATH}>Dugoročni trend Bitcoina</a>
              </p>
            </footer>
          </div>
        </section>
      </div>
    </>
  )
}

export default BitcoinGold
