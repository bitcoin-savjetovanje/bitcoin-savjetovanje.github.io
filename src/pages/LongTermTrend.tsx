import { trendSectionWidth } from "@/components/long-term-trend/trendLayout"
import { useEffect, useRef, useState } from "react"
import {
  ArrowDown,
  ArrowRight,
  BookOpenText,
  Expand,
  ExternalLink,
  GraduationCap,
  LineChart,
  LockKeyhole,
  MousePointer2,
  Scale,
} from "lucide-react"

import { Seo } from "@/components/Seo"
import { LongTermTrendAnalysis } from "@/components/long-term-trend/HTimeCalculator"
import { ReadingEssay } from "@/components/long-term-trend/ReadingEssay"
import { TrendMark } from "@/components/long-term-trend/TrendMark"
import { Button } from "@/components/ui/button"
import { longTermTrendRoute } from "@/content/clientRoutes"
import { LONG_TERM_TREND_GUIDE_PATH } from "@/content/site"

const FULLSCREEN_CHART_PATH = "/dugorocni-trend/graf/"
const EMBEDDED_CHART_PATH = `${FULLSCREEN_CHART_PATH}?v=20261209-clean-xaxis`

const chartKeys = [
  {
    series: "model" as const,
    label: "Model PL0",
    title: "PL0 · dugoročni trend",
    description:
      "Zelena linija pokazuje središnju cijenu modela za svaku visinu bloka. S njom možete usporediti tržišnu cijenu tog dana.",
  },
  {
    series: "price" as const,
    label: "Cijena BTC-a",
    title: "Povijesna cijena Bitcoina",
    description:
      "Plava linija prikazuje kretanje tržišne cijene i njezino odstupanje od modela.",
  },
  {
    series: "halving" as const,
    label: "Halving",
    title: "Halving ciklusi H1–H12",
    description:
      "Okomite oznake dijele povijest i projekciju na Bitcoinove protokolarne epohe.",
  },
]

const readingKeys = [
  chartKeys[0],
  {
    series: "wave" as const,
    title: "W0 · središnja valna putanja",
    description:
      "W0 dodaje ciklički val dugoročnom trendu PL0. Zato se ružičasta linija naizmjence diže iznad PL0 i spušta ispod njega. U modelu se relativna veličina vala smanjuje sa svakim halvingom.",
  },
  {
    series: "bands" as const,
    title: "PL pojasevi · razine oko trenda",
    description:
      "PL1 je prva linija iznad PL0, PL2 druga, a PL−1 i PL−2 prve su dvije ispod njega. Što je broj dalje od nule, linija je udaljenija od PL0. Graf prikazuje razine od PL−5 do PL5.",
  },
  ...chartKeys.slice(1),
]

const chapters = [
  { id: "interaktivni-graf", label: "Graf" },
  { id: "trenutna-interpretacija", label: "Trenutačno" },
  { id: "rast-pl0", label: "Projekcije" },
  { id: "h-time-kalkulator", label: "Kalkulator" },
  { id: "formule-modela", label: "Formule" },
  { id: "kako-tumaciti-trend", label: "Esej" },
] as const

function TrendChapterNav() {
  const [activeId, setActiveId] = useState<string>(chapters[0].id)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    let rafId = 0

    const updateActiveChapter = () => {
      rafId = 0
      const thresholdPx = Math.max(220, Math.round(window.innerHeight * 0.36))
      let candidate: string = chapters[0].id

      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id)
        if (el && el.getBoundingClientRect().top <= thresholdPx) {
          candidate = chapter.id
        }
      }

      const hashId = window.location.hash.slice(1)
      if (hashId && chapters.some((chapter) => chapter.id === hashId)) {
        const hashEl = document.getElementById(hashId)
        if (hashEl) {
          const top = hashEl.getBoundingClientRect().top
          if (top >= -40 && top <= window.innerHeight * 0.55) {
            candidate = hashId
          }
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        candidate = chapters[chapters.length - 1].id
      }

      setActiveId((prev) => (prev === candidate ? prev : candidate))
    }

    const scheduleUpdate = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(updateActiveChapter)
    }

    updateActiveChapter()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate, { passive: true })
    window.addEventListener("hashchange", scheduleUpdate)

    let resizeObserver: ResizeObserver | null = null
    if ("ResizeObserver" in window && document.body) {
      resizeObserver = new ResizeObserver(scheduleUpdate)
      resizeObserver.observe(document.body)
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      window.removeEventListener("hashchange", scheduleUpdate)
      resizeObserver?.disconnect()
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth) {
      return
    }
    const activeLink = list.querySelector<HTMLElement>('[aria-current="true"]')
    if (!activeLink) {
      return
    }
    const targetLeft = Math.max(
      0,
      activeLink.offsetLeft - list.clientWidth / 2 + activeLink.offsetWidth / 2
    )
    list.scrollTo({ left: targetLeft, behavior: "smooth" })
  }, [activeId])

  return (
    <nav className="trend-chapter-nav" aria-label="Poglavlja stranice">
      <div className={trendSectionWidth}>
        <ul ref={listRef} className="trend-chapter-list">
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                aria-current={activeId === chapter.id ? "true" : undefined}
                onClick={() => setActiveId(chapter.id)}
                className="trend-chapter-link"
              >
                {chapter.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function LongTermTrend() {
  const [chartInteractive, setChartInteractive] = useState(false)
  const chartFrame = useRef<HTMLIFrameElement>(null)
  const frameRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return
    }
    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)"
    )
    const syncPointerMode = () => {
      setChartInteractive(mediaQuery.matches)
    }
    syncPointerMode()
    mediaQuery.addEventListener("change", syncPointerMode)
    return () => mediaQuery.removeEventListener("change", syncPointerMode)
  }, [])

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return
    }
    const coarseQuery = window.matchMedia("(pointer: coarse), (max-width: 1023px)")
    const frameEl = frameRef.current
    if (!frameEl || !coarseQuery.matches || !chartInteractive) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry && !entry.isIntersecting) {
          setChartInteractive(false)
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(frameEl)
    return () => observer.disconnect()
  }, [chartInteractive])

  return (
    <>
      <Seo {...longTermTrendRoute} />

      <link
        rel="stylesheet"
        href="/dugorocni-trend/trend.css?v=20261218-mobile-ux-2"
        precedence="trend"
      />
      <div className="trend-page group/trend">
        <section className="trend-hero-stage relative border-b border-border/70 bg-background">
          <div
            className={
              trendSectionWidth +
              " relative grid items-center gap-8 py-10 sm:py-12 xl:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] xl:gap-12"
            }
          >
            <div className="trend-hero-copy max-w-3xl min-w-0">
              <h1 className="max-w-4xl text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-5xl lg:text-6xl">
                Dugoročni trend Bitcoina
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-pretty text-muted-foreground sm:text-xl sm:leading-9">
                Promatrajte povijesnu cijenu, središnju power-law putanju i
                halving cikluse u istom interaktivnom prikazu — bez gubljenja
                ranih godina u današnjim redovima veličine.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="trend-main-action min-h-11 px-5 transition-transform duration-150 active:scale-[0.96]"
                >
                  <a href="#interaktivni-graf">
                    Istražite graf
                    <ArrowDown className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="trend-secondary-action h-11 min-h-11 px-5 transition-transform duration-150 active:scale-[0.96]"
                >
                  <a
                    href={FULLSCREEN_CHART_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-link="long-term-trend-fullscreen-hero"
                  >
                    Otvorite preko cijelog zaslona
                    <Expand className="size-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                <a
                  href={LONG_TERM_TREND_GUIDE_PATH}
                  className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  <GraduationCap className="size-4 shrink-0" aria-hidden="true" />
                  <span>
                    Prvi put vidite PL0, korijensku skalu i W0? Prođite interaktivni vodič od nule
                  </span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </p>
            </div>

            <figure className="trend-hero-image w-full min-w-0">
              <img
                className="aspect-[3/2] w-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                src="/images/dugorocni-trend-hero-v1.webp"
                width="1536"
                height="1024"
                alt="Bilježnica s dugoročnom krivuljom, pješčani i sunčani sat na kamenoj terasi uz more"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        <TrendChapterNav />

        <section
          id="interaktivni-graf"
          className="scroll-mt-32 border-b border-border/70 bg-muted/25"
        >
          <div className={trendSectionWidth + " py-12 sm:py-16"}>
            <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
                  <LineChart className="size-4" aria-hidden="true" />
                  Bitcoin na korijenskoj skali
                </div>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
                  Istražite cikluse izravno na grafu
                </h2>
                <p className="mt-3 text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
                  Zumirajte, pomičite prikaz i kliknite stavke legende za
                  uključivanje dodatnih linija modela.
                </p>
                <div className="mt-4 inline-flex items-center gap-2.5 text-sm leading-6 text-muted-foreground">
                  <span className="trend-live-dot" aria-hidden="true" />
                  Aktualna cijena osvježava se svake minute
                </div>
              </div>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="trend-secondary-action min-h-11 px-5 transition-transform duration-150 active:scale-[0.96]"
              >
                <a
                  href={FULLSCREEN_CHART_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-link="long-term-trend-fullscreen-chart"
                >
                  Otvorite graf u novoj kartici
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>

            <figure
              ref={frameRef}
              className="trend-frame"
              data-interactive={chartInteractive ? "true" : "false"}
            >
              <div className="trend-mobile-chart-bar flex items-center justify-between gap-2 border-b border-border/75 bg-card/95 px-3.5 py-2 backdrop-blur-md min-[900px]:hidden">
                <button
                  type="button"
                  aria-controls="trend-chart-frame"
                  aria-pressed={chartInteractive}
                  onClick={() => setChartInteractive((prev) => !prev)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-[background-color,border-color,color,scale] duration-150 active:scale-[0.96] ${
                    chartInteractive
                      ? "trend-main-action"
                      : "border border-border bg-background text-foreground"
                  }`}
                >
                  {chartInteractive ? (
                    <>
                      <LockKeyhole className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>Završite interakciju (otključaj skrolanje)</span>
                    </>
                  ) : (
                    <>
                      <MousePointer2 className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>Aktivirajte zumiranje grafa</span>
                    </>
                  )}
                </button>
                <a
                  href={FULLSCREEN_CHART_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-link="long-term-trend-fullscreen-bar"
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <Expand className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Puni zaslon</span>
                </a>
              </div>
              <div
                className="relative flex flex-col"
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    typeof window !== "undefined" &&
                    window.innerWidth >= 1024
                  ) {
                    setChartInteractive(true)
                  }
                }}
              >
                <iframe
                  id="trend-chart-frame"
                  ref={chartFrame}
                  className={`block h-[clamp(420px,62svh,500px)] w-full border-0 sm:h-[580px] md:h-[760px] lg:h-[min(78vh,900px)] lg:min-h-[720px] ${
                    chartInteractive ? "" : "pointer-events-none select-none"
                  }`}
                  src={EMBEDDED_CHART_PATH}
                  title="Interaktivni graf dugoročnog trenda Bitcoina"
                  loading="eager"
                  tabIndex={chartInteractive ? 0 : -1}
                  allowFullScreen
                />

                <div
                  className={
                    chartInteractive
                      ? "pointer-events-none z-10 hidden min-[900px]:block min-[900px]:absolute min-[900px]:inset-0 min-[900px]:p-6"
                      : "trend-activation-backdrop absolute inset-0 z-10"
                  }
                >
                  <button
                    type="button"
                    className={
                      chartInteractive
                        ? "trend-activation pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-foreground min-[900px]:sticky min-[900px]:top-32"
                        : "absolute inset-0 flex cursor-pointer items-center justify-center p-4 text-center focus-visible:ring-3 focus-visible:ring-primary focus-visible:ring-inset"
                    }
                    aria-controls="trend-chart-frame"
                    aria-pressed={chartInteractive}
                    aria-label={
                      chartInteractive
                        ? "Završite interakciju"
                        : "Aktivirajte interaktivni graf"
                    }
                    onClick={(event) => {
                      if (!chartInteractive && event.detail === 0) {
                        requestAnimationFrame(() => chartFrame.current?.focus())
                      }
                      setChartInteractive(!chartInteractive)
                    }}
                  >
                    {chartInteractive ? (
                      <>
                        <span className="icon-morph" aria-hidden="true">
                          <LockKeyhole
                            className="icon-morph__item size-4"
                            data-visible="true"
                          />
                        </span>
                        Završite interakciju
                      </>
                    ) : (
                      <span className="trend-activation flex max-w-[310px] items-start gap-3 rounded-xl px-5 py-4 text-left">
                        <span className="icon-morph mt-0.5 size-5" aria-hidden="true">
                          <MousePointer2
                            className="icon-morph__item size-5 text-primary"
                            data-visible="true"
                          />
                        </span>
                        <span>
                          <strong className="block text-sm font-semibold text-foreground">
                            Aktivirajte graf
                          </strong>
                          <span className="mt-1 block text-xs leading-5 text-pretty text-muted-foreground">
                            Aktivirajte graf za zumiranje i odabir linija.
                          </span>
                        </span>
                      </span>
                    )}
                  </button>
                </div>
              </div>

              <figcaption className="trend-caption border-t border-border px-5 py-4 text-sm leading-6 text-pretty text-muted-foreground sm:px-6 sm:py-5">
                <p className="hidden items-center gap-2 group-has-[#oznacena-razdoblja]/trend:flex">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-5 shrink-0 rounded-sm bg-[#ba7821]"
                  />
                  <a
                    href="#oznacena-razdoblja"
                    className="font-medium underline underline-offset-4"
                  >
                    Označena razdoblja · povratak na datume
                  </a>
                </p>
                <ul className="trend-keys" aria-label="Oznake na grafu">
                  {chartKeys.map(({ series, label }) => (
                    <li key={series}>
                      <TrendMark series={series} />
                      {label}
                    </li>
                  ))}
                </ul>
                <p>
                  Odaberite stavku u legendi za prikaz ili skrivanje linije.
                  Gumb „Završite interakciju” vraća vas na pomicanje stranice.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        <LongTermTrendAnalysis onOpenChart={() => setChartInteractive(true)} />

        <section
          id="kako-citati-prikaz"
          className="trend-reveal-section scroll-mt-32 bg-background"
        >
          <div
            className={
              trendSectionWidth +
              " grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20 lg:py-24"
            }
          >
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-primary">
                <BookOpenText className="size-4" aria-hidden="true" />
                Kako čitati prikaz
              </div>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
                Koju skalu odabrati?
              </h2>
              <p className="mt-5 text-base leading-8 text-pretty text-muted-foreground sm:text-lg">
                <strong className="text-foreground">Korijenska skala</strong>{" "}
                zadani je prikaz. Na njoj je PL0 gotovo ravan pravac pa je lako
                pratiti kako se cijena i valna putanja W0 udaljavaju od trenda i
                ponovno mu se približavaju kroz cikluse.
              </p>
              <p className="mt-4 text-base leading-8 text-pretty text-muted-foreground sm:text-lg">
                <strong className="text-foreground">Logaritamsku skalu</strong>{" "}
                odaberite kad uspoređujete postotne promjene iz različitih
                razdoblja. Rast s 1 na 10 USD na njoj zauzima isti okomiti
                razmak kao rast sa 100 na 1.000 USD. U oba se slučaja cijena
                povećala deset puta.
              </p>
              <figure
                className="mt-4 max-w-md"
                aria-label="Logaritamska skala u dolarima. Svaki korak množi cijenu s deset."
              >
                <div
                  aria-hidden="true"
                  className="relative grid grid-cols-4 text-center text-xs font-medium text-muted-foreground tabular-nums"
                >
                  <div className="absolute inset-x-[12.5%] top-1 h-px bg-[var(--trend-guide)]" />
                  {["1 USD", "10 USD", "100 USD", "1.000 USD"].map((amount) => (
                    <span
                      key={amount}
                      className="relative flex flex-col items-center gap-2"
                    >
                      <span className="h-2 w-0.5 bg-[var(--trend-guide)]" />
                      {amount}
                    </span>
                  ))}
                </div>
              </figure>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Skalu promijenite gumbom „Skala cijene” u alatnoj traci grafa.
              </p>
              <a
                className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4"
                href="#kako-tumaciti-trend"
              >
                Zašto se pojasevi sužavaju i što mjeri R²?
              </a>
              <p className="mt-2">
                <a
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4"
                  href={LONG_TERM_TREND_GUIDE_PATH}
                >
                  Kako rade korijenska i logaritamska skala od osnova? →
                </a>
              </p>
            </div>

            <div className="divide-y divide-border/45 border-y border-border/45">
              {readingKeys.map((item) => (
                <article
                  key={item.title}
                  className="grid grid-cols-[auto_1fr] gap-4 py-6 sm:gap-5 sm:py-7"
                >
                  <span className="trend-guide-mark">
                    <TrendMark series={item.series} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-7 text-pretty text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ReadingEssay />

        <section className="border-t border-border/70 bg-background">
          <div className={trendSectionWidth + " space-y-6 py-12 sm:py-16"}>
            <a
              href="/dugorocni-trend/zlato/"
              className="trend-surface-card flex flex-col gap-5 rounded-2xl border border-border/75 bg-card p-6 transition-colors hover:border-primary/45 sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span
                  className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-muted/50 text-primary"
                  aria-hidden="true"
                >
                  <Scale className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                    Usporedba s fizičkim zlatom
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-foreground sm:text-xl">
                    Bitcoin vs. Zlato — dugoročni odnos kroz grame zlata i zakon
                    potencije
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-sm leading-6 text-muted-foreground">
                    Pogledajte kako se vrijednost jednog Bitcoina u gramima
                    zlata (i grama zlata u satoshijima) kreće kroz cikluse sve
                    do H12 bez šuma fiat valuta.
                  </p>
                </div>
              </div>
              <span className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-primary">
                Istražite graf
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </a>

            <div className="trend-surface-card flex flex-col gap-6 rounded-2xl border border-border/75 bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                  Osobni kontekst
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-balance text-foreground sm:text-3xl">
                  Što današnja PL zona znači za vaša pisana pravila?
                </h2>
                <p className="mt-3 text-base leading-7 text-pretty text-muted-foreground">
                  Power-law model opisuje dugoročni ritam mreže, ali ne poznaje
                  vaš novčani tok, obveze ni vremenski horizont. Ako želite
                  povezati tržišnu fazu s osobnim imovinskim pravilima, možemo
                  to mirno proći u razgovoru.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="trend-main-action min-h-11 shrink-0 px-5 transition-transform duration-150 active:scale-[0.96]"
              >
                <a href="/razgovor/?tema=imovina">
                  Razgovarajte o svojoj imovini
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-t border-border/70 bg-muted/30">
          <div className={trendSectionWidth + " py-10"}>
            <p className="max-w-5xl text-sm leading-7 text-pretty text-muted-foreground">
              <strong className="font-semibold text-foreground">
                Napomena:
              </strong>{" "}
              graf služi isključivo u edukativne i informativne svrhe.
              Matematički model pojednostavljuje stvarno tržište, nije
              financijski savjet i nije jamstvo budućih rezultata. Interaktivni
              prikaz izrađen je prema javno dostupnom modelu{" "}
              <a
                className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                href="https://bitcoinwave.net/rootchart.htm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bitcoin Wave
              </a>
              . Ako želite razumjeti kako blokovi, halving i prilagodba težine
              rade u samom protokolu, pogledajte i interaktivni vodič{" "}
              <a
                className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                href="/kako-bitcoin-radi/"
              >
                Kako Bitcoin radi
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
