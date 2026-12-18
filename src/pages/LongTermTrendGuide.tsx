import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  GraduationCap,
  LineChart,
  RefreshCw,
} from "lucide-react"
import { Seo } from "@/components/Seo"
import { Button } from "@/components/ui/button"
import { longTermTrendGuideRoute } from "@/content/clientRoutes"
import { LONG_TERM_TREND_PATH } from "@/content/site"
import {
  ageBitcoinSnapshot,
  fetchBitcoinSnapshot,
  type BitcoinSnapshot,
} from "@/lib/bitcoinSnapshot"
import {
  createBitcoinWaveDateMapper,
  isBitcoinWaveDataset,
  type BitcoinWaveDataset,
} from "@/lib/bitcoinWaveCalculator"
import { formatDate } from "@/lib/formatDate"
import {
  FALLBACK_ANCHOR,
  downsamplePoints,
  extractHistoricalPoints,
  hForBlock,
  powerLawMedianPrice,
  type HistoricalPoint,
} from "@/lib/trendTutorialMath"
import type { DailyClose, LivePricePoint } from "@/lib/pl0History"
import {
  DEFAULT_TUTORIAL_PROGRESS,
  loadTutorialProgress,
  resetTutorialProgress,
  saveTutorialProgress,
  type TutorialProgressState,
} from "@/lib/trendTutorialProgress"
import {
  StationFourLogarithms,
  StationOneClock,
  StationThreeRoot,
  StationTwoPowers,
} from "@/components/long-term-trend/tutorial/ActOneTools"
import {
  StationFiveFitGame,
  StationSixGrowthDecel,
} from "@/components/long-term-trend/tutorial/ActTwoPowerLaw"
import {
  StationEightWheel,
  StationNineDelayAndFloor,
  StationSevenAmplitude,
} from "@/components/long-term-trend/tutorial/ActThreeWaves"
import {
  ModelXraySandbox,
  StationElevenR2AndExam,
  StationTenDailyCompass,
} from "@/components/long-term-trend/tutorial/ActFourDailyAndSandbox"
import { JourneyMap } from "@/components/long-term-trend/tutorial/JourneyMap"
import { LiveFormulaBar } from "@/components/long-term-trend/tutorial/LiveFormulaBar"
import {
  STATIONS,
  fmtNum,
  fmtUsd,
  type TutorialDataContext,
} from "@/components/long-term-trend/tutorial/types"

const DATASET_PATH = "/dugorocni-trend/graf/bitcoin-wave-daily-v2.json"

// Lightweight SSR/pre-fetch baseline points so interactive SVG charts render cleanly immediately
const FALLBACK_POINTS: HistoricalPoint[] = Array.from(
  { length: 60 },
  (_, idx) => {
    const h = 0.4 + (idx / 59) * 4.1
    const waveMod = 10 ** (0.79 ** (h + 1) * Math.sin(2 * Math.PI * (h - 0.03)))
    const price = powerLawMedianPrice(h) * waveMod
    return {
      h,
      price,
      logH: Math.log10(h),
      logPrice: Math.log10(price),
    }
  }
)

function renderStation(stationId: number, ctx: TutorialDataContext) {
  switch (stationId) {
    case 0:
      return <StationOneClock ctx={ctx} />
    case 1:
      return <StationTwoPowers ctx={ctx} />
    case 2:
      return <StationThreeRoot ctx={ctx} />
    case 3:
      return <StationFourLogarithms ctx={ctx} />
    case 4:
      return <StationFiveFitGame ctx={ctx} />
    case 5:
      return <StationSixGrowthDecel ctx={ctx} />
    case 6:
      return <StationSevenAmplitude ctx={ctx} />
    case 7:
      return <StationEightWheel ctx={ctx} />
    case 8:
      return <StationNineDelayAndFloor ctx={ctx} />
    case 9:
      return <StationTenDailyCompass ctx={ctx} />
    case 10:
    default:
      return <StationElevenR2AndExam ctx={ctx} />
  }
}

export function LongTermTrendGuide() {
  const [dataset, setDataset] = useState<BitcoinWaveDataset | null>(null)
  const [snapshot, setSnapshot] = useState<BitcoinSnapshot | null>(null)
  const [dailyCloses, setDailyCloses] = useState<DailyClose[]>([])
  const [progress, setProgress] = useState<TutorialProgressState>(
    DEFAULT_TUTORIAL_PROGRESS
  )
  const [hydratedProgress, setHydratedProgress] = useState(false)
  const [viewMode, setViewMode] = useState<"step" | "all">("step")
  const workspaceRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProgress(loadTutorialProgress())
      setHydratedProgress(true)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (hydratedProgress) {
      saveTutorialProgress(progress)
    }
  }, [progress, hydratedProgress])

  useEffect(() => {
    const controller = new AbortController()
    async function loadDataset() {
      try {
        const res = await fetch(DATASET_PATH, {
          cache: "force-cache",
          signal: controller.signal,
        })
        if (!res.ok) return
        const raw: unknown = await res.json()
        if (!controller.signal.aborted && isBitcoinWaveDataset(raw)) {
          setDataset(raw)
        }
      } catch {
        // Fallback points remain active if offline
      }
    }
    void loadDataset()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    async function loadLiveSnapshot() {
      try {
        const next = ageBitcoinSnapshot(
          await fetchBitcoinSnapshot(controller.signal),
          Date.now()
        )
        if (!controller.signal.aborted) {
          setSnapshot(next)
        }
      } catch {
        // Fallback anchor remains active
      }
    }
    void loadLiveSnapshot()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    async function loadDailyCloses() {
      try {
        const res = await fetch("/api/bitcoin-price-history", {
          cache: "no-store",
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(10_000),
          ]),
        })
        if (!res.ok) return
        const raw: unknown = await res.json()
        if (
          !controller.signal.aborted &&
          typeof raw === "object" &&
          raw !== null &&
          "points" in raw &&
          Array.isArray(raw.points) &&
          raw.points.length > 0
        ) {
          setDailyCloses(raw.points as DailyClose[])
        }
      } catch {
        // Static dataset points remain active if offline or during local preview
      }
    }
    void loadDailyCloses()
    return () => controller.abort()
  }, [])

  const mapper = useMemo(
    () => (dataset ? createBitcoinWaveDateMapper(dataset.modelDates) : null),
    [dataset]
  )

  const livePoint = useMemo<LivePricePoint | null>(() => {
    const price = snapshot?.price.value?.usd
    const height = snapshot?.chain.value?.height
    const snapshotDay = snapshot?.generatedAt.slice(0, 10)
    const priceDay = snapshot?.price.asOf?.slice(0, 10)
    const chainDay = snapshot?.chain.asOf?.slice(0, 10)
    const liveDay =
      priceDay === snapshotDay && chainDay === snapshotDay
        ? snapshotDay
        : undefined
    return liveDay && price && price > 0 && height !== undefined
      ? { day: liveDay, h: hForBlock(height), usd: price }
      : null
  }, [snapshot])

  const historicalPoints = useMemo(
    () =>
      dataset
        ? extractHistoricalPoints(dataset, mapper, dailyCloses, livePoint)
        : FALLBACK_POINTS,
    [dataset, mapper, dailyCloses, livePoint]
  )

  const chartPoints = useMemo(
    () => downsamplePoints(historicalPoints, 240),
    [historicalPoints]
  )

  const liveBlock = snapshot?.chain.value?.height ?? FALLBACK_ANCHOR.block
  const livePrice =
    snapshot?.price.value?.usd && snapshot.price.value.usd > 0
      ? snapshot.price.value.usd
      : FALLBACK_ANCHOR.priceUsd
  const liveDate =
    snapshot?.generatedAt.slice(0, 10) ?? FALLBACK_ANCHOR.date
  const isLiveData = Boolean(
    snapshot?.chain.value?.height && snapshot?.price.value?.usd
  )

  const handleComplete = useCallback((stationId: number) => {
    setProgress((prev) => {
      if (prev.completed.includes(stationId)) return prev
      return {
        ...prev,
        completed: [...prev.completed, stationId].sort((a, b) => a - b),
      }
    })
  }, [])

  const handleSaveBestFit = useCallback(
    (r2: number, intercept: number, slope: number) => {
      setProgress((prev) => {
        if (prev.bestFitR2 !== null && r2 <= prev.bestFitR2) return prev
        return {
          ...prev,
          bestFitR2: r2,
          bestFitIntercept: intercept,
          bestFitSlope: slope,
        }
      })
    },
    []
  )

  const openStation = useCallback((stationId: number) => {
    setProgress((prev) => ({ ...prev, activeStation: stationId }))
    requestAnimationFrame(() => {
      if (viewMode === "all") {
        document
          .getElementById(`stanica-${stationId + 1}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      } else {
        workspaceRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  }, [viewMode])

  const handleReset = () => {
    setProgress(resetTutorialProgress())
  }

  const ctx: TutorialDataContext = {
    liveBlock,
    liveDate,
    livePrice,
    isLiveData,
    mapper,
    historicalPoints,
    chartPoints,
    completed: progress.completed,
    onComplete: handleComplete,
    bestFitR2: progress.bestFitR2,
    onSaveBestFit: handleSaveBestFit,
  }

  const active = progress.activeStation

  return (
    <>
      <Seo {...longTermTrendGuideRoute} />

      <link
        rel="stylesheet"
        href="/dugorocni-trend/trend.css?v=20261218-mobile-ux-2"
        precedence="trend"
      />
      <link
        rel="stylesheet"
        href="/dugorocni-trend/tutorial.css?v=20261218-mobile-ux-2"
        precedence="trend-tutorial"
      />

      <div className="trend-page trend-tutorial">
        {/* Hero */}
        <section className="trend-hero-stage relative border-b border-border/70 bg-background">
          <div className="mx-auto w-full max-w-[1600px] px-4 py-5 sm:px-6 sm:py-10 lg:px-8">
            <div className="trend-hero-topbar flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <a
                href={LONG_TERM_TREND_PATH}
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 hover:text-foreground"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Natrag na Dugoročni trend
              </a>

              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium text-muted-foreground tabular-nums shadow-[var(--shadow-border)] sm:px-3.5 sm:py-1.5 sm:text-xs">
                <RefreshCw
                  className={`size-3.5 ${isLiveData ? "text-[var(--trend-pl0)]" : ""}`}
                  aria-hidden="true"
                />
                <span>
                  {isLiveData ? "Podaci uživo" : "Ogledni podaci"} ·{" "}
                  {formatDate(liveDate)}
                  <span className="hidden min-[420px]:inline">
                    {" "}
                    · Blok {fmtNum(liveBlock, 0)}
                  </span>{" "}
                  · {fmtUsd(livePrice)}
                </span>
              </div>
            </div>

            <div className="mt-4 grid items-center gap-6 sm:mt-6 sm:gap-8 xl:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] xl:gap-12">
              <div className="trend-hero-copy max-w-3xl min-w-0">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <GraduationCap className="size-4" aria-hidden="true" />
                  Interaktivni vodič od potpune nule
                </p>
                <h1 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-5xl xl:text-5xl 2xl:text-6xl">
                  Od zbrajanja do dugoročnog trenda Bitcoina
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-pretty text-muted-foreground sm:text-xl sm:leading-9">
                  Ako znate zbrajati, oduzimati, množiti i dijeliti — znate
                  dovoljno za početak. Ako vam se na riječi „logaritam” ili
                  „sinus” lagano stisne želudac od sjećanja na školsku ploču, na
                  pravom ste mjestu: ovdje nema ocjena i svaku brojku otkrit ćete
                  rukama.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => openStation(0)}
                    className="trend-main-action min-h-12 px-6 text-base font-semibold"
                  >
                    <BookOpenText className="size-4" aria-hidden="true" />
                    Krenite od nule (Stanica 01)
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    onClick={() => openStation(4)}
                    className="trend-secondary-action min-h-12 px-5 text-base"
                  >
                    <LineChart className="size-4" aria-hidden="true" />
                    Znam osnove — skok na model (Stanica 05)
                  </Button>
                </div>
              </div>

              <figure className="trend-hero-image w-full min-w-0">
                <img
                  className="aspect-[3/2] w-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                  src="/images/dugorocni-trend-vodic-hero-v1.webp"
                  width="1536"
                  height="1024"
                  alt="Otvorena bilježnica s ručno nacrtanom kružnicom, valom i pravcem dugoročnog trenda uz mjedeni šestar, ravnalo, maslinovu grančicu i kameni simbol Bitcoina na mediteranskoj terasi uz more"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Sticky Progressive Formula Builder */}
        <LiveFormulaBar
          completed={progress.completed}
          liveBlock={liveBlock}
          activeStation={active}
          onOpenStation={openStation}
          onJumpToMap={() => {
            document
              .getElementById("karta-putovanja")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        />

        {/* 4-Act Journey Map */}
        <JourneyMap
          activeStation={active}
          completed={progress.completed}
          viewMode={viewMode}
          onSelectStation={openStation}
          onChangeViewMode={setViewMode}
          onJumpToSandbox={() => {
            document
              .getElementById("rendgen-modela")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
          onReset={handleReset}
        />

        {/* Station Workspace */}
        <section
          ref={workspaceRef}
          id="radionica-stanica"
          className="scroll-mt-36 bg-background lg:scroll-mt-40"
        >
          <div className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            {viewMode === "step" ? (
              <div className="space-y-6">
                {renderStation(active, ctx)}

                <nav
                  aria-label="Navigacija između stanica"
                  className="flex flex-wrap items-center justify-between gap-3 pt-2"
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={active === 0}
                    onClick={() => openStation(Math.max(0, active - 1))}
                    className="min-h-11 px-5"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Prethodna stanica
                  </Button>

                  <span className="text-sm font-semibold text-muted-foreground tabular-nums">
                    Stanica {active + 1} od {STATIONS.length}
                  </span>

                  {active < STATIONS.length - 1 ? (
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => openStation(active + 1)}
                      className="trend-main-action min-h-11 px-5 font-semibold"
                    >
                      Sljedeća stanica ({STATIONS[active + 1].shortTitle})
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => {
                        document
                          .getElementById("rendgen-modela")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" })
                      }}
                      className="trend-main-action min-h-11 px-5 font-semibold"
                    >
                      Otvorite Rendgen modela
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  )}
                </nav>
              </div>
            ) : (
              <div className="space-y-10">
                {STATIONS.map((station) => (
                  <div
                    key={station.id}
                    id={`stanica-${station.id + 1}`}
                    className="scroll-mt-36 lg:scroll-mt-40"
                  >
                    {renderStation(station.id, ctx)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Finale: Rendgen modela */}
        <ModelXraySandbox ctx={ctx} />

        {/* Disclaimer */}
        <section className="border-t border-border/70 bg-muted/30">
          <div className="mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8">
            <p className="max-w-5xl text-sm leading-7 text-pretty text-muted-foreground">
              <strong className="font-semibold text-foreground">
                Napomena:
              </strong>{" "}
              ovaj vodič služi isključivo u edukativne svrhe. Matematički model
              pojednostavljuje stvarno tržište, nije financijski savjet i nije
              jamstvo budućih rezultata. Izračuni prate javno dostupan model{" "}
              <a
                className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                href="https://bitcoinwave.net/rootchart.htm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bitcoin Wave
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
