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
  BITS_PER_BTC,
  MAX_GOLD_MODEL_H,
  SATS_PER_BTC,
  evaluatePl0GoldModel,
  findNearestByH,
  goldGramsToBits,
  goldGramsToBtc,
  goldGramsToSats,
  normalizeGoldDataset,
  pl0GramsAtGold,
  pl0UsdPrice,
  prepareGoldChartData,
  type GoldChartPreparedData,
  type GoldChartProjectedPoint,
  type GoldChartRangeMode,
  type GoldChartSamplePoint,
  type GoldDataset,
  type Pl0GoldEvaluation,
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
    "Dugoročni odnos Bitcoina i zlata od 5. 10. 2009. u gramima zlata i bitovima uz model PL0_USD podijeljen dnevnom cijenom zlata.",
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

const r2PercentFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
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

function formatLogTick(
  value: number,
  perspective: GoldChartPreparedData["perspective"]
) {
  if (perspective === "btc-in-gold") {
    if (value >= 1000) return `${integerFormatter.format(value)} g`
    if (value >= 1) return `${formatNumber(value, 0)} g`
    if (value >= 0.001) return `${formatNumber(value, 4)} g`
    return `${formatNumber(value, 5)} g`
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

function formatR2Percent(rSquared: number) {
  return `${r2PercentFormatter.format(rSquared * 100)} %`
}

function downsampleSeries<T>(points: ReadonlyArray<T>, maxPoints = 480): T[] {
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
  historicalPoint: GoldChartSamplePoint | null
  projectedPoint: GoldChartProjectedPoint | null
  fixedSlopePoint: GoldChartProjectedPoint | null
}

function GoldLogChart({
  title,
  subtitle,
  ariaLabel,
  fullscreenHref,
  prepared,
  showFlatGoldProjection,
  showFixedSlope538,
  lastGoldUsd,
  lastDate,
}: {
  title: string
  subtitle: string
  ariaLabel: string
  fullscreenHref: string
  prepared: GoldChartPreparedData
  showFlatGoldProjection: boolean
  showFixedSlope538: boolean
  lastGoldUsd: number
  lastDate: string
}) {
  const headingId = useId()
  const descId = useId()
  const stageRef = useRef<HTMLDivElement>(null)
  const [hoverH, setHoverH] = useState<number | null>(null)

  const width = 880
  const height = 410
  const padLeft = 92
  const padRight = 24
  const padTop = 30
  const padBottom = 42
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

  const visibleHistorical = useMemo(
    () =>
      prepared.historical.filter(
        (point) => point.h >= prepared.minH && point.h <= prepared.maxH
      ),
    [prepared.historical, prepared.maxH, prepared.minH]
  )

  const historicalPath = useMemo(() => {
    const sampled = downsampleSeries(visibleHistorical, 520)
    return sampled
      .map((point, index) => {
        const x = toX(point.h).toFixed(2)
        const y = toY(point.logValue).toFixed(2)
        return `${index === 0 ? "M" : "L"}${x} ${y}`
      })
      .join(" ")
  }, [toX, toY, visibleHistorical])

  const pl0DailyModelPath = useMemo(() => {
    const sampled = downsampleSeries(visibleHistorical, 520)
    return sampled
      .map((point, index) => {
        const x = toX(point.h).toFixed(2)
        const y = toY(point.modelLogValue).toFixed(2)
        return `${index === 0 ? "M" : "L"}${x} ${y}`
      })
      .join(" ")
  }, [toX, toY, visibleHistorical])

  const projectedFlatGoldPath = useMemo(() => {
    if (!showFlatGoldProjection || prepared.rangeMode !== "h12") return ""
    const sampled = downsampleSeries(prepared.projectedFlatGold, 280)
    return sampled
      .map((point, index) => {
        const x = toX(point.h).toFixed(2)
        const y = toY(point.logValue).toFixed(2)
        return `${index === 0 ? "M" : "L"}${x} ${y}`
      })
      .join(" ")
  }, [prepared.projectedFlatGold, prepared.rangeMode, showFlatGoldProjection, toX, toY])

  const fixedSlopePath = useMemo(() => {
    if (!showFixedSlope538) return ""
    const visible = prepared.fixedSlopeSeries.filter(
      (point) => point.h >= prepared.minH && point.h <= prepared.maxH
    )
    const sampled = downsampleSeries(visible, 360)
    return sampled
      .map((point, index) => {
        const x = toX(point.h).toFixed(2)
        const y = toY(point.logValue).toFixed(2)
        return `${index === 0 ? "M" : "L"}${x} ${y}`
      })
      .join(" ")
  }, [prepared.fixedSlopeSeries, prepared.maxH, prepared.minH, showFixedSlope538, toX, toY])

  const activeTooltip = useMemo<ActiveTooltip | null>(() => {
    if (hoverH === null) return null
    const clampedH = Math.min(prepared.maxH, Math.max(prepared.minH, hoverH))
    const historicalPoint =
      clampedH <= prepared.lastHistoricalH + 0.015
        ? findNearestByH(visibleHistorical, clampedH)
        : null
    const projectedPoint =
      !historicalPoint && showFlatGoldProjection && prepared.rangeMode === "h12"
        ? findNearestByH(prepared.projectedFlatGold, clampedH)
        : null
    const fixedSlopePoint = showFixedSlope538
      ? findNearestByH(prepared.fixedSlopeSeries, clampedH)
      : null

    if (!historicalPoint && !projectedPoint && !fixedSlopePoint) return null
    return {
      h:
        historicalPoint?.h ??
        projectedPoint?.h ??
        fixedSlopePoint?.h ??
        clampedH,
      historicalPoint,
      projectedPoint,
      fixedSlopePoint,
    }
  }, [
    hoverH,
    prepared.fixedSlopeSeries,
    prepared.lastHistoricalH,
    prepared.maxH,
    prepared.minH,
    prepared.projectedFlatGold,
    prepared.rangeMode,
    showFixedSlope538,
    showFlatGoldProjection,
    visibleHistorical,
  ])

  const updatePointer = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const relX = ((event.clientX - rect.left) / rect.width) * width
    const fraction = Math.min(1, Math.max(0, (relX - padLeft) / innerWidth))
    setHoverH(prepared.minH + fraction * hSpan)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.02 : 0.15
    const current = hoverH ?? prepared.lastHistoricalH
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

  const yearStep =
    prepared.rangeMode === "h12" ? 5 : prepared.rangeMode === "recent" ? 1 : 2
  const visibleYearTicks = prepared.yearTicks.filter(
    (tick) => tick.year % yearStep === 0
  )

  return (
    <article className="bitcoin-gold-chart-card" aria-labelledby={headingId}>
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
            const showLabel =
              prepared.rangeMode !== "h12" ||
              hMark % 2 === 0 ||
              hMark === 1 ||
              hMark === 5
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
                {showLabel ? (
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

          {prepared.rangeMode === "h12" ? (
            <g>
              <line
                x1={toX(prepared.lastHistoricalH)}
                x2={toX(prepared.lastHistoricalH)}
                y1={padTop}
                y2={height - padBottom}
                stroke="var(--bg-model-line)"
                strokeOpacity={0.75}
                strokeWidth={1.25}
                strokeDasharray="3 3"
              />
              <text
                x={toX(prepared.lastHistoricalH) + 6}
                y={height - padBottom - 8}
                textAnchor="start"
                className="bitcoin-gold-cutoff-label"
              >
                Kraj poznate cijene zlata ({formatDate(lastDate)})
              </text>
            </g>
          ) : null}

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

          {fixedSlopePath ? (
            <path
              d={fixedSlopePath}
              fill="none"
              stroke="var(--bg-slope538-line)"
              strokeWidth={1.85}
              strokeDasharray="6 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}

          {projectedFlatGoldPath ? (
            <path
              d={projectedFlatGoldPath}
              fill="none"
              stroke="var(--bg-model-line)"
              strokeWidth={2.1}
              strokeDasharray="4 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}

          <path
            d={historicalPath}
            fill="none"
            stroke="var(--bg-series-line)"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d={pl0DailyModelPath}
            fill="none"
            stroke="var(--bg-model-line)"
            strokeWidth={2.35}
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
              {activeTooltip.historicalPoint ? (
                <>
                  <circle
                    cx={toX(activeTooltip.historicalPoint.h)}
                    cy={toY(activeTooltip.historicalPoint.modelLogValue)}
                    r={4.5}
                    fill="var(--bg-model-line)"
                    stroke="var(--paper)"
                    strokeWidth={2}
                  />
                  <circle
                    cx={toX(activeTooltip.historicalPoint.h)}
                    cy={toY(activeTooltip.historicalPoint.logValue)}
                    r={5}
                    fill="var(--bg-series-line)"
                    stroke="var(--paper)"
                    strokeWidth={2}
                  />
                </>
              ) : null}
              {activeTooltip.projectedPoint ? (
                <circle
                  cx={toX(activeTooltip.projectedPoint.h)}
                  cy={toY(activeTooltip.projectedPoint.logValue)}
                  r={4.5}
                  fill="var(--bg-model-line)"
                  stroke="var(--paper)"
                  strokeWidth={2}
                />
              ) : null}
              {activeTooltip.fixedSlopePoint ? (
                <circle
                  cx={toX(activeTooltip.fixedSlopePoint.h)}
                  cy={toY(activeTooltip.fixedSlopePoint.logValue)}
                  r={4}
                  fill="var(--bg-slope538-line)"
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
                  <span>
                    · H {formatNumber(activeTooltip.historicalPoint.h, 2)}
                  </span>
                </div>
                <div>
                  <span>Tržišno: </span>
                  <strong>
                    {formatMetric(activeTooltip.historicalPoint.value)}{" "}
                    {prepared.unitLabel}
                  </strong>
                  <span>
                    {" "}
                    · PL0_USD / zlato:{" "}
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
                    BTC:{" "}
                    {formatNumber(
                      activeTooltip.historicalPoint.btcUsd,
                      activeTooltip.historicalPoint.btcUsd < 1 ? 4 : 0
                    )}{" "}
                    USD · PL0:{" "}
                    {formatNumber(
                      activeTooltip.historicalPoint.pl0Usd,
                      activeTooltip.historicalPoint.pl0Usd < 1 ? 4 : 0
                    )}{" "}
                    USD · Zlato:{" "}
                    {formatNumber(activeTooltip.historicalPoint.goldUsd, 0)}{" "}
                    USD/oz (
                    {formatNumber(
                      activeTooltip.historicalPoint.goldEurPerGram,
                      2
                    )}{" "}
                    EUR/g)
                  </span>
                </div>
              </>
            ) : activeTooltip.projectedPoint ? (
              <>
                <div>
                  <strong>
                    {formatDate(activeTooltip.projectedPoint.date)}
                  </strong>{" "}
                  <span>
                    · H {formatNumber(activeTooltip.projectedPoint.h, 2)} ·
                    procjena uz zlato ={" "}
                    {integerFormatter.format(Math.round(lastGoldUsd))} USD/oz
                  </span>
                </div>
                <div>
                  <span>Nastavak PL0_USD / fiksno zlato: </span>
                  <strong>
                    {formatMetric(activeTooltip.projectedPoint.value)}{" "}
                    {prepared.unitLabel}
                  </strong>
                </div>
              </>
            ) : activeTooltip.fixedSlopePoint ? (
              <>
                <div>
                  <strong>
                    {formatDate(activeTooltip.fixedSlopePoint.date)}
                  </strong>{" "}
                  <span>
                    · H {formatNumber(activeTooltip.fixedSlopePoint.h, 2)} ·
                    procjena datuma
                  </span>
                </div>
                <div>
                  <span>Fiksni nagib H^5,38: </span>
                  <strong>
                    {formatMetric(activeTooltip.fixedSlopePoint.value)}{" "}
                    {prepared.unitLabel}
                  </strong>
                </div>
              </>
            ) : null
          ) : (
            <span>
              Prelaskom miša ili tipkama lijevo/desno istražite dnevne
              vrijednosti od 5. 10. 2009. do {formatDate(lastDate)}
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
            ? "PL0_USD(H) / dnevno zlato"
            : "Obrnuti PL0_USD(H) / dnevno zlato"}
        </span>
        {showFlatGoldProjection && prepared.rangeMode === "h12" ? (
          <span className="bitcoin-gold-legend-item">
            <span
              className="bitcoin-gold-legend-swatch bitcoin-gold-legend-swatch--flat"
              aria-hidden="true"
            />
            Nastavak uz zlato ={" "}
            {integerFormatter.format(Math.round(lastGoldUsd))} USD/oz
          </span>
        ) : null}
        {showFixedSlope538 ? (
          <span className="bitcoin-gold-legend-item">
            <span
              className="bitcoin-gold-legend-swatch bitcoin-gold-legend-swatch--slope538"
              aria-hidden="true"
            />
            Fiksni nagib H^5,38
          </span>
        ) : null}
        <span>Logaritamska skala</span>
      </div>
    </article>
  )
}

function GoldDeviationChart({
  prepared,
  lastDate,
}: {
  prepared: GoldChartPreparedData
  lastDate: string
}) {
  const headingId = useId()
  const descId = useId()
  const [hoverH, setHoverH] = useState<number | null>(null)

  const width = 880
  const height = 310
  const padLeft = 104
  const padRight = 24
  const padTop = 28
  const padBottom = 40
  const innerWidth = width - padLeft - padRight
  const innerHeight = height - padTop - padBottom

  const minH = prepared.minH
  const maxH = Math.min(prepared.maxH, prepared.lastHistoricalH + 0.08)
  const hSpan = Math.max(0.001, maxH - minH)

  const visiblePoints = useMemo(
    () =>
      prepared.historical.filter((point) => point.h >= minH && point.h <= maxH),
    [maxH, minH, prepared.historical]
  )

  const { minLogY, maxLogY } = useMemo(() => {
    let minVal = 1
    let maxVal = 1
    for (const pt of visiblePoints) {
      if (pt.deviationRatio < minVal) minVal = pt.deviationRatio
      if (pt.deviationRatio > maxVal) maxVal = pt.deviationRatio
    }
    return {
      minLogY: Math.log10(Math.min(0.2, minVal * 0.85)),
      maxLogY: Math.log10(Math.max(2, maxVal * 1.15)),
    }
  }, [visiblePoints])

  const logSpan = Math.max(0.001, maxLogY - minLogY)

  const toX = useCallback(
    (h: number) => padLeft + ((h - minH) / hSpan) * innerWidth,
    [hSpan, innerWidth, minH, padLeft]
  )

  const toY = useCallback(
    (logValue: number) =>
      padTop + (1 - (logValue - minLogY) / logSpan) * innerHeight,
    [innerHeight, logSpan, minLogY, padTop]
  )

  const path = useMemo(() => {
    const sampled = downsampleSeries(visiblePoints, 520)
    return sampled
      .map((point, index) => {
        const x = toX(point.h).toFixed(2)
        const y = toY(Math.log10(point.deviationRatio)).toFixed(2)
        return `${index === 0 ? "M" : "L"}${x} ${y}`
      })
      .join(" ")
  }, [toX, toY, visiblePoints])

  const activePoint = useMemo(() => {
    if (hoverH === null) return null
    const clampedH = Math.min(maxH, Math.max(minH, hoverH))
    return findNearestByH(visiblePoints, clampedH)
  }, [hoverH, maxH, minH, visiblePoints])

  const updatePointer = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const relX = ((event.clientX - rect.left) / rect.width) * width
    const fraction = Math.min(1, Math.max(0, (relX - padLeft) / innerWidth))
    setHoverH(minH + fraction * hSpan)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.02 : 0.15
    const current = hoverH ?? prepared.lastHistoricalH
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      setHoverH(Math.max(minH, current - step))
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      setHoverH(Math.min(maxH, current + step))
    } else if (event.key === "Home") {
      event.preventDefault()
      setHoverH(minH)
    } else if (event.key === "End") {
      event.preventDefault()
      setHoverH(maxH)
    } else if (event.key === "Escape") {
      setHoverH(null)
    }
  }

  const ratioTicks = [0.2, 0.35, 0.5, 1, 2, 5, 10, 20].filter((ratio) => {
    const lg = Math.log10(ratio)
    return lg >= minLogY && lg <= maxLogY
  })
  const yearStep = prepared.rangeMode === "recent" ? 1 : 2
  const visibleYearTicks = prepared.yearTicks.filter(
    (tick) => tick.h >= minH && tick.h <= maxH && tick.year % yearStep === 0
  )
  const visibleHalvings = prepared.halvingMarks.filter(
    (hMark) => hMark >= minH && hMark <= maxH
  )

  return (
    <article className="bitcoin-gold-chart-card" aria-labelledby={headingId}>
      <div className="bitcoin-gold-chart-header">
        <div>
          <h2 id={headingId}>
            Odstupanje tržišne cijene od modela kroz vrijeme (%)
          </h2>
          <p className="bitcoin-gold-chart-subtitle">
            Omjer tržišne cijene i modela PL0_USD / dnevno zlato (identično
            odstupanju od dolarskog PL0)
          </p>
        </div>
      </div>

      <div
        className="bitcoin-gold-chart-stage"
        tabIndex={0}
        role="group"
        aria-label="Graf relativnog odstupanja tržišne cijene Bitcoina u zlatu od modela PL0_USD podijeljenog dnevnom cijenom zlata. Koristite miš ili tipke lijevo i desno."
        onKeyDown={handleKeyDown}
        onBlur={() => setHoverH(null)}
      >
        <svg
          className="bitcoin-gold-svg bitcoin-gold-svg--compact"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={`${headingId} ${descId}`}
          onPointerMove={updatePointer}
          onPointerDown={updatePointer}
          onPointerLeave={() => setHoverH(null)}
        >
          <desc id={descId}>
            Omjer tržišne cijene Bitcoina u gramima zlata prema modelu PL0_USD
            podijeljenom dnevnom cijenom zlata od 5. 10. 2009. do{" "}
            {formatDate(lastDate)}
          </desc>

          {ratioTicks.map((ratio) => {
            const y = toY(Math.log10(ratio))
            const isBase = ratio === 1
            return (
              <g key={ratio}>
                <line
                  x1={padLeft}
                  x2={width - padRight}
                  y1={y}
                  y2={y}
                  stroke={
                    isBase ? "var(--foreground)" : "var(--bg-grid-line)"
                  }
                  strokeOpacity={isBase ? 0.55 : 1}
                  strokeWidth={isBase ? 1.4 : 1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="bitcoin-gold-axis-text"
                >
                  {formatNumber(ratio, 2)}× ({formatDeviation(ratio)})
                </text>
              </g>
            )
          })}

          {visibleHalvings.map((hMark) => {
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
                <text
                  x={x}
                  y={padTop - 8}
                  textAnchor="middle"
                  className="bitcoin-gold-halving-label"
                >
                  H{hMark}
                </text>
              </g>
            )
          })}

          {visibleYearTicks.map((tick) => (
            <text
              key={tick.year}
              x={toX(tick.h)}
              y={height - 14}
              textAnchor="middle"
              className="bitcoin-gold-axis-text"
            >
              {tick.year}
            </text>
          ))}

          <path
            d={path}
            fill="none"
            stroke="var(--bg-model-line)"
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {activePoint ? (
            <g pointerEvents="none">
              <line
                x1={toX(activePoint.h)}
                x2={toX(activePoint.h)}
                y1={padTop}
                y2={height - padBottom}
                stroke="var(--foreground)"
                strokeOpacity={0.35}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <circle
                cx={toX(activePoint.h)}
                cy={toY(Math.log10(activePoint.deviationRatio))}
                r={5}
                fill="var(--bg-model-line)"
                stroke="var(--paper)"
                strokeWidth={2}
              />
            </g>
          ) : null}
        </svg>

        <div className="bitcoin-gold-tooltip" aria-live="polite">
          {activePoint ? (
            <>
              <div>
                <strong>{formatDate(activePoint.date)}</strong>{" "}
                <span>· H {formatNumber(activePoint.h, 2)}</span>
              </div>
              <div>
                <span>Odstupanje: </span>
                <strong>{formatDeviation(activePoint.deviationRatio)}</strong>{" "}
                <span>({formatNumber(activePoint.deviationRatio, 2)}×)</span>
              </div>
              <div>
                <span>
                  Tržišno: {formatGrams(activePoint.value)} g · Model:{" "}
                  {formatGrams(activePoint.modelValue)} g
                </span>
              </div>
            </>
          ) : (
            <span>
              Vrijednost 1,0× označava da je tržišna cijena točno na modelu
              PL0_USD / dnevno zlato.
            </span>
          )}
        </div>
      </div>

      <div className="bitcoin-gold-legend" aria-label="Legenda grafa odstupanja">
        <span className="bitcoin-gold-legend-item">
          <span
            className="bitcoin-gold-legend-swatch bitcoin-gold-legend-swatch--model"
            aria-hidden="true"
          />
          Odstupanje od PL0_USD / dnevno zlato
        </span>
        <span>Logaritamska skala omjera</span>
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
  const [rangeMode, setRangeMode] = useState<GoldChartRangeMode>("history")
  const [showFlatGoldProjection, setShowFlatGoldProjection] = useState(false)
  const [showFixedSlope538, setShowFixedSlope538] = useState(false)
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

  const handleToggleFlatGold = () => {
    setShowFlatGoldProjection((prev) => {
      const next = !prev
      if (next && rangeMode !== "h12") {
        setRangeMode("h12")
      }
      return next
    })
  }

  const analysis = useMemo<{
    evaluation: Pl0GoldEvaluation
    forward: GoldChartPreparedData
    inverse: GoldChartPreparedData
    currentGramsPerBtc: number
    currentModelGramsPerBtc: number
    currentPl0Usd: number
    lastBtcUsd: number
    lastGoldUsd: number
    bitsPerGram: number
    satsPerGram: number
    btcPerGram: number
    modelBitsPerGram: number
    h5FlatGrams: number
    h12FlatGrams: number
    firstDate: string
    lastDate: string
  } | null>(() => {
    if (!dataset || dataset.points.length === 0) return null
    const evaluation = evaluatePl0GoldModel(dataset.points)
    const chartOptions = {
      rangeMode,
      showFlatGoldProjection,
      showFixedSlope538,
      endH: MAX_GOLD_MODEL_H,
    }
    const forward = prepareGoldChartData(
      dataset.points,
      evaluation,
      dataset.yearMarks,
      "btc-in-gold",
      chartOptions
    )
    const inverse = prepareGoldChartData(
      dataset.points,
      evaluation,
      dataset.yearMarks,
      "gold-in-btc",
      chartOptions
    )
    const lastPoint = dataset.points[dataset.points.length - 1]
    const currentGramsPerBtc = lastPoint.grams
    const currentPl0Usd = pl0UsdPrice(lastPoint.h)
    const currentModelGramsPerBtc = pl0GramsAtGold(
      lastPoint.h,
      lastPoint.goldUsd
    )
    const bitsPerGram =
      goldGramsToBits(1, currentGramsPerBtc) ??
      BITS_PER_BTC / currentGramsPerBtc
    const satsPerGram =
      goldGramsToSats(1, currentGramsPerBtc) ??
      SATS_PER_BTC / currentGramsPerBtc
    const btcPerGram =
      goldGramsToBtc(1, currentGramsPerBtc) ?? 1 / currentGramsPerBtc
    const modelBitsPerGram =
      goldGramsToBits(1, currentModelGramsPerBtc) ??
      BITS_PER_BTC / currentModelGramsPerBtc

    return {
      evaluation,
      forward,
      inverse,
      currentGramsPerBtc,
      currentModelGramsPerBtc,
      currentPl0Usd,
      lastBtcUsd: lastPoint.btcUsd,
      lastGoldUsd: lastPoint.goldUsd,
      bitsPerGram,
      satsPerGram,
      btcPerGram,
      modelBitsPerGram,
      h5FlatGrams: pl0GramsAtGold(5, lastPoint.goldUsd),
      h12FlatGrams: pl0GramsAtGold(12, lastPoint.goldUsd),
      firstDate: dataset.points[0].date,
      lastDate: lastPoint.date,
    }
  }, [dataset, rangeMode, showFixedSlope538, showFlatGoldProjection])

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
      return `Podaci uživo (/api/bitcoin-gold) · dnevna serija od ${formatDate(
        analysis.firstDate
      )} do ${formatDate(analysis.lastDate)}`
    }
    return `Lokalna arhiva podataka · dnevna serija od ${formatDate(
      analysis.firstDate
    )} do ${formatDate(analysis.lastDate)}`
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
                MATERIJALNO MJERILO · PL0_USD / DNEVNO ZLATO
              </p>
              <h1>Bitcoin i zlato: dugoročni trend demonetizacije</h1>
              <p className="bitcoin-gold-lead">
                Odnos Bitcoina i zlata od 5. 10. 2009. usklađen s dolarskim
                modelom PL0 (10^1,47 × H^5,38) podijeljenim sa stvarnom dnevnom
                cijenom zlata — bez inflacije fiat valuta na osi cijene.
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
                  data-mode={
                    dataSource === "api" && dataset?.update?.status === "fresh"
                      ? "api"
                      : "fallback"
                  }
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
                    1 BTC u gramima zlata (tržišno)
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {formatGrams(analysis.currentGramsPerBtc)} g
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    {formatDate(analysis.lastDate)} · BTC{" "}
                    {integerFormatter.format(Math.round(analysis.lastBtcUsd))}{" "}
                    USD · zlato{" "}
                    {integerFormatter.format(Math.round(analysis.lastGoldUsd))}{" "}
                    USD/oz
                  </span>
                </article>

                <article className="bitcoin-gold-kpi-card bitcoin-gold-kpi-card--highlight">
                  <span className="bitcoin-gold-kpi-label">
                    Model PL0_USD / dnevno zlato
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {formatGrams(analysis.currentModelGramsPerBtc)} g
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    Odstupanje:{" "}
                    {formatDeviation(
                      analysis.currentGramsPerBtc /
                        analysis.currentModelGramsPerBtc
                    )}{" "}
                    · PL0{" "}
                    {integerFormatter.format(
                      Math.round(analysis.currentPl0Usd)
                    )}{" "}
                    USD
                  </span>
                </article>

                <article className="bitcoin-gold-kpi-card bitcoin-gold-kpi-card--highlight">
                  <span className="bitcoin-gold-kpi-label">
                    R² modela (od 5. 10. 2009.)
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {formatR2Percent(analysis.evaluation.rSquared)}
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    10^1,47 × H^5,38 / zlato_t ·{" "}
                    {integerFormatter.format(analysis.evaluation.n)} dana
                  </span>
                </article>

                <article className="bitcoin-gold-kpi-card">
                  <span className="bitcoin-gold-kpi-label">
                    1 gram zlata u bitovima
                  </span>
                  <strong className="bitcoin-gold-kpi-value">
                    {integerFormatter.format(Math.round(analysis.bitsPerGram))}{" "}
                    bita
                  </strong>
                  <span className="bitcoin-gold-kpi-meta">
                    {integerFormatter.format(Math.round(analysis.satsPerGram))}{" "}
                    sats · model:{" "}
                    {integerFormatter.format(
                      Math.round(analysis.modelBitsPerGram)
                    )}{" "}
                    bita
                  </span>
                </article>
              </div>
            ) : null}
          </div>
        </section>

        <section className="bitcoin-gold-section">
          <div className="bitcoin-gold-shell">
            {analysis ? (
              <>
                <div
                  className="bitcoin-gold-controls"
                  aria-label="Postavke prikaza grafova"
                >
                  <div className="bitcoin-gold-control-group">
                    <span
                      className="bitcoin-gold-control-label"
                      id="gold-range-label"
                    >
                      Raspon X-osi
                    </span>
                    <div
                      className="bitcoin-gold-btn-row"
                      role="group"
                      aria-labelledby="gold-range-label"
                    >
                      <button
                        type="button"
                        className="bitcoin-gold-ctrl-btn"
                        aria-pressed={rangeMode === "history"}
                        onClick={() => setRangeMode("history")}
                      >
                        Povijest do danas (2009.–2026.)
                      </button>
                      <button
                        type="button"
                        className="bitcoin-gold-ctrl-btn"
                        aria-pressed={rangeMode === "recent"}
                        onClick={() => setRangeMode("recent")}
                      >
                        Krupni plan 2020.–2026.
                      </button>
                      <button
                        type="button"
                        className="bitcoin-gold-ctrl-btn"
                        aria-pressed={rangeMode === "h12"}
                        onClick={() => setRangeMode("h12")}
                      >
                        Puni raspon do H12 (~2056.)
                      </button>
                    </div>
                  </div>

                  <div className="bitcoin-gold-control-group">
                    <span
                      className="bitcoin-gold-control-label"
                      id="gold-layers-label"
                    >
                      Dodatne linije
                    </span>
                    <div
                      className="bitcoin-gold-btn-row"
                      role="group"
                      aria-labelledby="gold-layers-label"
                    >
                      <button
                        type="button"
                        className="bitcoin-gold-ctrl-btn"
                        aria-pressed={showFlatGoldProjection}
                        onClick={handleToggleFlatGold}
                      >
                        Nastavak uz zlato ={" "}
                        {integerFormatter.format(
                          Math.round(analysis.lastGoldUsd)
                        )}{" "}
                        USD/oz
                      </button>
                      <button
                        type="button"
                        className="bitcoin-gold-ctrl-btn bitcoin-gold-ctrl-btn--purple"
                        aria-pressed={showFixedSlope538}
                        onClick={() => setShowFixedSlope538((v) => !v)}
                      >
                        Fiksni nagib H^5,38
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bitcoin-gold-charts-stack">
                  <GoldLogChart
                    title="Bitcoin u gramima zlata"
                    subtitle={`Tržišno: ${formatGrams(analysis.currentGramsPerBtc)} g · Model PL0_USD / dnevno zlato: ${formatGrams(analysis.currentModelGramsPerBtc)} g (${formatDeviation(analysis.currentGramsPerBtc / analysis.currentModelGramsPerBtc)}) · ${formatDate(analysis.lastDate)}`}
                    ariaLabel="Logaritamski graf cijene Bitcoina u gramima zlata i modela PL0_USD podijeljenog dnevnom cijenom zlata od 5. 10. 2009."
                    fullscreenHref={FULLSCREEN_CHART_PATH}
                    prepared={analysis.forward}
                    showFlatGoldProjection={showFlatGoldProjection}
                    showFixedSlope538={showFixedSlope538}
                    lastGoldUsd={analysis.lastGoldUsd}
                    lastDate={analysis.lastDate}
                  />

                  <GoldLogChart
                    title="Gram zlata u Bitcoinu (obrnuti prikaz)"
                    subtitle={`1 g zlata = ${formatBtc(analysis.btcPerGram)} BTC (${integerFormatter.format(Math.round(analysis.bitsPerGram))} bita) · Model: ${formatBtc(1 / analysis.currentModelGramsPerBtc)} BTC (${integerFormatter.format(Math.round(analysis.modelBitsPerGram))} bita)`}
                    ariaLabel="Logaritamski graf vrijednosti jednog grama zlata u Bitcoinima i obrnutog modela PL0_USD podijeljenog dnevnom cijenom zlata od 5. 10. 2009."
                    fullscreenHref={`${FULLSCREEN_CHART_PATH}?view=inverse`}
                    prepared={analysis.inverse}
                    showFlatGoldProjection={showFlatGoldProjection}
                    showFixedSlope538={showFixedSlope538}
                    lastGoldUsd={analysis.lastGoldUsd}
                    lastDate={analysis.lastDate}
                  />

                  <GoldDeviationChart
                    prepared={analysis.forward}
                    lastDate={analysis.lastDate}
                  />
                </div>
              </>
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
                  {integerFormatter.format(analysis.evaluation.n)} dnevnih
                  vrijednosti). Kad bi cijena zlata ostala fiksna na{" "}
                  {integerFormatter.format(Math.round(analysis.lastGoldUsd))}{" "}
                  USD/oz, nastavak modela dao bi{" "}
                  {integerFormatter.format(Math.round(analysis.h5FlatGrams))} g
                  na H5 (~2028.) i{" "}
                  {integerFormatter.format(Math.round(analysis.h12FlatGrams))} g
                  na H12 (~2056.).
                </p>
              ) : null}
              <p>
                <strong>Metodologija:</strong> Uzorak počinje 5. 10. 2009. kako
                bi bio usklađen sa stranicom{" "}
                <a href={LONG_TERM_TREND_PATH}>Dugoročni trend Bitcoina</a>.
                Rane pred-burzovne cijene do 18. 7. 2010. (205 trgovanih dana)
                preuzete su iz Bitcoin Wave arhive, a od 19. 7. 2010. koristi se
                neprekinuta dnevna Coin Metrics serija i kumulativna visina
                bloka (H = blokovi / 210.000). Modelska linija primjenjuje
                dolarsku formulu PL0 (10^1,47 × H^5,38) podijeljenu sa stvarnom
                dnevnom cijenom zlata (World Gold Council, najviše 7 dana star
                zadnji objavljeni tečaj). R² se automatski preračunava u
                logaritamskom prostoru svakim novim dnevnim podatkom.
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
