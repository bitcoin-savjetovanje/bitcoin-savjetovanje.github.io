import { dateLabel } from "../date-label.mjs"
import { dailyModelSeries, fitPowerLaw, modelPrice, validatePoints } from "./model.mjs"

const Plotly = window.Plotly
const plot = document.querySelector("#gold-chart")
const inversePlot = document.querySelector("#inverse-gold-chart")
const standalone = document.body.dataset.chartView === "standalone"
const inverseView = standalone && new URLSearchParams(location.search).get("view") === "inverse"
const bitcoin = n => number(n, n < .0001 ? 10 : n < 1 ? 8 : 2)
const status = document.querySelector("#status")
const number = (n, digits = 2) => n.toLocaleString("hr-HR", { maximumFractionDigits: digits })
const grams = n => number(n, n < .01 ? 6 : n < 1 ? 4 : 2)
let dataset, points, fit, last
let refreshing = false, lastAttempt = 0
const REFRESH_INTERVAL = 30 * 60 * 1000
const refreshStatus = document.querySelector("#refresh-status")
const initialRanges = new WeakMap()
const readyPlots = new WeakSet()
const resizeFrames = new WeakMap()
// Status and caption wrapping can resize a flex chart without a window resize.
// Resize only its canvas; preserving Plotly's axes also preserves the user's pan.
const chartResizeObserver = new ResizeObserver(entries => {
  for (const { target, contentRect } of entries) {
    if (!readyPlots.has(target) || contentRect.width <= 0 || contentRect.height <= 0) continue
    if (resizeFrames.has(target)) cancelAnimationFrame(resizeFrames.get(target))
    resizeFrames.set(target, requestAnimationFrame(() => {
      resizeFrames.delete(target)
      if (target.isConnected && target.clientWidth > 0 && target.clientHeight > 0)
        void Plotly.Plots.resize(target).catch(() => {})
    }))
  }
})

function renderChart(target, inverse = false) {
  const value = n => inverse ? 1 / n : n
  const format = inverse ? bitcoin : grams
  const unit = inverse ? "BTC / g zlata" : "g zlata / BTC"
  const seriesName = inverse ? "Zlato / BTC" : "BTC / zlato"
  const compact = window.innerWidth < 700
  const endH = 12
  const firstH = points[0].h
  const model = dailyModelSeries(points, endH)
  const traces = [{
    x: model.map(p => p.h), y: model.map(p => value(modelPrice(p.h, fit))),
    customdata: model.map(p => [dateLabel(p.date), format(value(modelPrice(p.h, fit))), p.projected ? " · procjena datuma" : ""]),
    type: "scatter", mode: "lines", name: "Zakon potencije",
    line: { color: "#087f23", width: 2.3, dash: "solid" },
    hovertemplate: `%{customdata[0]}%{customdata[2]}<br>%{customdata[1]} ${unit}<extra>Zakon potencije</extra>`,
  }, {
    x: points.map(p => p.h), y: points.map(p => value(p.grams)),
    customdata: points.map(p => [dateLabel(p.date), format(value(p.grams)), number(p.btcEur), number(p.goldEurPerGram), dateLabel(p.fxDate), dateLabel(p.goldDate), p.goldDate < p.date ? " · posljednja dostupna cijena" : ""]),
    type: "scatter", mode: "lines", name: seriesName, line: { color: "#0677f9", width: 1.6 },
    hovertemplate: `%{customdata[0]}<br><b>%{customdata[1]} ${unit}</b><br>BTC: %{customdata[2]} EUR<br>Zlato: %{customdata[3]} EUR/g<br>Cijena zlata od %{customdata[5]}%{customdata[6]}<br>Tečaj ESB-a: %{customdata[4]}<extra>${seriesName}</extra>`,
  }]
  const shapes = [], annotations = []
  for (let h = 1; h <= Math.floor(endH); h++) {
    shapes.push({ type: "line", x0: h, x1: h, y0: 0, y1: 1, xref: "x", yref: "paper", layer: "below", line: { color: "#9aa6b2", width: 1, dash: "dash" } })
    if (!compact || endH < 7 || h % 2 === 0) annotations.push({ x: h, y: 1, xref: "x", yref: "paper", text: `H${h}`, showarrow: false, yshift: 14, font: { size: 11, color: "#526479" } })
  }
  const years = [...dataset.yearMarks]
  for (let year = Number(last.date.slice(0, 4)) + 1; year <= 2060; year++) {
    const h = last.h + (Date.UTC(year, 0, 1) - Date.parse(last.date)) / (210_000 * 600_000)
    if (h > endH) break
    years.push([year, h])
  }
  const yearStep = compact ? (endH > 7 ? 10 : endH > 5 ? 5 : 4) : endH > 7 ? 5 : 2
  const ticks = years.filter(([year, h]) => h >= firstH && h <= endH && year % yearStep === 0)
  const values = [...points.map(p => value(p.grams)), value(modelPrice(firstH, fit)), value(modelPrice(endH, fit))]
  const maxPrice = Math.max(...values) * 1.09
  const minPrice = Math.min(...values) * .75
  const logTicks = []
  for (let exp = Math.floor(Math.log10(minPrice)); exp <= Math.ceil(Math.log10(maxPrice)); exp++) logTicks.push(10 ** exp)
  if (!initialRanges.has(target)) initialRanges.set(target, {
    x: [firstH - .035, endH], y: [Math.log10(minPrice), Math.log10(maxPrice)],
  })
  const ranges = initialRanges.get(target)
  const layout = {
    autosize: true, showlegend: false, paper_bgcolor: "#fff", plot_bgcolor: "#fff", uirevision: "bitcoin-gold",
    font: { family: "Arial, Helvetica, sans-serif", color: "#102033", size: compact ? 10 : 12 },
    margin: { l: compact ? 65 : 92, r: compact ? 10 : 24, t: 40, b: 55 },
    hovermode: "closest", dragmode: "pan", separators: ",.",
    hoverlabel: { bgcolor: "#fff", bordercolor: "#bbc6cf", font: { color: "#102033", size: 12 } },
    xaxis: { range: [...ranges.x], tickmode: "array", tickvals: ticks.map(p => p[1]), ticktext: ticks.map(p => String(p[0])), title: { text: "Godina · razdoblja prepolavljivanja emisije (H)", font: { size: compact ? 10 : 12 }, standoff: 16 }, showgrid: false, zeroline: false },
    yaxis: { type: "log", range: [...ranges.y], tickmode: "array", tickvals: logTicks, ticktext: logTicks.map(format), title: { text: unit, font: { size: compact ? 10 : 12 }, standoff: compact ? 5 : 14 }, gridcolor: "#e3e8ed", zeroline: false },
    shapes, annotations,
  }
  return Plotly.react(target, traces, layout, {
    responsive: true, displayModeBar: true, displaylogo: false,
    scrollZoom: true, doubleClick: "reset", showTips: false,
    modeBarButtonsToRemove: ["select2d", "lasso2d", "toggleSpikelines", "hoverClosestCartesian", "hoverCompareCartesian"],
  }).then(() => {
    readyPlots.add(target)
    chartResizeObserver.observe(target)
  })
}

async function render() {
  await renderChart(plot, inverseView)
  if (inversePlot) await renderChart(inversePlot, true)
}

async function applyDataset(incoming) {
    const validated = validatePoints(incoming.points)
    if (!Array.isArray(incoming.yearMarks) || incoming.yearMarks.some(mark => !Array.isArray(mark) || mark.length !== 2 || !mark.every(Number.isFinite)) ||
      validated.some(point => ![point.grams, point.btcEur, point.goldEurPerGram, point.usdPerEur].every(n => Number.isFinite(n) && n > 0) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(point.fxDate) || point.fxDate > point.date ||
        !/^\d{4}-\d{2}-\d{2}$/.test(point.goldDate) || point.goldDate > point.date ||
        !Number.isFinite(Date.parse(point.goldDate)) || Date.parse(point.date) - Date.parse(point.goldDate) > 7 * 86_400_000))
      throw new Error("Podaci o cijenama i tečajevima nisu potpuni.")
    // A failed refresh must never replace a newer complete series.
    if (last && validated.at(-1).date < last.date) throw new Error("Izvor je vratio starije podatke.")
    const changed = !points || JSON.stringify(validated) !== JSON.stringify(points)
    dataset = incoming
    points = validated
    fit = fitPowerLaw(points, "grams")
    last = points.at(-1)
    const currentModel = modelPrice(last.h, fit)
    const difference = (last.grams / currentModel - 1) * 100
    document.querySelector("#summary").innerHTML = `<span>1 BTC = <strong>${grams(last.grams)} g zlata</strong></span><span>Model: <strong>${grams(currentModel)} g</strong></span><span>Odstupanje: <strong>${difference > 0 ? "+" : ""}${number(difference, 1)} %</strong></span><span>${dateLabel(last.date)}</span>`
    document.querySelector("#sample").textContent = `${dateLabel(points[0].date)} – ${dateLabel(last.date)} · ${number(points.length, 0)} dnevnih vrijednosti · podaci do ${dateLabel(last.date)}`
    const formula = document.querySelector("#formula")
    if (formula) formula.textContent = `Izračunati model: cijena (g/BTC) = ${number(10 ** fit.intercept, 6)} × H^${number(fit.slope, 6)}. R² = ${number(fit.rSquared, 4)} u logaritamskom prostoru. Koeficijenti su nanovo izračunati iz BTC/zlato podataka.`
    const inverseDifference = (currentModel / last.grams - 1) * 100
    const inverseSummary = `1 g zlata = ${bitcoin(1 / last.grams)} BTC · model: ${bitcoin(1 / currentModel)} BTC · ${inverseDifference > 0 ? "+" : ""}${number(inverseDifference, 1)} % ${inverseDifference >= 0 ? "iznad" : "ispod"} modela · ${dateLabel(last.date)}`
    document.querySelector("#inverse-summary").textContent = inverseSummary
    if (standalone) {
      document.title = inverseView ? "Zlato u Bitcoinu · graf" : "Bitcoin u zlatu · graf"
      document.querySelector("h1").textContent = inverseView ? "Zlato u Bitcoinu" : "Bitcoin u zlatu"
      plot.setAttribute("aria-label", inverseView ? "Vrijednost grama zlata u bitcoinima i obrnuti model dugoročnog trenda" : "Cijena Bitcoina u gramima zlata i model dugoročnog trenda")
      document.querySelector("#chart-series-label").textContent = inverseView ? "Zlato / BTC" : "BTC / zlato"
      if (inverseView) document.querySelector("#summary").textContent = inverseSummary
    }
    if (changed) await render()
    status.hidden = true
}

function showRefreshStatus(unavailable = false) {
  const update = dataset?.update
  if (unavailable || !update || update.status !== "fresh") {
    refreshStatus.textContent = `Automatska provjera trenutačno nije dostupna · prikaz posljednjih dostupnih podataka${last ? ` do ${dateLabel(last.date)}` : ""} · nova provjera slijedi automatski.`
    return
  }
  const timestamp = new Date(update.checkedAt)
  const timeZone = "Europe/Zagreb"
  const day = timestamp.toLocaleDateString("hr-HR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone }).replace(/\s/g, "")
  const clock = timestamp.toLocaleTimeString("hr-HR", { hour: "2-digit", minute: "2-digit", timeZone })
  const checked = `${day} ${clock}`
  refreshStatus.textContent = `Automatsko osvježavanje dnevnih podataka · provjera izvora do jednom u 6 sati · posljednja provjera ${checked}.`
}

function showLoadError(error) {
    status.replaceChildren()
    const message = document.createElement("span")
    message.textContent = `Graf se nije mogao učitati. ${error.message}`
    const retry = document.createElement("button")
    retry.textContent = "Pokušaj ponovno"
    retry.addEventListener("click", () => location.reload())
    status.append(message, retry)
    document.querySelector("#summary").textContent = "Podaci trenutno nisu dostupni."
    document.querySelector("#sample").textContent = ""
    document.querySelector("#inverse-summary").textContent = "Obrnuti graf nije dostupan dok se podaci ne učitaju."
    status.hidden = false
}

async function refreshData() {
  if (refreshing) return
  refreshing = true
  lastAttempt = Date.now()
  try {
    const response = await fetch("/api/bitcoin-gold", { cache: "no-store", signal: AbortSignal.timeout(25000) })
    if (!response.ok) throw new Error(`Podaci nisu dostupni (HTTP ${response.status}).`)
    await applyDataset(await response.json())
    showRefreshStatus()
  } catch (error) {
    if (!dataset) showLoadError(error)
    showRefreshStatus(true)
  } finally {
    refreshing = false
  }
}

async function init() {
  if (!Plotly) {
    showLoadError(new Error("Biblioteka grafa nije učitana."))
    return
  }
  refreshStatus.textContent = "Provjeravam nove dnevne podatke…"
  try {
    const response = await fetch("./btc-gold.json")
    if (response.ok) await applyDataset(await response.json())
  } catch { /* The API can still load when the bundled backup is unavailable. */ }
  await refreshData()
  setInterval(() => { if (!document.hidden) void refreshData() }, REFRESH_INTERVAL)
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastAttempt >= REFRESH_INTERVAL) void refreshData()
  })
}
let resizeTimer
window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (fit) void render() }, 120) })
void init()
