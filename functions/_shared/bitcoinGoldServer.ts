// One value per completed calendar day. Bitcoin prices and block counts are
// daily observations; gold uses the last published quote, with its date retained.
export const GOLD_DATASET_VERSION = 4
export const CONTINUOUS_DAILY_START = "2010-07-19"
export const GOLD_REFRESH_SECONDS = 6 * 60 * 60
export const GOLD_RETRY_SECONDS = 15 * 60
export const GOLD_CACHE_SECONDS = 30 * 24 * 60 * 60
const DAY = 86_400_000
const BLOCKS_PER_H = 210_000
const GRAMS_PER_OUNCE = 31.1034768
const COIN_METRICS = "https://community-api.coinmetrics.io/v4/timeseries/asset-metrics"
export const ECB_SOURCE = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist.xml"

export type GoldPoint = {
  date: string; h: number; btcUsd: number; goldUsd: number; goldDate: string; ounces: number
  grams: number; btcEur: number; goldEurPerGram: number; usdPerEur: number; fxDate: string
}
export type GoldUpdate = {
  status: "fresh" | "stale" | "fallback"
  checkedAt: string
  lastSuccessAt: string | null
  dataThrough: string
  requestedThrough: string
  sourcesThrough: { bitcoin: string | null; gold: string | null; fx: string | null }
  refreshAfterSeconds: number
  error?: string
}
export type GoldDataset = {
  version: number; capturedAt: string; points: GoldPoint[]; yearMarks: [number, number][]
  sources: Record<string, unknown>; update?: GoldUpdate
  [key: string]: unknown
}
type BitcoinRow = { date: string; blocks: number; usd: number | null }
type Fetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>
export type GoldCache = { match(key: Request): Promise<Response | undefined>; put(key: Request, value: Response): Promise<void> }
type CacheEnvelope = { dataset: GoldDataset; nextCheckAt: number }

function dateMs(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Invalid date")
  const time = Date.parse(`${date}T00:00:00Z`)
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== date) throw new Error("Invalid date")
  return time
}
function isoDate(ms: number) { return new Date(ms).toISOString().slice(0, 10) }
export function lastCompleteDay(nowMs: number) { return isoDate(Date.parse(isoDate(nowMs)) - DAY) }
function record(value: unknown): value is Record<string, unknown> { return value !== null && typeof value === "object" && !Array.isArray(value) }
function positive(value: unknown): value is number { return typeof value === "number" && Number.isFinite(value) && value > 0 }

export function validateGoldDataset(value: unknown): GoldDataset {
  if (!record(value) || value.version !== GOLD_DATASET_VERSION || !Array.isArray(value.points) || value.points.length < 3 || !Array.isArray(value.yearMarks)) throw new Error("Invalid daily snapshot")
  let previous = "", h = 0
  for (const p of value.points) {
    if (!record(p) || typeof p.date !== "string" || typeof p.fxDate !== "string" || typeof p.goldDate !== "string") throw new Error("Invalid observation")
    const day = dateMs(p.date), goldDay = dateMs(p.goldDate)
    dateMs(p.fxDate)
    if ((previous && p.date >= CONTINUOUS_DAILY_START && previous >= CONTINUOUS_DAILY_START && day !== dateMs(previous) + DAY) || goldDay > day || day - goldDay > 7 * DAY) throw new Error("Invalid daily gold reference")
    if (p.date <= previous || ![p.h, p.btcUsd, p.goldUsd, p.ounces, p.grams, p.btcEur, p.goldEurPerGram, p.usdPerEur].every(positive) || Number(p.h) <= h || p.fxDate > p.date) throw new Error("Invalid observation")
    const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(1e-10, Math.abs(b) * 1e-10)
    if (!near(Number(p.ounces), Number(p.btcUsd) / Number(p.goldUsd)) ||
      !near(Number(p.grams), Number(p.ounces) * GRAMS_PER_OUNCE) ||
      !near(Number(p.btcEur), Number(p.btcUsd) / Number(p.usdPerEur)) ||
      !near(Number(p.goldEurPerGram), Number(p.goldUsd) / Number(p.usdPerEur) / GRAMS_PER_OUNCE)) throw new Error("Inconsistent units")
    previous = p.date; h = Number(p.h)
  }
  let year = 0, markH = 0
  for (const mark of value.yearMarks) {
    if (!Array.isArray(mark) || !Number.isInteger(mark[0]) || mark[0] <= year || !positive(mark[1]) || mark[1] <= markH) throw new Error("Invalid year marks")
    year = mark[0]; markH = mark[1]
  }
  return value as GoldDataset
}

// Response bodies are bounded even when the upstream omits Content-Length.
export async function readGoldText(response: Response, maximumBytes = 4_000_000) {
  if (!response.ok || !response.body) throw new Error("Source unavailable")
  if (Number(response.headers.get("content-length")) > maximumBytes) throw new Error("Source too large")
  const reader = response.body.getReader(), decoder = new TextDecoder()
  let bytes = 0, text = ""
  try {
    for (;;) {
      const part = await reader.read()
      if (part.done) break
      bytes += part.value.byteLength
      if (bytes > maximumBytes) throw new Error("Source too large")
      text += decoder.decode(part.value, { stream: true })
    }
    return text + decoder.decode()
  } catch (error) { await reader.cancel().catch(() => {}); throw error }
}
async function sourceText(fetcher: Fetcher, url: string, maximumBytes = 4_000_000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12_000)
  try { return await readGoldText(await fetcher(url, { signal: controller.signal, headers: { Accept: "application/json, application/xml, text/xml" } }), maximumBytes) }
  catch (error) { throw new Error(`Source ${new URL(url).hostname}: ${error instanceof Error ? error.message : "unavailable"}`) }
  finally { clearTimeout(timer) }
}

export function parseBitcoinRows(payload: unknown): BitcoinRow[] {
  if (!record(payload) || !Array.isArray(payload.data)) throw new Error("Invalid Bitcoin response")
  return payload.data.map(row => {
    if (!record(row) || row.asset !== "btc" || typeof row.time !== "string" || !/^\d{4}-\d{2}-\d{2}T00:00:00(?:\.0+)?Z$/.test(row.time)) throw new Error("Invalid Bitcoin day")
    const date = row.time.slice(0, 10); dateMs(date)
    if (row.BlkCnt === null || row.BlkCnt === "" || row.BlkCnt === undefined) throw new Error("Missing block count")
    const blocks = Number(row.BlkCnt)
    if (!Number.isSafeInteger(blocks) || blocks < 0) throw new Error("Invalid block count")
    const usd = row.PriceUSD === null || row.PriceUSD === undefined ? null : Number(row.PriceUSD)
    if (usd !== null && !positive(usd)) throw new Error("Invalid Bitcoin price")
    return { date, blocks, usd }
  })
}

export function parseGoldDays(payload: unknown): Map<string, number> {
  if (!record(payload) || !record(payload.chartData) || !Array.isArray(payload.chartData.USD)) throw new Error("Invalid gold response")
  const days = new Map<string, number>()
  let previous = -Infinity
  for (const row of payload.chartData.USD) {
    if (!Array.isArray(row) || row.length !== 2 || !Number.isSafeInteger(row[0]) || row[0] % DAY !== 0 || row[0] <= previous) throw new Error("Gold response is not a daily series")
    previous = row[0]
    if (row[1] === null) continue
    if (!positive(row[1])) throw new Error("Invalid gold price")
    days.set(isoDate(row[0]), row[1])
  }
  return days
}

export function parseEcbRates(xml: string): Map<string, number> {
  const rates = new Map<string, number>()
  const days = xml.matchAll(/<(?:\w+:)?Cube\b[^>]*\btime=['"](\d{4}-\d{2}-\d{2})['"][^>]*>([\s\S]*?)<\/(?:\w+:)?Cube>/g)
  for (const [, date, body] of days) {
    dateMs(date)
    const usd = [...body.matchAll(/<(?:\w+:)?Cube\b[^>]*\bcurrency=['"]USD['"][^>]*>/g)][0]?.[0]
    if (!usd) continue
    const rate = Number(/\brate=['"]([^'"]+)['"]/.exec(usd)?.[1])
    if (!positive(rate) || rates.has(date)) throw new Error("Invalid ECB rate")
    rates.set(date, rate)
  }
  if (!rates.size) throw new Error("Missing ECB rates")
  return rates
}

export function extendGoldDataset(base: GoldDataset, bitcoin: BitcoinRow[], gold: Map<string, number>, fx: Map<string, number>, nowMs: number): GoldDataset {
  validateGoldDataset(base)
  const anchor = base.points.at(-1)!, through = lastCompleteDay(nowMs)
  let height = Math.round(anchor.h * BLOCKS_PER_H), previousMs = dateMs(anchor.date)
  if (Math.abs(anchor.h * BLOCKS_PER_H - height) > 1e-6) throw new Error("Invalid block anchor")
  const points = [...base.points], yearMarks = [...base.yearMarks]
  // Seed only the last known reference, then use the complete ECB history.
  const rates = new Map([[anchor.fxDate, anchor.usdPerEur], ...fx])
  const rateDays = [...rates.keys()].filter(d => d <= through).sort()
  const goldQuotes = new Map([[anchor.goldDate, anchor.goldUsd], ...gold])
  const goldDays = [...goldQuotes.keys()].filter(d => d <= through).sort()
  let rateIndex = -1, goldIndex = -1, bitcoinThrough: string | null = null
  for (const row of bitcoin) {
    if (row.date > through) continue
    const day = dateMs(row.date)
    if (day !== previousMs + DAY) throw new Error("Incomplete Bitcoin block history")
    previousMs = day; height += row.blocks; bitcoinThrough = row.date
    const h = height / BLOCKS_PER_H
    if (row.date.endsWith("-01-01")) yearMarks.push([Number(row.date.slice(0, 4)), h])
    if (!positive(row.usd)) throw new Error("Missing Bitcoin daily price")
    while (goldIndex + 1 < goldDays.length && goldDays[goldIndex + 1] <= row.date) goldIndex++
    const goldDate = goldDays[goldIndex], goldUsd = goldQuotes.get(goldDate)
    if (!goldDate || !positive(goldUsd) || day - dateMs(goldDate) > 7 * DAY) throw new Error("Missing recent gold reference")
    while (rateIndex + 1 < rateDays.length && rateDays[rateIndex + 1] <= row.date) rateIndex++
    const fxDate = rateDays[rateIndex], usdPerEur = rates.get(fxDate)
    if (!fxDate || !positive(usdPerEur) || day - dateMs(fxDate) > 7 * DAY) throw new Error("Missing recent ECB reference")
    const ounces = row.usd / goldUsd
    points.push({ date: row.date, h, btcUsd: row.usd, goldUsd, goldDate, ounces,
      grams: ounces * GRAMS_PER_OUNCE, btcEur: row.usd / usdPerEur,
      goldEurPerGram: goldUsd / usdPerEur / GRAMS_PER_OUNCE, usdPerEur, fxDate })
  }
  const latestGold = goldDays.at(-1) ?? null
  const latestFx = [...fx.keys()].filter(d => d <= through).sort().at(-1) ?? null
  const checkedAt = new Date(nowMs).toISOString()
  const result: GoldDataset = { ...base, points, yearMarks, update: {
    status: "fresh", checkedAt, lastSuccessAt: checkedAt,
    dataThrough: points.at(-1)!.date, requestedThrough: through,
    sourcesThrough: { bitcoin: bitcoinThrough ?? anchor.date, gold: latestGold ?? anchor.goldDate, fx: latestFx ?? anchor.fxDate },
    refreshAfterSeconds: GOLD_REFRESH_SECONDS,
  } }
  validateGoldDataset(result)
  return result
}

export async function refreshGoldDataset(base: GoldDataset, fetcher: Fetcher, nowMs: number) {
  validateGoldDataset(base)
  const anchor = base.points.at(-1)!, through = lastCompleteDay(nowMs)
  if (anchor.date >= through) return extendGoldDataset(base, [], new Map(), new Map(), nowMs)
  const start = isoDate(dateMs(anchor.date) + DAY)
  const coinUrl = new URL(COIN_METRICS)
  coinUrl.search = new URLSearchParams({ assets: "btc", metrics: "PriceUSD,BlkCnt", frequency: "1d", start_time: start, end_time: through, page_size: "10000" }).toString()
  const bitcoinPromise = (async () => {
    const rows: BitcoinRow[] = [], seen = new Set<string>()
    let url: string | null = coinUrl.toString()
    while (url) {
      const parsed = new URL(url)
      if (parsed.origin !== coinUrl.origin || parsed.pathname !== coinUrl.pathname || seen.has(url) || seen.size >= 5) throw new Error("Invalid Bitcoin pagination")
      seen.add(url)
      const payload: unknown = JSON.parse(await sourceText(fetcher, url))
      rows.push(...parseBitcoinRows(payload))
      const next = (payload as Record<string, unknown>).next_page_url
      if (next !== undefined && next !== null && typeof next !== "string") throw new Error("Invalid Bitcoin pagination")
      url = typeof next === "string" && next ? next : null
    }
    return rows
  })()
  const goldPromise = (async () => {
    const result = new Map<string, number>()
    const firstYear = Number(start.slice(0, 4)), lastYear = Number(through.slice(0, 4))
    if (lastYear - firstYear > 40) throw new Error("Snapshot requires archival renewal")
    // WGC changes resolution for short requests. Full calendar years preserve
    // the daily series used by the archived sample; never aggregate 15m quotes.
    for (let year = firstYear; year <= lastYear; year++) {
      const from = Date.UTC(year, 0, 1), to = Date.UTC(year + 1, 0, 1) - 1
      const url = `https://fsapi.gold.org/api/goldprice/v13/chart/price/usd/oz/${from},${to}`
      for (const [day, price] of parseGoldDays(JSON.parse(await sourceText(fetcher, url)))) {
        if (day <= through) result.set(day, price)
      }
    }
    return result
  })()
  // Full history keeps cold starts correct years after the archived anchor.
  const fxPromise = sourceText(fetcher, ECB_SOURCE, 16_000_000).then(parseEcbRates)
  const [bitcoin, gold, fx] = await Promise.all([bitcoinPromise, goldPromise, fxPromise])
  const dataset = extendGoldDataset(base, bitcoin, gold, fx, nowMs)
  dataset.sources = { ...base.sources, refresh: {
    bitcoin: coinUrl.toString(),
    gold: "https://fsapi.gold.org/api/goldprice/v13/chart/price/usd/oz/{yearStartUnixMs},{yearEndUnixMs}",
    goldYears: [Number(start.slice(0, 4)), Number(through.slice(0, 4))],
    exchangeRates: ECB_SOURCE,
    observationPolicy: "Every completed UTC calendar day uses its observed Bitcoin price and cumulative daily block count. Gold and ECB use the most recent published reference on or before that day (maximum age 7 days); goldDate and fxDate retain their publication dates. Full-calendar-year WGC requests preserve daily quote resolution. No future quotes or interpolated Bitcoin prices.",
  } }
  return dataset
}

export async function loadGoldDataset(options: {
  loadBase: () => Promise<GoldDataset>; fetcher: Fetcher; nowMs: number
  cache: GoldCache | null; cacheKey: Request; schedule: (task: Promise<void>) => void
  onRefreshError?: (error: unknown) => void
}): Promise<GoldDataset> {
  const { nowMs, cache, cacheKey } = options
  let cached: CacheEnvelope | null = null, base: GoldDataset | null = null
  try {
    const response = await cache?.match(cacheKey)
    if (response) {
      const parsed = JSON.parse(await readGoldText(response)) as CacheEnvelope
      validateGoldDataset(parsed.dataset)
      if (parsed.dataset.update && Number.isFinite(parsed.nextCheckAt)) cached = parsed
    }
  } catch { /* An invalid/missing edge cache must not prevent refreshing. */ }
  if (cached && cached.nextCheckAt > nowMs) return cached.dataset
  let dataset: GoldDataset
  try {
    base = validateGoldDataset(await options.loadBase())
    dataset = await refreshGoldDataset(base, options.fetcher, nowMs)
    if (cached && dataset.points.at(-1)!.date < cached.dataset.points.at(-1)!.date) throw new Error("Upstream history regressed")
  } catch (error) {
    options.onRefreshError?.(error)
    const fallback = cached?.dataset ?? base
    if (!fallback) throw new Error("Gold history unavailable")
    dataset = { ...fallback, update: {
      status: cached?.dataset.update?.lastSuccessAt ? "stale" : "fallback",
      checkedAt: new Date(nowMs).toISOString(), lastSuccessAt: fallback.update?.lastSuccessAt ?? null,
      dataThrough: fallback.points.at(-1)!.date, requestedThrough: lastCompleteDay(nowMs),
      sourcesThrough: fallback.update?.sourcesThrough ?? { bitcoin: null, gold: null, fx: null },
      refreshAfterSeconds: GOLD_RETRY_SECONDS,
      error: "Osvježavanje izvora trenutačno nije dostupno. Prikazani su posljednji dostupni podaci.",
    } }
  }
  if (cache) {
    const envelope: CacheEnvelope = { dataset, nextCheckAt: nowMs + dataset.update!.refreshAfterSeconds * 1000 }
    options.schedule(cache.put(cacheKey, new Response(JSON.stringify(envelope), {
      headers: { "Content-Type": "application/json", "Cache-Control": `public, max-age=${GOLD_CACHE_SECONDS}` },
    })).catch(() => {}))
  }
  return dataset
}
