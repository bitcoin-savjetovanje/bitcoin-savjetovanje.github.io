import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import {
  ECB_SOURCE, GOLD_REFRESH_SECONDS, GOLD_RETRY_SECONDS, extendGoldDataset,
  lastCompleteDay, loadGoldDataset, parseBitcoinRows, parseEcbRates,
  parseGoldDays, readGoldText, refreshGoldDataset, validateGoldDataset,
  type GoldCache, type GoldDataset,
} from "../../functions/_shared/bitcoinGoldServer.ts"

const fixture = (name: string) => readFileSync(new URL(`./fixtures/bitcoin-gold/${name}`, import.meta.url), "utf8")
const base: GoldDataset = JSON.parse(readFileSync(new URL("../../public/dugorocni-trend/zlato/btc-gold.json", import.meta.url), "utf8"))
const bitcoin = parseBitcoinRows(JSON.parse(fixture("coinmetrics.json")))
const gold = parseGoldDays(JSON.parse(fixture("wgc-2026.json")))
const fx = parseEcbRates(fixture("ecb.xml"))
const now = Date.parse("2026-10-08T10:00:00Z")
const mockFetch = async (input: RequestInfo | URL) => {
  const url = String(input)
  if (url.startsWith("https://community-api.coinmetrics.io/")) return new Response(fixture("coinmetrics.json"))
  if (url.startsWith("https://fsapi.gold.org/")) {
    assert.ok(url.endsWith("1767225600000,1798761599999"), "Gold must request the full calendar year")
    return new Response(fixture("wgc-2026.json"))
  }
  assert.equal(url, ECB_SOURCE)
  return new Response(fixture("ecb.xml"))
}

test("recorded sources add every Bitcoin calendar day with exact blocks and dated gold references", async () => {
  const before = JSON.stringify(base)
  const result = await refreshGoldDataset(base, mockFetch, now)
  assert.equal(JSON.stringify(base), before)
  assert.deepEqual(result.points.slice(0, base.points.length), base.points)
  assert.deepEqual(result.points.slice(base.points.length).map(p => p.date), ["2026-10-02", "2026-10-03", "2026-10-04", "2026-10-05", "2026-10-06", "2026-10-07"])
  const friday = result.points[base.points.length]
  for (const p of result.points.slice(base.points.length + 1, base.points.length + 3)) {
    assert.equal(p.goldDate, "2026-10-02")
    assert.equal(p.goldUsd, friday.goldUsd)
    assert.equal(p.btcUsd, bitcoin.find(row => row.date === p.date)!.usd)
    assert.notEqual(p.grams, friday.grams, "Weekend Bitcoin moves must remain visible")
  }
  const last = result.points.at(-1)!
  assert.equal(Math.round(last.h * 210_000), 969_510 + 141 + 134 + 143 + 177 + 155 + 154)
  assert.equal(last.goldUsd, 4095.4)
  assert.equal(last.goldDate, "2026-10-07")
  assert.equal(last.btcUsd, 83273.7243755582)
  assert.equal(last.usdPerEur, 1.1177)
  assert.ok(Math.abs(last.grams - 632.4418504089391) < 1e-9)
  assert.ok(Math.abs(last.btcEur / last.goldEurPerGram - last.grams) < 1e-9)
  assert.equal(result.update?.dataThrough, "2026-10-07")
  assert.equal(result.update?.status, "fresh")
})

test("UTC cutoff excludes unfinished days and uses only a preceding ECB publication", () => {
  assert.equal(lastCompleteDay(Date.parse("2026-10-08T00:00:00Z")), "2026-10-07")
  const cutoff = Date.parse("2026-10-06T00:00:00Z")
  const result = extendGoldDataset(base, bitcoin, gold, new Map([["2026-10-02", 1.2], ["2026-10-06", 9]]), cutoff)
  assert.equal(result.points.at(-1)?.date, "2026-10-05")
  assert.equal(result.points.at(-1)?.fxDate, "2026-10-02")
  assert.equal(result.points.at(-1)?.usdPerEur, 1.2)
})

test("gaps, duplicated anchors and intraday gold responses cannot silently distort the regression", () => {
  assert.throws(() => extendGoldDataset(base, bitcoin.filter(p => p.date !== "2026-10-03"), gold, fx, now), /Incomplete Bitcoin/)
  assert.throws(() => extendGoldDataset(base, [{ ...bitcoin[0], date: "2026-10-01" }, ...bitcoin], gold, fx, now), /Incomplete Bitcoin/)
  assert.throws(() => parseGoldDays({ chartData: { USD: [[Date.parse("2026-10-02T00:15:00Z"), 4000]] } }), /not a daily/)
  assert.throws(() => parseBitcoinRows({ data: [{ asset: "btc", time: "2026-10-02T00:00:00Z", BlkCnt: null, PriceUSD: "1" }] }), /Missing block/)
  assert.throws(() => parseEcbRates("<html>Not XML data</html>"), /Missing ECB/)
})

test("new January year marks include blocks even without gold observations", () => {
  const small = structuredClone(base)
  small.points = base.points.slice(-3).map((p, i) => ({ ...p, date: ["2026-12-29", "2026-12-30", "2026-12-31"][i], goldDate: "2026-12-28", fxDate: "2026-12-28" }))
  const result = extendGoldDataset(small, [{ date: "2027-01-01", blocks: 144, usd: 80_000 }, { date: "2027-01-02", blocks: 150, usd: 81_000 }], new Map([["2027-01-02", 4000]]), new Map([["2026-12-31", 1.2]]), Date.parse("2027-01-03T12:00:00Z"))
  assert.equal(result.yearMarks.at(-1)?.[0], 2027)
  assert.equal(Math.round(result.yearMarks.at(-1)![1] * 210_000), 969_510 + 144)
  assert.equal(Math.round(result.points.at(-1)!.h * 210_000), 969_510 + 144 + 150)
  assert.equal(result.points.at(-1)?.fxDate, "2026-12-31")
  assert.equal(result.points.at(-2)?.date, "2027-01-01")
  assert.equal(result.points.at(-2)?.goldDate, "2026-12-28")
})

test("weekend refresh adds a dated value using the last published gold quote", () => {
  const friday = extendGoldDataset(base, bitcoin.slice(0, 1), gold, fx, Date.parse("2026-10-03T10:00:00Z"))
  const saturday = extendGoldDataset(friday, bitcoin.slice(1, 2), gold, fx, Date.parse("2026-10-04T10:00:00Z"))
  assert.equal(saturday.points.length, friday.points.length + 1)
  assert.equal(saturday.update?.status, "fresh")
  assert.equal(saturday.update?.dataThrough, "2026-10-03")
  assert.equal(saturday.update?.sourcesThrough.bitcoin, "2026-10-03")
  assert.equal(saturday.points.at(-1)?.goldDate, "2026-10-02")
})

test("gold carry never looks ahead and seeds from the anchor's quote date", () => {
  const result = extendGoldDataset(base, bitcoin.slice(0, 3), new Map([["2026-10-05", 9000]]), fx, Date.parse("2026-10-05T10:00:00Z"))
  for (const p of result.points.slice(base.points.length)) {
    assert.equal(p.goldDate, base.points.at(-1)!.goldDate)
    assert.equal(p.goldUsd, base.points.at(-1)!.goldUsd)
  }
  const next = extendGoldDataset(result, bitcoin.slice(3, 4), new Map(), fx, Date.parse("2026-10-06T10:00:00Z"))
  assert.equal(next.points.at(-1)?.goldDate, "2026-10-01")
})

test("missing Bitcoin prices and gold quotes older than seven days fail instead of creating gaps", () => {
  assert.throws(() => extendGoldDataset(base, [{ ...bitcoin[0], usd: null }], gold, fx, now), /Missing Bitcoin daily price/)
  const far = bitcoin.concat([{ date: "2026-10-08", blocks: 140, usd: 83000 }, { date: "2026-10-09", blocks: 140, usd: 83000 }])
  assert.throws(() => extendGoldDataset(base, far, new Map(), new Map([["2026-10-09", 1.2], ...fx]), Date.parse("2026-10-10T12:00:00Z")), /Missing recent gold reference/)
})

test("daily snapshots reject sparse dates from 2010-07-19 onward, future gold references and old cache schemas", () => {
  const sparse = structuredClone(base)
  const continuousIndex = sparse.points.findIndex(p => p.date === "2010-07-20")
  assert.ok(continuousIndex > 0)
  sparse.points.splice(continuousIndex, 1)
  assert.throws(() => validateGoldDataset(sparse), /Invalid daily/)
  const future = structuredClone(base)
  future.points[0].goldDate = future.points[1].date
  assert.throws(() => validateGoldDataset(future), /Invalid daily/)
  assert.throws(() => validateGoldDataset({ ...base, version: 3 }), /Invalid daily snapshot/)
})

test("unsafe pagination is rejected without following a foreign URL", async () => {
  const requested: string[] = []
  await assert.rejects(refreshGoldDataset(base, async input => {
    const url = String(input); requested.push(url)
    if (url.startsWith("https://community-api.coinmetrics.io/")) return Response.json({ data: [], next_page_url: "https://example.com/private" })
    return mockFetch(input)
  }, now), /Invalid Bitcoin pagination/)
  assert.ok(!requested.some(url => url.startsWith("https://example.com/")))
})

function memoryCache(): GoldCache {
  const values = new Map<string, Response>()
  return { match: async key => values.get(key.url)?.clone(), put: async (key, value) => { values.set(key.url, value.clone()) } }
}

test("fresh cache avoids the network; failed refresh retains last good observations and retries after 15 minutes", async () => {
  const cache = memoryCache(), tasks: Promise<void>[] = [], key = new Request("https://test.example/cache")
  let requests = 0
  const fetcher = async (input: RequestInfo | URL) => { requests++; return mockFetch(input) }
  const options = { loadBase: async () => base, fetcher, nowMs: now, cache, cacheKey: key, schedule: (p: Promise<void>) => { tasks.push(p) } }
  const fresh = await loadGoldDataset(options); await Promise.all(tasks)
  const cached = await loadGoldDataset({ ...options, nowMs: now + 1000 })
  assert.deepEqual(cached, fresh)
  assert.equal(requests, 3)
  const stale = await loadGoldDataset({ ...options, nowMs: now + (GOLD_REFRESH_SECONDS + 1) * 1000, fetcher: async () => { throw new Error("secret upstream detail") } })
  await Promise.all(tasks)
  assert.equal(stale.update?.status, "stale")
  assert.deepEqual(stale.points, fresh.points)
  assert.equal(stale.update?.lastSuccessAt, fresh.update?.checkedAt)
  assert.equal(stale.update?.refreshAfterSeconds, GOLD_RETRY_SECONDS)
  assert.ok(!JSON.stringify(stale.update).includes("secret"))
})

test("cold source failure returns the validated static fallback, but never a fabricated series", async () => {
  const options = { loadBase: async () => base, fetcher: async () => { throw new Error("down") }, nowMs: now, cache: null, cacheKey: new Request("https://test.example/cache"), schedule: () => {} }
  const result = await loadGoldDataset(options)
  assert.equal(result.update?.status, "fallback")
  assert.equal(result.update?.lastSuccessAt, null)
  assert.deepEqual(result.points, base.points)
  await assert.rejects(loadGoldDataset({ ...options, loadBase: async () => { throw new Error("no archive") } }), /unavailable/)
})

test("malformed units and missing recent FX do not enter the fitted sample", () => {
  const invalid = structuredClone(base)
  invalid.points[0].grams *= 10
  assert.throws(() => validateGoldDataset(invalid), /Inconsistent units/)
  const far = bitcoin.concat([{ date: "2026-10-08", blocks: 140, usd: 83000 }, { date: "2026-10-09", blocks: 140, usd: 83000 }])
  assert.throws(() => extendGoldDataset(base, far, new Map([["2026-10-09", 4100]]), new Map(), Date.parse("2026-10-10T12:00:00Z")), /Missing recent ECB/)
})

test("body limit applies without trusting an upstream Content-Length", async () => {
  await assert.rejects(readGoldText(new Response("too long"), 4), /too large/)
  assert.equal(await readGoldText(new Response("valid"), 8), "valid")
})
