import { trendSectionWidth } from "@/components/long-term-trend/trendLayout"
import { formatDate } from "@/lib/formatDate"
import { useEffect, useMemo, useState, type CSSProperties } from "react"
import {
  Repeat2,
  Blocks,
  Calculator,
  CalendarDays,
  CalendarRange,
  ListChecks,
  RefreshCw,
  Timer,
  TrendingUp,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { TrendMark } from "@/components/long-term-trend/TrendMark"
import { TrendModelLesson } from "./TrendModelLesson"
import { ModelLineDetails } from "./ModelLineDetails"
import type { Pl0HistorySummary } from "@/lib/pl0History"
import { Pl0History } from "@/components/long-term-trend/Pl0History"
import { usePl0History } from "@/components/long-term-trend/usePl0History"
import { BandNarrowingCard } from "@/components/long-term-trend/BandNarrowingCard"
import { CurrentTrendInterpretation } from "@/components/long-term-trend/CurrentTrendInterpretation"
import {
  BLOCKS_PER_HALVING,
  GENESIS_DATE,
  MAX_BLOCK_HEIGHT,
  MAX_H_VALUE,
  addUtcCalendarYears,
  blockForH,
  blockReward,
  compoundAnnualGrowthRate,
  circulatingSupply,
  closestHistoricalPrice,
  createBitcoinWaveDateMapper,
  hClockTime,
  hForBlock,
  isBitcoinWaveDataset,
  minedPercentage,
  powerLawMedianPrice,
  type BitcoinWaveDataset,
  type BitcoinWaveDateMapper,
} from "@/lib/bitcoinWaveCalculator"
import {
  ageBitcoinSnapshot,
  fetchBitcoinSnapshot,
  type BitcoinSnapshot,
} from "@/lib/bitcoinSnapshot"

const DATASET_PATH =
  "/dugorocni-trend/graf/bitcoin-wave-daily-v2.json"
const SNAPSHOT_REFRESH_INTERVAL_MS = 60_000
const FIRST_RETRY_MS = 3_000
const FALLBACK_DAYS_PER_H = BLOCKS_PER_HALVING / 144
const FALLBACK_MAX_DATE = "2057-01-01"
const MILLISECONDS_PER_DAY = 86_400_000

function createFallbackDateMapper(): BitcoinWaveDateMapper {
  const genesisMs = Date.parse(`${GENESIS_DATE}T00:00:00Z`)
  const toIso = (ms: number) => new Date(ms).toISOString().slice(0, 10)
  const clampMs = (ms: number) => Math.max(genesisMs, ms)
  const maxDays = Math.round(
    (Date.parse(`${FALLBACK_MAX_DATE}T00:00:00Z`) - genesisMs) /
      MILLISECONDS_PER_DAY
  )

  return {
    dateForH: (rawH: number) => {
      const h = clamp(rawH, 0, MAX_H_VALUE)
      return toIso(genesisMs + h * FALLBACK_DAYS_PER_H * MILLISECONDS_PER_DAY)
    },
    hForDate: (date: string) => {
      const ms = Date.parse(`${date}T00:00:00Z`)
      if (!Number.isFinite(ms)) return 0
      const days = Math.max(0, (clampMs(ms) - genesisMs) / MILLISECONDS_PER_DAY)
      return clamp(days / FALLBACK_DAYS_PER_H, 0, MAX_H_VALUE)
    },
    dateForDays: (rawDays: number) =>
      toIso(
        genesisMs +
          clamp(Math.round(rawDays), 0, maxDays) * MILLISECONDS_PER_DAY
      ),
    daysForDate: (date: string) => {
      const ms = Date.parse(`${date}T00:00:00Z`)
      if (!Number.isFinite(ms)) return 0
      return Math.round((clampMs(ms) - genesisMs) / MILLISECONDS_PER_DAY)
    },
    maxDate: FALLBACK_MAX_DATE,
    maxDays,
  }
}

const FALLBACK_DATE_MAPPER = createFallbackDateMapper()

const PROJECTION_HORIZONS = [
  { years: 1, label: "1 godina" },
  { years: 5, label: "5 godina" },
  { years: 10, label: "10 godina" },
  { years: 30, label: "30 godina" },
] as const

type Selection = {
  date: string
  days: number
  h: number
  block: number
}

type LiveState = {
  date: string
  block: number
  price: number | null
  isLive: boolean
  priceIsLive: boolean
}

type ProjectionCardData = {
  years: number
  label: string
  targetDate: string | null
  targetPrice: number | null
  annualRate: number | null
}

type ProjectionHorizonData = Omit<ProjectionCardData, "annualRate"> & {
  marketToPl0AnnualRate: number | null
  pl0AnnualRate: number | null
}

type ProjectionModel = {
  currentPl0Price: number | null
  horizons: ProjectionHorizonData[]
}

const numberFormatter = new Intl.NumberFormat("hr-HR", {
  maximumFractionDigits: 0,
})

const percentageFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const inputClassName =
  "h-12 w-full rounded-xl border border-input bg-background px-3.5 text-base font-medium tabular-nums text-foreground shadow-[0_1px_2px_rgba(23,22,18,0.04)] outline-none transition-[border-color,box-shadow] duration-150 focus:border-ring focus:ring-3 focus:ring-ring/20 disabled:cursor-wait disabled:opacity-60"

function formatUsd(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "Nije dostupno"
  const compact = Math.abs(value) >= 1_000_000
  return new Intl.NumberFormat("hr-HR", {
    style: "currency",
    currency: "USD",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: value < 100 ? 2 : compact ? 2 : 0,
  }).format(value)
}

function formatProjectedUsd(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—"
  return new Intl.NumberFormat("hr-HR", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace("\u00a0USD", " USD")
}

function formatCompoundRate(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—"
  if (Math.abs(value) < 0.000_000_5) return "0,00 %"
  const sign = value > 0 ? "+" : "−"
  return `${sign}${percentageFormatter.format(Math.abs(value) * 100)} %`
}

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value))
}

function selectionForH(mapper: BitcoinWaveDateMapper, rawH: number): Selection {
  const h = clamp(rawH, 0, MAX_H_VALUE)
  const date = mapper.dateForH(h)
  return {
    date,
    days: mapper.daysForDate(date),
    h,
    block: blockForH(h),
  }
}

async function fetchDataset(signal: AbortSignal) {
  const response = await fetch(DATASET_PATH, { cache: "no-cache", signal })
  if (!response.ok) throw new Error(`Podaci modela: HTTP ${response.status}`)
  const value: unknown = await response.json()
  if (!isBitcoinWaveDataset(value)) {
    throw new Error("Podaci modela nisu u očekivanom formatu.")
  }
  return value
}

function snapshotDate(
  snapshot: BitcoinSnapshot | null,
  mapper: BitcoinWaveDateMapper
) {
  const generatedDate = snapshot?.generatedAt.slice(0, 10)
  const today = generatedDate || new Date().toISOString().slice(0, 10)
  return today <= mapper.maxDate ? today : mapper.maxDate
}

function ResultItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 border-b border-border/40 py-3.5 last:border-b-0">
      <dt className="text-sm leading-5 text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-base font-semibold break-words text-foreground tabular-nums">
        {value}
      </dd>
    </div>
  )
}

const HORIZON_BAR_SCALE: Record<number, number> = {
  1: 0.22,
  5: 0.46,
  10: 0.72,
  30: 1,
}

function ProjectionCard({
  years,
  label,
  targetDate,
  targetPrice,
  annualRate,
}: ProjectionCardData) {
  const barScale = HORIZON_BAR_SCALE[years] ?? 0.5
  return (
    <article className="trend-projection-card rounded-2xl p-5 sm:p-7">
      <div className="mb-4 h-[2px] w-full" aria-hidden="true">
        <span
          className="block h-full w-full origin-left rounded-full bg-[var(--series-ink)] opacity-45"
          style={{ transform: `scaleX(${barScale})` }}
        />
      </div>
      <h4 className="text-sm font-semibold text-foreground sm:text-base">
        {label} unaprijed
      </h4>
      <p className="trend-rate mt-3 text-2xl font-semibold tracking-[-0.03em] break-words tabular-nums lg:text-3xl">
        {formatCompoundRate(annualRate)}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        godišnje složeno (CAGR)
      </p>

      <dl className="mt-6 border-t border-border/45 pt-4">
        <div>
          <dt className="text-xs font-medium text-muted-foreground">
            Ciljna PL0 vrijednost
          </dt>
          <dd className="mt-1 text-lg font-semibold break-words text-foreground tabular-nums">
            {formatProjectedUsd(targetPrice)}
          </dd>
        </div>
        <div className="mt-4">
          <dt className="text-xs font-medium text-muted-foreground">
            Ciljni datum
          </dt>
          <dd className="mt-1 text-sm font-semibold break-words text-foreground tabular-nums">
            {targetDate ? formatDate(targetDate) : "Nije dostupno"}
          </dd>
        </div>
      </dl>
    </article>
  )
}

function ModelGrowthSections({
  liveState,
  projectionModel,
}: {
  liveState: LiveState
  projectionModel: ProjectionModel
}) {
  return (
    <>
      <div
        id="rast-pl0"
        className="trend-model trend-reveal-section mt-14 scroll-mt-32 border-t border-border/60 pt-12 sm:mt-16 sm:pt-14"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
              <TrendingUp className="size-4" aria-hidden="true" />
              Rast putanje modela
            </div>
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-3xl">
              Složena godišnja stopa rasta PL0
            </h3>
            <p className="mt-3 text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
              Kolikom prosječnom godišnjom stopom raste sama središnja PL0
              putanja modela od današnje vrijednosti do vrijednosti za 1, 5, 10
              i 30 godina.
            </p>
          </div>

          <div className="trend-value-panel min-w-0 rounded-2xl p-5 sm:p-6 lg:min-w-[290px]">
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              <TrendMark series="model" />
              Današnja PL0 vrijednost
            </p>
            <p className="trend-value mt-2 text-2xl font-semibold tracking-[-0.025em] break-words tabular-nums">
              {formatProjectedUsd(projectionModel.currentPl0Price)}
            </p>
            <p className="mt-1 text-sm leading-6 text-pretty text-muted-foreground">
              {formatDate(liveState.date)} · središnja vrijednost modela
            </p>
          </div>
        </div>

        <div
          className="trend-stagger-grid mt-7 grid gap-4 min-[368px]:grid-cols-2 sm:gap-5 xl:grid-cols-4"
          aria-live="polite"
        >
          {projectionModel.horizons.map((projection) => (
            <ProjectionCard
              key={projection.years}
              {...projection}
              annualRate={projection.pl0AnnualRate}
            />
          ))}
        </div>
      </div>

      <div
        id="pl0-projekcije"
        className="trend-price trend-reveal-section mt-14 scroll-mt-32 border-t border-border/60 pt-12 sm:mt-16 sm:pt-14"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
              <CalendarRange className="size-4" aria-hidden="true" />
              Automatske projekcije
            </div>
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-3xl">
              Složena godišnja stopa do PL0
            </h3>
            <p className="mt-3 text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
              Kolika bi prosječna godišnja stopa promjene bila potrebna da
              današnja cijena na ciljni datum dosegne središnju PL0 putanju
              modela.
            </p>
          </div>

          <div className="trend-value-panel min-w-0 rounded-2xl p-5 sm:p-6 lg:min-w-[290px]">
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              <TrendMark series="price" />
              Današnje polazište
            </p>
            <p className="trend-value mt-2 text-2xl font-semibold tracking-[-0.025em] break-words tabular-nums">
              {formatProjectedUsd(liveState.price)}
            </p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {formatDate(liveState.date)} ·{" "}
              {liveState.price === null
                ? "tržišna cijena nije dostupna"
                : liveState.priceIsLive
                  ? "cijena uživo, osvježavanje svake minute"
                  : "posljednja dostupna cijena"}
            </p>
          </div>
        </div>

        <div
          className="trend-stagger-grid mt-7 grid gap-4 min-[368px]:grid-cols-2 sm:gap-5 xl:grid-cols-4"
          aria-live="polite"
        >
          {projectionModel.horizons.map((projection) => (
            <ProjectionCard
              key={projection.years}
              {...projection}
              annualRate={projection.marketToPl0AnnualRate}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export function LongTermTrendAnalysis({
  onOpenChart,
}: {
  onOpenChart: () => void
}) {
  const [dataset, setDataset] = useState<BitcoinWaveDataset | null>(null)
  const [snapshot, setSnapshot] = useState<BitcoinSnapshot | null>(null)
  const [modelFailed, setModelFailed] = useState(false)
  const [snapshotFailed, setSnapshotFailed] = useState(false)
  const realMapper = useMemo(
    () => (dataset ? createBitcoinWaveDateMapper(dataset.modelDates) : null),
    [dataset]
  )
  const mapper = realMapper ?? FALLBACK_DATE_MAPPER

  useEffect(() => {
    const controller = new AbortController()
    let timer: number
    async function loadModel() {
      try {
        const data = await fetchDataset(controller.signal)
        if (!controller.signal.aborted) setDataset(data)
      } catch {
        if (controller.signal.aborted) return
        setModelFailed(true)
        timer = window.setTimeout(loadModel, SNAPSHOT_REFRESH_INTERVAL_MS)
      }
    }
    void loadModel()
    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    let stopped = false
    let active: AbortController | null = null
    let timer: number
    let retryDelay = FIRST_RETRY_MS

    async function refresh() {
      if (stopped || active || document.visibilityState === "hidden") return
      window.clearTimeout(timer)
      active = new AbortController()
      const request = active
      const timeout = window.setTimeout(() => request.abort(), 10_000)
      let delay = retryDelay
      try {
        const next = ageBitcoinSnapshot(
          await fetchBitcoinSnapshot(request.signal),
          Date.now()
        )
        if (stopped) return
        setSnapshot(next)
        setSnapshotFailed(false)
        if ((next.price.value?.usd ?? 0) > 0 && next.chain.value) {
          delay = SNAPSHOT_REFRESH_INTERVAL_MS
          retryDelay = FIRST_RETRY_MS
        }
      } catch {
        if (stopped) return
        const now = Date.now()
        setSnapshot((previous) => previous && ageBitcoinSnapshot(previous, now))
        setSnapshotFailed(true)
      } finally {
        window.clearTimeout(timeout)
        active = null
      }
      if (delay < SNAPSHOT_REFRESH_INTERVAL_MS) {
        retryDelay = Math.min(delay * 2, SNAPSHOT_REFRESH_INTERVAL_MS)
      }
      timer = window.setTimeout(refresh, delay)
    }

    void refresh()
    document.addEventListener("visibilitychange", refresh)
    return () => {
      stopped = true
      active?.abort()
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [])

  const { history, failed } = usePl0History({
    dataset,
    mapper: realMapper,
    snapshot,
  })
  return (
    <>
      <TrendCalculator
        onOpenChart={onOpenChart}
        dataset={dataset}
        mapper={mapper}
        modelFailed={modelFailed}
        snapshot={snapshot}
        snapshotFailed={snapshotFailed}
        history={history}
        historyFailed={failed}
      />
      <TrendModelLesson />
      <ModelLineDetails
        history={history}
        failed={failed || (modelFailed && !dataset)}
      />
    </>
  )
}

function TrendCalculator({
  onOpenChart,
  dataset,
  mapper,
  modelFailed,
  snapshot,
  snapshotFailed,
  history,
  historyFailed,
}: {
  onOpenChart: () => void
  dataset: BitcoinWaveDataset | null
  mapper: BitcoinWaveDateMapper
  modelFailed: boolean
  snapshot: BitcoinSnapshot | null
  snapshotFailed: boolean
  history: Pl0HistorySummary | null
  historyFailed: boolean
}) {
  const [manualSelection, setSelection] = useState<Selection | null>(null)
  const [hDraft, setHDraft] = useState<string | null>(null)
  const [daysDraft, setDaysDraft] = useState<string | null>(null)
  const [resetTick, setResetTick] = useState(0)
  const date = snapshotDate(snapshot, mapper)
  const measuredBlock = snapshot?.chain.value?.height
  const block =
    measuredBlock === undefined
      ? blockForH(mapper.hForDate(date))
      : clamp(measuredBlock, 0, MAX_BLOCK_HEIGHT)
  const priceUsd = snapshot?.price.value?.usd
  const price = priceUsd && priceUsd > 0 ? priceUsd : null
  const liveState = useMemo(
    () => ({
      date,
      block,
      price,
      isLive:
        !snapshotFailed &&
        snapshot?.chain.status === "live" &&
        snapshot.price.status === "live",
      priceIsLive: !snapshotFailed && snapshot?.price.status === "live",
    }),
    [date, block, price, snapshot, snapshotFailed]
  )
  const selection = useMemo(
    () =>
      manualSelection ?? {
        date,
        days: mapper.daysForDate(date),
        h: hForBlock(block),
        block,
      },
    [manualSelection, date, block, mapper]
  )
  const status =
    !snapshot && !snapshotFailed
      ? "Dohvaćamo tržišne podatke. Visina bloka zasad je procijenjena prema datumu."
      : measuredBlock === undefined
        ? "Visina bloka trenutačno je procijenjena prema datumu. Dohvat će se ponoviti."
        : price === null
          ? "Tržišna cijena trenutačno nije dostupna. Dohvat će se ponoviti."
          : liveState.isLive
            ? "Podaci uživo · jedinstvena Bitcoin snimka"
            : "Posljednja dostupna Bitcoin snimka"

  const results = useMemo(() => {
    const historicalPrice = dataset
      ? closestHistoricalPrice(dataset.observations, selection.h)
      : null
    const isCurrentLivePoint =
      selection.date === liveState.date && selection.block === liveState.block
    const marketPrice = isCurrentLivePoint ? liveState.price : historicalPrice
    const epoch = Math.floor(selection.block / BLOCKS_PER_HALVING)
    const halvingDate = mapper.dateForH(epoch)
    const daysSinceHalving = Math.max(
      0,
      mapper.daysForDate(selection.date) - mapper.daysForDate(halvingDate)
    )
    const supply = circulatingSupply(selection.block)

    return {
      marketPrice,
      marketPriceLabel:
        marketPrice === null && selection.date > liveState.date
          ? "Budući datum"
          : formatUsd(marketPrice),
      medianPrice: powerLawMedianPrice(selection.h),
      epoch,
      halvingLabel: `Halving ${epoch}${epoch >= 5 ? " (procjena)" : ""}`,
      daysSinceHalving,
      reward: blockReward(selection.block),
      supply,
      mined: minedPercentage(selection.block),
    }
  }, [dataset, liveState, mapper, selection])

  const projectionModel = useMemo(() => {
    const currentPl0Price = powerLawMedianPrice(mapper.hForDate(liveState.date))

    return {
      currentPl0Price,
      horizons: PROJECTION_HORIZONS.map(({ years, label }) => {
        const targetDate = addUtcCalendarYears(liveState.date, years)
        if (!targetDate || targetDate > mapper.maxDate) {
          return {
            years,
            label,
            targetDate,
            targetPrice: null,
            marketToPl0AnnualRate: null,
            pl0AnnualRate: null,
          }
        }

        const targetH = mapper.hForDate(targetDate)
        const targetPrice = powerLawMedianPrice(targetH)
        return {
          years,
          label,
          targetDate,
          targetPrice,
          marketToPl0AnnualRate:
            liveState.price === null
              ? null
              : compoundAnnualGrowthRate(liveState.price, targetPrice, years),
          pl0AnnualRate:
            currentPl0Price === null
              ? null
              : compoundAnnualGrowthRate(currentPl0Price, targetPrice, years),
        }
      }),
    }
  }, [liveState.date, liveState.price, mapper])

  const applyDate = (date: string) => {
    const h = mapper.hForDate(date)
    setSelection({
      date,
      days: mapper.daysForDate(date),
      h,
      block: blockForH(h),
    })
  }

  const applyDays = (rawDays: number) => {
    if (!Number.isFinite(rawDays)) return
    const days = clamp(Math.round(rawDays), 0, mapper.maxDays)
    const date = mapper.dateForDays(days)
    const h = mapper.hForDate(date)
    setSelection({ date, days, h, block: blockForH(h) })
  }

  const applyH = (rawH: number) => {
    if (!Number.isFinite(rawH)) return
    setSelection(selectionForH(mapper, rawH))
  }

  const applyBlock = (rawBlock: number) => {
    if (!Number.isFinite(rawBlock)) return
    const block = clamp(Math.round(rawBlock), 0, MAX_BLOCK_HEIGHT)
    const h = hForBlock(block)
    const date = mapper.dateForH(h)
    setSelection({
      date,
      days: mapper.daysForDate(date),
      h,
      block,
    })
  }

  const resetToToday = () => {
    setSelection(null)
    setHDraft(null)
    setDaysDraft(null)
    setResetTick((tick) => tick + 1)
  }

  const blockProgress = `${((selection.block / MAX_BLOCK_HEIGHT) * 100).toFixed(2)}%`
  const quickJumps = [
    { label: "Geneza (2009.)", block: 0 },
    { label: "H1 (2012.)", block: 210_000 },
    { label: "H4 (2024.)", block: 840_000 },
    { label: "Danas", block: liveState.block, isToday: true },
    { label: "H6 (~2032.)", block: 1_260_000 },
    { label: "H10 (~2048.)", block: 2_100_000 },
  ] as const

  return (
    <section className="border-b border-border/70 bg-background">
      <div className={trendSectionWidth + " py-16 sm:py-20 lg:py-24"}>
        {measuredBlock !== undefined && price !== null ? (
          <CurrentTrendInterpretation
            onOpenChart={onOpenChart}
            history={history}
            historyFailed={historyFailed}
            mapper={mapper}
            date={liveState.date}
            block={liveState.block}
            price={price}
            priceIsLive={liveState.priceIsLive}
          />
        ) : (
          <div
            id="trenutna-interpretacija"
            className="min-h-[18rem] scroll-mt-32 rounded-2xl border border-border/75 bg-card p-6 sm:p-8"
          >
            <h3 className="text-2xl font-semibold text-foreground">
              Trenutačna interpretacija cijene prema dugoročnom trendu
            </h3>
            <p className="mt-3 text-muted-foreground" role="status">
              {modelFailed
                ? "Podaci modela trenutačno nisu dostupni. Dohvat će se ponoviti."
                : snapshot || snapshotFailed
                  ? "Za usporedbu su potrebni tržišna cijena i visina bloka. Ponovno dohvaćamo podatke."
                  : "Dohvaćamo aktualnu cijenu i visinu bloka…"}
            </p>
          </div>
        )}

        <BandNarrowingCard />

        <ModelGrowthSections
          liveState={liveState}
          projectionModel={projectionModel}
        />

        <Pl0History history={history} failed={historyFailed} />

        <div
          id="h-time-kalkulator"
          className="trend-reveal-section mt-14 scroll-mt-32 border-t border-border/60 pt-12 sm:mt-16 sm:pt-14"
        >
          <div className="mb-8 max-w-3xl sm:mb-10">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
              <Calculator className="size-4" aria-hidden="true" />
              Interaktivni izračun
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
              H-time kalkulator
            </h2>
            <p className="mt-4 text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8">
              Povežite datum, broj dana od geneze, h-vrijednost i visinu bloka.
              Promjena bilo kojeg unosa odmah usklađuje sve ostale vrijednosti.
            </p>
          </div>

          <div className="trend-surface-card rounded-2xl border border-border/75 bg-card p-5 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
              <div className="rounded-xl bg-muted/35 p-5 sm:p-6">
                <div className="flex flex-col gap-3 pb-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Unesite vrijeme ili blok
                    </h3>
                    <p
                      className="mt-1.5 flex items-center gap-2 text-sm leading-6 text-muted-foreground"
                      role="status"
                      aria-live="polite"
                    >
                      {liveState.isLive ? (
                        <span className="trend-live-dot" aria-hidden="true" />
                      ) : (
                        <span
                          className="inline-block size-2 shrink-0 rounded-full bg-[var(--trend-accent)]"
                          aria-hidden="true"
                        />
                      )}
                      {status}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="min-h-11 self-start px-4 transition-transform duration-150 active:scale-[0.96]"
                    onClick={resetToToday}
                  >
                    <RefreshCw
                      className="size-4 transition-transform duration-300"
                      style={{ transform: `rotate(${resetTick * 180}deg)` }}
                      aria-hidden="true"
                    />
                    Danas
                  </Button>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <CalendarDays
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                      Odaberite datum
                    </span>
                    <input
                      className={inputClassName}
                      type="date"
                      lang="hr"
                      min={GENESIS_DATE}
                      max={mapper.maxDate}
                      value={selection.date}
                      onChange={(event) => applyDate(event.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Timer
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                      Dani od geneze
                    </span>
                    <input
                      className={inputClassName}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={mapper.maxDays}
                      step={1}
                      value={daysDraft ?? String(selection.days)}
                      onFocus={(event) => {
                        setDaysDraft(String(selection.days))
                        event.currentTarget.select()
                      }}
                      onChange={(event) => {
                        setDaysDraft(event.target.value)
                        applyDays(Number(event.target.value))
                      }}
                      onBlur={() => setDaysDraft(null)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") event.currentTarget.blur()
                      }}
                    />
                  </label>

                  <label className="block sm:col-span-2 lg:col-span-1 xl:col-span-2">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Repeat2
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                      Unesite h-vrijednost
                    </span>
                    <input
                      className={inputClassName}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={MAX_H_VALUE}
                      step={0.0007}
                      value={hDraft ?? selection.h.toFixed(4)}
                      onFocus={(event) => {
                        setHDraft(selection.h.toFixed(4))
                        event.currentTarget.select()
                      }}
                      onChange={(event) => {
                        setHDraft(event.target.value)
                        applyH(Number(event.target.value))
                      }}
                      onBlur={() => setHDraft(null)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") event.currentTarget.blur()
                      }}
                    />
                  </label>
                </div>

                <div className="mt-7 border-t border-border/45 pt-6">
                  <div
                    className="mb-4 flex flex-wrap gap-1.5"
                    role="group"
                    aria-label="Brzi odabir epohe"
                  >
                    {quickJumps.map((jump) => {
                      const isToday = "isToday" in jump && jump.isToday
                      const active = isToday
                        ? manualSelection === null
                        : Math.abs(selection.block - jump.block) < 1000 &&
                          manualSelection !== null
                      return (
                        <button
                          key={jump.label}
                          type="button"
                          aria-pressed={active}
                          className="trend-chip"
                          onClick={() => {
                            if (isToday) resetToToday()
                            else {
                              setHDraft(null)
                              setDaysDraft(null)
                              applyBlock(jump.block)
                            }
                          }}
                        >
                          {jump.label}
                        </button>
                      )
                    })}
                  </div>

                  <label className="block">
                    <span className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-foreground">
                      <span className="flex items-center gap-2">
                        <Blocks
                          className="size-4 text-primary"
                          aria-hidden="true"
                        />
                        Visina bloka
                      </span>
                      <output className="rounded-full bg-background px-3 py-1.5 text-sm font-semibold tabular-nums shadow-[var(--shadow-border)]">
                        {numberFormatter.format(selection.block)}
                      </output>
                    </span>
                    <input
                      className="trend-range"
                      type="range"
                      min={0}
                      max={MAX_BLOCK_HEIGHT}
                      step={100}
                      value={selection.block}
                      style={{ "--range-progress": blockProgress } as CSSProperties}
                      onChange={(event) => applyBlock(Number(event.target.value))}
                      aria-label="Visina bloka"
                    />
                    <span
                      className="mt-1 flex justify-between text-xs text-muted-foreground tabular-nums"
                      aria-hidden="true"
                    >
                      <span>H0</span>
                      <span>H8</span>
                      <span>H17</span>
                      <span>H25</span>
                      <span>H33</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="p-1 sm:p-2" aria-live="polite">
                <div className="flex items-center gap-2 px-1 pb-4">
                  <ListChecks
                    className="size-5 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-semibold text-foreground">
                    Rezultati izračuna
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="trend-price trend-value-panel rounded-2xl p-5 sm:p-6">
                    <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <TrendMark series="price" />
                      Tržišna cijena BTC-a
                    </p>
                    <p className="trend-value mt-2 text-2xl font-semibold tracking-[-0.025em] break-words tabular-nums">
                      {results.marketPriceLabel}
                    </p>
                  </div>
                  <div className="trend-model trend-value-panel rounded-2xl p-5 sm:p-6">
                    <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <TrendMark series="model" />
                      Središnja vrijednost modela (PL0)
                    </p>
                    <p className="trend-value mt-2 text-2xl font-semibold tracking-[-0.025em] break-words tabular-nums">
                      {formatUsd(results.medianPrice)}
                    </p>
                  </div>
                </div>

                <div className="trend-stagger-grid mt-5 grid gap-4 md:grid-cols-3">
                  <dl className="rounded-xl border border-border/45 bg-muted/20 px-5 py-3.5 sm:px-6">
                    <ResultItem
                      label="Datum"
                      value={formatDate(selection.date) ?? "—"}
                    />
                    <ResultItem
                      label="Približan blok"
                      value={numberFormatter.format(selection.block)}
                    />
                    <ResultItem
                      label="h-vrijednost"
                      value={selection.h.toFixed(5)}
                    />
                  </dl>

                  <dl className="rounded-xl border border-border/45 bg-muted/20 px-5 py-3.5 sm:px-6">
                    <ResultItem
                      label="Posljednji halving"
                      value={results.halvingLabel}
                    />
                    <ResultItem
                      label="h-vrijeme"
                      value={hClockTime(selection.h)}
                    />
                    <ResultItem
                      label="Dani od posljednjeg halvinga"
                      value={numberFormatter.format(results.daysSinceHalving)}
                    />
                    <ResultItem
                      label="Dani od geneze"
                      value={numberFormatter.format(selection.days)}
                    />
                  </dl>

                  <dl className="rounded-xl border border-border/45 bg-muted/20 px-5 py-3.5 sm:px-6">
                    <ResultItem
                      label="Nagrada po bloku"
                      value={`${new Intl.NumberFormat("hr-HR", {
                        maximumFractionDigits: 8,
                      }).format(results.reward)} BTC`}
                    />
                    <ResultItem
                      label="Količina u optjecaju"
                      value={`${numberFormatter.format(Math.floor(results.supply))} BTC`}
                    />
                    <div className="min-w-0 border-b border-border/40 py-3.5 last:border-b-0">
                      <dt className="text-sm leading-5 text-muted-foreground">
                        Iskopano od 21 milijun
                      </dt>
                      <dd className="mt-1 text-base font-semibold break-words text-foreground tabular-nums">
                        {`${results.mined.toFixed(6).replace(".", ",")} %`}
                        <span
                          className="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-muted"
                          aria-hidden="true"
                        >
                          <span
                            className="block h-full w-full origin-left rounded-full bg-[var(--trend-pl0)] transition-transform duration-200"
                            style={{
                              transform: `scaleX(${Math.max(0, Math.min(1, results.mined / 100))})`,
                            }}
                          />
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
