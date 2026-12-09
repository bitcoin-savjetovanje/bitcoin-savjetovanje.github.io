import { useEffect, useMemo, useState } from "react"
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Layers,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatDate } from "@/lib/formatDate"
import {
  PARAMETERS,
  computeCustomPowerLawR2,
  customBandAndWave,
  hForBlock,
  powerLawMedianPrice,
  priceToRoot,
  simulateDailyReading,
} from "@/lib/trendTutorialMath"
import { CONVERSATION_PATH, LONG_TERM_TREND_PATH, SUPPORT_WORK_PATH } from "@/content/site"
import { Needle } from "../RatioGauge"
import {
  AnalogyBox,
  HumorAside,
  MicroChallenge,
  StationHeader,
  TactileSlider,
  TakeawayCard,
} from "./TutorialPrimitives"
import {
  ACTS,
  STATIONS,
  fmtFixed,
  fmtNum,
  fmtPct,
  fmtUsd,
  type TutorialDataContext,
} from "./types"

function formatZoneName(zone: ReturnType<typeof simulateDailyReading>["zone"]) {
  if (!zone) return "—"
  const lbl = (n: number) => (n < 0 ? `PL−${Math.abs(n)}` : `PL${n}`)
  if (zone.kind === "below") return `Ispod ${lbl(zone.upperLevel ?? -3)}`
  if (zone.kind === "above") return `Iznad ${lbl(zone.lowerLevel ?? 5)}`
  return `Između ${lbl(zone.lowerLevel ?? 0)} i ${lbl(zone.upperLevel ?? 1)}`
}

/* -------------------------------------------------------------------------- */
/* Stanica 10: Četiri svakodnevna instrumenta                                 */
/* -------------------------------------------------------------------------- */

export function StationTenDailyCompass({ ctx }: { ctx: TutorialDataContext }) {
  const currentPl0 = powerLawMedianPrice(hForBlock(ctx.liveBlock))
  const [manualSimPrice, setSimPrice] = useState<number | null>(null)
  const simPrice = manualSimPrice ?? ctx.livePrice

  const reading = useMemo(
    () =>
      simulateDailyReading({
        price: simPrice,
        block: ctx.liveBlock,
        date: ctx.liveDate,
        mapper: ctx.mapper,
        points: ctx.historicalPoints,
      }),
    [simPrice, ctx.liveBlock, ctx.liveDate, ctx.mapper, ctx.historicalPoints]
  )

  const solved = reading.ratioPl0 >= 0.95 && reading.ratioPl0 <= 1.05

  useEffect(() => {
    if (solved) ctx.onComplete(9)
  }, [solved, ctx])

  const minSim = Math.max(1_000, Math.round(currentPl0 * 0.3))
  const maxSim = Math.round(currentPl0 * 4)

  const timingLabel = (() => {
    if (!reading.equivalentDate || reading.daysDelta === null) {
      return "Ekvivalentni datum je izvan raspona."
    }
    if (Math.abs(reading.daysDelta) <= 14) {
      return `Tržište i PL0 su poravnati (${formatDate(reading.equivalentDate)}).`
    }
    const years = Math.abs(reading.daysDelta) / 365.25
    const span =
      years >= 1
        ? `${fmtFixed(years, 1)} god.`
        : `${Math.round(Math.abs(reading.daysDelta) / 30.4)} mj.`
    return reading.daysDelta < 0
      ? `PL0 je ovu cijenu imao ${formatDate(reading.equivalentDate)} (~${span} iza modela).`
      : `PL0 ovu cijenu doseže ${formatDate(reading.equivalentDate)} (~${span} ispred modela).`
  })()

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[9]}
        actEyebrow={ACTS[3].eyebrow}
        isCompleted={ctx.completed.includes(9)}
      />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.27fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox title="Kako čitati glavni graf za 30 sekundi dnevno">
            <p>
              Kad otvorite{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs font-semibold">
                /dugorocni-trend/
              </code>
              , stranica vam daje <strong>četiri jednostavna kompasa</strong>:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Omjer i kazaljka:</strong> ako stojite u sobi sa 100
                ranijih dana, koliki je postotak dana imao nižu cijenu u odnosu
                na tadašnji PL0?
              </li>
              <li>
                <strong>PL zona:</strong> u kojoj „voznoj traci” (npr. PL−1 do
                PL0) cijena danas boravi.
              </li>
              <li>
                <strong>Ekvivalentni datum:</strong> kojeg je dana središnja
                zelena linija bila (ili će biti) na današnjoj cijeni.
              </li>
              <li>
                <strong>CAGR:</strong> prosječna godišnja „brzina na autoputu”
                potrebna da današnja cijena dođe do budućeg PL0.
              </li>
            </ul>
          </AnalogyBox>

          <TakeawayCard>
            Stvarna današnja cijena ({fmtUsd(ctx.livePrice)}) daje omjer{" "}
            <strong className="text-foreground tabular-nums">
              {fmtFixed(ctx.livePrice / currentPl0, 2)}× PL0
            </strong>
            . Igrajte se s lažnom cijenom desno i gledajte kako sva četiri
            kompasa reagiraju u istom trenutku!
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/75 bg-background/60 p-4">
            <div className="tabular-nums">
              <p className="text-xs font-medium text-muted-foreground">
                Simulirana cijena BTC-a (blok {fmtNum(ctx.liveBlock, 0)})
              </p>
              <p className="text-2xl font-semibold text-[var(--trend-btc)]">
                {fmtUsd(simPrice)}{" "}
                <span className="text-sm font-medium text-muted-foreground">
                  ({fmtFixed(reading.ratioPl0, 2)}× PL0)
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSimPrice(null)}
              className="trend-tutorial-press inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Stvarna cijena ({fmtUsd(ctx.livePrice)})
            </button>
          </div>

          <TactileSlider
            label="Pomaknite simuliranu cijenu"
            min={minSim}
            max={maxSim}
            step={500}
            value={Math.min(maxSim, Math.max(minSim, simPrice))}
            display={`${fmtUsd(simPrice)} (${fmtFixed(reading.ratioPl0, 2)}× PL0)`}
            onChange={setSimPrice}
            presets={[
              { label: "0,5× PL0 (jeftino)", value: Math.round(currentPl0 * 0.5) },
              { label: "1,0× PL0 (sredina)", value: Math.round(currentPl0) },
              { label: "2,0× PL0 (zagrijano)", value: Math.round(currentPl0 * 2) },
              { label: "3,5× PL0 (euforija)", value: Math.round(currentPl0 * 3.5) },
            ]}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {/* 1. Gauge */}
            <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <TrendingUp className="size-4 text-[var(--trend-pl0)]" aria-hidden="true" />
                1. Kazaljka omjera (PL0)
              </p>
              <div className="text-[var(--trend-pl0)]">
                <Needle
                  share={reading.pl0LowerShare ?? 0.5}
                  label="Simulirani povijesni položaj prema PL0"
                  description={
                    reading.pl0LowerShare !== null
                      ? fmtPct(reading.pl0LowerShare, 1)
                      : "50 %"
                  }
                />
              </div>
              <p className="mt-1 text-center text-xs text-muted-foreground tabular-nums">
                Niži omjer u{" "}
                <strong className="text-foreground">
                  {reading.pl0LowerShare !== null
                    ? fmtPct(reading.pl0LowerShare, 1)
                    : "—"}
                </strong>{" "}
                ranijih dana
              </p>
            </div>

            {/* 2 & 3. Zone & Equivalent Date */}
            <div className="flex flex-col justify-between gap-3">
              <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Layers className="size-4 text-primary" aria-hidden="true" />
                  2. PL pojasna traka
                </p>
                <p className="mt-1.5 text-base font-semibold text-foreground">
                  {formatZoneName(reading.zone)}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                  {reading.sameOrLowerZoneShare !== null
                    ? `${fmtPct(reading.sameOrLowerZoneShare, 1)} dana u ovoj ili nižoj zoni`
                    : "—"}
                </p>
              </div>

              <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <CalendarClock className="size-4 text-primary" aria-hidden="true" />
                  3. Ekvivalentni datum PL0
                </p>
                <p className="mt-1.5 text-sm font-medium leading-5 text-foreground">
                  {timingLabel}
                </p>
              </div>
            </div>
          </div>

          {/* 4. CAGR */}
          <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
            <p className="text-xs font-semibold text-muted-foreground">
              4. Potrebna godišnja stopa (CAGR) od simulirane cijene do budućeg PL0
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {reading.horizons.map((h) => (
                <div
                  key={h.years}
                  className="rounded-xl bg-muted/45 p-2.5 tabular-nums"
                >
                  <span className="block text-[11px] text-muted-foreground">
                    Za {h.label}
                  </span>
                  <strong className="mt-0.5 block text-sm font-semibold text-[var(--trend-btc)]">
                    {h.marketToPl0Cagr === null
                      ? "—"
                      : `${h.marketToPl0Cagr >= 0 ? "+" : "−"}${fmtPct(
                          Math.abs(h.marketToPl0Cagr),
                          1
                        )}`}
                  </strong>
                  <span className="block text-[11px] text-muted-foreground">
                    PL0: {h.targetPl0 ? fmtUsd(h.targetPl0) : "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <MicroChallenge
            prompt="Postavite simuliranu cijenu točno na razinu današnjeg PL0 (omjer oko 1,00×) i pogledajte što se dogodi s ekvivalentnim datumom."
            hint={`Današnji PL0 iznosi ${fmtUsd(currentPl0)}. Kliknite brzi odabir „1,0× PL0 (sredina)”.`}
            solved={solved}
            progressHint={`Trenutačni omjer: ${fmtFixed(reading.ratioPl0, 2)}× PL0`}
            solvedCopy="Savršeno poravnato! Kad je tržišna cijena jednaka PL0, omjer je 1,00× i ekvivalentni datum poklapa se s današnjim danom."
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Stanica 11: Što mjeri R² + Lekcija poniznosti + Završni ispit              */
/* -------------------------------------------------------------------------- */

export function StationElevenR2AndExam({ ctx }: { ctx: TutorialDataContext }) {
  const [day2Estimate, setDay2Estimate] = useState(50)
  const [injectCrash, setInjectCrash] = useState(false)

  // Live final 3-question check
  const pl0Today = powerLawMedianPrice(hForBlock(ctx.liveBlock))
  const isTodayAbove = ctx.livePrice >= pl0Today
  const [q1, setQ1] = useState<string | null>(null)
  const [q2, setQ2] = useState<string | null>(null)
  const [q3, setQ3] = useState<string | null>(null)

  const q1Correct = q1 === (isTodayAbove ? "above" : "below")
  const q2Correct = q2 === "cannot"
  const q3Correct = q3 === "half"
  const solved = q1Correct && q2Correct && q3Correct

  useEffect(() => {
    if (solved) ctx.onComplete(10)
  }, [solved, ctx])

  // Visual squares R² calculation on 3 days: 10, 100, 1000 USD -> logs 1, 2, 3
  const errLog = Math.log10(100) - Math.log10(day2Estimate)
  const errSq = errLog * errLog
  const r2Example = 1 - errSq / 2
  const squareSidePx = Math.min(72, Math.abs(errLog) * 72)

  // High-R² trap on real data
  const trapR2 = useMemo(() => {
    const baseR2 = computeCustomPowerLawR2(
      ctx.historicalPoints,
      PARAMETERS.powerLaw.interceptLog10,
      PARAMETERS.powerLaw.slope
    )
    if (!injectCrash) return baseR2
    const modified = ctx.historicalPoints.map((p, idx) =>
      idx > ctx.historicalPoints.length - 180
        ? { ...p, logPrice: p.logPrice + Math.log10(0.55) }
        : p
    )
    return computeCustomPowerLawR2(
      modified,
      PARAMETERS.powerLaw.interceptLog10,
      PARAMETERS.powerLaw.slope
    )
  }, [ctx.historicalPoints, injectCrash])

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[10]}
        actEyebrow={ACTS[3].eyebrow}
        isCompleted={ctx.completed.includes(10)}
      />

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {/* Left: Visual Squares + Trap */}
        <div className="space-y-4">
          <AnalogyBox title="Što je zapravo R² (kvadratna pogreška kao stvarni kvadrat)">
            <p>
              Zamislite da netko za sva tri dana (10, 100 i 1.000 USD) kaže istu
              dosadnu cijenu: prosjek (100 USD). Njegov zbroj kvadrata pogrešaka
              iznosi <strong>2</strong>.
            </p>
            <p>
              Vaš model pokušava pogoditi bolje. Udaljenost između stvarne
              točke i linije pretvorimo u <strong>kvadrat površine</strong>{" "}
              (tako se pogreške iznad i ispod ne poništavaju).{" "}
              <strong>R²</strong> kaže koliko je posto tih „kvadrata pogreške”
              model uspio izbrisati u odnosu na glupu prosječnu liniju!
            </p>
          </AnalogyBox>

          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                Tri dana (10, 100 i 1.000 USD): pogodite 2. dan
              </p>
              <span className="rounded-full bg-card px-2.5 py-1 text-xs font-semibold text-[var(--trend-pl0)] tabular-nums shadow-[var(--shadow-border)]">
                R² = {fmtPct(r2Example, 1)}
              </span>
            </div>

            <svg
              viewBox="0 0 320 156"
              className="mt-3 block w-full rounded-xl bg-card/70"
              role="img"
              aria-label="Geometrijski prikaz kvadrata logaritamske pogreške za R2"
            >
              {[1, 2, 3].map((logVal) => {
                const py = 132 - ((logVal - 0.5) / 3) * 112
                return (
                  <g key={logVal}>
                    <line
                      x1="44"
                      x2="296"
                      y1={py}
                      y2={py}
                      stroke="var(--trend-rule)"
                    />
                    <text
                      x="38"
                      y={py + 4}
                      textAnchor="end"
                      fontSize="9.5"
                      fill="var(--trend-muted)"
                    >
                      {10 ** logVal}$
                    </text>
                  </g>
                )
              })}

              {/* Baseline mean line at log=2 */}
              <line
                x1="44"
                x2="296"
                y1={132 - ((2 - 0.5) / 3) * 112}
                y2={132 - ((2 - 0.5) / 3) * 112}
                stroke="var(--trend-guide)"
                strokeDasharray="4 4"
              />

              {/* Error square on day 2 */}
              {squareSidePx > 1 ? (
                <rect
                  x={170}
                  y={Math.min(
                    132 - ((2 - 0.5) / 3) * 112,
                    132 - ((Math.log10(day2Estimate) - 0.5) / 3) * 112
                  )}
                  width={squareSidePx * 0.55}
                  height={Math.abs(
                    132 -
                      ((2 - 0.5) / 3) * 112 -
                      (132 - ((Math.log10(day2Estimate) - 0.5) / 3) * 112)
                  )}
                  fill="color-mix(in srgb, var(--trend-wave) 26%, transparent)"
                  stroke="var(--trend-wave)"
                  strokeWidth="1.5"
                />
              ) : null}

              {/* Model line connecting (1, 1), (2, log(est)), (3, 3) */}
              <polyline
                points={`72,${132 - ((1 - 0.5) / 3) * 112} 170,${132 - ((Math.log10(day2Estimate) - 0.5) / 3) * 112} 268,${132 - ((3 - 0.5) / 3) * 112}`}
                fill="none"
                stroke="var(--trend-pl0)"
                strokeWidth="2.4"
              />

              {/* Actual data dots */}
              {[
                [72, 1],
                [170, 2],
                [268, 3],
              ].map(([px, lv], idx) => (
                <circle
                  key={idx}
                  cx={px}
                  cy={132 - ((lv - 0.5) / 3) * 112}
                  r="5"
                  fill="var(--trend-btc)"
                />
              ))}
              <circle
                cx={170}
                cy={132 - ((Math.log10(day2Estimate) - 0.5) / 3) * 112}
                r="5"
                fill="var(--trend-accent)"
              />
            </svg>

            <div
              className="mt-3 flex flex-wrap gap-2"
              role="group"
              aria-label="Odabir procjene za 2. dan"
            >
              {[10, 50, 100, 200].map((val) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={day2Estimate === val}
                  onClick={() => setDay2Estimate(val)}
                  className={`trend-tutorial-press min-h-10 rounded-xl border px-3 text-xs font-semibold tabular-nums ${
                    day2Estimate === val
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {val} USD
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground tabular-nums">
              Log pogreška: {fmtFixed(errLog, 3)} · Kvadrat pogreške:{" "}
              {fmtFixed(errSq, 3)} · R² = 1 − {fmtFixed(errSq, 3)} / 2 ={" "}
              <strong className="text-foreground">{fmtPct(r2Example, 1)}</strong>
            </p>
          </div>

          {/* High R² trap */}
          <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  Klopka visokog R² (karta nije kristalna kugla)
                </p>
                <p className="text-xs leading-5 text-muted-foreground sm:text-sm">
                  Zato što povijest Bitcoina pokriva raspon od centa do stotina
                  tisuća dolara, čak i višemjesečni pad od −45 % ostavlja
                  ukupni R² iznad 95 %. R² mjeri{" "}
                  <strong>kako se linija uklopila u prošlost</strong> — ne jamči
                  sutrašnju cijenu i nije financijski savjet.
                </p>
                <button
                  type="button"
                  aria-pressed={injectCrash}
                  onClick={() => setInjectCrash((v) => !v)}
                  className="trend-tutorial-press min-h-10 rounded-xl border border-border bg-muted/50 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted tabular-nums"
                >
                  {injectCrash
                    ? `S simuliranim padom od −45 % (6 mj.): R² = ${
                        trapR2 ? fmtPct(trapR2, 2) : "—"
                      }`
                    : `Simulirajte −45 % pad u zadnjih 6 mj. (sada R² = ${
                        trapR2 ? fmtPct(trapR2, 2) : "—"
                      })`}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 3-Question Live Final Check */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-card p-5 shadow-[var(--shadow-border)]">
            <h3 className="text-lg font-semibold text-foreground">
              Završna provjera na današnjim stvarnim podacima
            </h3>
            <p className="mt-1 text-sm text-muted-foreground tabular-nums">
              Danas ({formatDate(ctx.liveDate)}): cijena je{" "}
              <strong className="text-[var(--trend-btc)]">
                {fmtUsd(ctx.livePrice)}
              </strong>
              , a središnja linija PL0 iznosi{" "}
              <strong className="text-[var(--trend-pl0)]">
                {fmtUsd(pl0Today)}
              </strong>
              .
            </p>

            {/* Q1 */}
            <div className="mt-5 space-y-2">
              <p className="text-sm font-semibold text-foreground">
                1. Gdje se današnja tržišna cijena nalazi u odnosu na PL0?
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ["below", "Ispod PL0 (omjer < 1×)"],
                  ["above", "Iznad PL0 (omjer ≥ 1×)"],
                ].map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={q1 === val}
                    onClick={() => setQ1(val)}
                    className={`trend-tutorial-press min-h-11 rounded-xl border px-3 text-xs font-semibold sm:text-sm ${
                      q1 === val
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-muted/35 text-foreground hover:bg-muted"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2 */}
            <div className="mt-5 space-y-2">
              <p className="text-sm font-semibold text-foreground">
                2. Ako uz PL0 piše R² = 96 %, znači li to da cijena sutra ne
                može pasti 40 %?
              </p>
              <div className="grid gap-2">
                {[
                  ["can-predict", "Da, R² jamči buduću cijenu bez većih padova."],
                  ["cannot", "Ne — R² mjeri samo prošlo uklapanje i ne jamči budućnost."],
                ].map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={q2 === val}
                    onClick={() => setQ2(val)}
                    className={`trend-tutorial-press min-h-11 rounded-xl border px-3.5 py-2 text-left text-xs font-semibold sm:text-sm ${
                      q2 === val
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-muted/35 text-foreground hover:bg-muted"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3 */}
            <div className="mt-5 space-y-2">
              <p className="text-sm font-semibold text-foreground">
                3. Zašto je na logaritamskoj skali cijena od 50.000 USD jednako
                daleko od 100.000 USD kao i cijena od 200.000 USD?
              </p>
              <div className="grid gap-2">
                {[
                  ["dollar", "Zato što je razlika u oba smjera točno 50.000 USD."],
                  ["half", "Zato što su to jednaki omjeri: dijeljenje s 2 i množenje s 2."],
                ].map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={q3 === val}
                    onClick={() => setQ3(val)}
                    className={`trend-tutorial-press min-h-11 rounded-xl border px-3.5 py-2 text-left text-xs font-semibold sm:text-sm ${
                      q3 === val
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-muted/35 text-foreground hover:bg-muted"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <HumorAside>
            Ako ste prije ovoga dobivali osip od riječi „logaritam” i „sinus”,
            a sad znate čitati cijeli model — slobodno si skuhajte dobru kavu.
            Zaslužili ste je.
          </HumorAside>

          <MicroChallenge
            prompt="Odgovorite točno na sva tri pitanja iznad kako biste zaključili cijeli vodič."
            hint={`Današnja cijena (${fmtUsd(ctx.livePrice)}) je ${isTodayAbove ? "iznad" : "ispod"} PL0 (${fmtUsd(pl0Today)}). R² gleda unatrag, a log-skala mjeri omjere.`}
            solved={solved}
            progressHint={`Točnih odgovora: ${[q1Correct, q2Correct, q3Correct].filter(Boolean).length} / 3`}
            solvedCopy="Čestitamo! Završili ste svih 11 stanica od osnovne aritmetike do potpunog razumijevanja dugoročnog trenda Bitcoina."
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Finale: Rendgen modela (What-If laboratorij)                               */
/* -------------------------------------------------------------------------- */

export function ModelXraySandbox({ ctx }: { ctx: TutorialDataContext }) {
  const [scale, setScale] = useState<"root" | "log">("root")
  const [intercept, setIntercept] = useState<number>(
    PARAMETERS.powerLaw.interceptLog10
  )
  const [slope, setSlope] = useState<number>(PARAMETERS.powerLaw.slope)
  const [decayBase, setDecayBase] = useState<number>(PARAMETERS.wave.decayBase)
  const [delayH, setDelayH] = useState<number>(PARAMETERS.wave.settledDelayH)

  const resetDefaults = () => {
    setIntercept(PARAMETERS.powerLaw.interceptLog10)
    setSlope(PARAMETERS.powerLaw.slope)
    setDecayBase(PARAMETERS.wave.decayBase)
    setDelayH(PARAMETERS.wave.settledDelayH)
  }

  const r2 = useMemo(
    () => computeCustomPowerLawR2(ctx.historicalPoints, intercept, slope),
    [ctx.historicalPoints, intercept, slope]
  )

  const plot = useMemo(() => {
    const minH = 0.4
    const maxH = 6.2
    const pts = ctx.chartPoints.filter((p) => p.h >= minH && p.h <= maxH)

    const transform = (price: number) =>
      scale === "root" ? priceToRoot(price) : Math.log10(Math.max(0.01, price))

    const sampleHeights = Array.from({ length: 120 }, (_, i) =>
      minH + (i / 119) * (maxH - minH)
    )

    const series = sampleHeights.map((h) => ({
      h,
      ...customBandAndWave(h, {
        interceptLog10: intercept,
        slope,
        decayBase,
        delayH,
        useEarlyDelayCurve: true,
      }),
    }))

    const allTransformed = [
      ...pts.map((p) => transform(p.price)),
      ...series.map((s) => transform(s.pl3)),
      ...series.map((s) => transform(s.plMinus3)),
    ].filter(Number.isFinite)

    const minYVal =
      scale === "root" ? 0 : Math.min(-1.2, ...allTransformed)
    const maxYVal = Math.max(
      scale === "root" ? 11 : 6.2,
      ...allTransformed
    )

    const toX = (h: number) => 46 + ((h - minH) / (maxH - minH)) * 518
    const toY = (val: number) =>
      226 - ((val - minYVal) / (maxYVal - minYVal || 1)) * 196

    const btcPath = pts
      .map(
        (p, idx) =>
          `${idx === 0 ? "M" : "L"}${toX(p.h).toFixed(1)},${toY(
            transform(p.price)
          ).toFixed(1)}`
      )
      .join(" ")

    const makePath = (pick: (s: (typeof series)[number]) => number) =>
      series
        .map(
          (s, idx) =>
            `${idx === 0 ? "M" : "L"}${toX(s.h).toFixed(1)},${toY(
              transform(pick(s))
            ).toFixed(1)}`
        )
        .join(" ")

    const todayH = Math.min(maxH, hForBlock(ctx.liveBlock))
    const todayCustom = customBandAndWave(todayH, {
      interceptLog10: intercept,
      slope,
      decayBase,
      delayH,
      useEarlyDelayCurve: true,
    })

    return {
      toX,
      toY,
      btcPath,
      pl0Path: makePath((s) => s.pl0),
      pl3Path: makePath((s) => s.pl3),
      plMinus3Path: makePath((s) => s.plMinus3),
      w0Path: makePath((s) => s.w0),
      todayCustom,
    }
  }, [ctx.chartPoints, ctx.liveBlock, scale, intercept, slope, decayBase, delayH])

  return (
    <section
      id="rendgen-modela"
      aria-labelledby="rendgen-naslov"
      className="scroll-mt-36 border-t border-border/70 bg-muted/25 lg:scroll-mt-40"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Završni laboratorij · Slobodno eksperimentiranje
            </p>
            <h2
              id="rendgen-naslov"
              className="mt-2 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl"
            >
              Rendgen modela: što ako promijenimo same postavke?
            </h2>
            <p className="mt-2 text-base leading-7 text-pretty text-muted-foreground">
              Tek kad nešto možete pokvariti i ponovno popraviti, znate da to
              uistinu razumijete. Ispitajte što se dogodi ako usporite nagib,
              ukinete slabljenje vala ili promijenite početno sidro.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Odabir skale u laboratoriju"
              className="inline-flex rounded-xl border border-border bg-card p-1"
            >
              {(
                [
                  ["root", "Korijenska skala"],
                  ["log", "Logaritamska skala"],
                ] as const
              ).map(([mode, lbl]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={scale === mode}
                  onClick={() => setScale(mode)}
                  className={`trend-tutorial-press min-h-10 rounded-lg px-3.5 text-xs font-semibold sm:text-sm ${
                    scale === mode
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={resetDefaults}
              className="trend-tutorial-press inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 text-xs font-semibold text-foreground hover:bg-muted sm:text-sm"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Vrati izvorni model
            </button>
          </div>
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:items-start">
          <div className="trend-tutorial-elevated p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <div className="flex flex-wrap gap-3 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-[var(--trend-btc)]" />
                  BTC cijena
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-[var(--trend-pl0)]" />
                  PL0
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-[var(--trend-wave)]" />
                  W0
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-[var(--trend-pl3)]" />
                  PL±3
                </span>
              </div>
              <span className="rounded-full bg-muted px-3 py-1 font-semibold tabular-nums">
                R² = {r2 === null ? "—" : fmtPct(r2, 2)}
              </span>
            </div>

            <svg
              viewBox="0 0 584 256"
              className="mt-3 block w-full overflow-hidden rounded-xl bg-background/60"
              role="img"
              aria-label="Interaktivni Rendgen modela s prilagodljivim linijama PL0, W0 i pojasevima"
            >
              <defs>
                <clipPath id="tutorial-xray-clip">
                  <rect x="46" y="20" width="518" height="206" />
                </clipPath>
              </defs>

              {[1, 2, 3, 4, 5, 6].map((hTick) => (
                <g key={hTick}>
                  <line
                    x1={plot.toX(hTick)}
                    x2={plot.toX(hTick)}
                    y1="20"
                    y2="226"
                    stroke="var(--trend-rule)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={plot.toX(hTick)}
                    y="244"
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--trend-muted)"
                  >
                    H{hTick}
                  </text>
                </g>
              ))}

              <g clipPath="url(#tutorial-xray-clip)">
                <path
                  d={plot.pl3Path}
                  fill="none"
                  stroke="var(--trend-pl3)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <path
                  d={plot.plMinus3Path}
                  fill="none"
                  stroke="var(--trend-pl-3)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <path
                  d={plot.btcPath}
                  fill="none"
                  stroke="var(--trend-btc)"
                  strokeWidth="1.6"
                  opacity="0.72"
                />
                <path
                  d={plot.pl0Path}
                  fill="none"
                  stroke="var(--trend-pl0)"
                  strokeWidth="2.6"
                />
                <path
                  d={plot.w0Path}
                  fill="none"
                  stroke="var(--trend-wave)"
                  strokeWidth="2.1"
                />
              </g>
            </svg>

            <div className="mt-4 grid gap-2.5 text-xs sm:grid-cols-3 sm:text-sm">
              <div className="rounded-xl bg-muted/45 p-3 tabular-nums">
                <span className="text-muted-foreground">Vaš današnji PL0</span>
                <p className="mt-0.5 font-semibold text-[var(--trend-pl0)]">
                  {fmtUsd(plot.todayCustom.pl0)}
                </p>
              </div>
              <div className="rounded-xl bg-muted/45 p-3 tabular-nums">
                <span className="text-muted-foreground">Vaš današnji W0</span>
                <p className="mt-0.5 font-semibold text-[var(--trend-wave)]">
                  {fmtUsd(plot.todayCustom.w0)}
                </p>
              </div>
              <div className="rounded-xl bg-muted/45 p-3 tabular-nums">
                <span className="text-muted-foreground">Amplituda danas (A)</span>
                <p className="mt-0.5 font-semibold text-foreground">
                  {fmtFixed(plot.todayCustom.amplitude, 3)}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={resetDefaults}
                className="trend-tutorial-press min-h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted"
              >
                Izvorni model
              </button>
              <button
                type="button"
                onClick={() => {
                  resetDefaults()
                  setDecayBase(1.0)
                }}
                className="trend-tutorial-press min-h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted"
              >
                Bez slabljenja vala (1,00)
              </button>
              <button
                type="button"
                onClick={() => {
                  resetDefaults()
                  setSlope(4.5)
                  setIntercept(1.9)
                }}
                className="trend-tutorial-press min-h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted"
              >
                Sporiji nagib (4,50)
              </button>
            </div>

            <TactileSlider
              label="Početno sidro pri H = 1 (izvorno 1,47)"
              min={0.8}
              max={2.2}
              step={0.01}
              value={intercept}
              display={fmtFixed(intercept, 2)}
              onChange={setIntercept}
            />
            <TactileSlider
              label="Nagib dugoročnog rasta (izvorno 5,38)"
              min={3.5}
              max={6.8}
              step={0.02}
              value={slope}
              display={fmtFixed(slope, 2)}
              onChange={setSlope}
            />
            <TactileSlider
              label="Faktor očuvanja vala po ciklusu (izvorno 0,79)"
              min={0.6}
              max={1.0}
              step={0.01}
              value={decayBase}
              display={`${fmtFixed(decayBase, 2)} (${
                decayBase === 1
                  ? "nema sužavanja"
                  : `−${fmtNum((1 - decayBase) * 100, 0)} % po ciklusu`
              })`}
              onChange={setDecayBase}
            />
            <TactileSlider
              label="Pomak faze vala d (izvorno 0,025)"
              min={0}
              max={0.5}
              step={0.005}
              value={delayH}
              display={`${fmtFixed(delayH, 3)} ciklusa`}
              onChange={setDelayH}
            />
          </div>
        </div>

        {/* Quiet completion CTA */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-border)] sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--trend-pl0)]">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Spremni za puni interaktivni graf
              </p>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
                Sad svaku liniju na grafu čitate kao otvorenu knjigu
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
                Vratite se na glavni graf za zumiranje i usporedbu povijesnih
                razdoblja, ili povežite ovo razumijevanje s osobnim Bitcoin
                okvirom u razgovoru.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="trend-main-action min-h-11 px-5">
                <a href={`${LONG_TERM_TREND_PATH}#interaktivni-graf`}>
                  Otvorite glavni graf
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-h-11 px-5">
                <a href={CONVERSATION_PATH}>Rezervirajte razgovor</a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="min-h-11 px-4">
                <a href={SUPPORT_WORK_PATH}>Podržite rad</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
