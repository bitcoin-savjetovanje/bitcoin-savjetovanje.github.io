// Usage: node scripts/build-bitcoin-gold-data.mjs /path/to/source-directory
//   [--gold-archive /path/to/previous-btc-gold.json]
// Source directory: btc.json (Coin Metrics PriceUSD,BlkCnt from genesis,
// no pagination remaining) and gold-YYYY.json (WGC public USD/oz chart,
// one calendar year per request to preserve daily resolution). Alternatively,
// --gold-archive reuses the recorded WGC quote observations from an earlier
// snapshot. Bitcoin prices and block counts always come from actual daily data.
import { readFile, writeFile } from "node:fs/promises"
import { createHash } from "node:crypto"
import { basename } from "node:path"
import { evaluatePl0GoldModel, validatePoints, withGramEuroPrices } from "../public/dugorocni-trend/zlato/model.mjs"

const dir = process.argv[2]
if (!dir) throw new Error("Provide source directory.")
const options = process.argv.slice(3)
if (options.length && (options.length !== 2 || options[0] !== "--gold-archive"))
  throw new Error("Optional argument: --gold-archive /path/to/previous-btc-gold.json")
const goldArchivePath = options[1]
const startDate = "2010-07-19"
const endDate = "2026-10-01"
const DAY_MS = 86_400_000
const MAX_GOLD_AGE_DAYS = 7
const hashes = {}
async function read(name) {
  const raw = await readFile(`${dir}/${name}`)
  hashes[name] = createHash("sha256").update(raw).digest("hex")
  return JSON.parse(raw)
}
const btc = await read("btc.json")
if (btc.next_page_url || btc.data[0]?.time.slice(0, 10) !== "2009-01-03" ||
  btc.data.at(-1)?.time.slice(0, 10) < endDate)
  throw new Error("Block counts must start at genesis and include all pages.")
const gold = new Map()
let goldArchive
if (goldArchivePath) {
  const raw = await readFile(goldArchivePath)
  hashes[basename(goldArchivePath)] = createHash("sha256").update(raw).digest("hex")
  goldArchive = JSON.parse(raw)
  if (![2, 3].includes(goldArchive.version) || !Array.isArray(goldArchive.points))
    throw new Error("Expected an archived version 2 or 3 Bitcoin/gold snapshot.")
  for (const point of goldArchive.points) {
    // Version 2 kept only same-date quotes; version 3 records the quote date
    // explicitly, including when that quote is carried over a market closure.
    const date = goldArchive.version === 2 ? point.date : point.goldDate
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > point.date ||
      !(point.goldUsd > 0) || !Number.isFinite(point.goldUsd))
      throw new Error(`Invalid archived gold quote at ${point.date}`)
    if (gold.has(date) && gold.get(date) !== point.goldUsd)
      throw new Error(`Conflicting archived gold prices for ${date}`)
    if (date <= endDate) gold.set(date, point.goldUsd)
  }
} else {
  for (let year = 2010; year <= 2026; year++) {
    const data = await read(`gold-${year}.json`)
    const rows = data.chartData?.USD
    if (!Array.isArray(rows) || rows.length < (year === 2026 ? 150 : 240))
      throw new Error(`Gold data for ${year} is missing or not daily.`)
    for (const [timestamp, price] of rows) {
      const date = new Date(timestamp).toISOString().slice(0, 10)
      if (date <= endDate && Number.isFinite(price) && price > 0) gold.set(date, price)
    }
  }
}
const goldDates = [...gold.keys()].sort()
let goldIndex = -1
let height = 0
let previousDay = Date.parse("2009-01-02")
const points = []
const yearMarks = []
for (const row of btc.data) {
  const date = row.time.slice(0, 10)
  const timestamp = Date.parse(date)
  if (date > endDate) break
  if (timestamp - previousDay !== DAY_MS || row.BlkCnt === null ||
    !Number.isInteger(Number(row.BlkCnt)) || Number(row.BlkCnt) < 0)
    throw new Error(`Incomplete block history at ${date}`)
  previousDay = timestamp
  height += Number(row.BlkCnt)
  const h = height / 210_000
  if (date.endsWith("-01-01")) yearMarks.push([Number(date.slice(0, 4)), h])
  if (date < startDate) continue
  const btcUsd = Number(row.PriceUSD)
  if (!(btcUsd > 0) || !Number.isFinite(btcUsd))
    throw new Error(`Missing actual daily Bitcoin price at ${date}`)
  while (goldIndex + 1 < goldDates.length && goldDates[goldIndex + 1] <= date) goldIndex++
  const goldDate = goldDates[goldIndex]
  const goldUsd = gold.get(goldDate)
  if (!goldUsd || timestamp - Date.parse(goldDate) > MAX_GOLD_AGE_DAYS * DAY_MS)
    throw new Error(`No sufficiently recent gold quote at ${date}`)
  points.push({ date, h, btcUsd, goldUsd, goldDate, ounces: btcUsd / goldUsd })
}
const expectedDays = (Date.parse(endDate) - Date.parse(startDate)) / DAY_MS + 1
if (points.length !== expectedDays || points[0]?.date !== startDate || points.at(-1)?.date !== endDate ||
  points.some((point, index) => index && Date.parse(point.date) - Date.parse(points[index - 1].date) !== DAY_MS))
  throw new Error("The archived chart must contain every calendar day in the requested range.")
validatePoints(points)
const fx = JSON.parse(await readFile(new URL("../public/dugorocni-trend/zlato/eur-usd.json", import.meta.url)))
const displayPoints = withGramEuroPrices(points, fx.rates)
const output = {
  version: 3,
  capturedAt: new Date().toISOString(),
  sources: {
    bitcoin: "https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc&metrics=PriceUSD,BlkCnt&frequency=1d&start_time=2009-01-03&end_time=2026-10-01&page_size=10000",
    gold: "https://www.gold.org/goldhub/data/gold-prices",
    goldEndpoint: "https://fsapi.gold.org/api/goldprice/v13/chart/price/usd/oz/{startUnixMs},{endUnixMs}",
    ...(goldArchive && { goldArchive: {
      file: basename(goldArchivePath),
      capturedAt: goldArchive.capturedAt,
      source: goldArchive.sources.gold,
      originalSourceHashes: goldArchive.sources.sha256,
      method: "Actual WGC gold quote dates and prices reused from the archived snapshot; no new gold history request or interpolation.",
    } }),
    exchangeRates: fx.source,
    exchangeRateSnapshot: "./eur-usd.json",
    sha256: hashes,
  },
  method: "Every calendar day uses the actual Coin Metrics daily USD/BTC price and cumulative BlkCnt / 210000. Gold uses the latest published WGC USD/troy oz quote on or before that date, carried forward for at most 7 calendar days; goldDate records its observation date. No future gold quotes or interpolated Bitcoin prices. USD/BTC divided by USD/troy oz, multiplied by 31.1034768 g/oz. EUR prices use the latest available ECB rate on or before each date. Daily prices and FX are not simultaneous quotes. OLS log10(g/BTC) on log10(H), equal weight per calendar day, full sample.",
  yearMarks,
  displayUnits: { gold: "grams", currency: "EUR", gramsPerTroyOunce: 31.1034768 },
  points: displayPoints,
}
await writeFile("public/dugorocni-trend/zlato/btc-gold.json", JSON.stringify(output) + "\n")
console.log({ first: points[0], last: points.at(-1), evaluation: evaluatePl0GoldModel(displayPoints) })
