import { dateLabel } from "../date-label.mjs"
import {
  PARAMETERS,
  POWER_LAW_LEVELS,
  WAVE_BANDS,
  createDateMapper,
  dailyPriceTail,
  createModelSeries,
  extendedYearMarks,
  powerLawPrice,
  priceToRoot,
  rootToPrice,
  selectVisibleYears,
  validateDataset,
  wavePrice,
} from "./model.mjs?v=20261209-pl-5-w2-smooth"

const Plotly = window.Plotly
const plot = document.querySelector("#bitcoin-root-scale-chart")
const status = document.querySelector("#chart-status")

function readPalette() {
  const style = getComputedStyle(document.documentElement)
  const color = (key) => style.getPropertyValue("--trend-" + key).trim()
  const series = [
    "BTC",
    ...POWER_LAW_LEVELS.map((level) => "PL" + level),
    ...WAVE_BANDS.map((band) => "W" + band),
  ]
  return {
    lines: Object.fromEntries(
      series.map((name) => [name, color(name.toLowerCase())])
    ),
    paper: color("paper"),
    ink: color("ink"),
    guide: color("guide"),
    grid: color("grid"),
    year: color("year"),
    halving: color("halving"),
    zeroX: color("zero-x"),
    zeroY: color("zero-y"),
    hoverInk: color("hover-ink"),
    hoverBorder: color("hover-border"),
  }
}

let palette = readPalette()

const LINE_WIDTHS = Object.freeze({
  PL5: 1.5,
  PL4: 1.2,
  PL3: 1.2,
  PL2: 1.2,
  PL1: 1.2,
  PL0: 2.5,
  "PL-1": 1.2,
  "PL-2": 1.2,
  "PL-3": 1.2,
  "PL-4": 1.2,
  "PL-5": 1.5,
  W2: 1.5,
  W0: 1.5,
  "W-2": 1.5,
})

const scalePicker = document.querySelector(".scale-picker")
const scaleTrigger = document.querySelector("#price-scale")
const scaleOptions = document.querySelector("#scale-options")
let scale = "root"

function priceAxisTitle() {
  return scale === "log" ? "Cijena (USD, log)" : "Cijena ^ (1/5,4)"
}
const LOG_MIN_EXPONENT = -4 // 0.0001 USD
const COMPACT_LEFT_MARGIN = 50
const COMPACT_DEFAULT_RANGE = Object.freeze([0.22, 5.08])
const FULL_RANGE = Object.freeze([0, PARAMETERS.finalHalving])
const LABELS = Object.freeze({
  btcPrice: "Cijena BTC-a",
  fill: "Ispuna",
  legend: "Legenda",
})
const MODEBAR_LABELS = Object.freeze({
  "Download plot as a PNG": "Preuzmi graf kao PNG",
  "Download plot as a png": "Preuzmi graf kao PNG",
  Zoom: "Zumiranje",
  Pan: "Pomicanje",
  "Zoom in": "Povećaj",
  "Zoom out": "Smanji",
  Autoscale: "Automatska skala",
  "Reset axes": "Vrati osi",
})
const PLOTLY_DICTIONARY = Object.freeze({
  "Download plot": "Preuzmi graf",
  "Download plot as a PNG": "Preuzmi graf kao PNG",
  "Download plot as a png": "Preuzmi graf kao PNG",
  Zoom: "Zumiranje",
  Pan: "Pomicanje",
  "Zoom in": "Povećaj",
  "Zoom out": "Smanji",
  Autoscale: "Automatska skala",
  "Reset axes": "Vrati osi",
  "Taking snapshot - this may take a few seconds":
    "Izrada slike može potrajati nekoliko sekundi.",
  "Double-click to zoom back out":
    "Dvaput kliknite za povratak na cijeli prikaz.",
})
const INITIAL_VISIBLE = new Set(["PL0", LABELS.btcPrice])
const DATASET_PATH = "./bitcoin-wave-daily-v2.json"
const SNAPSHOT_PATH = "/api/bitcoin-snapshot"
const PRICE_HISTORY_PATH = "/api/bitcoin-price-history"
const SNAPSHOT_REFRESH_INTERVAL_MS = 60_000
const PRICE_HISTORY_REFRESH_INTERVAL_MS = 15 * 60_000
const GUIDE_IDLE_MS = 360
const WHEEL_IDLE_MS = 480
let guideUpdateInProgress = false
let guideUpdatePending = false
let guideUpdateTimer = 0
let lastGuideSignature = ""
let lastWheelAt = Number.NEGATIVE_INFINITY
let dailyCloses = []
let staticDataset = null
let currentDataset = null
let bitcoinPriceTraceIndex = -1
let snapshotRefreshInProgress = false
let snapshotRefreshTimer = 0
let lastPriceHistoryRefreshAt = Number.NEGATIVE_INFINITY
let allYearMarks = []

function initialVisibility(name) {
  return INITIAL_VISIBLE.has(name) ? true : "legendonly"
}

function compactPrice(value) {
  if (value === 0) return "$0"
  if (value < 1_000) return `$${Math.round(value).toLocaleString("hr-HR")}`
  if (value < 1_000_000) return `$${decimalOne(value / 1_000)}k`
  if (value < 1_000_000_000) return `$${decimalOne(value / 1_000_000)}M`
  if (value < 1_000_000_000_000) return `$${decimalOne(value / 1_000_000_000)}B`
  return `$${decimalOne(value / 1_000_000_000_000)}T`
}

function liveObservationFromSnapshot(value) {
  const height = value?.chain?.value?.height
  const priceUsd = value?.price?.value?.usd
  if (
    !Number.isInteger(height) ||
    height < 0 ||
    !Number.isFinite(priceUsd) ||
    priceUsd <= 0
  ) {
    throw new Error("Bitcoin snimka nema valjanu cijenu i visinu bloka.")
  }

  const h = height / PARAMETERS.blocksPerH
  return {h, usd: priceUsd, day: value.price.asOf?.slice(0, 10) ?? value.generatedAt?.slice(0, 10)}
}

function datasetWithRecentPrices(live) {
  const tail = dailyPriceTail(staticDataset, dailyCloses, live)
  return {...staticDataset, observations: [...staticDataset.observations, ...tail]}
}

async function fetchLiveObservation() {
  const response = await fetch(SNAPSHOT_PATH, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  })
  if (!response.ok) throw new Error(`Bitcoin snimka: HTTP ${response.status}`)
  return liveObservationFromSnapshot(await response.json())
}

async function fetchPriceHistory() {
  const response = await fetch(PRICE_HISTORY_PATH, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  })
  if (!response.ok) throw new Error(`Povijest cijene: HTTP ${response.status}`)
  const data = await response.json()
  if (!Array.isArray(data.points)) throw new Error("Nema dnevnih cijena.")
  return data.points
}

// Sub-dollar observations in the archived USD column are rounded to cents.
function observedUsd([, priceUsd, root, day]) {
  return !day && priceUsd < 1 && root > 0 ? rootToPrice(root) : priceUsd
}

function bitcoinPriceTraceData(dataset) {
  const prices = dataset.observations.map(observedUsd)
  return {
    x: dataset.observations.map(([h]) => h),
    y: scale === "root" ? dataset.observations.map(([, , root]) => root) : prices,
    customdata: prices,
  }
}

const signedPercent = new Intl.NumberFormat("hr-HR", {
  style: "percent", maximumFractionDigits: 0, signDisplay: "exceptZero",
})

function hoverGuideData(dataset, modelH) {
  const dateForH = createDateMapper(dataset)
  const observations = dataset.observations
  const first = observations[0][0]
  const last = observations.at(-1)[0]
  const x = [], y = [], customdata = []
  function add(h, observation) {
    if (scale === "log" && h === 0) return
    const pl0 = powerLawPrice(h, 0)
    x.push(h)
    y.push(scale === "log" ? pl0 : 0)
    customdata.push([dateLabel(observation?.[3] ?? dateForH(h)), observation ? observedUsd(observation) : null])
  }
  for (const h of modelH) {
    if (h >= first) break
    add(h)
  }
  for (const observation of observations) add(observation[0], observation)
  for (const h of modelH) if (h > last) add(h)
  if (PARAMETERS.finalHalving > last) add(PARAMETERS.finalHalving)
  return { x, y, customdata }
}

const hoverPriceFormat = new Intl.NumberFormat("hr-HR", {
  style: "currency", currency: "USD", currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 2,
})
const smallPriceFormat = new Intl.NumberFormat("hr-HR", {
  style: "currency", currency: "USD", currencyDisplay: "narrowSymbol",
  maximumSignificantDigits: 4,
})

function formatHoverPrice(price) {
  if (price === null) return "—"
  return (price > 0 && price < 1 ? smallPriceFormat : hoverPriceFormat).format(price)
}

function installChartTooltip() {
  const tooltip = document.querySelector("#chart-tooltip")
  const rows = tooltip.querySelector(".chart-tooltip-rows")
  const date = tooltip.querySelector("time")
  const deviations = tooltip.querySelector(".chart-tooltip-deviations")
  function hide() { tooltip.hidden = true }

  plot.on("plotly_hover", ({ points, event }) => {
    const point = points.find((item) => item.curveNumber === 0)
    if (!point) return hide()
    const [day, market] = point.customdata
    const h = point.x
    date.textContent = day

    const visible = plot.data.filter((trace) =>
      trace.name && trace.fill !== "toself" && (trace.visible === true || trace.visible === undefined)
    ).sort((a, b) => (a.legendrank ?? 1000) - (b.legendrank ?? 1000))
    const compare = Number.isFinite(market) && market > 0 && visible.some(trace => trace.name === LABELS.btcPrice)
    const comparisons = []
    const fragment = document.createDocumentFragment()
    for (const trace of visible) {
      const isBtc = trace.name === LABELS.btcPrice
      const value = isBtc ? market : trace.name.startsWith("PL")
        ? powerLawPrice(h, Number(trace.name.slice(2)))
        : wavePrice(h, Number(trace.name.slice(1)))
      const row = document.createElement("div")
      row.className = "chart-tooltip-row"
      row.style.setProperty("--series-color", trace.line.color)
      const label = document.createElement("span")
      label.textContent = trace.name
      const amount = document.createElement("strong")
      amount.textContent = formatHoverPrice(value)
      row.append(label, amount)
      fragment.append(row)
      if (compare && !isBtc && Number.isFinite(value) && value > 0) {
        comparisons.push({ name: trace.name, color: trace.line.color, difference: market / value - 1 })
      }
    }
    rows.replaceChildren(fragment)
    const compact = comparisons.length > 3
    deviations.classList.toggle("compact", compact)
    deviations.replaceChildren()
    if (compact) {
      const heading = document.createElement("span")
      heading.className = "chart-tooltip-deviation-heading"
      heading.textContent = "Odstupanje cijene od linije"
      deviations.append(heading)
    }
    for (const { name, color, difference } of comparisons) {
      const row = document.createElement("div")
      row.className = "chart-tooltip-deviation"
      row.style.setProperty("--series-color", color)
      const label = document.createElement("span")
      label.textContent = compact ? name : `Odstupanje od ${name}`
      const amount = document.createElement("strong")
      amount.textContent = signedPercent.format(difference)
      row.append(label, amount)
      deviations.append(row)
    }
    tooltip.hidden = false
    const bounds = plot.getBoundingClientRect()
    const finger = event?.touches?.[0] ?? event?.changedTouches?.[0] ?? event
    const x = Number.isFinite(finger?.clientX) ? finger.clientX - bounds.left : point.xaxis.l2p(h) + point.xaxis._offset
    const y = Number.isFinite(finger?.clientY) ? finger.clientY - bounds.top : bounds.height / 2
    const gap = 12
    const width = tooltip.offsetWidth
    const height = tooltip.offsetHeight
    const left = x + gap + width <= bounds.width - gap ? x + gap : x - gap - width
    tooltip.style.left = Math.max(gap, Math.min(left, bounds.width - width - gap)) + "px"
    tooltip.style.top = Math.max(gap, Math.min(y - 20, bounds.height - height - gap)) + "px"
  })
  plot.on("plotly_unhover", hide)
  plot.on("plotly_relayouting", hide)
  plot.on("plotly_restyle", hide)
  plot.addEventListener("pointerleave", hide)
  window.addEventListener("resize", hide)
}

function decimalOne(value) {
  return value.toFixed(1).replace(".", ",")
}

function rootTickText(root) {
  return `${decimalOne(root)} (${compactPrice(root ** PARAMETERS.rootExponent)})`
}

function applyTraceColor(trace) {
  if (trace.fill === "toself") {
    const hex = palette.lines[trace.name.slice(LABELS.fill.length + 1)]
    const rgb = [1, 3, 5].map((start) =>
      Number.parseInt(hex.slice(start, start + 2), 16)
    )
    return { ...trace, fillcolor: "rgba(" + rgb.join(",") + ",0.10)" }
  }
  const color =
    palette.lines[trace.name === LABELS.btcPrice ? "BTC" : trace.name]
  return color ? { ...trace, line: { ...trace.line, color } } : trace
}

function buildTraces(dataset, model) {
  // At genesis every model curve is zero, outside the logarithmic domain.
  const start = scale === "log" && model.h[0] === 0 ? 1 : 0
  const h = model.h.slice(start)
  const values = (series) => scale === "log" ? series.priceUsd.slice(start) : series.rootPrice
  const traces = [
    {
      type: "scatter",
      mode: "lines",
      name: "",
      ...hoverGuideData(dataset, model.h),
      line: { color: "rgba(0,0,0,0)", width: 0 },
      hoverinfo: "none",
      showlegend: false,
    },
  ]

  model.powerLaw.forEach((series, index) => {
    traces.push({
      type: "scatter",
      mode: "lines",
      name: series.name,
      x: h,
      y: values(series),
      customdata: series.priceUsd.slice(start),
      line: { width: LINE_WIDTHS[series.name] },
      legendrank: series.name === "PL0" ? 1 : 1000,
      visible: initialVisibility(series.name),
      hoverinfo: "skip",
    })

    const lower = model.powerLaw[index + 1]
    if (!lower) return
    const fillName = `${LABELS.fill} ${series.name}`
    traces.push({
      type: "scatter",
      mode: "lines",
      name: fillName,
      x: [...h, ...h.slice().reverse()],
      y: [...values(series), ...values(lower).slice().reverse()],
      line: { color: "rgba(0,0,0,0)", width: 0 },
      fill: "toself",
      visible: initialVisibility(fillName),
      hoverinfo: "skip",
    })
  })

  for (const series of model.waves) {
    traces.push({
      type: "scatter",
      mode: "lines",
      name: series.name,
      legendrank: series.name === "W0" ? 2 : 1000,
      x: h,
      y: values(series),
      customdata: series.priceUsd.slice(start),
      line: { width: LINE_WIDTHS[series.name] },
      visible: initialVisibility(series.name),
      hoverinfo: "skip",
    })
  }

  traces.push({
    type: "scatter",
    mode: "lines",
    name: LABELS.btcPrice,
    ...bitcoinPriceTraceData(dataset),
    line: { width: 2 },
    legendrank: 0,
    visible: initialVisibility(LABELS.btcPrice),
    hoverinfo: "skip",
  })

  return traces.map(applyTraceColor)
}

function chooseHalvingLabels(start, end, compact) {
  const span = Math.max(0.01, end - start)
  const maxLabels = compact ? 8 : 18
  const step = Math.max(1, Math.ceil(span / maxLabels))
  const labels = []
  for (let h = 1; h <= PARAMETERS.finalHalving; h += 1) {
    if (h < start || h > end) continue
    if (h % step === 0 || h === PARAMETERS.finalHalving) labels.push(h)
  }
  return new Set(labels)
}

let selectedRanges = []

function makeGuides(visibleRange) {
  const compact = window.innerWidth < 820
  const start = Math.min(...visibleRange)
  const end = Math.max(...visibleRange)
  const halvingLabels = chooseHalvingLabels(start, end, compact)
  const shapes = selectedRanges.map(([first, last]) => ({
    name: "Odabrano razdoblje",
    type: "rect",
    xref: "x",
    x0: first - 0.0003,
    x1: last + 0.0003,
    yref: "paper",
    ysizemode: "pixel",
    yanchor: 1,
    y0: -9,
    y1: -4,
    fillcolor: "#ba7821",
    line: { color: "#ba7821", width: 1 },
    layer: "below",
  }))
  const annotations = []
  if (compact) {
    annotations.push({
      text: scale === "log" ? "Cijena (USD, log)" : "Cijena (USD, korijenska skala)",
      x: 0,
      xref: "paper",
      xanchor: "left",
      xshift: 16 - COMPACT_LEFT_MARGIN,
      y: 1,
      yref: "paper",
      yanchor: "bottom",
      yshift: 22,
      showarrow: false,
      font: { color: palette.ink, size: 12 },
    })
  }

  for (let h = 1; h <= PARAMETERS.finalHalving; h += 1) {
    if (h < start || h > end) continue
    shapes.push({
      type: "line",
      xref: "x",
      yref: "paper",
      x0: h,
      x1: h,
      y0: 0,
      y1: 1,
      layer: "below",
      line: { color: palette.halving, width: 1, dash: "dash" },
    })
    if (halvingLabels.has(h)) {
      annotations.push({
        x: h,
        xref: "x",
        y: 1,
        yref: "paper",
        text: `H${h}`,
        showarrow: false,
        xanchor: "right",
        yanchor: "bottom",
        yshift: 3,
        font: { color: palette.guide, size: compact ? 10 : 11 },
      })
    }
  }

  const maxYearLabels = compact
    ? 6
    : Math.max(12, Math.min(24, Math.floor(window.innerWidth / 52)))
  const years = selectVisibleYears(allYearMarks, visibleRange, maxYearLabels)
  for (const [year, h] of years) {
    shapes.push({
      type: "line",
      xref: "x",
      yref: "paper",
      x0: h,
      x1: h,
      y0: 0,
      y1: 1,
      layer: "below",
      line: { color: palette.year, width: 1, dash: "dot" },
    })
    annotations.push({
      x: h,
      xref: "x",
      y: 0,
      yref: "paper",
      text: String(year),
      showarrow: false,
      xanchor: "center",
      yanchor: "top",
      yshift: compact ? -8 : -6,
      font: { color: palette.guide, size: compact ? 10 : 11 },
    })
  }

  return { shapes, annotations }
}

function guideSignature(guides) {
  return JSON.stringify({
    compact: window.innerWidth < 820,
    shapes: guides.shapes.map((shape) => [
      shape.x0,
      shape.x1,
      shape.line?.dash,
    ]),
    annotations: guides.annotations.map((annotation) => [
      annotation.x,
      annotation.text,
    ]),
  })
}

function responsiveLayoutParts() {
  const compact = window.innerWidth < 820
  return compact
    ? {
        compact: true,
        margin: { l: COMPACT_LEFT_MARGIN, r: 14, t: 54, b: 32 },
        yTitle: "",
        yTickSize: 11,
        legend: {
          orientation: "h",
          xref: "container",
          yref: "container",
          x: 0.5,
          y: 0.02,
          xanchor: "center",
          yanchor: "bottom",
          maxwidth: 0.95,
          maxheight: 150,
          title: { text: LABELS.legend },
          font: { size: 11 },
          itemclick: "toggle",
          itemdoubleclick: "toggleothers",
          traceorder: "normal",
        },
      }
    : {
        margin: { l: 130, r: 156, t: 100, b: 60 },
        yTitle: priceAxisTitle(),
        yTickSize: 12,
        legend: {
          orientation: "v",
          x: 1.02,
          y: 1,
          xanchor: "left",
          yanchor: "top",
          title: { text: LABELS.legend },
          font: { size: 11 },
          itemclick: "toggle",
          itemdoubleclick: "toggleothers",
          traceorder: "normal",
        },
      }
}

function applyLayoutColors(layout, range) {
  const guides = makeGuides(range)
  lastGuideSignature = guideSignature(guides)
  return {
    ...layout,
    paper_bgcolor: palette.paper,
    plot_bgcolor: palette.paper,
    font: { ...layout.font, color: palette.ink },
    hoverlabel: {
      bgcolor: palette.paper,
      bordercolor: palette.hoverBorder,
      font: { color: palette.hoverInk, size: 12 },
    },
    xaxis: {
      ...layout.xaxis,
      gridcolor: palette.grid,
      spikecolor: palette.guide,
      zerolinecolor: palette.zeroX,
    },
    yaxis: {
      ...layout.yaxis,
      gridcolor: palette.grid,
      zerolinecolor: palette.zeroY,
    },
    ...guides,
  }
}

function priceAxis(responsive) {
  const axis = {
    title: { text: responsive.yTitle, standoff: 12 },
    tickfont: { size: responsive.yTickSize },
    autorange: true,
    showgrid: true,
    gridwidth: 1,
    uirevision: scale,
  }
  if (scale === "log") {
    const logTicks = Array.from({length: 21}, (_, i) => 10 ** (LOG_MIN_EXPONENT + i))
    return {
      ...axis,
      type: "log",
      minallowed: LOG_MIN_EXPONENT,
      autorangeoptions: { minallowed: LOG_MIN_EXPONENT },
      tickmode: "linear",
      tick0: LOG_MIN_EXPONENT,
      dtick: 1,
      tickformat: ",.4~f",
      ...(responsive.compact && {
        tickmode: "array",
        tickvals: logTicks,
        ticktext: logTicks.map(price => price < 1000 ? price.toLocaleString("hr-HR", {maximumFractionDigits: 4}) : compactPrice(price)),
      }),
      separatethousands: true,
      zeroline: false,
    }
  }
  const ticks = Array.from({ length: 25 }, (_, value) => value).filter(value => !responsive.compact || value % 2 === 0)
  return {
    ...axis, type: "linear", minallowed: 0, rangemode: "nonnegative",
    tickmode: "array", tickvals: ticks, ticktext: ticks.map(value => responsive.compact ? compactPrice(value ** PARAMETERS.rootExponent) : rootTickText(value)),
    zeroline: true, zerolinewidth: 1,
  }
}

function buildLayout() {
  const responsive = responsiveLayoutParts()

  return applyLayoutColors(
    {
      autosize: true,
      font: {
        family: "system-ui, -apple-system, sans-serif",
        size: 12,
      },
      hovermode: "x unified",
      separators: ",.",
      hoverdistance: -1,
      spikedistance: -1,
      dragmode: responsive.compact ? "pan" : "zoom",
      margin: responsive.margin,
      legend: responsive.legend,
      showlegend: !responsive.compact,
      xaxis: {
        type: "linear",
        autorange: true,
        minallowed: 0,
        maxallowed: PARAMETERS.finalHalving,
        showgrid: false,
        showticklabels: false,
        ticks: "",
        showspikes: true,
        spikedash: "dot",
        spikemode: "across",
        spikesnap: "hovered data",
        spikethickness: 1,
        zeroline: true,
        zerolinewidth: 2,
        automargin: false,
        fixedrange: false,
      },
      yaxis: priceAxis(responsive),
      uirevision: "bitcoin-root-scale-h12-full-autorange",
    },
    FULL_RANGE
  )
}

function visibleRange() {
  const range = plot?._fullLayout?.xaxis?.range
  if (!range || range.length < 2) return [...FULL_RANGE]
  const start = Number(range[0])
  const end = Number(range[1])
  return Number.isFinite(start) && Number.isFinite(end)
    ? [Math.min(start, end), Math.max(start, end)]
    : [...FULL_RANGE]
}

function eventChangesXRange(eventData) {
  const keys = Object.keys(eventData)
  return (
    keys.length === 0 ||
    keys.some(
      (key) =>
        key === "xaxis.range" ||
        key.startsWith("xaxis.range[") ||
        key === "xaxis.autorange"
    )
  )
}

function scheduleGuideUpdate(eventData = {}) {
  const keys = Object.keys(eventData)
  if (
    keys.some(
      (key) => key.startsWith("shapes") || key.startsWith("annotations")
    )
  )
    return
  if (!eventChangesXRange(eventData)) return
  window.clearTimeout(guideUpdateTimer)
  const wheelQuietIn = Math.max(
    0,
    lastWheelAt + WHEEL_IDLE_MS - performance.now()
  )
  guideUpdateTimer = window.setTimeout(
    flushGuideUpdate,
    Math.max(GUIDE_IDLE_MS, wheelQuietIn)
  )
}

async function flushGuideUpdate() {
  const wheelQuietIn = lastWheelAt + WHEEL_IDLE_MS - performance.now()
  if (wheelQuietIn > 0) {
    window.clearTimeout(guideUpdateTimer)
    guideUpdateTimer = window.setTimeout(flushGuideUpdate, wheelQuietIn)
    return
  }
  if (guideUpdateInProgress) {
    guideUpdatePending = true
    return
  }

  const guides = makeGuides(visibleRange())
  const signature = guideSignature(guides)
  if (signature === lastGuideSignature) return

  guideUpdateInProgress = true
  try {
    await Plotly.relayout(plot, {
      shapes: guides.shapes,
      annotations: guides.annotations,
    })
    lastGuideSignature = signature
  } finally {
    guideUpdateInProgress = false
    if (guideUpdatePending) {
      guideUpdatePending = false
      scheduleGuideUpdate()
    }
  }
}

function handleWheelZoom() {
  lastWheelAt = performance.now()
  window.clearTimeout(guideUpdateTimer)
  scheduleGuideUpdate()
}

function showError(error) {
  console.error("Graf se nije mogao učitati.", error)
  status.classList.add("chart-status--error")
  status.innerHTML = `
    <strong>Graf se nije mogao učitati.</strong>
    <span>Provjerite vezu i pokušajte ponovno.</span>
    <button type="button" id="retry-chart">Pokušaj ponovno</button>
  `
  document
    .querySelector("#retry-chart")
    ?.addEventListener("click", () => window.location.reload())
}

function computeVisibleYRange(rangeH) {
  const [startH, endH] = rangeH
  const visible = plot.data.filter(
    (trace) =>
      trace.name &&
      trace.visible !== false &&
      trace.visible !== "legendonly" &&
      Array.isArray(trace.x) &&
      Array.isArray(trace.y)
  )
  let minY = Infinity
  let maxY = -Infinity
  for (const trace of visible) {
    for (let i = 0; i < trace.x.length; i += 1) {
      const x = trace.x[i]
      const y = trace.y[i]
      if (x < startH || x > endH || !Number.isFinite(y)) continue
      if (scale === "log" && y <= 0) continue
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }
  if (!Number.isFinite(minY) || !Number.isFinite(maxY) || minY >= maxY) {
    return null
  }
  if (scale === "log") {
    const lo = Math.log10(minY)
    const hi = Math.log10(maxY)
    const pad = Math.max(0.15, (hi - lo) * 0.08)
    return [Math.max(LOG_MIN_EXPONENT, lo - pad), hi + pad]
  }
  const pad = Math.max(0.1, (maxY - minY) * 0.08)
  return [Math.max(0, minY - pad), maxY + pad]
}

async function applyMobileRange(rangeH) {
  const yRange = computeVisibleYRange(rangeH)
  const update = { "xaxis.range": [...rangeH] }
  if (yRange) {
    update["yaxis.range"] = yRange
    update["yaxis.autorange"] = false
  } else {
    update["yaxis.autorange"] = true
  }
  await Plotly.relayout(plot, update)
  scheduleGuideUpdate({ "xaxis.range": [...rangeH] })
}

function installMobileRangeBar() {
  const bar = document.querySelector(".mobile-range-bar")
  if (!bar) return
  const buttons = [...bar.querySelectorAll("button[data-range]")]
  const setPressed = (activeBtn) => {
    for (const btn of buttons) {
      btn.setAttribute("aria-pressed", String(btn === activeBtn))
    }
  }
  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const parsed = btn.dataset.range.split(",").map(Number)
      if (parsed.length !== 2 || !parsed.every(Number.isFinite)) return
      setPressed(btn)
      void applyMobileRange(parsed)
    })
  }
}

function installMobileLegend() {
  const panel = document.querySelector(".mobile-legend")
  const options = panel.querySelector(".legend-options")
  const count = panel.querySelector(".legend-count")
  const entries = plot.data.map((trace, index) => ({ trace, index }))
    .filter(({ trace }) => trace.showlegend !== false)
    .sort((a, b) => {
      const rank = ({trace}) => trace.fill === "toself" ? 2000 : trace.legendrank ?? 1000
      return rank(a) - rank(b)
    })

  const controls = entries.map(({trace, index}) => {
    const label = document.createElement("label")
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    const swatch = document.createElement("i")
    const fill = trace.fill === "toself"
    const key = trace.name === LABELS.btcPrice ? "btc" : trace.name.replace(LABELS.fill + " ", "").toLowerCase()
    swatch.className = fill ? "legend-fill" : "legend-line"
    swatch.style.backgroundColor = "var(--trend-" + key + ")"
    swatch.setAttribute("aria-hidden", "true")
    label.append(checkbox, swatch, document.createTextNode(trace.name))
    options.append(label)
    checkbox.addEventListener("change", () => {
      void Plotly.restyle(plot, { visible: checkbox.checked ? true : "legendonly" }, [index])
    })
    return {checkbox, index}
  })
  function sync() {
    let selected = 0
    for (const {checkbox, index} of controls) {
      checkbox.checked = ![false, "legendonly"].includes(plot.data[index].visible)
      if (checkbox.checked) selected++
    }
    count.textContent = selected + " / " + controls.length
  }
  sync()
  plot.on("plotly_afterplot", sync)
  new ResizeObserver(() => {
    if (panel.clientWidth) void Plotly.Plots.resize(plot)
  }).observe(plot.parentElement)
}

function localizeModebar() {
  for (const button of plot.querySelectorAll(".modebar-btn")) {
    const source =
      button.getAttribute("data-title") || button.getAttribute("aria-label")
    const translated = MODEBAR_LABELS[source]
    if (!translated) continue
    button.setAttribute("data-title", translated)
    button.setAttribute("aria-label", translated)
  }
  const reset = plot.querySelector('.modebar-btn[data-title="Vrati osi"]')
  if (reset && reset.previousElementSibling !== scalePicker) {
    reset.before(scalePicker)
    scalePicker.hidden = false
  }
}

async function refreshLiveObservation(modelH) {
  if (
    !staticDataset ||
    bitcoinPriceTraceIndex < 0 ||
    snapshotRefreshInProgress
  ) {
    return
  }

  snapshotRefreshInProgress = true
  try {
    const shouldRefreshHistory =
      Date.now() - lastPriceHistoryRefreshAt >=
      PRICE_HISTORY_REFRESH_INTERVAL_MS
    if (shouldRefreshHistory) lastPriceHistoryRefreshAt = Date.now()
    const [historyResult, observation] = await Promise.all([
      shouldRefreshHistory
        ? fetchPriceHistory().catch((error) => {
            console.warn(
              "Dnevna povijest Bitcoin cijene nije osvježena.",
              error
            )
            return null
          })
        : Promise.resolve(null),
      fetchLiveObservation(),
    ])
    if (historyResult) dailyCloses = historyResult
    currentDataset = datasetWithRecentPrices(observation)
    const guide = hoverGuideData(currentDataset, modelH)
    const trace = bitcoinPriceTraceData(currentDataset)
    await Plotly.restyle(
      plot,
      {
        x: [guide.x, trace.x],
        y: [guide.y, trace.y],
        customdata: [guide.customdata, trace.customdata],
      },
      [0, bitcoinPriceTraceIndex]
    )
  } catch (error) {
    console.warn("Aktualna Bitcoin točka nije osvježena.", error)
  } finally {
    snapshotRefreshInProgress = false
  }
}

function startSnapshotRefresh(modelH) {
  snapshotRefreshTimer = window.setInterval(() => {
    if (document.visibilityState === "visible") {
      void refreshLiveObservation(modelH)
    }
  }, SNAPSHOT_REFRESH_INTERVAL_MS)

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      void refreshLiveObservation(modelH)
    }
  })

  window.addEventListener(
    "pagehide",
    () => {
      window.clearInterval(snapshotRefreshTimer)
    },
    { once: true }
  )
}

async function initializeChart() {
  if (!Plotly || !plot || !status) throw new Error("Plotly nije dostupan.")
  Plotly.register({
    moduleType: "locale",
    name: "hr",
    dictionary: PLOTLY_DICTIONARY,
    format: {
      decimal: ",",
      thousands: ".",
      grouping: [3],
      currency: ["$", ""],
    },
  })
  const response = await fetch(DATASET_PATH, { cache: "no-cache" })
  if (!response.ok) throw new Error(`Podaci: HTTP ${response.status}`)
  staticDataset = validateDataset(await response.json())
  const [historyResult, liveResult] = await Promise.allSettled([
    fetchPriceHistory(),
    fetchLiveObservation(),
  ])
  lastPriceHistoryRefreshAt = Date.now()
  if (historyResult.status === "fulfilled") dailyCloses = historyResult.value
  else console.warn("Dnevna povijest Bitcoin cijene nije učitana.", historyResult.reason)
  if (liveResult.status === "rejected") console.warn("Aktualna Bitcoin točka nije učitana.", liveResult.reason)
  currentDataset = datasetWithRecentPrices(liveResult.status === "fulfilled" ? liveResult.value : null)
  allYearMarks = extendedYearMarks(staticDataset)
  const model = createModelSeries()
  palette = readPalette()
  const traces = buildTraces(currentDataset, model)
  bitcoinPriceTraceIndex = traces.findIndex(
    (trace) => trace.name === LABELS.btcPrice
  )

  await Plotly.newPlot(plot, traces, buildLayout(), {
    responsive: true,
    displaylogo: false,
    displayModeBar: true,
    scrollZoom: true,
    locale: "hr",
    showTips: false,
    doubleClick: "reset+autosize",
    modeBarButtonsToRemove: [
      "select2d",
      "lasso2d",
      "toggleSpikelines",
      "hoverClosestCartesian",
      "hoverCompareCartesian",
    ],
    toImageButtonOptions: {
      format: "png",
      filename: "bitcoin-ciklusi-korijenske-skale",
      height: 1_000,
      width: 1_800,
      scale: 2,
    },
  })

  function updateScaleControl() {
    scalePicker.dataset.scale = scale
    for (const option of scaleOptions.querySelectorAll("button")) {
      const selected = option.value === scale
      option.setAttribute("aria-pressed", String(selected))
      if (selected) {
        const label = `Skala cijene: ${option.textContent}`
        scaleTrigger.setAttribute("aria-label", label)
        scaleTrigger.setAttribute("data-title", label)
      }
    }
  }
  updateScaleControl()
  document.addEventListener("pointerdown", (event) => {
    if (!scalePicker.contains(event.target)) scalePicker.open = false
  })
  scalePicker.addEventListener("focusout", (event) => {
    if (!scalePicker.contains(event.relatedTarget)) scalePicker.open = false
  })
  scalePicker.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && scalePicker.open) {
      event.preventDefault()
      scalePicker.open = false
      scaleTrigger.focus()
    }
  })
  let switchingScale = false
  scaleOptions.addEventListener("click", async (event) => {
    const option = event.target.closest("button")
    if (!option) return
    scalePicker.open = false
    scaleTrigger.focus()
    if (switchingScale || option.value === scale) return
    switchingScale = true
    try {
      scale = option.value
      const next = buildTraces(currentDataset, model).map((trace, index) => ({
        ...trace, visible: plot.data[index].visible,
      }))
      const yaxis = priceAxis(responsiveLayoutParts())
      const previous = plot._fullLayout.yaxis
      if (previous.autorange === false) {
        const range = previous.range.map((value) =>
          scale === "log"
            ? PARAMETERS.rootExponent * Math.log10(value)
            : 10 ** (value / PARAMETERS.rootExponent)
        )
        if (scale === "log") range[0] = Math.max(LOG_MIN_EXPONENT, range[0])
        if (range.every(Number.isFinite) && range[1] > range[0]) {
          yaxis.autorange = false
          yaxis.range = range
        }
      }
      const layout = { ...plot.layout, yaxis }
      await Plotly.react(plot, next, applyLayoutColors(layout, visibleRange()))
    } finally {
      switchingScale = false
      updateScaleControl()
    }
  })
  if (window.parent !== window) {
    window.addEventListener("message", (event) => {
      if (event.origin !== location.origin || event.source !== window.parent) return
      const {type, ranges, focus} = event.data ?? {}
      const valid = pair => Array.isArray(pair) && pair.length === 2 && pair.every(Number.isFinite) && pair[0] <= pair[1]
      if (type === "trend-periods" && Array.isArray(ranges) && ranges.every(valid)) {
        selectedRanges = ranges
        void flushGuideUpdate()
      } else if (type !== "trend-period-focus") return
      if (valid(focus)) {
        const padding = Math.max(0.008, (focus[1] - focus[0]) * 0.08)
        void Plotly.relayout(plot, {"xaxis.range":[Math.max(0,focus[0]-padding),Math.min(PARAMETERS.finalHalving,focus[1]+padding)]})
      }
    })
    window.parent.postMessage({type:"trend-chart-ready"}, location.origin)
  }
  status.hidden = true
  installMobileRangeBar()
  installMobileLegend()
  installChartTooltip()
  localizeModebar()
  if (window.innerWidth < 820) {
    void applyMobileRange(COMPACT_DEFAULT_RANGE)
  }
  plot.addEventListener("wheel", handleWheelZoom, {
    capture: true,
    passive: true,
  })
  plot.on("plotly_afterplot", localizeModebar)
  plot.on("plotly_relayout", scheduleGuideUpdate)
  const updateTheme = () => {
    const next = readPalette()
    if (palette.paper === next.paper) return
    palette = next
    document.querySelector('meta[name="theme-color"]').content = palette.paper
    void Plotly.react(
      plot,
      plot.data.map(applyTraceColor),
      applyLayoutColors(plot.layout, visibleRange())
    )
  }
  new MutationObserver(updateTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })
  document.querySelector('meta[name="theme-color"]').content = palette.paper
  updateTheme()
  startSnapshotRefresh(model.h)
  let lastCompact = window.innerWidth < 820
  window.addEventListener(
    "resize",
    () => {
      const compact = window.innerWidth < 820
      if (compact === lastCompact) return
      lastCompact = compact
      const responsive = responsiveLayoutParts()
      void Plotly.relayout(plot, {
        dragmode: compact ? "pan" : "zoom",
        "yaxis.title.text": responsive.yTitle,
        "yaxis.tickfont.size": responsive.yTickSize,
        "yaxis.tickmode": priceAxis(responsive).tickmode,
        "yaxis.tickvals": priceAxis(responsive).tickvals ?? null,
        "yaxis.ticktext": priceAxis(responsive).ticktext ?? null,
        showlegend: !compact,
        margin: responsive.margin,
        legend: responsive.legend,
      }).then(() => scheduleGuideUpdate())
    },
    { passive: true }
  )
}

initializeChart().catch(showError)
