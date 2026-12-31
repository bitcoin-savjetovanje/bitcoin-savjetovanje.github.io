import { loadGoldDataset, readGoldText, validateGoldDataset, type GoldCache } from "../_shared/bitcoinGoldServer.ts"

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } }
function edgeCache(): GoldCache | null {
  try { return caches.default } catch { return null }
}

export const onRequestGet: PagesFunction<Env> = async context => {
  const assetUrl = new URL("/dugorocni-trend/zlato/btc-gold.json", context.request.url)
  const cacheUrl = new URL("/__bitcoin-gold-cache/v3-daily-2009", context.request.url)
  try {
    const dataset = await loadGoldDataset({
      loadBase: async () => validateGoldDataset(JSON.parse(await readGoldText(await context.env.ASSETS.fetch(new Request(assetUrl))))),
      fetcher: fetch, nowMs: Date.now(), cache: edgeCache(), cacheKey: new Request(cacheUrl),
      schedule: task => context.waitUntil(task),
      onRefreshError: error => console.warn(JSON.stringify({ event: "bitcoin_gold_refresh_failed", message: error instanceof Error ? error.message : "Source unavailable" })),
    })
    return Response.json(dataset, { headers: {
      "Cache-Control": "no-store",
      "X-Bitcoin-Gold-State": dataset.update!.status,
      "X-Bitcoin-Gold-Data-Through": dataset.update!.dataThrough,
    } })
  } catch {
    return Response.json({ error: { code: "bitcoin-gold-unavailable", message: "Podaci za graf trenutačno nisu dostupni." } }, {
      status: 503, headers: { "Cache-Control": "no-store" },
    })
  }
}
