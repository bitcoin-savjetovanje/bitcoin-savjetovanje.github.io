import {
  COINBASE_SOURCES,
  PRICE_HISTORY_CACHE_POLICY,
  fetchJsonWithTimeout,
  loadCachedResource,
  normalizeCoinbasePriceHistoryPayload,
  type SnapshotCache,
} from "../_shared/bitcoinSnapshotServer.ts"

const CACHE_VERSION = "v2"

function cacheKey(request: Request) {
  const url = new URL(request.url)
  url.pathname = `/__bitcoin-price-history-cache/${CACHE_VERSION}`
  url.search = ""
  return url.toString()
}

function defaultCache(): SnapshotCache | null {
  try {
    return caches.default
  } catch {
    return null
  }
}

export const onRequestGet: PagesFunction = async (context) => {
  const history = await loadCachedResource({
    cache: defaultCache(),
    cacheKey: cacheKey(context.request),
    fetchValue: () =>
      fetchJsonWithTimeout(COINBASE_SOURCES.dailyCandles, {
        maximumBytes: 2_000_000,
        signal: context.request.signal,
      }),
    ...PRICE_HISTORY_CACHE_POLICY,
    normalize: normalizeCoinbasePriceHistoryPayload,
    nowMs: Date.now(),
    schedule: (promise) => context.waitUntil(promise),
    sources: [COINBASE_SOURCES.dailyCandles],
  })

  if (!history.value) {
    console.error(
      JSON.stringify({
        event: "bitcoin_price_history_error",
        error: history.error,
      })
    )
    return Response.json(
      {
        error: {
          code: "price-history-unavailable",
          message: "Povijesne Bitcoin cijene trenutačno nisu dostupne.",
        },
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    )
  }

  return Response.json(
    {
      points: history.value.points,
      asOf: history.asOf,
      status: history.status,
      sources: history.sources,
    },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Bitcoin-Price-History-State": history.status,
      },
    }
  )
}
