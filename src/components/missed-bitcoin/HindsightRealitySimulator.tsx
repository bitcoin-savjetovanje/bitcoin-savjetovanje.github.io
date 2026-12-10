import { useEffect, useId, useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  EyeOff,
  RotateCcw,
  ShieldCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { BITCOIN_STANDARD_CHECK_PATH, CONVERSATION_PATH } from "@/content/site"
import { trackFirstPartyInteraction } from "@/lib/ctaEvents"
import {
  BITCOIN_WAVE_DAILY_JSON_PATH,
  downsamplePriceSeries,
  FALLBACK_BTC_PRICE_SERIES,
  findPriceOnOrAfter,
  formatBtcAmount,
  formatEurAmount,
  formatUsdPrice,
  getScenarioById,
  HINDSIGHT_SCENARIOS,
  mergeDailyPricesFromJson,
  simulateHindsightScenario,
  type DecisionChoiceId,
  type HindsightEntryId,
  type PricePoint,
} from "@/lib/hindsightSimulator"

const CHART_WIDTH = 720
const CHART_HEIGHT = 330
const PAD_LEFT = 64
const PAD_RIGHT = 24
const PAD_TOP = 26
const PAD_BOTTOM = 42

function parseUtcMs(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number)
  return Date.UTC(y, (m || 1) - 1, d || 1)
}

function formatAxisYear(isoDate: string): string {
  return `${isoDate.slice(0, 4)}.`
}

function formatShortCroDate(isoDate: string): string {
  const [y, m] = isoDate.split("-")
  return `${m}.${y}.`
}

function formatCompactUsd(price: number): string {
  if (price >= 1000) {
    return `${Math.round(price).toLocaleString("hr-HR")} $`
  }
  return `${Math.round(price)} $`
}

export function HindsightRealitySimulator() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const headingId = `sim-heading-${uid}`
  const chartTitleId = `sim-chart-title-${uid}`
  const chartDescId = `sim-chart-desc-${uid}`
  const areaGradientId = `sim-area-${uid}`
  const fogGradientId = `sim-fog-${uid}`
  const hatchPatternId = `sim-hatch-${uid}`

  const [entryId, setEntryId] = useState<HindsightEntryId>("2014-07")
  const [stepIndex, setStepIndex] = useState<number>(0)
  const [choices, setChoices] = useState<Partial<Record<string, DecisionChoiceId>>>(
    {}
  )
  const [priceSeries, setPriceSeries] = useState<readonly PricePoint[]>(
    FALLBACK_BTC_PRICE_SERIES
  )
  const [announcement, setAnnouncement] = useState<string>("")

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    fetch(BITCOIN_WAVE_DAILY_JSON_PATH, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        return response.json() as Promise<unknown>
      })
      .then((json) => {
        if (!active) return
        const merged = mergeDailyPricesFromJson(json, FALLBACK_BTC_PRICE_SERIES)
        if (merged.length > FALLBACK_BTC_PRICE_SERIES.length) {
          setPriceSeries(merged)
        }
      })
      .catch(() => {
        // Fallback serija ostaje aktivna bez ometanja korisnika.
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const scenario = useMemo(() => getScenarioById(entryId), [entryId])
  const isCompleted = stepIndex >= scenario.breakpoints.length
  const currentBreakpoint = !isCompleted
    ? scenario.breakpoints[stepIndex]
    : null

  const simulation = useMemo(
    () => simulateHindsightScenario(entryId, choices, priceSeries),
    [entryId, choices, priceSeries]
  )

  const revealedEndDate = currentBreakpoint
    ? currentBreakpoint.date
    : simulation.endDate

  const pinnedDates = useMemo(
    () => [
      scenario.entryDate,
      ...scenario.breakpoints.map((bp) => bp.date),
      simulation.endDate,
    ],
    [scenario, simulation.endDate]
  )

  const visibleSeries = useMemo(
    () =>
      downsamplePriceSeries(
        priceSeries,
        scenario.entryDate,
        revealedEndDate,
        pinnedDates,
        190
      ),
    [priceSeries, scenario.entryDate, revealedEndDate, pinnedDates]
  )

  // Izračun stanja do trenutno otkrivenog koraka (bez otkrivanja budućih odluka)
  const liveBtcBeforeCurrentStep = useMemo(() => {
    if (isCompleted) {
      return simulation.user.remainingBtc
    }
    const step = simulation.user.steps[stepIndex]
    return step ? step.btcBefore : simulation.initialBtc
  }, [isCompleted, simulation, stepIndex])

  const chartGeometry = useMemo(() => {
    const plotWidth = CHART_WIDTH - PAD_LEFT - PAD_RIGHT
    const plotHeight = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM

    const startMs = parseUtcMs(scenario.entryDate)
    const endMs = Math.max(startMs + 86_400_000, parseUtcMs(simulation.endDate))
    const revealedMs = Math.min(endMs, parseUtcMs(revealedEndDate))

    const toX = (isoDate: string) => {
      const ms = parseUtcMs(isoDate)
      const ratio = (ms - startMs) / (endMs - startMs)
      return PAD_LEFT + Math.max(0, Math.min(1, ratio)) * plotWidth
    }

    const logPrices = visibleSeries.map((pt) => Math.log10(Math.max(1, pt.priceUsd)))
    const rawMinLog = logPrices.length > 0 ? Math.min(...logPrices) : 2
    const rawMaxLog = logPrices.length > 0 ? Math.max(...logPrices) : 4
    const spanLog = Math.max(0.45, rawMaxLog - rawMinLog)
    const minLog = rawMinLog - spanLog * 0.14
    const maxLog = rawMaxLog + spanLog * 0.16

    const toY = (priceUsd: number) => {
      const logVal = Math.log10(Math.max(1, priceUsd))
      const ratio = (logVal - minLog) / (maxLog - minLog)
      return PAD_TOP + plotHeight - Math.max(0, Math.min(1, ratio)) * plotHeight
    }

    const linePath = visibleSeries
      .map(
        (pt, idx) =>
          `${idx === 0 ? "M" : "L"} ${toX(pt.date).toFixed(1)} ${toY(pt.priceUsd).toFixed(1)}`
      )
      .join(" ")

    const firstPt = visibleSeries[0]
    const lastPt = visibleSeries[visibleSeries.length - 1]
    const areaPath =
      visibleSeries.length > 1 && firstPt && lastPt
        ? `${linePath} L ${toX(lastPt.date).toFixed(1)} ${(PAD_TOP + plotHeight).toFixed(1)} L ${toX(firstPt.date).toFixed(1)} ${(PAD_TOP + plotHeight).toFixed(1)} Z`
        : ""

    const gridLevels = [0, 0.33, 0.67, 1].map((fraction) => {
      const logVal = minLog + fraction * (maxLog - minLog)
      const priceUsd = Math.pow(10, logVal)
      return {
        y: toY(priceUsd),
        label: formatCompactUsd(priceUsd),
      }
    })

    const revealX = toX(revealedEndDate)
    const futureWidth = Math.max(0, PAD_LEFT + plotWidth - revealX)
    const lastVisibleY = lastPt ? toY(lastPt.priceUsd) : PAD_TOP + plotHeight / 2

    const markers = scenario.breakpoints
      .filter((bp) => bp.date <= revealedEndDate)
      .map((bp) => {
        const pt = findPriceOnOrAfter(priceSeries, bp.date)
        const stepRecord = simulation.user.steps.find(
          (item) => item.breakpointId === bp.id
        )
        const isCurrent = currentBreakpoint?.id === bp.id
        const isDecided =
          isCompleted || bp.stepNumber - 1 < stepIndex
        let tone: "active" | "held" | "warn" | "exit" = "active"
        if (isDecided && stepRecord) {
          if (stepRecord.choiceId === "disciplined") tone = "held"
          else if (stepRecord.choiceId === "half-measure") tone = "warn"
          else tone = "exit"
        }
        return {
          id: bp.id,
          stepNumber: bp.stepNumber,
          date: bp.date,
          displayDate: bp.displayDate,
          priceUsd: pt.priceUsd,
          x: toX(pt.date),
          y: toY(pt.priceUsd),
          isCurrent,
          tone,
        }
      })

    const entryPt = findPriceOnOrAfter(priceSeries, scenario.entryDate)

    return {
      plotWidth,
      plotHeight,
      linePath,
      areaPath,
      gridLevels,
      revealX,
      futureWidth,
      lastVisibleY,
      markers,
      entryX: toX(entryPt.date),
      entryY: toY(entryPt.priceUsd),
      revealedPercentWidth: ((revealedMs - startMs) / (endMs - startMs)) * 100,
    }
  }, [
    scenario,
    simulation,
    revealedEndDate,
    visibleSeries,
    priceSeries,
    currentBreakpoint,
    isCompleted,
    stepIndex,
  ])

  function handleSelectEntry(nextId: HindsightEntryId) {
    const nextScenario = getScenarioById(nextId)
    setEntryId(nextId)
    setStepIndex(0)
    setChoices({})
    setAnnouncement(
      `Odabran je ulaz ${nextScenario.entryDisplayDate}. Korak 1 od 4: ${nextScenario.breakpoints[0].headline}.`
    )
    trackFirstPartyInteraction("missed-bitcoin-simulator-entry", {
      entry: nextId,
    })
  }

  function handleChooseOption(choiceId: DecisionChoiceId) {
    if (!currentBreakpoint) return

    const nextChoices = {
      ...choices,
      [currentBreakpoint.id]: choiceId,
    }
    setChoices(nextChoices)

    const nextStep = stepIndex + 1
    setStepIndex(nextStep)

    trackFirstPartyInteraction("missed-bitcoin-simulator-step", {
      entry: entryId,
      step: currentBreakpoint.stepNumber,
      choice: choiceId,
    })

    if (nextStep >= scenario.breakpoints.length) {
      const completedResult = simulateHindsightScenario(
        entryId,
        nextChoices,
        priceSeries
      )
      setAnnouncement(
        `Simulacija dovršena. Zadržali ste ${completedResult.user.retainedPercent.toFixed(0)} posto početne pozicije naspram 100 posto uz pisani Bitcoin standard.`
      )
      trackFirstPartyInteraction("missed-bitcoin-simulator-complete", {
        entry: entryId,
        retainedPercent: Math.round(completedResult.user.retainedPercent),
        bottlenecks: completedResult.user.bottlenecks.length,
      })
    } else {
      const upcoming = scenario.breakpoints[nextStep]
      setAnnouncement(
        `Korak ${upcoming.stepNumber} od 4: ${upcoming.headline}.`
      )
    }
  }

  function handleStepBack() {
    if (stepIndex <= 0) return
    const prevIndex = stepIndex - 1
    const prevBreakpoint = scenario.breakpoints[prevIndex]
    setStepIndex(prevIndex)
    setAnnouncement(
      `Povratak na korak ${prevBreakpoint.stepNumber} od 4: ${prevBreakpoint.headline}.`
    )
  }

  function handleReset() {
    setStepIndex(0)
    setChoices({})
    setAnnouncement(
      `Simulacija je vraćena na početak za ulaz ${scenario.entryDisplayDate}.`
    )
    trackFirstPartyInteraction("missed-bitcoin-simulator-reset", {
      entry: entryId,
    })
  }

  const currentStepPrice = currentBreakpoint
    ? findPriceOnOrAfter(priceSeries, currentBreakpoint.date).priceUsd
    : simulation.endPriceUsd

  const currentStepAlreadyExited =
    !isCompleted &&
    Boolean(simulation.user.steps[stepIndex]?.alreadyExitedBeforeStep)

  return (
    <section
      id="simulator-retroaktivne-iluzije"
      className="missed-section missed-simulator"
      aria-labelledby={headingId}
    >
      <div className="missed-sim__header">
        <div className="missed-section-heading">
          <p className="missed-eyebrow">Interaktivni test stvarnosti</p>
          <h2 id={headingId}>Simulator retroaktivne iluzije</h2>
          <p>
            Na cijelom grafu lako je zamisliti da biste kupili i mirno držali do
            danas. Odaberite stvarnu polazišnu godinu i donesite četiri odluke
            dok je budućnost još skrivena — bez naknadne pameti.
          </p>
        </div>

        <div
          className="missed-sim__year-group"
          role="group"
          aria-label="Odaberite polazišnu godinu ulaza"
        >
          {HINDSIGHT_SCENARIOS.map((item) => {
            const active = item.id === entryId
            return (
              <button
                key={item.id}
                type="button"
                className="missed-sim__year-btn"
                aria-pressed={active}
                onClick={() => handleSelectEntry(item.id)}
              >
                <span className="missed-sim__year-main">{item.yearLabel}</span>
                <span className="missed-sim__year-sub">{item.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="missed-sim__scenario-bar">
        <div>
          <p className="missed-sim__scenario-title">{scenario.title}</p>
          <p className="missed-sim__scenario-lead">{scenario.storyLead}</p>
        </div>
        <dl className="missed-sim__metrics">
          <div>
            <dt>Početni ulog</dt>
            <dd className="missed-tabular">
              {formatEurAmount(scenario.initialEur)}
            </dd>
          </div>
          <div>
            <dt>Cijena ulaza</dt>
            <dd className="missed-tabular">
              {formatUsdPrice(simulation.entryPriceUsd)}
            </dd>
          </div>
          <div>
            <dt>Početni BTC</dt>
            <dd className="missed-tabular">
              {formatBtcAmount(simulation.initialBtc)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="missed-sim__live-sr" aria-live="polite">
        {announcement}
      </div>

      <div className="missed-sim__workspace">
        <figure className="missed-sim__chart-card">
          <div className="missed-sim__chart-topbar">
            <div className="missed-sim__chart-status">
              <span className="missed-sim__badge missed-tabular">
                {isCompleted
                  ? `Cijeli put: ${formatShortCroDate(scenario.entryDate)} – ${formatShortCroDate(simulation.endDate)}`
                  : `Otkriveno do ${currentBreakpoint?.displayDate}`}
              </span>
              {!isCompleted ? (
                <span className="missed-sim__fog-pill">
                  <EyeOff aria-hidden="true" />
                  Budućnost skrivena
                </span>
              ) : (
                <span className="missed-sim__fog-pill missed-sim__fog-pill--open">
                  <CheckCircle2 aria-hidden="true" />
                  Sve 4 odluke na grafu
                </span>
              )}
            </div>
            <span className="missed-sim__scale-note">
              Logaritamska skala cijene (USD)
            </span>
          </div>

          <svg
            className="missed-sim__svg"
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            role="img"
            aria-labelledby={chartTitleId}
            aria-describedby={chartDescId}
          >
            <title id={chartTitleId}>
              {`Povijesni graf cijene Bitcoina za ulaz ${scenario.entryDisplayDate}`}
            </title>
            <desc id={chartDescId}>
              {isCompleted
                ? `Prikazuje stvarnu cijenu Bitcoina od ${scenario.entryDisplayDate} do ${simulation.endDate} s označene četiri točke odluke.`
                : `Prikazuje samo stvarnu cijenu od ${scenario.entryDisplayDate} do ${currentBreakpoint?.displayDate}. Budućnost desno od te točke je skrivena dok ne donesete odluku.`}
            </desc>

            <defs>
              <linearGradient id={areaGradientId} x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--bitcoin-orange)"
                  stopOpacity="0.26"
                />
                <stop
                  offset="100%"
                  stopColor="var(--bitcoin-orange)"
                  stopOpacity="0.02"
                />
              </linearGradient>

              <linearGradient id={fogGradientId} x1="0" x2="1" y1="0" y2="0">
                <stop
                  offset="0%"
                  stopColor="var(--paper-warm)"
                  stopOpacity="0.45"
                />
                <stop
                  offset="30%"
                  stopColor="var(--paper-warm)"
                  stopOpacity="0.88"
                />
                <stop
                  offset="100%"
                  stopColor="var(--linen)"
                  stopOpacity="0.96"
                />
              </linearGradient>

              <pattern
                id={hatchPatternId}
                width="12"
                height="12"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(35)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="12"
                  stroke="var(--clay)"
                  strokeOpacity="0.14"
                  strokeWidth="2"
                />
              </pattern>
            </defs>

            {/* Horizontalne linije mreže */}
            {chartGeometry.gridLevels.map((level) => (
              <g key={level.label}>
                <line
                  x1={PAD_LEFT}
                  y1={level.y}
                  x2={CHART_WIDTH - PAD_RIGHT}
                  y2={level.y}
                  className="missed-sim__grid-line"
                />
                <text
                  x={PAD_LEFT - 10}
                  y={level.y + 4}
                  textAnchor="end"
                  className="missed-sim__axis-label missed-tabular"
                >
                  {level.label}
                </text>
              </g>
            ))}

            {/* Otkrivena površina i linija cijene */}
            {chartGeometry.areaPath ? (
              <path
                d={chartGeometry.areaPath}
                fill={`url(#${areaGradientId})`}
              />
            ) : null}
            {chartGeometry.linePath ? (
              <path
                d={chartGeometry.linePath}
                fill="none"
                className="missed-sim__price-line"
              />
            ) : null}

            {/* Početna točka ulaza */}
            <circle
              cx={chartGeometry.entryX}
              cy={chartGeometry.entryY}
              r={4.5}
              className="missed-sim__entry-dot"
            />

            {/* Skrivena budućnost dok simulacija traje */}
            {!isCompleted && chartGeometry.futureWidth > 2 ? (
              <g className="missed-sim__fog-group">
                <rect
                  x={chartGeometry.revealX}
                  y={PAD_TOP}
                  width={chartGeometry.futureWidth}
                  height={chartGeometry.plotHeight}
                  fill={`url(#${fogGradientId})`}
                />
                <rect
                  x={chartGeometry.revealX}
                  y={PAD_TOP}
                  width={chartGeometry.futureWidth}
                  height={chartGeometry.plotHeight}
                  fill={`url(#${hatchPatternId})`}
                />
                <line
                  x1={chartGeometry.revealX}
                  y1={PAD_TOP}
                  x2={chartGeometry.revealX}
                  y2={PAD_TOP + chartGeometry.plotHeight}
                  className="missed-sim__horizon-cut"
                />
                <line
                  x1={chartGeometry.revealX}
                  y1={chartGeometry.lastVisibleY}
                  x2={CHART_WIDTH - PAD_RIGHT}
                  y2={chartGeometry.lastVisibleY}
                  className="missed-sim__future-dash"
                />
                {chartGeometry.futureWidth > 125 ? (
                  <text
                    x={chartGeometry.revealX + chartGeometry.futureWidth / 2}
                    y={PAD_TOP + chartGeometry.plotHeight / 2}
                    textAnchor="middle"
                    className="missed-sim__fog-label"
                  >
                    Budućnost skrivena
                  </text>
                ) : null}
              </g>
            ) : null}

            {/* Markeri točaka loma */}
            {chartGeometry.markers.map((marker) => (
              <g key={marker.id}>
                {marker.isCurrent ? (
                  <circle
                    cx={marker.x}
                    cy={marker.y}
                    r={14}
                    className="missed-sim__marker-halo"
                  />
                ) : null}
                <circle
                  cx={marker.x}
                  cy={marker.y}
                  r={10}
                  className={`missed-sim__marker missed-sim__marker--${marker.tone}`}
                />
                <text
                  x={marker.x}
                  y={marker.y + 3.5}
                  textAnchor="middle"
                  className="missed-sim__marker-num missed-tabular"
                >
                  {marker.stepNumber}
                </text>
              </g>
            ))}

            {/* Oznake X-osi */}
            <text
              x={PAD_LEFT}
              y={CHART_HEIGHT - 12}
              textAnchor="start"
              className="missed-sim__axis-label missed-tabular"
            >
              {formatAxisYear(scenario.entryDate)}
            </text>
            {!isCompleted ? (
              <text
                x={Math.min(CHART_WIDTH - PAD_RIGHT - 42, chartGeometry.revealX)}
                y={CHART_HEIGHT - 12}
                textAnchor="middle"
                className="missed-sim__axis-label missed-sim__axis-label--accent missed-tabular"
              >
                {formatShortCroDate(revealedEndDate)}
              </text>
            ) : null}
            <text
              x={CHART_WIDTH - PAD_RIGHT}
              y={CHART_HEIGHT - 12}
              textAnchor="end"
              className="missed-sim__axis-label missed-tabular"
            >
              {formatAxisYear(simulation.endDate)}
            </text>
          </svg>

          <figcaption className="missed-sim__chart-caption">
            <span>{scenario.atmosphereNote}</span>
          </figcaption>

          <details className="missed-sim__a11y-table">
            <summary>Tablični prikaz otkrivenih točaka cijene</summary>
            <div className="missed-sim__table-scroll">
              <table>
                <caption>
                  Otkrivene točke cijene za scenarij {scenario.entryDisplayDate}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Točka</th>
                    <th scope="col">Razdoblje</th>
                    <th scope="col">Cijena (USD)</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Ulaz</td>
                    <td className="missed-tabular">
                      {scenario.entryDisplayDate}
                    </td>
                    <td className="missed-tabular">
                      {formatUsdPrice(simulation.entryPriceUsd)}
                    </td>
                    <td>Početak ({formatBtcAmount(simulation.initialBtc)})</td>
                  </tr>
                  {scenario.breakpoints
                    .filter((bp) => bp.date <= revealedEndDate)
                    .map((bp) => {
                      const record = simulation.user.steps.find(
                        (s) => s.breakpointId === bp.id
                      )
                      const decided =
                        isCompleted || bp.stepNumber - 1 < stepIndex
                      return (
                        <tr key={bp.id}>
                          <td className="missed-tabular">
                            Korak {bp.stepNumber}
                          </td>
                          <td>{bp.displayDate}</td>
                          <td className="missed-tabular">
                            {formatUsdPrice(
                              record?.priceUsd ??
                                findPriceOnOrAfter(priceSeries, bp.date).priceUsd
                            )}
                          </td>
                          <td>
                            {decided && record
                              ? `${record.choiceLabel} (ostalo ${formatBtcAmount(record.btcAfter)})`
                              : "Čeka vašu odluku"}
                          </td>
                        </tr>
                      )
                    })}
                  {isCompleted ? (
                    <tr>
                      <td>Kraj serije</td>
                      <td className="missed-tabular">
                        {formatShortCroDate(simulation.endDate)}
                      </td>
                      <td className="missed-tabular">
                        {formatUsdPrice(simulation.endPriceUsd)}
                      </td>
                      <td>
                        Konačno stanje:{" "}
                        {formatBtcAmount(simulation.user.remainingBtc)}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </details>
        </figure>

        <div className="missed-sim__panel">
          {!isCompleted && currentBreakpoint ? (
            <div className="missed-sim__decision-deck">
              <div className="missed-sim__progress-row">
                <span className="missed-sim__step-pill missed-tabular">
                  Korak {currentBreakpoint.stepNumber} od 4
                </span>
                <span className="missed-sim__step-price missed-tabular">
                  {currentBreakpoint.displayDate} ·{" "}
                  {formatUsdPrice(currentStepPrice)}
                </span>
              </div>

              <div
                className="missed-sim__progress-track"
                aria-hidden="true"
              >
                <span
                  style={{
                    width: `${(currentBreakpoint.stepNumber / 4) * 100}%`,
                  }}
                />
              </div>

              <div className="missed-sim__position-strip">
                <span>Trenutna pozicija prije ove odluke</span>
                <strong className="missed-tabular">
                  {formatBtcAmount(liveBtcBeforeCurrentStep)}
                </strong>
              </div>

              <h3>{currentBreakpoint.headline}</h3>
              <p className="missed-sim__prompt">{currentBreakpoint.prompt}</p>
              <p className="missed-sim__context">
                {currentBreakpoint.contextNote}
              </p>

              {currentStepAlreadyExited ? (
                <p className="missed-sim__exited-note">
                  Napomena: cjelokupni Bitcoin već ste prodali u ranijem koraku.
                  Odaberite kako biste reagirali da je dio pozicije i dalje bio
                  aktivan.
                </p>
              ) : null}

              <div className="missed-sim__options">
                {currentBreakpoint.options.map((option) => {
                  const wasPreviouslyPicked =
                    choices[currentBreakpoint.id] === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      className="missed-sim__option"
                      data-selected={wasPreviouslyPicked || undefined}
                      onClick={() => handleChooseOption(option.id)}
                    >
                      <strong>{option.label}</strong>
                      <span>{option.description}</span>
                    </button>
                  )
                })}
              </div>

              <div className="missed-sim__deck-footer">
                <button
                  type="button"
                  className="missed-sim__ghost-btn"
                  disabled={stepIndex === 0}
                  onClick={handleStepBack}
                >
                  <ArrowLeft aria-hidden="true" />
                  Prethodni korak
                </button>
                <button
                  type="button"
                  className="missed-sim__ghost-btn"
                  onClick={handleReset}
                >
                  <RotateCcw aria-hidden="true" />
                  Počni ispočetka
                </button>
              </div>
            </div>
          ) : (
            <div className="missed-sim__results">
              <div className="missed-sim__results-head">
                <p className="missed-eyebrow">Usporedba ishoda</p>
                <h3>
                  Od {scenario.entryDisplayDate} do{" "}
                  {formatShortCroDate(simulation.endDate)}
                </h3>
                <p>{simulation.summaryVerdict}</p>
              </div>

              <div className="missed-sim__comparison">
                <div className="missed-sim__outcome missed-sim__outcome--user">
                  <h4>Vaš ishod bez sustava</h4>
                  <dl>
                    <div>
                      <dt>Zadržani Bitcoin</dt>
                      <dd className="missed-tabular">
                        {formatBtcAmount(simulation.user.remainingBtc)}{" "}
                        <span>
                          ({simulation.user.retainedPercent.toFixed(1)} %)
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt>Današnja protuvrijednost</dt>
                      <dd className="missed-tabular">
                        {formatEurAmount(simulation.user.remainingValueEur)}
                      </dd>
                    </div>
                    <div>
                      <dt>Povučeno u eurima ranije</dt>
                      <dd className="missed-tabular">
                        {formatEurAmount(simulation.user.cashOutEur)}
                      </dd>
                    </div>
                    <div>
                      <dt>Blokirano u skrbništvu</dt>
                      <dd className="missed-tabular">
                        {formatBtcAmount(simulation.user.frozenOrLostBtc)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="missed-sim__outcome missed-sim__outcome--standard">
                  <h4>Osoba s pisanim Bitcoin standardom</h4>
                  <dl>
                    <div>
                      <dt>Zadržani Bitcoin</dt>
                      <dd className="missed-tabular">
                        {formatBtcAmount(simulation.standard.remainingBtc)}{" "}
                        <span>(100,0 %)</span>
                      </dd>
                    </div>
                    <div>
                      <dt>Današnja protuvrijednost</dt>
                      <dd className="missed-tabular">
                        {formatEurAmount(
                          simulation.standard.remainingValueEur
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>Prisilna prodaja u padu</dt>
                      <dd className="missed-tabular">0 € (6-mjesečna pričuva)</dd>
                    </div>
                    <div>
                      <dt>Skrbnički gubitak</dt>
                      <dd className="missed-tabular">
                        0 BTC (vlastiti ključevi)
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="missed-sim__bottlenecks">
                <h4>
                  {simulation.user.bottlenecks.length > 0
                    ? "Gdje je sustav popustio pod pritiskom"
                    : "Što je sačuvalo poziciju u ovoj simulaciji"}
                </h4>
                {simulation.user.bottlenecks.length > 0 ? (
                  <ul>
                    {simulation.user.bottlenecks.map((item) => (
                      <li key={item.id}>
                        <AlertTriangle aria-hidden="true" />
                        <div>
                          <strong>{item.title}</strong>
                          <p>{item.explanation}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="missed-sim__clean-run">
                    <ShieldCheck aria-hidden="true" />
                    <p>
                      U svakoj od četiri krize donijeli ste odluku kakvu traži
                      pisani standard: odvojena eurska pričuva, samostalno
                      skrbništvo i otpornost na medijsku buku. Sljedeći je korak
                      provjeriti imate li ta pravila doista zapisana i u
                      stvarnom kućanstvu.
                    </p>
                  </div>
                )}
              </div>

              <div className="missed-sim__cta-row">
                <Button asChild className="cta-primary missed-button">
                  <a
                    href={BITCOIN_STANDARD_CHECK_PATH}
                    data-cta="missed-bitcoin-standard-check"
                  >
                    <ClipboardCheck aria-hidden="true" />
                    Provjera Bitcoin standarda
                  </a>
                </Button>
                <a
                  className="missed-sim__secondary-cta"
                  href={`${CONVERSATION_PATH}?tema=osobno`}
                  data-cta="missed-bitcoin-conversation"
                >
                  <CalendarDays aria-hidden="true" />
                  Uvodni razgovor (osobno)
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>

              <div className="missed-sim__results-footer">
                <p className="missed-sim__disclaimer">
                  Edukativna simulacija na temelju povijesnih dnevnih cijena
                  (serija do {formatShortCroDate(simulation.endDate)}, okvirni
                  tečaj 1 $ = 0,92 €). Ne predstavlja financijski savjet ni
                  obećanje budućeg prinosa.
                </p>
                <button
                  type="button"
                  className="missed-sim__ghost-btn"
                  onClick={handleReset}
                >
                  <RotateCcw aria-hidden="true" />
                  Ponovite simulaciju
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
