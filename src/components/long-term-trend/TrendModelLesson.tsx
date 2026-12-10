import { trendSectionWidth } from "@/components/long-term-trend/trendLayout"
import { flushSync } from "react-dom"
import { useRef, useState, type CSSProperties, type ReactNode } from "react"
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  GraduationCap,
  RotateCcw,
  Blocks,
  Superscript,
  Ruler,
  TrendingUp,
  Waves,
  Minimize2,
  Timer,
  Calculator,
} from "lucide-react"
import { TrendMark } from "./TrendMark"
import { Button } from "@/components/ui/button"
import { LONG_TERM_TREND_GUIDE_PATH } from "@/content/site"
import {
  PARAMETERS,
  powerLawPrice,
  waveDelay,
  wavePrice,
} from "../../../public/dugorocni-trend/graf/model.mjs"

const number = (n: number, digits = 3) =>
  n.toLocaleString("hr-HR", { maximumFractionDigits: digits })
const money = (n: number) => number(n, 2) + " USD"
const steps = [
  { title: "Od bloka do broja H", icon: Blocks },
  { title: "Što znači potencija?", icon: Superscript },
  { title: "Kako čitati logaritamsku skalu?", icon: Ruler },
  { title: "Izračunajte PL0", icon: TrendingUp },
  { title: "Pratite jedan val", icon: Waves },
  { title: "Zašto val slabi?", icon: Minimize2 },
  { title: "Kada dolazi vrh?", icon: Timer },
  { title: "Spojite sve u W0", icon: Calculator },
]
const mathStyle =
  "mt-3 text-xl font-semibold leading-relaxed tracking-tight text-foreground sm:text-2xl"
const panelStyle =
  "trend-surface-card rounded-2xl border border-border/75 bg-card p-6 sm:p-8"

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

function Slider({
  label,
  min,
  max,
  step = 1,
  value,
  display,
  change,
}: {
  label: string
  min: number
  max: number
  step?: number
  value: number
  display: string
  change: (value: number) => void
}) {
  const progress =
    max > min ? `${(((value - min) / (max - min)) * 100).toFixed(2)}%` : "0%"
  return (
    <label className="mt-5 grid gap-2">
      <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm font-medium">
        <span>{label}</span>
        <strong className="tabular-nums">{display}</strong>
      </span>
      <input
        className="trend-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--range-progress": progress } as CSSProperties}
        aria-valuetext={display}
        onChange={(event) => change(event.currentTarget.valueAsNumber)}
      />
    </label>
  )
}

function Reading({ children }: { children: ReactNode }) {
  return (
    <div
      className="mt-4 rounded-xl bg-muted/40 p-5 text-base leading-7 text-foreground sm:p-6"
      aria-live="polite"
    >
      {children}
    </div>
  )
}

function SineDiagram({ phase }: { phase: number }) {
  const x = (p: number) => 22 + p * 266
  const y = (p: number) => 53 - 35 * Math.sin(2 * Math.PI * p)
  const points = Array.from(
    { length: 101 },
    (_, i) => x(i / 100) + "," + y(i / 100)
  ).join(" ")
  const px = x(phase)
  const py = y(phase)
  return (
    <svg
      viewBox="0 0 300 106"
      className="mt-4 block w-full max-w-lg text-primary"
      aria-hidden="true"
    >
      <text x="10" y="21" textAnchor="middle" fill="var(--trend-muted)" fontSize="9">
        +1
      </text>
      <text x="10" y="56" textAnchor="middle" fill="var(--trend-muted)" fontSize="9">
        0
      </text>
      <text x="10" y="91" textAnchor="middle" fill="var(--trend-muted)" fontSize="9">
        −1
      </text>
      <line
        x1="22"
        y1="53"
        x2="288"
        y2="53"
        stroke="currentColor"
        opacity=".3"
        strokeDasharray="3 4"
      />
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <line
        x1={px}
        y1="53"
        x2={px}
        y2={py}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 3"
        opacity="0.7"
      />
      <circle cx={px} cy={py} r="10" fill="currentColor" opacity="0.16" />
      <circle cx={px} cy={py} r="5" fill="currentColor" />
      {[0, 0.25, 0.5, 0.75, 1].map((p) => (
        <text
          key={p}
          x={x(p)}
          y="102"
          textAnchor="middle"
          fill="currentColor"
          fontSize="10"
        >
          {number(p * 100)} %
        </text>
      ))}
    </svg>
  )
}

export function TrendModelLesson() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState<"forward" | "backward" | null>(null)
  const [block, setBlock] = useState(840000)
  const [power, setPower] = useState(3)
  const [decade, setDecade] = useState(2)
  const [phase, setPhase] = useState(0.25)
  const StepIcon = steps[step].icon
  const titleRef = useRef<HTMLHeadingElement>(null)
  const h = block / PARAMETERS.blocksPerH
  const pl0 = powerLawPrice(h, 0)
  const amplitude = PARAMETERS.wave.decayBase ** (h + 1)
  const delay = waveDelay(h)
  const signal = Math.sin(2 * Math.PI * (h - delay))
  const factor = 10 ** (amplitude * signal)
  const w0 = wavePrice(h, 0)
  const selectedBlock = (
    <Slider
      label="Visina bloka"
      min={52500}
      max={1260000}
      step={5250}
      value={block}
      display={number(block)}
      change={setBlock}
    />
  )
  const goToStep = (next: number, focusTitle = false) => {
    setDirection(next >= step ? "forward" : "backward")
    if (focusTitle) {
      flushSync(() => setStep(next))
      titleRef.current?.focus()
    } else {
      setStep(next)
    }
  }
  const restart = () => {
    setBlock(840000)
    setPower(3)
    setDecade(2)
    setPhase(0.25)
    setDirection("backward")
    flushSync(() => setStep(0))
    titleRef.current?.focus()
  }

  return (
    <section
      id="formule-modela"
      className="trend-reveal-section scroll-mt-32 border-b border-border/70 bg-background"
    >
      <div className={trendSectionWidth + " py-16 sm:py-24"}>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Kako se računaju PL0 i W0?
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
          Obje linije polaze od visine bloka. PL0 daje središnju cijenu modela u
          dolarima. W0 dodaje val koji tu cijenu tijekom ciklusa podiže i
          spušta.
        </p>
        <div className="mt-7 grid gap-5 sm:gap-6 md:grid-cols-2">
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
            <details className="trend-details mt-5 border-t border-border/45 pt-4">
              <summary className="flex cursor-pointer items-center justify-between gap-2 py-1 font-medium text-primary">
                <span>Kako se računa pomak d?</span>
                <ChevronDown
                  className="trend-details-chevron size-4 shrink-0"
                  aria-hidden="true"
                />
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

        <div className="mt-8 rounded-2xl border border-border/75 bg-muted/35 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <GraduationCap className="size-4" aria-hidden="true" />
                Želite proći sve od potpune nule?
              </p>
              <p className="mt-1.5 text-base leading-7 text-pretty text-muted-foreground">
                Ako su vam potencije, korjenovanje, logaritmi ili sinus ostali u
                magli iz škole, otvorite puni interaktivni vodič s 11 stanica
                i otvorenim Rendgenom modela.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="trend-main-action min-h-11 shrink-0 px-5 font-semibold transition-transform duration-150 active:scale-[0.96]"
            >
              <a href={LONG_TERM_TREND_GUIDE_PATH}>
                Otvorite puni interaktivni vodič
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div id="lekcija-pl0-w0" className="mt-10 scroll-mt-24">
          <h3 className="text-2xl font-semibold">Od prvog bloka do formule</h3>
          <p className="mt-2 leading-7 text-muted-foreground">
            Pomičite klizače i pratite kako se mijenja rezultat. Svaki korak
            uvodi jedan dio računa.
          </p>
          <div className={panelStyle + " mt-5"}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="shrink-0 text-sm font-semibold text-muted-foreground tabular-nums">
                Korak {step + 1} od {steps.length}
              </span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1" role="group" aria-label="Odabir koraka lekcije">
                  {steps.map((s, idx) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => goToStep(idx)}
                      aria-current={idx === step ? "step" : undefined}
                      aria-label={`Korak ${idx + 1}: ${s.title}`}
                      className={`inline-flex size-7 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-[background-color,color,scale] duration-150 active:scale-[0.96] ${
                        idx === step
                          ? "bg-primary text-primary-foreground"
                          : idx < step
                            ? "bg-primary/18 text-foreground hover:bg-primary/28"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <span
                  className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-muted sm:flex"
                  role="progressbar"
                  aria-label="Napredak kroz lekciju"
                  aria-valuemin={0}
                  aria-valuemax={steps.length}
                  aria-valuenow={step + 1}
                >
                  <span
                    className="h-full bg-primary transition-[width] duration-200"
                    style={{ width: ((step + 1) / steps.length) * 100 + "%" }}
                  />
                </span>
              </div>
            </div>
            <div
              key={step}
              className={
                direction === "forward"
                  ? "trend-lesson-stage--forward"
                  : direction === "backward"
                    ? "trend-lesson-stage--backward"
                    : ""
              }
            >
              <h4
                ref={titleRef}
                tabIndex={-1}
                className="mt-4 flex scroll-mt-24 items-center gap-2 text-xl font-semibold sm:text-2xl"
              >
                <StepIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary"
                />
                {steps[step].title}
              </h4>
              <div className="mt-3 leading-7 lg:grid lg:grid-flow-row-dense lg:grid-cols-2 lg:items-start lg:gap-x-10 lg:[&>p]:col-start-1">
              {step === 0 && (
                <>
                  <p>
                    Svaki novi blok dobiva sljedeći redni broj. Taj broj zovemo
                    visinom bloka. Svakih 210.000 blokova prepolovi se
                    subvencija koju rudari dobivaju za novi blok. Model taj
                    razmak uzima kao jednu jedinicu vremena, H.
                  </p>
                  <p className="mt-2">
                    Pomaknite klizač na 420.000. Koliko skupina od 210.000
                    blokova stane u taj broj?
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    {selectedBlock}
                    <Reading>
                      {number(block)} ÷ 210.000 = <strong>{number(h)}</strong>.
                      Toliko je ciklusa prošlo od početka.
                    </Reading>
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <p>
                    Mali podignuti broj zove se eksponent. Zapis 2³ znači da u
                    umnošku imamo tri dvojke. Promijenite eksponent i pogledajte
                    račun.
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    <Slider
                      label="Eksponent"
                      min={1}
                      max={5}
                      value={power}
                      display={number(power)}
                      change={setPower}
                    />
                    <Reading>
                      2<sup>{power}</sup> ={" "}
                      {Array.from({ length: power }, () => "2").join(" × ")} ={" "}
                      <strong>{number(2 ** power)}</strong>.
                    </Reading>
                  </div>
                  <p className="mt-3">
                    Eksponent može biti i između dva cijela broja. Na primjer, 2
                    <sup>2,5</sup> je oko 5,66, između 2² = 4 i 2³ = 8. Tako
                    ćemo moći čitati i H<sup>5,38</sup>.
                  </p>
                </>
              )}
              {step === 2 && (
                <>
                  <p>
                    Na ravnalu jednak razmak znači jednak dodatak. Na
                    logaritamskoj skali s bazom 10 jednak razmak znači množenje
                    s 10. Zato su 1, 10 i 100 jednako razmaknuti iako su razlike
                    9 i 90.
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    <Slider
                      label="Položaj na logaritamskoj skali"
                      min={-2}
                      max={4}
                      value={decade}
                      display={number(decade)}
                      change={setDecade}
                    />
                    <Reading>
                      10<sup>{decade}</sup> ={" "}
                      <strong>{number(10 ** decade)} USD</strong>. Obrnuto,
                      log₁₀(
                      {number(10 ** decade)}) = {decade}.
                    </Reading>
                  </div>
                  <p className="mt-3">
                    Logaritam odgovara na pitanje „Na koju potenciju treba
                    podići 10 da dobijem ovaj broj?” Pokušajte s −1. Jedan korak
                    ulijevo od 1 daje 0,1 USD.
                  </p>
                </>
              )}
              {step === 3 && (
                <>
                  <p>
                    Za PL0 trebaju dvije postavke modela. Broj 10<sup>1,47</sup>{" "}
                    daje početni faktor od približno 29,51. Eksponent 5,38
                    određuje koliko brzo cijena modela raste s H. Odaberite blok
                    i pomnožite ta dva dijela.
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    {selectedBlock}
                    <Reading>
                      H = {number(h)}
                      <br />H<sup>5,38</sup> ≈ {number(h ** 5.38)}
                      <br />
                      <strong>
                        PL0 ≈ {number(10 ** 1.47)} × {number(h ** 5.38)} ≈{" "}
                        {money(pl0)}
                      </strong>
                    </Reading>
                  </div>
                </>
              )}
              {step === 4 && (
                <>
                  <p>
                    Zamislite točku na rubu kotača. Kreće s desne strane na
                    srednjoj visini i okreće se prema gore. Njezina visina
                    tijekom jednog okreta ide od 0 do +1, zatim do 0, do −1 i
                    natrag do 0. Tu visinu opisuje sinus.
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    <SineDiagram phase={phase} />
                    <Slider
                      label="Dio okreta"
                      min={0}
                      max={1}
                      step={0.05}
                      value={phase}
                      display={number(phase * 100) + " %"}
                      change={setPhase}
                    />
                    <Reading>
                      Na {number(phase * 100)} % okreta sinus je{" "}
                      <strong>
                        {number(
                          Math.abs(Math.sin(2 * Math.PI * phase)) < 1e-10
                            ? 0
                            : Math.sin(2 * Math.PI * phase)
                        )}
                      </strong>
                      .
                    </Reading>
                  </div>
                  <p className="mt-3">
                    U formuli se cijeli okret piše 2π. Broj π približno je 3,14.
                    Za četvrtinu okreta zato pišemo sin(2π × 0,25) = 1.
                  </p>
                </>
              )}
              {step === 5 && (
                <>
                  <p>
                    Amplituda govori koliko daleko val doseže od sredine. Model
                    mjeri tu udaljenost na logaritamskoj skali. Povećajte H za
                    jedan cijeli ciklus i usporedite dvije vrijednosti.
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    {selectedBlock}
                    <Reading>
                      Pri H = {number(h)} amplituda A = 0,79
                      <sup>{number(h + 1)}</sup> ≈{" "}
                      <strong>{number(amplitude, 4)}</strong>.<br />
                      Jedan ciklus poslije iznosi {number(amplitude * 0.79, 4)}.
                    </Reading>
                  </div>
                  <p className="mt-3">
                    Svaki ciklus ostaje 79 % prethodne amplitude, što je
                    smanjenje od 21 %.
                  </p>
                </>
              )}
              {step === 6 && (
                <>
                  <p>
                    Ako isti val krene malo kasnije, i njegov vrh stiže kasnije.
                    Taj pomak označavamo s d. Prije računanja sinusa od H
                    oduzmemo d. Isprobajte blok s jedne i druge strane visine
                    688.800.
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    {selectedBlock}
                    <Reading>
                      H = {number(h)} · d ≈ {number(delay, 4)} ciklusa
                      <br />
                      Položaj u računu je H − d ≈ {number(h - delay, 4)}.<br />
                      <strong>
                        S = sin(2π × (H − d)) ≈ {number(signal, 4)}
                      </strong>
                    </Reading>
                  </div>
                  <p className="mt-3">
                    Za H ≥ 3,28 pomak je stalan. Raniji pomak koristi i kosinus,
                    koji na istom kotaču prati vodoravni položaj točke. Na
                    početku okreta kosinus je 1, a nakon četvrtine okreta 0.
                  </p>
                </>
              )}
              {step === 7 && (
                <>
                  <p>
                    Odaberite blok. Izračunajte PL0, pomnožite amplitudu A sa
                    sinusom S pa podignite 10 na dobiveni eksponent. Time ste
                    dobili broj kojim treba pomnožiti PL0.
                  </p>
                  <div className="min-w-0 lg:col-start-2 lg:row-span-5 lg:row-start-1">
                    {selectedBlock}
                    <Reading>
                      <ol className="list-decimal space-y-2 pl-5">
                        <li>
                          H = {number(h)} daje PL0 ≈ {money(pl0)}.
                        </li>
                        <li>
                          A × S ≈ {number(amplitude, 4)} × ({number(signal, 4)})
                          ≈ {number(amplitude * signal, 4)}.
                        </li>
                        <li>
                          Faktor vala = 10
                          <sup>{number(amplitude * signal, 4)}</sup> ≈{" "}
                          {number(factor, 4)}.
                        </li>
                        <li>
                          <strong>
                            W0 ≈ {number(pl0, 2)} × {number(factor, 4)} ≈{" "}
                            {money(w0)}.
                          </strong>
                        </li>
                      </ol>
                    </Reading>
                  </div>
                  <p className="mt-4 font-medium">
                    Kad uvrstite A i S, cijeli račun možete zapisati u jednom
                    retku.
                  </p>
                  <p
                    className="my-3 text-lg leading-loose"
                    aria-label="W nula jednako je PL nula puta deset na eksponent koji čine amplituda puta sinus"
                  >
                    W0 = PL0 × 10
                    <sup>
                      0,79<sup>H + 1</sup> × sin(2π × (H − d))
                    </sup>
                  </p>
                  <p className="mt-3">
                    Faktor veći od 1 stavlja W0 iznad PL0, a faktor manji od 1
                    ispod njega. Za drugi primjer promijenite visinu bloka.
                  </p>
                </>
              )}
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/45 pt-5">
              <Button
                type="button"
                variant="outline"
                disabled={step === 0}
                onClick={() => goToStep(step - 1, true)}
                className="min-h-11 transition-transform duration-150 active:scale-[0.96]"
              >
                <ArrowLeft aria-hidden="true" />
                Natrag
              </Button>
              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => goToStep(step + 1, true)}
                  className="min-h-11 transition-transform duration-150 active:scale-[0.96]"
                >
                  Sljedeći korak
                  <ArrowRight aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={restart}
                  className="min-h-11 transition-transform duration-150 active:scale-[0.96]"
                >
                  <RotateCcw aria-hidden="true" />
                  Ponovite lekciju
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
