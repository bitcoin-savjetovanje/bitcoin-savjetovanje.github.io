import { trendSectionWidth } from "@/components/long-term-trend/trendLayout"
import { ArrowRight, Compass, GraduationCap, SlidersHorizontal, Sparkles, TrendingUp } from "lucide-react"
import { TrendMark } from "./TrendMark"
import { Button } from "@/components/ui/button"
import { LONG_TERM_TREND_GUIDE_PATH } from "@/content/site"
import { powerLawPrice } from "../../../public/dugorocni-trend/graf/model.mjs"

const money = (n: number) =>
  n.toLocaleString("hr-HR", { maximumFractionDigits: 2 }) + " USD"
const mathStyle =
  "mt-3 text-xl font-semibold leading-relaxed tracking-tight text-foreground sm:text-2xl"
const panelStyle = "rounded-2xl border border-border/70 bg-card p-5 sm:p-7"

function RootFormula() {
  return (
    <>
      PL0 = 10<sup>1,47</sup> × H<sup>5,38</sup>
    </>
  )
}

function WaveFormula() {
  return (
    <>
      W0 = PL0 × 10<sup>A × S</sup>
    </>
  )
}

const tutorialActs = [
  {
    icon: SlidersHorizontal,
    label: "Čin I · Alati od nule",
    detail: "Broj H, potencije, korijenska skala i logaritmi bez školskog grča.",
  },
  {
    icon: TrendingUp,
    label: "Čin II · Zelena linija PL0",
    detail: "Igra pogađanja trenda na stvarnoj povijesti i otkud dolaze 1,47 i 5,38.",
  },
  {
    icon: Sparkles,
    label: "Čin III · Valovi i pojasevi",
    detail: "Amplituda koja slabi, panoramski kotač za sinus, pomak d i pod rudara.",
  },
  {
    icon: Compass,
    label: "Čin IV · Svakodnevno čitanje",
    detail: "Četiri instrumenta, što mjeri R² i otvoreni Rendgen modela.",
  },
] as const

export function TrendModelLesson() {
  return (
    <section
      id="formule-modela"
      className="scroll-mt-24 border-b border-border/70 bg-background"
    >
      <div className={trendSectionWidth + " py-16 sm:py-20"}>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Kako se računaju PL0 i W0?
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
          Obje linije polaze od visine bloka. PL0 daje središnju cijenu modela u
          dolarima. W0 dodaje val koji tu cijenu tijekom ciklusa podiže i
          spušta.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className={panelStyle}>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <TrendMark series="model" />
              PL0 · dugoročni trend
            </h3>
            <p className={mathStyle}>
              <RootFormula />
            </p>
            <p className="mt-3 leading-7">
              H = visina bloka ÷ 210.000. Na bloku 840.000 vrijedi H = 4 i PL0
              iznosi približno {money(powerLawPrice(4, 0))}.
            </p>
          </article>
          <article className={panelStyle}>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <TrendMark series="wave" />
              W0 · ciklička linija
            </h3>
            <p className={mathStyle}>
              <WaveFormula />
            </p>
            <p className="mt-3 leading-7">
              A = 0,79<sup>H + 1</sup> određuje veličinu vala. S = sin(2π × (H −
              d)) određuje položaj u valu. Pozitivan S podiže W0 iznad PL0,
              negativan ga spušta ispod, a pri S = 0 linije se sijeku.
            </p>
            <details className="mt-4 border-t border-border/70 pt-3">
              <summary className="cursor-pointer py-1 font-medium text-primary">
                Kako se računa pomak d?
              </summary>
              <p className="mt-2 leading-7">
                Od bloka 688.800 (H ≥ 3,28) vrijedi d = 0,025, odnosno 5.250
                blokova. Za ranije blokove pomak se mijenja prema formuli
              </p>
              <p className="mt-2 leading-7">
                d = 0,025 + 0,3<sup>H − 0,05</sup> × [1,05 + cos(2,5 × (H +
                0,15))].
              </p>
            </details>
          </article>
        </div>

        <div
          id="lekcija-pl0-w0"
          className="mt-10 scroll-mt-24 rounded-2xl border border-border/70 bg-muted/35 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <GraduationCap className="size-4" aria-hidden="true" />
                Interaktivni vodič od nule
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
                Od +, −, ×, ÷ do cijelog modela — u 11 interaktivnih stanica
              </h3>
              <p className="mt-3 text-base leading-7 text-pretty text-muted-foreground">
                Ako su vam potencije, korjenovanje, logaritmi ili sinus ostali u
                magli iz škole, ovaj zasebni vodič provest će vas rukom kroz
                svaki komadić formule na stvarnim podacima Bitcoina.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="trend-main-action min-h-12 shrink-0 px-6 text-base font-semibold"
            >
              <a href={LONG_TERM_TREND_GUIDE_PATH}>
                Pokrenite interaktivni vodič
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {tutorialActs.map(({ icon: Icon, label, detail }) => (
              <article
                key={label}
                className="rounded-xl border border-border/70 bg-card p-4 sm:p-5"
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {label}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
