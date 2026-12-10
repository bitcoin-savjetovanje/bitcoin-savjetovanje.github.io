import {
  COINBASE_SOURCES,
  KRAKEN_SOURCES,
  PRICE_HISTORY_CACHE_POLICY,
  fetchJsonWithTimeout,
  loadCachedFallbackResource,
  normalizeCoinbasePriceHistoryPayload,
  normalizeKrakenPriceHistoryPayload,
  type BitcoinPriceHistory,
  type SerializedSnapshotResourceError,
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
  const signal = context.request.signal
  const history = await loadCachedFallbackResource<BitcoinPriceHistory>({
    cache: defaultCache(),
    cacheKey: cacheKey(context.request),
    providers: [
      {
        id: "coinbase",
        sources: [COINBASE_SOURCES.dailyCandles],
        fetchValue: () =>
          fetchJsonWithTimeout(COINBASE_SOURCES.dailyCandles, {
            maximumBytes: 2_000_000,
            signal,
          }),
        normalize: normalizeCoinbasePriceHistoryPayload,
      },
      {
        id: "kraken",
        sources: [KRAKEN_SOURCES.dailyOhlc],
        fetchValue: () =>
          fetchJsonWithTimeout(KRAKEN_SOURCES.dailyOhlc, {
            maximumBytes: 2_000_000,
            signal,
          }),
        normalize: normalizeKrakenPriceHistoryPayload,
      },
    ],
    ...PRICE_HISTORY_CACHE_POLICY,
    nowMs: Date.now(),
    schedule: (promise) => context.waitUntil(promise),
    signal,
    onProviderError: (error: SerializedSnapshotResourceError) => {
      console.warn(
        JSON.stringify({
          event: "bitcoin_price_history_fallback_error",
          ...error,
        })
      )
    },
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
