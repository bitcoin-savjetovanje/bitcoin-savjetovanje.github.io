import { useEffect, useMemo, useState } from "react"
import { Eye, EyeOff, RotateCcw, Trophy } from "lucide-react"
import {
  PARAMETERS,
  computeCustomPowerLawR2,
  customPowerLawPrice,
  powerLawMedianPrice,
} from "@/lib/trendTutorialMath"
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
  fmtPct,
  fmtUsd,
  type TutorialDataContext,
} from "./types"

/* -------------------------------------------------------------------------- */
/* Stanica 5: Igra „Povucite svoj trend” (1,47 i 5,38)                        */
/* -------------------------------------------------------------------------- */

export function StationFiveFitGame({ ctx }: { ctx: TutorialDataContext }) {
  const [intercept, setIntercept] = useState(1.1)
  const [slope, setSlope] = useState(4.2)
  const [showOfficial, setShowOfficial] = useState(false)

  const officialR2 = useMemo(
    () =>
      computeCustomPowerLawR2(
        ctx.historicalPoints,
        PARAMETERS.powerLaw.interceptLog10,
        PARAMETERS.powerLaw.slope
      ),
    [ctx.historicalPoints]
  )

  const userR2 = useMemo(
    () => computeCustomPowerLawR2(ctx.historicalPoints, intercept, slope),
    [ctx.historicalPoints, intercept, slope]
  )

  const solved = userR2 !== null && userR2 >= 0.94

  useEffect(() => {
    if (userR2 !== null) {
      ctx.onSaveBestFit(userR2, intercept, slope)
    }
    if (solved) {
      ctx.onComplete(4)
    }
  }, [userR2, intercept, slope, solved, ctx])

  const logLogPlot = useMemo(() => {
    const pts = ctx.chartPoints.filter((p) => p.h >= 0.35 && p.h <= 5.5)
    const minLogH = Math.log10(0.35)
    const maxLogH = Math.log10(5.5)
    const minLogP = -1.2 // ~0.06 USD
    const maxLogP = 5.6 // ~400,000 USD

    const toX = (logH: number) =>
      44 + ((logH - minLogH) / (maxLogH - minLogH)) * 280
    const toY = (logP: number) =>
      174 - ((logP - minLogP) / (maxLogP - minLogP)) * 150

    const dots = pts.map((p) => ({
      x: toX(p.logH),
      y: toY(p.logPrice),
      h: p.h,
    }))

    const userY1 = toY(intercept + slope * minLogH)
    const userY2 = toY(intercept + slope * maxLogH)
    const officialY1 = toY(
      PARAMETERS.powerLaw.interceptLog10 + PARAMETERS.powerLaw.slope * minLogH
    )
    const officialY2 = toY(
      PARAMETERS.powerLaw.interceptLog10 + PARAMETERS.powerLaw.slope * maxLogH
    )

    return {
      minX: toX(minLogH),
      maxX: toX(maxLogH),
      dots,
      userY1,
      userY2,
      officialY1,
      officialY2,
      toX,
      toY,
    }
  }, [ctx.chartPoints, intercept, slope])

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[4]}
        actEyebrow={ACTS[1].eyebrow}
        isCompleted={ctx.completed.includes(4)}
      />

      <div className="grid gap-6 lg:grid-cols-[0.98fr_1.24fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox title="Tajna dvostrukog logaritamskog papira">
            <p>
              Kad biste visinu stabla i njegovu starost nacrtali na običan papir,
              dobili biste savijenu krivulju. No ako <strong>obje</strong> osi
              stavite na logaritamsku skalu (i <strong>log₁₀(H)</strong> i{" "}
              <strong>log₁₀(cijena)</strong>), potencija{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs font-semibold">
                10^1,47 × H^5,38
              </code>{" "}
              pretvara se u običan školski pravac:
            </p>
            <p className="font-semibold text-foreground tabular-nums">
              log₁₀(cijena) = 1,47 + 5,38 × log₁₀(H)
            </p>
            <p>
              To znači da brojevi <strong>1,47</strong> i <strong>5,38</strong>{" "}
              nisu nikakva magija: to su samo{" "}
              <strong>visina pri H = 1</strong> (10¹·⁴⁷ ≈ 29,51 USD) i{" "}
              <strong>nagib pravca</strong> koji najbolje prolazi kroz cijelu
              povijest Bitcoina!
            </p>
          </AnalogyBox>

          <HumorAside>
            Upravo ćete rukama napraviti ono što statističari zovu „linearna
            regresija na log-log grafu”. Samo što zvuči zastrašujuće na papiru,
            a zapravo je traženje najbolje ravne crte kroz oblak točkica.
          </HumorAside>

          <TakeawayCard>
            Vaš trenutačni pravac daje{" "}
            <strong className="text-foreground tabular-nums">
              PL0 = {fmtUsd(customPowerLawPrice(1, intercept, slope))}
            </strong>{" "}
            pri H = 1 i{" "}
            <strong className="text-foreground tabular-nums">
              {fmtUsd(customPowerLawPrice(4, intercept, slope))}
            </strong>{" "}
            pri H = 4.
            {ctx.bestFitR2 !== null ? (
              <span className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-primary tabular-nums">
                <Trophy className="size-3.5" aria-hidden="true" />
                Vaš osobni rekord podudaranja: {fmtPct(ctx.bestFitR2, 2)}
              </span>
            ) : null}
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                Igra: Nacrtajte svoj trend kroz povijest Bitcoina
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tabular-nums">
                <span
                  className={`rounded-full px-2.5 py-1 shadow-[var(--shadow-border)] ${
                    solved
                      ? "bg-[var(--trend-success-soft)] text-[var(--trend-success)]"
                      : "bg-card text-foreground"
                  }`}
                >
                  Vaš R²: {userR2 === null ? "—" : fmtPct(userR2, 2)}
                </span>
                {showOfficial && officialR2 !== null ? (
                  <span className="rounded-full bg-card px-2.5 py-1 text-[var(--trend-pl0)] shadow-[var(--shadow-border)]">
                    Model PL0: {fmtPct(officialR2, 2)}
                  </span>
                ) : null}
              </div>
            </div>

            <svg
              viewBox="0 0 344 196"
              className="mt-3 block w-full overflow-hidden rounded-xl bg-card/70"
              role="img"
              aria-label="Log-log graf povijesnih cijena Bitcoina i vašeg prilagođenog pravca trenda"
            >
              <defs>
                <clipPath id="tutorial-loglog-clip">
                  <rect x="44" y="20" width="280" height="154" />
                </clipPath>
              </defs>

              {[0.1, 1, 10, 100, 1000, 10000, 100000].map((p) => {
                const py = logLogPlot.toY(Math.log10(p))
                return (
                  <g key={p}>
                    <line
                      x1="44"
                      x2="324"
                      y1={py}
                      y2={py}
                      stroke="var(--trend-rule)"
                      strokeDasharray="2 4"
                    />
                    <text
                      x="39"
                      y={py + 3}
                      textAnchor="end"
                      fontSize="8.5"
                      fill="var(--trend-muted)"
                    >
                      {p >= 1000 ? `${p / 1000}k` : p}
                    </text>
                  </g>
                )
              })}

              <g clipPath="url(#tutorial-loglog-clip)">
                {logLogPlot.dots.map((d, idx) => (
                  <circle
                    key={idx}
                    cx={d.x}
                    cy={d.y}
                    r="1.9"
                    fill="var(--trend-btc)"
                    opacity="0.55"
                  />
                ))}

                {showOfficial ? (
                  <line
                    x1={logLogPlot.minX}
                    y1={logLogPlot.officialY1}
                    x2={logLogPlot.maxX}
                    y2={logLogPlot.officialY2}
                    stroke="var(--trend-pl0)"
                    strokeWidth="2.6"
                    strokeDasharray="5 4"
                  />
                ) : null}

                <line
                  x1={logLogPlot.minX}
                  y1={logLogPlot.userY1}
                  x2={logLogPlot.maxX}
                  y2={logLogPlot.userY2}
                  stroke="var(--trend-accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>

              {[0.5, 1, 2, 3, 4, 5].map((hTick) => (
                <text
                  key={hTick}
                  x={logLogPlot.toX(Math.log10(hTick))}
                  y="189"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="var(--trend-muted)"
                >
                  H{hTick}
                </text>
              ))}
            </svg>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowOfficial((v) => !v)}
                aria-pressed={showOfficial}
                className="trend-tutorial-press inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 text-xs font-semibold text-foreground hover:bg-muted"
              >
                {showOfficial ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
                {showOfficial
                  ? "Sakrijte službeni PL0"
                  : "Usporedite sa službenim PL0 (1,47 i 5,38)"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIntercept(1.1)
                  setSlope(4.2)
                }}
                className="trend-tutorial-press inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Vrati početni nagib
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <TactileSlider
              label="Početna visina pri H = 1 (parametar a)"
              min={0.6}
              max={2.4}
              step={0.01}
              value={intercept}
              display={`${fmtFixed(intercept, 2)} (10^a ≈ ${fmtUsd(10 ** intercept)})`}
              onChange={setIntercept}
            />
            <TactileSlider
              label="Nagib pravca (parametar b)"
              min={2.5}
              max={7.5}
              step={0.02}
              value={slope}
              display={fmtFixed(slope, 2)}
              onChange={setSlope}
            />
          </div>

          <MicroChallenge
            prompt="Podesite početnu visinu i nagib tako da vaš pravac postigne barem 94,0 % podudaranja (R²) kroz cijelu povijest Bitcoina!"
            hint="Podižite nagib prema 5,0–5,6 dok ne pratite smjer oblaka točkica, zatim visinom namjestite pravac točno u sredinu."
            solved={solved}
            progressHint={`Trenutačni R²: ${userR2 === null ? "—" : fmtPct(userR2, 1)} (cilj: ≥ 94,0 %)`}
            solvedCopy={`Bravo! Vaš pravac objašnjava ${userR2 !== null ? fmtPct(userR2, 2) : "više od 94 %"} povijesnog raspona — upravo ste sami otkrili zašto model koristi 1,47 i 5,38.`}
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Stanica 6: Zašto postoci usporavaju, a dolari rastu?                       */
/* -------------------------------------------------------------------------- */

const CYCLE_JUMPS = [
  { id: 1, label: "H1 → H2", fromH: 1, toH: 2 },
  { id: 2, label: "H2 → H3", fromH: 2, toH: 3 },
  { id: 3, label: "H3 → H4", fromH: 3, toH: 4 },
  { id: 4, label: "H4 → H5", fromH: 4, toH: 5 },
  { id: 5, label: "H5 → H6", fromH: 5, toH: 6 },
] as const

export function StationSixGrowthDecel({ ctx }: { ctx: TutorialDataContext }) {
  const [selectedJumpId, setSelectedJumpId] = useState(1)

  const jumps = useMemo(
    () =>
      CYCLE_JUMPS.map((j) => {
        const fromPl0 = powerLawMedianPrice(j.fromH)
        const toPl0 = powerLawMedianPrice(j.toH)
        const mult = toPl0 / fromPl0
        const dollarGain = toPl0 - fromPl0
        const timeIncreasePct = (j.toH / j.fromH - 1) * 100
        return { ...j, fromPl0, toPl0, mult, dollarGain, timeIncreasePct }
      }),
    []
  )

  const current = jumps.find((j) => j.id === selectedJumpId) ?? jumps[0]
  const solved = selectedJumpId === 4

  useEffect(() => {
    if (solved) ctx.onComplete(5)
  }, [solved, ctx])

  const maxMult = jumps[0].mult
  const maxDollar = jumps[jumps.length - 1].dollarGain

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[5]}
        actEyebrow={ACTS[1].eyebrow}
        isCompleted={ctx.completed.includes(5)}
      />

      <div className="grid gap-6 lg:grid-cols-[0.98fr_1.24fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Jednogodišnje dijete u jednoj godini naraste za 50 % svoje visine.
              Odrastao čovjek ne raste 50 % godišnje — ali dodaje daleko više
              kilograma snage nego beba.
            </p>
            <p>
              U modelu se ista stvar događa s vremenom <strong>H</strong>: kad
              skočite s H1 na H2, starost mreže se <strong>udvostruči</strong>{" "}
              (+100 % vremena). Kad kasnije skočite s H4 na H5, dodajete samo{" "}
              <strong>četvrtinu</strong> dotadašnjeg vijeka (+25 % vremena).
              Zato postoci i multiplikatori padaju, iako skok u dolarima raste!
            </p>
          </AnalogyBox>

          <TakeawayCard>
            Upravo to stoji iza tablice „Složena godišnja stopa rasta PL0” na
            glavnoj stranici: s godinama se dugoročna godišnja stopa modela
            prirodno smanjuje prema zrelijem tempu, čak i dok nominalna cijena
            modela nastavlja rasti.
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <p className="text-sm font-semibold text-foreground">
              Usporedite skokove po jednom halving ciklusu
            </p>

            <div
              className="mt-3 flex flex-wrap gap-2"
              role="group"
              aria-label="Odabir prijelaza između halving ciklusa"
            >
              {jumps.map((j) => (
                <button
                  key={j.id}
                  type="button"
                  aria-pressed={j.id === selectedJumpId}
                  onClick={() => setSelectedJumpId(j.id)}
                  className={`trend-tutorial-press min-h-11 rounded-xl border px-3.5 text-xs font-semibold tabular-nums sm:text-sm ${
                    j.id === selectedJumpId
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-muted"
                  }`}
                >
                  {j.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-card p-3.5 shadow-[var(--shadow-border)]">
                <span className="text-xs text-muted-foreground">
                  Povećanje starosti H
                </span>
                <p className="mt-1 text-xl font-semibold text-foreground tabular-nums">
                  +{fmtFixed(current.timeIncreasePct, 0)} %
                </p>
              </div>
              <div className="rounded-xl bg-card p-3.5 shadow-[var(--shadow-border)]">
                <span className="text-xs text-muted-foreground">
                  Skok modela (multiplikator)
                </span>
                <p className="mt-1 text-xl font-semibold text-[var(--trend-pl0)] tabular-nums">
                  {fmtFixed(current.mult, 2)}×
                </p>
              </div>
              <div className="rounded-xl bg-card p-3.5 shadow-[var(--shadow-border)]">
                <span className="text-xs text-muted-foreground">
                  Skok u dolarima
                </span>
                <p className="mt-1 text-xl font-semibold text-[var(--trend-btc)] tabular-nums">
                  +{fmtUsd(current.dollarGain)}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {jumps.map((j) => {
                const isSelected = j.id === selectedJumpId
                const multWidth = Math.max(4, (j.mult / maxMult) * 100)
                const dollarWidth = Math.max(
                  3,
                  Math.sqrt(j.dollarGain / maxDollar) * 100
                )
                return (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => setSelectedJumpId(j.id)}
                    className={`trend-tutorial-press block w-full rounded-xl border p-2.5 text-left ${
                      isSelected
                        ? "border-primary bg-card shadow-[var(--shadow-border)]"
                        : "border-transparent bg-card/50 hover:bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                      <span>{j.label}</span>
                      <span>
                        {fmtFixed(j.mult, 2)}× · +{fmtUsd(j.dollarGain)}
                      </span>
                    </div>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-[var(--trend-pl0)] transition-[width] duration-300"
                          style={{ width: `${multWidth}%` }}
                        />
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-[var(--trend-btc)] transition-[width] duration-300"
                          style={{ width: `${dollarWidth}%` }}
                        />
                      </div>
                    </div>
                  </button>
                )
              })}
              <div className="flex flex-wrap gap-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2 rounded-full bg-[var(--trend-pl0)]" />
                  Lijevo: multiplikator (pada)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2 rounded-full bg-[var(--trend-btc)]" />
                  Desno: dolarski prirast (raste)
                </span>
              </div>
            </div>
          </div>

          <MicroChallenge
            prompt="Kliknite prvi prijelaz između halvinga u kojem PL0 u jednom ciklusu naraste manje od 4 puta (< 4,0×)."
            hint="Pogledajte skokove redom: H1→H2 je 41,6×, H2→H3 je 8,85×, H3→H4 je 4,70×… što je sljedeće?"
            solved={solved}
            progressHint={`Odabrano: ${current.label} (${fmtFixed(current.mult, 2)}×)`}
            solvedCopy="Točno! U prijelazu H4 → H5 model raste oko 3,32× (s ~77 tisuća na ~257 tisuća USD), ali taj skok u dolarima veći je nego sva prva tri ciklusa zajedno."
          />
        </div>
      </div>
    </article>
  )
}
