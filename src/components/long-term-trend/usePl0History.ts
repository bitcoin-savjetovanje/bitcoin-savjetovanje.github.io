import { useEffect, useMemo, useState } from "react"
import { summarizePl0History, type DailyClose } from "@/lib/pl0History"
import {
  hForBlock,
  type BitcoinWaveDataset,
  type BitcoinWaveDateMapper,
} from "@/lib/bitcoinWaveCalculator"
import type { BitcoinSnapshot } from "@/lib/bitcoinSnapshot"

function useDailyCloses() {
  const [closes, setCloses] = useState<DailyClose[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const stop = new AbortController()
    let timer: number
    let refreshing = false

    async function refresh() {
      if (refreshing || document.visibilityState === "hidden") return
      refreshing = true
      window.clearTimeout(timer)
      let delay = 15 * 60_000

      try {
        const response = await fetch("/api/bitcoin-price-history", {
          cache: "no-store",
          signal: AbortSignal.any([stop.signal, AbortSignal.timeout(10_000)]),
        })
        if (!response.ok) throw new Error("Dnevne cijene nisu dostupne.")
        const history = await response.json()
        if (!Array.isArray(history.points) || !history.points.length) {
          throw new Error("Nema dnevnih cijena.")
        }
        if (!stop.signal.aborted) {
          setCloses(history.points)
          setFailed(false)
        }
      } catch {
        if (!stop.signal.aborted) setFailed(true)
        delay = 30_000
      } finally {
        refreshing = false
        if (!stop.signal.aborted) timer = window.setTimeout(refresh, delay)
      }
    }

    void refresh()
    document.addEventListener("visibilitychange", refresh)
    return () => {
      stop.abort()
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [])

  return { closes, failed }
}

export function usePl0History({
  dataset,
  mapper,
  snapshot,
}: {
  dataset: BitcoinWaveDataset | null
  mapper: BitcoinWaveDateMapper | null
  snapshot: BitcoinSnapshot | null
}) {
  const { closes, failed } = useDailyCloses()
  const price = snapshot?.price.value?.usd
  const height = snapshot?.chain.value?.height
  const snapshotDay = snapshot?.generatedAt.slice(0, 10)
  const priceDay = snapshot?.price.asOf?.slice(0, 10)
  const chainDay = snapshot?.chain.asOf?.slice(0, 10)
  const liveDay =
    priceDay === snapshotDay && chainDay === snapshotDay
      ? snapshotDay
      : undefined
  const history = useMemo(() => {
    if (!dataset || !mapper || !closes) return null
    const live =
      liveDay && price && height !== undefined
        ? { day: liveDay, h: hForBlock(height), usd: price }
        : null
    return summarizePl0History(dataset, mapper, closes, live)
  }, [dataset, mapper, closes, liveDay, price, height])

  return { history, failed }
}
