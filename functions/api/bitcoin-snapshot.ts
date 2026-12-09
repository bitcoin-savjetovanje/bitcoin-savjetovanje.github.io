import {
  ALTERNATIVE_ME_SOURCES,
  BLOCKCHAIN_INFO_SOURCES,
  BLOCKSTREAM_SOURCES,
  COINBASE_SOURCES,
  KRAKEN_SOURCES,
  MEMPOOL_SOURCES,
  SNAPSHOT_CACHE_POLICY,
  buildBitcoinSnapshot,
  fetchJsonWithTimeout,
  loadCachedFallbackResource,
  loadCachedResource,
  normalizeBlockchainInfoLatestBlockPayload,
  normalizeChainPayload,
  normalizeCoinbaseSpotPricePayload,
  normalizeDifficultyPayload,
  normalizeFeesPayload,
  normalizeKrakenPricePayload,
  normalizeMiningHistoryPayload,
  normalizePricePayload,
  normalizeSentimentPayload,
  snapshotResourceErrors,
  type SerializedSnapshotResourceError,
  type SnapshotCache,
} from "../_shared/bitcoinSnapshotServer.ts"

const CACHE_VERSION = "v2"

function cacheKey(request: Request, group: string) {
  const url = new URL(request.url)
  url.pathname = `/__bitcoin-snapshot-cache/${CACHE_VERSION}/${group}`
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

function snapshotState(statuses: string[]) {
  if (statuses.every((status) => status === "unavailable")) {
    return "unavailable"
  }
  if (statuses.some((status) => status !== "live")) return "partial"
  return "live"
}

export const onRequestGet: PagesFunction = async (context) => {
  const nowMs = Date.now()
  const cache = defaultCache()
  const schedule = (promise: Promise<void>) => context.waitUntil(promise)
  const signal = context.request.signal
  const logFallbackError = (error: SerializedSnapshotResourceError) => {
    console.warn(
      JSON.stringify({ event: "bitcoin_snapshot_fallback_error", ...error })
    )
  }

  try {
    const [price, chain, fees, difficulty, miningHistory, sentiment] =
      await Promise.all([
        loadCachedFallbackResource({
          cache,
          cacheKey: cacheKey(context.request, "price"),
          providers: [
            {
              id: "mempool",
              sources: [MEMPOOL_SOURCES.price],
              fetchValue: () =>
                fetchJsonWithTimeout(MEMPOOL_SOURCES.price, {
                  signal,
                  timeoutMs: 3_500,
                }),
              normalize: normalizePricePayload,
            },
            {
              id: "kraken",
              sources: [KRAKEN_SOURCES.ticker],
              fetchValue: () =>
                fetchJsonWithTimeout(KRAKEN_SOURCES.ticker, {
                  signal,
                  timeoutMs: 3_000,
                }),
              normalize: normalizeKrakenPricePayload,
            },
            {
              id: "coinbase",
              sources: [COINBASE_SOURCES.spotEur, COINBASE_SOURCES.spotUsd],
              fetchValue: async () => {
                const [eur, usd] = await Promise.all([
                  fetchJsonWithTimeout(COINBASE_SOURCES.spotEur, {
                    signal,
                    timeoutMs: 2_500,
                  }),
                  fetchJsonWithTimeout(COINBASE_SOURCES.spotUsd, {
                    signal,
                    timeoutMs: 2_500,
                  }),
                ])
                return { eur, usd }
              },
              normalize: normalizeCoinbaseSpotPricePayload,
            },
          ],
          ...SNAPSHOT_CACHE_POLICY.fast,
          nowMs,
          schedule,
          signal,
          onProviderError: logFallbackError,
        }),
        loadCachedFallbackResource({
          cache,
          cacheKey: cacheKey(context.request, "chain"),
          providers: [
            {
              id: "mempool",
              sources: [MEMPOOL_SOURCES.blocks],
              fetchValue: () =>
                fetchJsonWithTimeout(MEMPOOL_SOURCES.blocks, {
                  maximumBytes: 1_500_000,
                  signal,
                  timeoutMs: 3_500,
                }),
              normalize: normalizeChainPayload,
            },
            {
              id: "blockstream",
              sources: [BLOCKSTREAM_SOURCES.blocks],
              fetchValue: () =>
                fetchJsonWithTimeout(BLOCKSTREAM_SOURCES.blocks, {
                  maximumBytes: 1_500_000,
                  signal,
                  timeoutMs: 3_000,
                }),
              normalize: (value) =>
                normalizeChainPayload(value, BLOCKSTREAM_SOURCES.blocks),
            },
            {
              id: "blockchain-info",
              sources: [BLOCKCHAIN_INFO_SOURCES.latestBlock],
              fetchValue: () =>
                fetchJsonWithTimeout(BLOCKCHAIN_INFO_SOURCES.latestBlock, {
                  maximumBytes: 1_500_000,
                  signal,
                  timeoutMs: 2_500,
                }),
              normalize: normalizeBlockchainInfoLatestBlockPayload,
            },
          ],
          ...SNAPSHOT_CACHE_POLICY.fast,
          nowMs,
          schedule,
          signal,
          onProviderError: logFallbackError,
        }),
        loadCachedResource({
          cache,
          cacheKey: cacheKey(context.request, "fees"),
          fetchValue: async () => {
            const [recommended, mempool] = await Promise.all([
              fetchJsonWithTimeout(MEMPOOL_SOURCES.recommendedFees, {
                signal,
                timeoutMs: 4_500,
              }),
              fetchJsonWithTimeout(MEMPOOL_SOURCES.mempool, {
                signal,
                timeoutMs: 4_500,
              }),
            ])
            return { recommended, mempool }
          },
          ...SNAPSHOT_CACHE_POLICY.fast,
          normalize: normalizeFeesPayload,
          nowMs,
          schedule,
          sources: [MEMPOOL_SOURCES.recommendedFees, MEMPOOL_SOURCES.mempool],
        }),
        loadCachedResource({
          cache,
          cacheKey: cacheKey(context.request, "difficulty"),
          fetchValue: () =>
            fetchJsonWithTimeout(MEMPOOL_SOURCES.difficulty, {
              signal,
              timeoutMs: 4_500,
            }),
          ...SNAPSHOT_CACHE_POLICY.difficulty,
          normalize: normalizeDifficultyPayload,
          nowMs,
          schedule,
          sources: [MEMPOOL_SOURCES.difficulty],
        }),
        loadCachedResource({
          cache,
          cacheKey: cacheKey(context.request, "mining-history"),
          fetchValue: () =>
            fetchJsonWithTimeout(MEMPOOL_SOURCES.miningHistory, {
              signal,
              timeoutMs: 4_500,
            }),
          ...SNAPSHOT_CACHE_POLICY.miningHistory,
          normalize: normalizeMiningHistoryPayload,
          nowMs,
          schedule,
          sources: [MEMPOOL_SOURCES.miningHistory],
        }),
        loadCachedResource({
          cache,
          cacheKey: cacheKey(context.request, "sentiment"),
          fetchValue: () =>
            fetchJsonWithTimeout(ALTERNATIVE_ME_SOURCES.api, { signal }),
          ...SNAPSHOT_CACHE_POLICY.sentiment,
          normalize: normalizeSentimentPayload,
          nowMs,
          schedule,
          sources: [ALTERNATIVE_ME_SOURCES.attribution],
        }),
      ])

    const parts = {
      generatedAt: new Date(nowMs).toISOString(),
      price,
      chain,
      fees,
      difficulty,
      miningHistory,
      sentiment,
    }
    const snapshot = buildBitcoinSnapshot(parts)
    const resourceErrors = snapshotResourceErrors(parts)
    for (const error of resourceErrors) {
      console.warn(
        JSON.stringify({ event: "bitcoin_snapshot_resource_error", ...error })
      )
    }

    const state = snapshotState([
      snapshot.price.status,
      snapshot.chain.status,
      snapshot.fees.status,
      snapshot.mining.status,
      snapshot.trend.status,
      snapshot.sentiment.status,
    ])

    return Response.json(snapshot, {
      headers: {
        "Cache-Control": "no-store",
        "X-Bitcoin-Snapshot-State": state,
      },
    })
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "bitcoin_snapshot_handler_error",
        message:
          error instanceof Error ? error.message : "Neočekivana pogreška.",
      })
    )

    return Response.json(
      {
        error: {
          code: "snapshot-failed",
          message: "Bitcoin podaci trenutačno nisu dostupni.",
        },
      },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    )
  }
}
