import { useEffect, useMemo, useState } from "react"
import { Pause, Play } from "lucide-react"
import {
  PARAMETERS,
  powerLawPrice,
  waveDelay,
  wavePrice,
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
  fmtNum,
  fmtUsd,
  type TutorialDataContext,
} from "./types"

/* -------------------------------------------------------------------------- */
/* Stanica 7: Loptica koja sve manje odskače (A = 0,79^(H+1) i PL pojasevi)   */
/* -------------------------------------------------------------------------- */

const EPOCH_RECORDS = [
  { cycle: "H1–H2 (2012.–2016.)", low: "0,31×", high: "10,24×", vol: "5,06 %" },
  { cycle: "H2–H3 (2016.–2020.)", low: "0,42×", high: "6,22×", vol: "4,30 %" },
  { cycle: "H3–H4 (2020.–2024.)", low: "0,51×", high: "3,90×", vol: "3,30 %" },
] as const

export function StationSevenAmplitude({ ctx }: { ctx: TutorialDataContext }) {
  const [h, setH] = useState(1)
  const amp = PARAMETERS.wave.decayBase ** (h + 1)
  const pl0 = powerLawPrice(h, 0)
  const pl3 = powerLawPrice(h, 3)
  const plMinus3 = powerLawPrice(h, -3)
  const ratioPl3 = pl3 / pl0
  const ratioPlMinus3 = plMinus3 / pl0
  const stepFactor = 10 ** (amp / 3)

  const solved = ratioPl3 < 2.0
  useEffect(() => {
    if (solved) ctx.onComplete(6)
  }, [solved, ctx])

  const funnel = useMemo(() => {
    const toX = (t: number) => 40 + ((t - 1) / 6) * 280
    const toY = (r: number) => 98 - Math.log10(r) * 90

    const buildLine = (level: number) => {
      const pts: string[] = []
      for (let i = 0; i <= 60; i++) {
        const t = 1 + (i / 60) * 6
        const r = powerLawPrice(t, level) / powerLawPrice(t, 0)
        pts.push(`${toX(t).toFixed(1)},${toY(r).toFixed(1)}`)
      }
      return pts.join(" ")
    }

    return {
      toX,
      toY,
      pl3Pts: buildLine(3),
      pl1Pts: buildLine(1),
      plMinus1Pts: buildLine(-1),
      plMinus3Pts: buildLine(-3),
    }
  }, [])

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[6]}
        actEyebrow={ACTS[2].eyebrow}
        isCompleted={ctx.completed.includes(6)}
      />

      <div className="grid gap-6 lg:grid-cols-[0.98fr_1.24fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Pustite gumenu lopticu da padne na kameni pod. Svaki put kad
              odskoči, vrati se na <strong>79 %</strong> prethodne visine — to
              jest, izgubi <strong>21 %</strong> visine odskoka.
            </p>
            <p>
              Ista logika stoji u izrazu{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs font-semibold">
                A = 0,79^(H + 1)
              </code>
              . Kad prođe jedan halving (H poraste za 1), pojavi se još jedan
              faktor <strong>0,79</strong>. Zato se <strong>PL pojasevi</strong>{" "}
              („vozne trake” oko PL0, svaka udaljena za A/3 na log-skali) s
              vremenom sužavaju prema središnjoj zelenoj liniji!
            </p>
          </AnalogyBox>

          <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
            <p className="text-sm font-semibold text-foreground">
              Što se doista dogodilo u tri završena ciklusa?
            </p>
            <table className="mt-3 w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-border text-muted-foreground">
                <tr>
                  <th className="py-1.5 pr-2">Ciklus</th>
                  <th className="px-2 py-1.5">Dno / PL0</th>
                  <th className="px-2 py-1.5">Vrh / PL0</th>
                  <th className="py-1.5 pl-2">Dnevna vol.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 tabular-nums">
                {EPOCH_RECORDS.map((row) => (
                  <tr key={row.cycle}>
                    <td className="py-2 pr-2 font-medium">{row.cycle}</td>
                    <td className="px-2 py-2">{row.low}</td>
                    <td className="px-2 py-2 font-semibold text-[var(--trend-pl3)]">
                      {row.high}
                    </td>
                    <td className="py-2 pl-2">{row.vol}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2.5 text-xs leading-5 text-muted-foreground">
              Važno: broj 0,79 (−21 % po ciklusu) ugrađen je u formulu kao
              matematička aproksimacija ovog povijesnog smirivanja, a ne kao
              fizički zakon prirode.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                Loptica (79 % odskoka) i sužavanje PL pojaseva oko PL0
              </p>
              <span className="rounded-full bg-card px-2.5 py-1 text-xs font-semibold tabular-nums shadow-[var(--shadow-border)]">
                A = {fmtFixed(amp, 3)}
              </span>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-[128px_1fr]">
              {/* Bouncing ball visual */}
              <svg
                viewBox="0 0 130 175"
                className="mx-auto block w-full max-w-[130px] rounded-xl bg-card/70"
                role="img"
                aria-label="Loptica koja svakim odskokom zadržava 79 posto prethodne visine"
              >
                <line
                  x1="12"
                  x2="118"
                  y1="154"
                  y2="154"
                  stroke="var(--trend-rule)"
                  strokeWidth="2"
                />
                {[1, 2, 3, 4, 5, 6].map((bounce) => {
                  const bx = 18 + (bounce - 1) * 19
                  const bounceH = 122 * 0.79 ** (bounce - 1)
                  const by = 154 - bounceH
                  const activeBounce = Math.round(h) === bounce
                  return (
                    <g key={bounce}>
                      <line
                        x1={bx}
                        x2={bx}
                        y1="154"
                        y2={by}
                        stroke={
                          activeBounce
                            ? "var(--trend-wave)"
                            : "var(--trend-rule)"
                        }
                        strokeWidth={activeBounce ? "2.5" : "1.5"}
                        strokeDasharray={activeBounce ? undefined : "2 3"}
                      />
                      <circle
                        cx={bx}
                        cy={by}
                        r={activeBounce ? 6 : 4}
                        fill={
                          activeBounce
                            ? "var(--trend-wave)"
                            : "var(--trend-pl3)"
                        }
                        opacity={activeBounce ? 1 : 0.65}
                      />
                      <text
                        x={bx}
                        y="168"
                        textAnchor="middle"
                        fontSize="8.5"
                        fill="var(--trend-muted)"
                      >
                        H{bounce}
                      </text>
                    </g>
                  )
                })}
              </svg>

              {/* Funnel SVG */}
              <svg
                viewBox="0 0 340 175"
                className="block w-full rounded-xl bg-card/70"
                role="img"
                aria-label="Omjer pojaseva PL3 i PL minus 3 prema PL0 kroz halving cikluse"
              >
                {[4, 2, 1, 0.5, 0.25].map((r) => {
                  const py = funnel.toY(r)
                  return (
                    <g key={r}>
                      <line
                        x1="40"
                        x2="320"
                        y1={py}
                        y2={py}
                        stroke="var(--trend-rule)"
                        strokeDasharray={r === 1 ? undefined : "3 4"}
                      />
                      <text
                        x="35"
                        y={py + 3.5}
                        textAnchor="end"
                        fontSize="9"
                        fill="var(--trend-muted)"
                      >
                        {r < 1 ? fmtFixed(r, 2) : r}×
                      </text>
                    </g>
                  )
                })}

                <polyline
                  points={funnel.pl3Pts}
                  fill="none"
                  stroke="var(--trend-pl3)"
                  strokeWidth="2.2"
                />
                <polyline
                  points={funnel.pl1Pts}
                  fill="none"
                  stroke="var(--trend-pl1)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <line
                  x1="40"
                  x2="320"
                  y1={funnel.toY(1)}
                  y2={funnel.toY(1)}
                  stroke="var(--trend-pl0)"
                  strokeWidth="2.4"
                />
                <polyline
                  points={funnel.plMinus1Pts}
                  fill="none"
                  stroke="var(--trend-pl-1)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <polyline
                  points={funnel.plMinus3Pts}
                  fill="none"
                  stroke="var(--trend-pl-3)"
                  strokeWidth="2.2"
                />

                <line
                  x1={funnel.toX(h)}
                  x2={funnel.toX(h)}
                  y1="14"
                  y2="156"
                  stroke="var(--trend-accent)"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={funnel.toX(h)}
                  cy={funnel.toY(ratioPl3)}
                  r="4.5"
                  fill="var(--trend-pl3)"
                />
                <circle
                  cx={funnel.toX(h)}
                  cy={funnel.toY(ratioPlMinus3)}
                  r="4.5"
                  fill="var(--trend-pl-3)"
                />

                {[1, 2, 3, 4, 5, 6, 7].map((t) => (
                  <text
                    key={t}
                    x={funnel.toX(t)}
                    y="169"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="var(--trend-muted)"
                  >
                    H{t}
                  </text>
                ))}
              </svg>
            </div>

            <div className="mt-3 grid gap-2.5 text-xs sm:grid-cols-3 sm:text-sm">
              <div className="rounded-xl bg-card p-3 shadow-[var(--shadow-border)] tabular-nums">
                <span className="text-muted-foreground">PL3 (gornji)</span>
                <p className="mt-0.5 font-semibold text-[var(--trend-pl3)]">
                  {fmtFixed(ratioPl3, 2)}× PL0 ({fmtUsd(pl3)})
                </p>
              </div>
              <div className="rounded-xl bg-card p-3 shadow-[var(--shadow-border)] tabular-nums">
                <span className="text-muted-foreground">1 traka (10^(A/3))</span>
                <p className="mt-0.5 font-semibold text-foreground">
                  ×{fmtFixed(stepFactor, 2)} po pojasu
                </p>
              </div>
              <div className="rounded-xl bg-card p-3 shadow-[var(--shadow-border)] tabular-nums">
                <span className="text-muted-foreground">PL−3 (donji)</span>
                <p className="mt-0.5 font-semibold text-[var(--trend-pl-3)]">
                  {fmtFixed(ratioPlMinus3, 2)}× PL0 ({fmtUsd(plMinus3)})
                </p>
              </div>
            </div>
          </div>

          <TactileSlider
            label="Pomaknite se kroz cikluse (H)"
            min={1}
            max={7}
            step={0.1}
            value={h}
            display={`H = ${fmtFixed(h, 1)}`}
            onChange={setH}
            presets={[
              { label: "H1", value: 1 },
              { label: "H2", value: 2 },
              { label: "H4", value: 4 },
              { label: "H5", value: 5 },
              { label: "H6", value: 6 },
            ]}
          />

          <MicroChallenge
            prompt="Pomaknite H u budućnost dok gornji pojas PL3 ne padne ispod dvostrukog PL0 (< 2,00×)."
            hint="Pri H = 4 PL3 je još oko 2,03× iznad PL0. Napravite još jedan korak udesno prema H = 5!"
            solved={solved}
            progressHint={`Pri H = ${fmtFixed(h, 1)}: PL3 = ${fmtFixed(ratioPl3, 2)}× PL0`}
            solvedCopy="Tako je! Od H = 5 nadalje PL3 pada ispod 2× PL0 — relativna amplituda se sužava, iako je sam PL0 tada već na stotinama tisuća dolara."
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Stanica 8: Panoramski kotač — sinus, 2π i rađanje vala W0                  */
/* -------------------------------------------------------------------------- */

export function StationEightWheel({ ctx }: { ctx: TutorialDataContext }) {
  const [phase, setPhase] = useState(0.25)
  const [playing, setPlaying] = useState(false)
  const [wrapOnPl0, setWrapOnPl0] = useState(false)

  const signal = Math.sin(2 * Math.PI * phase)
  const cleanSignal = Math.abs(signal) < 1e-10 ? 0 : signal
  const solved = cleanSignal <= -0.95

  useEffect(() => {
    if (solved) ctx.onComplete(7)
  }, [solved, ctx])

  useEffect(() => {
    if (!playing) return
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setPhase((prev) => (prev + dt * 0.16) % 1)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  // Wheel geometry (CCW from right: 0 -> top(0.25) -> left(0.5) -> bottom(0.75) -> right(1))
  const cx = 74
  const cy = 94
  const r = 50
  const angle = 2 * Math.PI * phase
  const cabinX = cx + r * Math.cos(angle)
  const cabinY = cy - r * Math.sin(angle)

  const waveXStart = 154
  const waveWidth = 174
  const cursorWaveX = waveXStart + phase * waveWidth
  const cursorWaveY = wrapOnPl0
    ? 124 - phase * 62 - cleanSignal * 28 * 0.79 ** (1 + phase)
    : cy - cleanSignal * r

  const waveCurve = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 80; i++) {
      const p = i / 80
      const wx = waveXStart + p * waveWidth
      const s = Math.sin(2 * Math.PI * p)
      const wy = wrapOnPl0
        ? 124 - p * 62 - s * 28 * 0.79 ** (1 + p)
        : cy - s * r
      pts.push(`${wx.toFixed(1)},${wy.toFixed(1)}`)
    }
    return pts.join(" ")
  }, [wrapOnPl0])

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[7]}
        actEyebrow={ACTS[2].eyebrow}
        isCompleted={ctx.completed.includes(7)}
      />

      <div className="grid gap-6 lg:grid-cols-[0.98fr_1.24fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Zamislite da sjedite u kabini panoramskog kotača. Krećete s desne
              strane na srednjoj visini (<strong>0</strong>) i kotač vas podiže:
              na vrhu ste na <strong>+1</strong>, na suprotnoj strani opet na{" "}
              <strong>0</strong>, na samom dnu na <strong>−1</strong>, i na kraju
              kruga natrag na <strong>0</strong>.
            </p>
            <p>
              Vaša okomita visina tijekom jednog punog okreta jest{" "}
              <strong>sinus</strong>. Cijeli krug u matematici piše se{" "}
              <strong>2π</strong> (jer je π ≈ 3,14, pa je rub jediničnog kruga
              dug 2π).
            </p>
          </AnalogyBox>

          <HumorAside>
            Zašto 2π, a ne 360°? Zato što matematičari radije mjere krug po
            duljini njegova ruba nego po starobabilonskim stupnjevima. Za vas
            cijeli zapis <code className="rounded bg-card px-1">2π × H</code>{" "}
            znači samo jedno: <strong>jedan puni okret po halvingu</strong>.
          </HumorAside>

          <TakeawayCard>
            Kad tu glatku visinu kotača <strong>S</strong> pomnožite s
            amplitudom <strong>A</strong> i stavite kao eksponent na 10, dobijete{" "}
            <strong className="text-[var(--trend-wave)]">
              W0 = PL0 × 10^(A × S)
            </strong>
            . Kliknite prekidač „Zakači na rastući PL0” i gledajte kako se
            čisti sinus pretvara u valnu putanju Bitcoina!
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                Kotač crta val u stvarnom vremenu
              </p>
              <span className="rounded-full bg-card px-2.5 py-1 text-xs font-semibold tabular-nums shadow-[var(--shadow-border)]">
                S ={" "}
                <strong className="text-[var(--trend-wave)]">
                  {fmtFixed(cleanSignal, 2)}
                </strong>
              </span>
            </div>

            <svg
              viewBox="0 0 344 188"
              className="mt-3 block w-full rounded-xl bg-card/70"
              role="img"
              aria-label="Panoramski kotač povezan s iscrtavanjem sinusnog vala W0"
            >
              {/* Wheel */}
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="var(--trend-rule)"
                strokeWidth="2.5"
              />
              <line
                x1={cx - r - 6}
                x2={cx + r + 6}
                y1={cy}
                y2={cy}
                stroke="var(--trend-rule)"
                strokeDasharray="3 3"
              />
              <line
                x1={cx}
                x2={cx}
                y1={cy}
                y2={cabinY}
                stroke="var(--trend-wave)"
                strokeWidth="1.5"
                opacity="0.5"
              />
              <line
                x1={cx}
                y1={cy}
                x2={cabinX}
                y2={cabinY}
                stroke="var(--trend-ink)"
                strokeWidth="1.8"
                opacity="0.45"
              />
              <circle cx={cx} cy={cy} r="3.5" fill="var(--trend-ink)" />
              <circle
                cx={cabinX}
                cy={cabinY}
                r="7"
                fill="var(--trend-wave)"
                stroke="var(--trend-paper)"
                strokeWidth="2.5"
              />
              <text
                x={cx}
                y="168"
                textAnchor="middle"
                fontSize="10"
                fill="var(--trend-muted)"
              >
                Okret: {fmtNum(phase * 100, 0)} %
              </text>

              {/* Projection link */}
              {!wrapOnPl0 ? (
                <line
                  x1={cabinX}
                  y1={cabinY}
                  x2={cursorWaveX}
                  y2={cursorWaveY}
                  stroke="var(--trend-wave)"
                  strokeDasharray="3 4"
                  opacity="0.65"
                />
              ) : null}

              {/* Right wave axis */}
              {wrapOnPl0 ? (
                <line
                  x1={waveXStart}
                  y1="124"
                  x2={waveXStart + waveWidth}
                  y2="62"
                  stroke="var(--trend-pl0)"
                  strokeWidth="2.2"
                />
              ) : (
                <line
                  x1={waveXStart}
                  y1={cy}
                  x2={waveXStart + waveWidth}
                  y2={cy}
                  stroke="var(--trend-rule)"
                  strokeDasharray="3 4"
                />
              )}

              <polyline
                points={waveCurve}
                fill="none"
                stroke="var(--trend-wave)"
                strokeWidth="2.6"
              />
              <circle
                cx={cursorWaveX}
                cy={cursorWaveY}
                r="6"
                fill="var(--trend-wave)"
                stroke="var(--trend-paper)"
                strokeWidth="2"
              />

              {[0, 0.25, 0.5, 0.75, 1].map((p) => (
                <text
                  key={p}
                  x={waveXStart + p * waveWidth}
                  y="168"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="var(--trend-muted)"
                >
                  {p * 100}%
                </text>
              ))}
            </svg>

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (
                    !playing &&
                    typeof window !== "undefined" &&
                    window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ) {
                    setPhase((prev) => (prev + 0.125) % 1)
                    return
                  }
                  setPlaying((p) => !p)
                }}
                className="trend-tutorial-press inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-3.5 text-xs font-semibold text-foreground hover:bg-muted sm:text-sm"
              >
                {playing ? (
                  <>
                    <Pause className="size-4" aria-hidden="true" />
                    Zaustavite kotač
                  </>
                ) : (
                  <>
                    <Play className="size-4" aria-hidden="true" />
                    Zavrtite kotač
                  </>
                )}
              </button>

              <button
                type="button"
                aria-pressed={wrapOnPl0}
                onClick={() => setWrapOnPl0((v) => !v)}
                className={`trend-tutorial-press min-h-11 rounded-xl border px-3.5 text-xs font-semibold sm:text-sm ${
                  wrapOnPl0
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                {wrapOnPl0
                  ? "Prikazano: W0 oko rastućeg PL0"
                  : "Zakačite sinus na rastući PL0 →"}
              </button>
            </div>
          </div>

          <TactileSlider
            label="Položaj na panoramskom kotaču (dio ciklusa)"
            min={0}
            max={1}
            step={0.01}
            value={phase}
            display={`${fmtNum(phase * 100, 0)} % (S = ${fmtFixed(cleanSignal, 2)})`}
            onChange={(val) => {
              setPlaying(false)
              setPhase(val)
            }}
            presets={[
              { label: "0 % (sredina)", value: 0 },
              { label: "25 % (vrh +1)", value: 0.25 },
              { label: "50 % (sredina)", value: 0.5 },
              { label: "75 % (dno −1)", value: 0.75 },
            ]}
          />

          <MicroChallenge
            prompt="Postavite kabinu panoramskog kotača na samo dno ciklusa (gdje je sinus S = −1)."
            hint="Vrh kotača je na četvrtini okreta (25 %). Dno je na tri četvrtine okreta!"
            solved={solved}
            progressHint={`Trenutačno: ${fmtNum(phase * 100, 0)} % (S = ${fmtFixed(cleanSignal, 2)})`}
            solvedCopy="Pun pogodak! Na 75 % okreta kabina je na najnižoj točki (S = −1), pa je i W0 na svom cikličkom dnu ispod PL0."
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Stanica 9: Pomak d, kosinus i „pod rudara” W−2                             */
/* -------------------------------------------------------------------------- */

export function StationNineDelayAndFloor({ ctx }: { ctx: TutorialDataContext }) {
  const [h, setH] = useState(1.2)
  const delay = waveDelay(h)
  const isSettled = h >= PARAMETERS.wave.delayThresholdH
  const solved = isSettled

  const phaseAngle = 2 * Math.PI * (h % 1)
  const sinVal = Math.sin(phaseAngle)
  const cosVal = Math.cos(phaseAngle)
  const circleCx = 56
  const circleCy = 56
  const circleR = 38
  const ptX = circleCx + circleR * cosVal
  const ptY = circleCy - circleR * sinVal

  useEffect(() => {
    if (solved) ctx.onComplete(8)
  }, [solved, ctx])

  const delayCurve = useMemo(() => {
    const toX = (valH: number) => 40 + ((valH - 0.2) / 4.8) * 280
    const toY = (d: number) => 126 - Math.min(1.6, d) * 66
    const pts: string[] = []
    for (let i = 0; i <= 96; i++) {
      const t = 0.2 + (i / 96) * 4.8
      pts.push(`${toX(t).toFixed(1)},${toY(waveDelay(t)).toFixed(1)}`)
    }
    return { pts: pts.join(" "), toX, toY }
  }, [])

  const corridor = useMemo(() => {
    const startH = 3.2
    const endH = 5.2
    const toX = (valH: number) => 38 + ((valH - startH) / (endH - startH)) * 286
    const minP = Math.log10(powerLawPrice(startH, -3) * 0.7)
    const maxP = Math.log10(powerLawPrice(endH, 3) * 1.4)
    const toY = (p: number) =>
      138 - ((Math.log10(p) - minP) / (maxP - minP)) * 116

    const makePath = (fn: (t: number) => number) => {
      const pts: string[] = []
      for (let i = 0; i <= 80; i++) {
        const t = startH + (i / 80) * (endH - startH)
        pts.push(`${toX(t).toFixed(1)},${toY(fn(t)).toFixed(1)}`)
      }
      return pts.join(" ")
    }

    return {
      w2: makePath((t) => wavePrice(t, 2)),
      w0: makePath((t) => wavePrice(t, 0)),
      wMinus2: makePath((t) => wavePrice(t, -2)),
      plMinus3: makePath((t) => powerLawPrice(t, -3)),
      pl0: makePath((t) => powerLawPrice(t, 0)),
    }
  }, [])

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[8]}
        actEyebrow={ACTS[2].eyebrow}
        isCompleted={ctx.completed.includes(8)}
      />

      <div className="grid gap-6 lg:grid-cols-[0.98fr_1.24fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Sunce je najviše 21. lipnja, ali more je najtoplije tek u
              kolovozu. Prirodi treba malo vremena da reagira — i tržišni val
              ima takav pomak, koji zovemo <strong>d</strong>.
            </p>
            <p>
              U prvim godinama Bitcoina (dok je tržište bilo malo i divlje) taj
              se pomak njihao uz pomoć <strong>kosinusa</strong> (to je ista
              ona točka na kotaču iz prethodne stanice, samo mjerena{" "}
              <em>vodoravno</em> umjesto okomito). No od 2021. (blok{" "}
              <strong>688.800</strong>, odnosno <strong>H = 3,28</strong>) ta
              rana bura potpuno se smiri i ostaje jedan mirni broj:{" "}
              <strong>d = 0,025</strong> (5.250 blokova nakon halvinga).
            </p>
          </AnalogyBox>

          <HumorAside>
            Formula za rani pomak{" "}
            <code className="rounded bg-card px-1 text-xs">
              0,3^(H−0,05) × [1,05 + cos(2,5·(H+0,15))]
            </code>{" "}
            izgleda kao da je mačka prošetala po tipkovnici. Sjajna vijest? Od
            2021. nadalje taj dio je zauvijek nula i više se ne pali!
          </HumorAside>

          <TakeawayCard>
            Oko glavnog vala <strong>W0</strong> stoje još gornji pojas{" "}
            <strong>W2</strong> (dodaje 5/6) i donji pojas{" "}
            <strong>W−2</strong> (oduzima 5/6, ali uz donju granicu{" "}
            <strong className="text-foreground">max(−1, S − 5/6)</strong> —
            „pod rudara” ispod kojeg model ne spušta donju liniju niže od
            pojasa PL−3).
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          {/* Sinus vs Kosinus mini-diagram */}
          <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                Sinus (visina) vs. Kosinus (vodoravna sjena)
              </p>
              <span className="text-xs font-medium text-muted-foreground tabular-nums">
                sin = {fmtFixed(sinVal, 2)} · cos = {fmtFixed(cosVal, 2)}
              </span>
            </div>
            <div className="mt-2.5 grid items-center gap-3 sm:grid-cols-[120px_1fr]">
              <svg
                viewBox="0 0 112 112"
                className="mx-auto block size-28 rounded-xl bg-background/60"
                role="img"
                aria-label="Kružnica s okomitim sinusom i vodoravnim kosinusom"
              >
                <circle
                  cx={circleCx}
                  cy={circleCy}
                  r={circleR}
                  fill="none"
                  stroke="var(--trend-rule)"
                  strokeWidth="2"
                />
                <line
                  x1={circleCx - circleR - 6}
                  x2={circleCx + circleR + 6}
                  y1={circleCy}
                  y2={circleCy}
                  stroke="var(--trend-rule)"
                  strokeDasharray="2 3"
                />
                <line
                  x1={circleCx}
                  x2={circleCx}
                  y1={circleCy - circleR - 6}
                  y2={circleCy + circleR + 6}
                  stroke="var(--trend-rule)"
                  strokeDasharray="2 3"
                />
                {/* Horizontal cos projection */}
                <line
                  x1={circleCx}
                  y1={circleCy}
                  x2={ptX}
                  y2={circleCy}
                  stroke="var(--trend-btc)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Vertical sin projection */}
                <line
                  x1={ptX}
                  y1={circleCy}
                  x2={ptX}
                  y2={ptY}
                  stroke="var(--trend-wave)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <line
                  x1={circleCx}
                  y1={circleCy}
                  x2={ptX}
                  y2={ptY}
                  stroke="var(--trend-ink)"
                  strokeWidth="1.4"
                  opacity="0.4"
                />
                <circle
                  cx={ptX}
                  cy={ptY}
                  r="5"
                  fill="var(--trend-accent)"
                  stroke="var(--trend-paper)"
                  strokeWidth="1.8"
                />
              </svg>
              <div className="space-y-1.5 text-xs leading-5 text-muted-foreground sm:text-sm">
                <p>
                  <strong className="text-[var(--trend-wave)]">Sinus</strong> je
                  okomita visina točke (ono što crta naš val).
                </p>
                <p>
                  <strong className="text-[var(--trend-btc)]">Kosinus</strong>{" "}
                  je vodoravna sjena iste točke. Na početku kruga (0 %) visina
                  je 0, a sjena je punih +1 — i samo za to služi u ranom pomaku!
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                1. Kako se pomak d smiruje na stalnih 0,025
              </p>
              <span className="rounded-full bg-card px-2.5 py-1 text-xs font-semibold tabular-nums shadow-[var(--shadow-border)]">
                d = {fmtFixed(delay, 3)} ciklusa ({fmtNum(delay * 210_000, 0)} blokova)
              </span>
            </div>

            <svg
              viewBox="0 0 340 144"
              className="mt-2 block w-full rounded-xl bg-card/70"
              role="img"
              aria-label="Graf smirivanja pomaka d prema stalnoj vrijednosti 0,025 nakon praga H 3,28"
            >
              <line
                x1={delayCurve.toX(3.28)}
                x2={delayCurve.toX(3.28)}
                y1="14"
                y2="126"
                stroke="var(--trend-accent)"
                strokeDasharray="4 4"
              />
              <text
                x={delayCurve.toX(3.28) + 4}
                y="24"
                fontSize="9"
                fontWeight="700"
                fill="var(--trend-accent)"
              >
                Prag H = 3,28 (d = 0,025)
              </text>

              <polyline
                points={delayCurve.pts}
                fill="none"
                stroke="var(--trend-btc)"
                strokeWidth="2.4"
              />

              <circle
                cx={delayCurve.toX(h)}
                cy={delayCurve.toY(delay)}
                r="5.5"
                fill="var(--trend-accent)"
                stroke="var(--trend-paper)"
                strokeWidth="2"
              />

              {[1, 2, 3, 4, 5].map((t) => (
                <text
                  key={t}
                  x={delayCurve.toX(t)}
                  y="138"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="var(--trend-muted)"
                >
                  H{t}
                </text>
              ))}
            </svg>

            <p className="mt-4 text-sm font-semibold text-foreground">
              2. Valni koridor W2, W0 i „pod rudara” kod W−2 (ravno dno na PL−3)
            </p>
            <svg
              viewBox="0 0 340 152"
              className="mt-2 block w-full rounded-xl bg-card/70"
              role="img"
              aria-label="Valne linije W2, W0 i W minus 2 s donjom granicom na PL minus 3"
            >
              <polyline
                points={corridor.pl0}
                fill="none"
                stroke="var(--trend-pl0)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              <polyline
                points={corridor.plMinus3}
                fill="none"
                stroke="var(--trend-pl-3)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <polyline
                points={corridor.w2}
                fill="none"
                stroke="var(--trend-pl3)"
                strokeWidth="1.8"
              />
              <polyline
                points={corridor.w0}
                fill="none"
                stroke="var(--trend-wave)"
                strokeWidth="2.4"
              />
              <polyline
                points={corridor.wMinus2}
                fill="none"
                stroke="var(--trend-btc)"
                strokeWidth="2.1"
              />
              <text x="42" y="22" fontSize="9.5" fontWeight="600" fill="var(--trend-pl3)">
                W2 (vrh koridora)
              </text>
              <text x="195" y="128" fontSize="9.5" fontWeight="600" fill="var(--trend-btc)">
                W−2 naslonjen na PL−3
              </text>
            </svg>
          </div>

          <TactileSlider
            label="Pomaknite H preko praga 3,28 (blok 688.800)"
            min={0.3}
            max={5.0}
            step={0.05}
            value={h}
            display={`H = ${fmtFixed(h, 2)} (blok ~${fmtNum(h * 210_000, 0)})`}
            onChange={setH}
            presets={[
              { label: "H1,2 (rano)", value: 1.2 },
              { label: "H3,28 (prag)", value: 3.28 },
              { label: "H4,5 (mirno)", value: 4.5 },
            ]}
          />

          <MicroChallenge
            prompt="Pomaknite klizač H preko granice 3,28 (blok 688.800) i provjerite koliki je pomak d nakon toga."
            hint="Idite desno od isprekidane crte H = 3,28 — plava linija postaje potpuno ravna na 0,025."
            solved={solved}
            progressHint={`Trenutačno H = ${fmtFixed(h, 2)} · d = ${fmtFixed(delay, 3)}`}
            solvedCopy="Sjajno! Od H = 3,28 nadalje rani kosinusni dio više ne djeluje i pomak d je zauvijek mirnih 0,025 (5.250 blokova). Sad imate cijelu formulu otključanu!"
          />
        </div>
      </div>
    </article>
  )
}
