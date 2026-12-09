import { useEffect, useMemo, useState } from "react"
import {
  BLOCKS_PER_HALVING,
  blockReward,
  hClockTime,
  hForBlock,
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
  fmtNum,
  fmtUsd,
  type TutorialDataContext,
} from "./types"

/* -------------------------------------------------------------------------- */
/* Stanica 1: Sat koji mjeri blokove (H)                                      */
/* -------------------------------------------------------------------------- */

export function StationOneClock({ ctx }: { ctx: TutorialDataContext }) {
  const [block, setBlock] = useState(420_000)
  const h = hForBlock(block)
  const epoch = Math.floor(block / BLOCKS_PER_HALVING)
  const reward = blockReward(block)
  const clock = hClockTime(h)
  const fraction = h - Math.floor(h)
  const dialAngle = fraction * 2 * Math.PI - Math.PI / 2

  const solved = Math.abs(h - 2.5) < 0.03
  useEffect(() => {
    if (solved) ctx.onComplete(0)
  }, [solved, ctx])

  const presets = [
    { label: "Početak (0)", value: 0 },
    { label: "H1 (210.000)", value: 210_000 },
    { label: "H2 (420.000)", value: 420_000 },
    { label: "H3 (630.000)", value: 630_000 },
    { label: "H4 (840.000)", value: 840_000 },
    { label: `Danas (${fmtNum(ctx.liveBlock, 0)})`, value: ctx.liveBlock },
  ]

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[0]}
        actEyebrow={ACTS[0].eyebrow}
        isCompleted={ctx.completed.includes(0)}
      />

      <div className="grid gap-6 lg:grid-cols-[1.02fr_1.18fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Zamislite knjigu u kojoj se svakih otprilike deset minuta ispiše
              jedna nova stranica — jedan <strong>blok</strong>. Kad se skupi{" "}
              <strong>210.000 stranica</strong>, završava jedno poglavlje i
              nagrada rudarima za novi blok prepolovi se na pola (to se zove{" "}
              <strong>halving</strong>).
            </p>
            <p>
              Umjesto kalendarskih datuma, model vrijeme mjeri upravo tim
              poglavljima. Taj broj zovemo <strong>H</strong>: obično dijeljenje{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs font-semibold">
                visina bloka ÷ 210.000
              </code>
              .
            </p>
          </AnalogyBox>

          <HumorAside>
            Ako ste znali izračunati koliko je 420 ÷ 210 — čestitamo, upravo ste
            položili prvi komad naprednog Bitcoin modela. Ostatak formule je samo
            nadogradnja ove ideje.
          </HumorAside>

          <TakeawayCard>
            Danas smo na bloku{" "}
            <strong className="text-foreground tabular-nums">
              {fmtNum(ctx.liveBlock, 0)}
            </strong>
            , što znači da sat pokazuje{" "}
            <strong className="text-foreground tabular-nums">
              H = {fmtFixed(hForBlock(ctx.liveBlock), 3)}
            </strong>{" "}
            (u 5. smo poglavlju, nakon 4. halvinga).
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <div className="grid items-center gap-4 sm:grid-cols-[170px_1fr]">
              {/* Analog H-clock */}
              <div className="mx-auto text-center">
                <svg
                  viewBox="0 0 160 160"
                  className="mx-auto block size-36 text-primary"
                  role="img"
                  aria-label={`Bitcoinov sat unutar ciklusa: ${fmtFixed(fraction * 100, 0)} posto poglavlja`}
                >
                  <circle
                    cx="80"
                    cy="80"
                    r="64"
                    fill="var(--trend-paper)"
                    stroke="var(--trend-rule)"
                    strokeWidth="3"
                  />
                  <path
                    d={`M 80 80 L 80 24 A 56 56 0 ${fraction > 0.5 ? 1 : 0} 1 ${80 + 56 * Math.cos(dialAngle)} ${80 + 56 * Math.sin(dialAngle)} Z`}
                    fill="color-mix(in srgb, var(--trend-btc) 18%, transparent)"
                  />
                  {[0, 0.25, 0.5, 0.75].map((tick) => {
                    const a = tick * 2 * Math.PI - Math.PI / 2
                    return (
                      <line
                        key={tick}
                        x1={80 + 54 * Math.cos(a)}
                        y1={80 + 54 * Math.sin(a)}
                        x2={80 + 62 * Math.cos(a)}
                        y2={80 + 62 * Math.sin(a)}
                        stroke="var(--trend-guide)"
                        strokeWidth="2"
                      />
                    )
                  })}
                  <line
                    x1="80"
                    y1="80"
                    x2={80 + 48 * Math.cos(dialAngle)}
                    y2={80 + 48 * Math.sin(dialAngle)}
                    stroke="var(--trend-btc)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="80" cy="80" r="5" fill="var(--trend-ink)" />
                  <text
                    x="80"
                    y="116"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="var(--trend-ink)"
                  >
                    {clock}
                  </text>
                </svg>
                <p className="mt-1 text-xs text-muted-foreground">
                  h-vrijeme unutar poglavlja
                </p>
              </div>

              {/* Halving track & division */}
              <div className="space-y-3">
                <div className="rounded-xl bg-card p-3.5 shadow-[var(--shadow-border)]">
                  <p className="text-xs font-medium text-muted-foreground">
                    Jednostavno dijeljenje
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground tabular-nums sm:text-xl">
                    {fmtNum(block, 0)} ÷ 210.000 ={" "}
                    <span className="text-[var(--trend-btc)]">
                      {fmtFixed(h, 2)}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                    Epoha: Halving {epoch} · Nagrada po bloku:{" "}
                    <strong className="text-foreground">
                      {fmtNum(reward, 4)} BTC
                    </strong>
                  </p>
                </div>

                {/* Halving steps */}
                <svg
                  viewBox="0 0 320 68"
                  className="block w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="18"
                    y1="30"
                    x2="302"
                    y2="30"
                    stroke="var(--trend-rule)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="18"
                    y1="30"
                    x2={18 + Math.min(1, h / 6) * 284}
                    y2="30"
                    stroke="var(--trend-btc)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {[0, 1, 2, 3, 4, 5, 6].map((stepH) => {
                    const cx = 18 + (stepH / 6) * 284
                    const passed = h >= stepH
                    return (
                      <g key={stepH}>
                        <circle
                          cx={cx}
                          cy="30"
                          r="5"
                          fill={
                            passed ? "var(--trend-btc)" : "var(--trend-paper)"
                          }
                          stroke={
                            passed ? "var(--trend-btc)" : "var(--trend-guide)"
                          }
                          strokeWidth="2"
                        />
                        <text
                          x={cx}
                          y="52"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill="var(--trend-muted)"
                        >
                          H{stepH}
                        </text>
                      </g>
                    )
                  })}
                  <circle
                    cx={18 + Math.min(1, h / 6) * 284}
                    cy="30"
                    r="7"
                    fill="var(--trend-accent)"
                    stroke="var(--trend-paper)"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>

          <TactileSlider
            label="Visina bloka"
            min={0}
            max={1_260_000}
            step={5_250}
            value={block}
            display={`${fmtNum(block, 0)} (H = ${fmtFixed(h, 2)})`}
            onChange={setBlock}
            presets={presets}
          />

          <MicroChallenge
            prompt="Namjestite Bitcoinov sat točno na polovicu između 2. i 3. halvinga (H = 2,50). Koliko blokova stane u dva i pol poglavlja?"
            hint="Pomnožite 2,5 × 210.000 — ili povucite klizač dok H ne pokaže 2,50 (blok 525.000)."
            solved={solved}
            progressHint={`Trenutačno: H = ${fmtFixed(h, 2)} (cilj je 2,50)`}
            solvedCopy="Točno! Blok 525.000 je H = 2,50 — na pola puta kroz treću Bitcoinovu epohu (nagrada 12,5 BTC)."
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Stanica 2: Potencije (H^5,38)                                              */
/* -------------------------------------------------------------------------- */

export function StationTwoPowers({ ctx }: { ctx: TutorialDataContext }) {
  const [exponent, setExponentState] = useState(2)
  const [sampleH, setSampleH] = useState(2)
  const [testedOfficial, setTestedOfficial] = useState(false)

  const setExponent = (next: number) => {
    setExponentState(next)
    if (Math.abs(next - 5.38) < 0.05) {
      setTestedOfficial(true)
    }
  }

  const doublingFactor = 2 ** exponent
  const solved = Math.abs(exponent - 3) < 0.05 || testedOfficial

  useEffect(() => {
    if (solved) ctx.onComplete(1)
  }, [solved, ctx])

  const curvePts = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 60; i++) {
      const xVal = (i / 60) * 5
      const yVal = 2 ** xVal
      const px = 42 + (xVal / 5) * 260
      const py = 148 - (yVal / 32) * 124
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
    }
    return pts.join(" ")
  }, [])

  const markerX = 42 + (Math.min(5, exponent) / 5) * 260
  const markerY = 148 - (Math.min(32, 2 ** Math.min(5, exponent)) / 32) * 124

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[1]}
        actEyebrow={ACTS[0].eyebrow}
        isCompleted={ctx.completed.includes(1)}
      />

      <div className="grid gap-6 lg:grid-cols-[1.02fr_1.18fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Presavijte običan list papira napola. Debljina se pomnoži s{" "}
              <strong>2</strong>. Presavijte ga 3 puta: dobijete{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs font-semibold">
                2 × 2 × 2 = 2³ = 8
              </code>{" "}
              slojeva. Nakon 42 preklapanja stup papira doseže Mjesec.
            </p>
            <p>
              Mali podignuti broj (<strong>eksponent</strong>) samo je lijeni
              zapis za „koliko puta množim sa samim sobom”. A što ako je
              eksponent decimalni broj, poput <strong>5,38</strong>? On samo
              glatko sjedi između petog i šestog množenja!
            </p>
          </AnalogyBox>

          <div className="rounded-2xl border border-border/70 bg-card p-4 shadow-[var(--shadow-border)]">
            <p className="text-sm font-semibold text-foreground">
              Što se dogodi kad udvostručite vrijeme H (npr. s 1 na 2)?
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-sm sm:grid-cols-4">
              {[
                { label: "H¹ (ravno)", exp: 1 },
                { label: "H² (kvadrat)", exp: 2 },
                { label: "H³ (kocka)", exp: 3 },
                { label: "H⁵·³⁸ (model)", exp: 5.38 },
              ].map((item) => {
                const factor = 2 ** item.exp
                const active = Math.abs(exponent - item.exp) < 0.05
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setExponent(item.exp)}
                    className={`trend-tutorial-press min-h-11 rounded-xl border p-2.5 text-left ${
                      active
                        ? "border-primary bg-primary/10"
                        : "border-border bg-muted/30 hover:bg-muted/60"
                    }`}
                  >
                    <span className="block text-xs text-muted-foreground">
                      {item.label}
                    </span>
                    <strong className="mt-0.5 block text-base font-semibold text-foreground tabular-nums">
                      {fmtFixed(factor, factor > 10 ? 1 : 0)}×
                    </strong>
                  </button>
                )
              })}
            </div>
          </div>

          <TakeawayCard>
            U formuli Bitcoina stoji{" "}
            <strong className="text-foreground">H⁵·³⁸</strong>. Zato kad vrijeme{" "}
            <strong>H</strong> naraste samo <strong>2×</strong> (npr. od prvog
            do drugog halvinga), vrijednost modela skoči čak{" "}
            <strong className="text-[var(--trend-pl0)] tabular-nums">
              2⁵·³⁸ ≈ 41,6×
            </strong>
            .
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <p className="text-sm font-semibold text-foreground">
              Glatka krivulja potencije: 2ˣ (i između cijelih brojeva!)
            </p>
            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
              Za eksponent <strong className="text-foreground">{fmtFixed(exponent, 2)}</strong>:
              udvostručenje H povećava rezultat{" "}
              <strong className="text-primary">
                {fmtFixed(doublingFactor, doublingFactor >= 10 ? 1 : 2)}×
              </strong>
              . Pri H = {fmtFixed(sampleH, 1)} vrijedi {fmtFixed(sampleH, 1)}
              <sup>{fmtFixed(exponent, 2)}</sup> ={" "}
              <strong className="text-foreground">
                {fmtFixed(sampleH ** exponent, 1)}
              </strong>
              .
            </p>

            <svg
              viewBox="0 0 328 172"
              className="mt-3 block w-full"
              role="img"
              aria-label="Krivulja rasta potencije dva na eksponent"
            >
              {[0, 8, 16, 24, 32].map((yVal) => {
                const py = 148 - (yVal / 32) * 124
                return (
                  <g key={yVal}>
                    <line
                      x1="42"
                      x2="306"
                      y1={py}
                      y2={py}
                      stroke="var(--trend-rule)"
                    />
                    <text
                      x="36"
                      y={py + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="var(--trend-muted)"
                    >
                      {yVal}×
                    </text>
                  </g>
                )
              })}

              <polyline
                points={curvePts}
                fill="none"
                stroke="var(--trend-pl0)"
                strokeWidth="2.5"
              />

              {[1, 2, 3, 4, 5].map((intExp) => {
                const px = 42 + (intExp / 5) * 260
                const py = 148 - (2 ** intExp / 32) * 124
                return (
                  <g key={intExp}>
                    <circle
                      cx={px}
                      cy={py}
                      r="3.5"
                      fill="var(--trend-paper)"
                      stroke="var(--trend-pl0)"
                      strokeWidth="2"
                    />
                    <text
                      x={px}
                      y="165"
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--trend-muted)"
                    >
                      x={intExp}
                    </text>
                  </g>
                )
              })}

              <line
                x1={markerX}
                y1="148"
                x2={markerX}
                y2={markerY}
                stroke="var(--trend-accent)"
                strokeDasharray="3 3"
              />
              <circle
                cx={markerX}
                cy={markerY}
                r="6"
                fill="var(--trend-accent)"
                stroke="var(--trend-paper)"
                strokeWidth="2"
              />
              {exponent > 5 ? (
                <text
                  x="298"
                  y="18"
                  textAnchor="end"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="var(--trend-accent)"
                >
                  2^5,38 ≈ 41,6× (iznad okvira!)
                </text>
              ) : null}
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <TactileSlider
              label="Eksponent"
              min={1}
              max={5.38}
              step={0.02}
              value={exponent}
              display={fmtFixed(exponent, 2)}
              onChange={setExponent}
              presets={[
                { label: "2", value: 2 },
                { label: "2,5", value: 2.5 },
                { label: "3", value: 3 },
                { label: "5,38 (PL0)", value: 5.38 },
              ]}
            />

            <TactileSlider
              label="Isprobajte H"
              min={1}
              max={5}
              step={0.5}
              value={sampleH}
              display={`H = ${fmtFixed(sampleH, 1)}`}
              onChange={setSampleH}
            />
          </div>

          <MicroChallenge
            prompt="Postavite eksponent tako da udvostručenje H daje točno 8× veći rezultat (ili isprobajte službeni eksponent 5,38)."
            hint="Koliko puta treba pomnožiti 2 sa samim sobom da dobijete 8? Probajte eksponent 3 — a zatim kliknite 5,38 da otključate snagu modela."
            solved={solved}
            progressHint={`Trenutačni faktor pri udvostručenju: ${fmtFixed(doublingFactor, 2)}×`}
            solvedCopy="Otključano! Sad vidite zašto eksponent 5,38 znači da svako udvostručenje starosti mreže H diže trend više od 41 puta."
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Stanica 3: Korjenovanje i „naočale za ravnanje krivulje”                   */
/* -------------------------------------------------------------------------- */

export function StationThreeRoot({ ctx }: { ctx: TutorialDataContext }) {
  const [rootPower, setRootPower] = useState(1)
  const solved = rootPower >= 5.15 && rootPower <= 5.65

  useEffect(() => {
    if (solved) ctx.onComplete(2)
  }, [solved, ctx])

  const view = useMemo(() => {
    const pts = ctx.chartPoints.filter((p) => p.h >= 0.4 && p.h <= 5.2)
    const maxH = 5.2
    const minH = 0.4
    const maxRootPrice = Math.max(
      powerLawMedianPrice(maxH) ** (1 / rootPower),
      ...pts.map((p) => p.price ** (1 / rootPower))
    )

    const toX = (h: number) => 42 + ((h - minH) / (maxH - minH)) * 276
    const toY = (price: number) => {
      const val = price ** (1 / rootPower)
      return 168 - (val / maxRootPrice) * 142
    }

    const btcPath = pts
      .map((p, idx) => `${idx === 0 ? "M" : "L"}${toX(p.h).toFixed(1)},${toY(p.price).toFixed(1)}`)
      .join(" ")

    const pl0Samples = Array.from({ length: 48 }, (_, i) => {
      const h = minH + (i / 47) * (maxH - minH)
      return { h, p: powerLawMedianPrice(h) }
    })
    const pl0Path = pl0Samples
      .map((s, idx) => `${idx === 0 ? "M" : "L"}${toX(s.h).toFixed(1)},${toY(s.p).toFixed(1)}`)
      .join(" ")

    // Straightness score: compare midpoint of PL0 with chord between endpoints
    const yStart = toY(pl0Samples[0].p)
    const yEnd = toY(pl0Samples[pl0Samples.length - 1].p)
    const yMidActual = toY(powerLawMedianPrice((minH + maxH) / 2))
    const yMidChord = (yStart + yEnd) / 2
    const bendRatio = Math.abs(yMidActual - yMidChord) / 142
    const straightness = Math.max(0, Math.min(100, Math.round((1 - bendRatio * 2.1) * 100)))

    return { btcPath, pl0Path, straightness, toX, toY }
  }, [ctx.chartPoints, rootPower])

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[2]}
        actEyebrow={ACTS[0].eyebrow}
        isCompleted={ctx.completed.includes(2)}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.22fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Potencija ide naprijed: kvadrat stranice <strong>5 m</strong> ima
              površinu <strong>5² = 25 m²</strong>. <strong>Korijen</strong> je
              detektiv koji ide unatrag: znate da je površina 25 m² i pitate{" "}
              <em>„Kolika je bila početna stranica?”</em> Odgovor je{" "}
              <code className="rounded bg-card px-1.5 py-0.5 text-xs font-semibold">
                √25 = 25^(1/2) = 5
              </code>
              .
            </p>
            <p>
              Na glavnom grafu stoji čudni natpis{" "}
              <strong>Cijena ^ (1/5,4)</strong>. To je{" "}
              <strong>5,4-ti korijen</strong> — „matematičke naočale” koje
              poništavaju potenciju <strong>5,38</strong> iz prethodne stanice i
              pretvaraju strmu krivulju u gotovo ravan pravac!
            </p>
          </AnalogyBox>

          <HumorAside>
            U svakodnevnom životu 5,4-ti korijen vam ne treba za kupnju kruha,
            ali na grafu radi jedno malo čudo: sprječava da prvih 10 godina
            Bitcoina izgleda kao ravna crta zalijepljena uz dno ekrana.
          </HumorAside>

          <TakeawayCard>
            Kad je jačina korijena na <strong>1,0</strong> (obična skala), rane
            su godine zgnječene uz nulu. Kad podignete jačinu na{" "}
            <strong className="text-[var(--trend-pl0)]">5,4</strong>, zelena
            linija PL0 izravna se u čistu dijagonalu — točno ono što gledate na{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">/dugorocni-trend/</code>
            .
          </TakeawayCard>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                „Naočale za ravnanje krivulje” (stvarna povijest BTC-a)
              </p>
              <span className="rounded-full bg-card px-2.5 py-1 text-xs font-semibold tabular-nums shadow-[var(--shadow-border)]">
                Ravnost PL0:{" "}
                <strong
                  className={
                    view.straightness >= 95
                      ? "text-[var(--trend-pl0)]"
                      : "text-foreground"
                  }
                >
                  {view.straightness} %
                </strong>
              </span>
            </div>

            <svg
              viewBox="0 0 336 190"
              className="mt-3 block w-full"
              role="img"
              aria-label="Učinak korijenske skale na povijesnu cijenu Bitcoina i liniju PL0"
            >
              {[0.25, 0.5, 0.75, 1].map((frac) => {
                const py = 168 - frac * 142
                return (
                  <line
                    key={frac}
                    x1="42"
                    x2="318"
                    y1={py}
                    y2={py}
                    stroke="var(--trend-rule)"
                    strokeDasharray="3 4"
                  />
                )
              })}

              <path
                d={view.btcPath}
                fill="none"
                stroke="var(--trend-btc)"
                strokeWidth="1.6"
                opacity="0.82"
              />
              <path
                d={view.pl0Path}
                fill="none"
                stroke="var(--trend-pl0)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {[1, 2, 3, 4, 5].map((hTick) => (
                <text
                  key={hTick}
                  x={view.toX(hTick)}
                  y="184"
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--trend-muted)"
                >
                  H{hTick}
                </text>
              ))}
              <text
                x="44"
                y="20"
                fontSize="10.5"
                fontWeight="600"
                fill="var(--trend-muted)"
              >
                Skala: Cijena^(1 / {fmtFixed(rootPower, 1)})
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-[var(--trend-btc)]" />
                Povijesna cijena BTC-a
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-[var(--trend-pl0)]" />
                Model PL0
              </span>
            </div>
          </div>

          <TactileSlider
            label="Jačina korijena (od 1 = obična skala do 5,4 = korijenska skala)"
            min={1}
            max={6.5}
            step={0.1}
            value={rootPower}
            display={`Cijena^(1 / ${fmtFixed(rootPower, 1)})`}
            onChange={setRootPower}
            presets={[
              { label: "1,0 (obična)", value: 1 },
              { label: "2,0 (kvadratni)", value: 2 },
              { label: "5,4 (model)", value: 5.4 },
            ]}
          />

          <MicroChallenge
            prompt="Povucite klizač „Jačina korijena” dok se zelena linija PL0 gotovo potpuno ne izravna (ravnost ≥ 98 %)."
            hint="Eksponent modela je 5,38 — dakle korijen oko 5,4 potpuno poništava zakrivljenost."
            solved={solved}
            progressHint={`Trenutačna jačina: ${fmtFixed(rootPower, 1)} · Ravnost PL0: ${view.straightness} %`}
            solvedCopy="Gledajte to čudo: pri 5,4-tom korijenu krivulja od 0,10 USD do 100.000+ USD pretvara se u čistu, čitljivu ravnu liniju!"
          />
        </div>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Stanica 4: Logaritmi („brojač nula”) i simetrija                           */
/* -------------------------------------------------------------------------- */

export function StationFourLogarithms({ ctx }: { ctx: TutorialDataContext }) {
  const [mult, setMult] = useState(2)
  const [challengeLower, setChallengeLower] = useState(50)

  const upperFrom100 = 100 * mult
  const logVal = Math.log10(upperFrom100)
  const logStep = Math.log10(mult)
  const solved = challengeLower === 25

  useEffect(() => {
    if (solved) ctx.onComplete(3)
  }, [solved, ctx])

  return (
    <article className="trend-tutorial-elevated space-y-6 p-5 sm:p-8">
      <StationHeader
        station={STATIONS[3]}
        actEyebrow={ACTS[0].eyebrow}
        isCompleted={ctx.completed.includes(3)}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.22fr] lg:items-start">
        <div className="space-y-4">
          <AnalogyBox>
            <p>
              Richterova ljestvica za potrese je logaritamska: potres jačine{" "}
              <strong>6</strong> je 10× jači od <strong>5</strong>, a{" "}
              <strong>7</strong> je 100× jači.
            </p>
            <p>
              <strong>Logaritam s bazom 10</strong> (log₁₀) samo pita:{" "}
              <em>„Na koju potenciju trebam podići 10 da dobijem ovaj broj?”</em>{" "}
              Za 10 odgovor je 1. Za 100 odgovor je 2. Za 1.000 odgovor je 3.
            </p>
          </AnalogyBox>

          <HumorAside>
            Logaritam zvuči kao naziv rijetkog grčkog začina, a zapravo je samo
            lijeni brojač nula. Dobra stvar u novcu? Pada od 10.000 USD ne
            doživljavaju jednako onaj tko ima cijenu 20.000 USD (−50 %) i onaj
            tko ima 100.000 USD (−10 %). Logaritamska skala uspoređuje{" "}
            <strong>postotke i omjere</strong>, a ne gole dolare.
          </HumorAside>

          <div className="rounded-2xl border border-border/75 bg-card p-4 shadow-[var(--shadow-border)]">
            <p className="text-sm font-semibold text-foreground">
              Isti pad od −10.000 USD na dvije različite cijene
            </p>
            <div className="mt-3 space-y-2.5 text-xs sm:text-sm">
              <div>
                <div className="flex justify-between font-medium tabular-nums">
                  <span>S 20.000 na 10.000 USD</span>
                  <strong className="text-destructive">−50 % (prepolovljeno)</strong>
                </div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-1/2 rounded-full bg-destructive/80" />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-medium tabular-nums">
                  <span>Sa 100.000 na 90.000 USD</span>
                  <strong className="text-foreground">−10 % (desetina)</strong>
                </div>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[10%] rounded-full bg-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/75 bg-background/60 p-4 sm:p-5">
            <p className="text-sm font-semibold text-foreground">
              Dva ravnala: obično (zbrajanje) vs. logaritamsko (množenje s 10)
            </p>

            <svg
              viewBox="0 0 340 132"
              className="mt-3 block w-full"
              role="img"
              aria-label="Usporedba linearnog i logaritamskog ravnala od 1 do 1.000 USD"
            >
              {/* Linear ruler */}
              <text
                x="18"
                y="20"
                fontSize="10"
                fontWeight="700"
                fill="var(--trend-muted)"
              >
                Obično ravnalo (1, 10 i 100 su zgnječeni skroz lijevo):
              </text>
              <line
                x1="20"
                y1="40"
                x2="320"
                y2="40"
                stroke="var(--trend-rule)"
                strokeWidth="3"
              />
              {[1, 10, 100, 1000].map((v) => {
                const lx = 20 + (v / 1000) * 300
                return (
                  <g key={`lin-${v}`}>
                    <circle cx={lx} cy="40" r="4" fill="var(--trend-btc)" />
                    <text
                      x={lx}
                      y="58"
                      textAnchor={v === 1000 ? "end" : "start"}
                      fontSize="9.5"
                      fill="var(--trend-muted)"
                    >
                      {v === 10 || v === 100 ? "" : `${v} $`}
                    </text>
                  </g>
                )
              })}

              {/* Log ruler */}
              <text
                x="18"
                y="84"
                fontSize="10"
                fontWeight="700"
                fill="var(--trend-pl0)"
              >
                Logaritamsko ravnalo (svaki korak ×10 ima isti razmak):
              </text>
              <line
                x1="20"
                y1="104"
                x2="320"
                y2="104"
                stroke="var(--trend-rule)"
                strokeWidth="3"
              />
              {[1, 10, 100, 1000].map((v, idx) => {
                const lx = 20 + (idx / 3) * 300
                return (
                  <g key={`log-${v}`}>
                    <circle cx={lx} cy="104" r="5" fill="var(--trend-pl0)" />
                    <text
                      x={lx}
                      y="124"
                      textAnchor={
                        idx === 0 ? "start" : idx === 3 ? "end" : "middle"
                      }
                      fontSize="10"
                      fontWeight="600"
                      fill="var(--trend-ink)"
                    >
                      {fmtNum(v, 0)} $ (log={idx})
                    </text>
                  </g>
                )
              })}
            </svg>

            <div className="mt-3 rounded-xl bg-card p-3.5 text-sm shadow-[var(--shadow-border)]">
              <p className="font-semibold text-foreground tabular-nums">
                Simetrija oko 100 USD: {fmtFixed(mult, 2)}× gore ={" "}
                {fmtUsd(upperFrom100)} (log₁₀ = {fmtFixed(logVal, 3)}, pomak +
                {fmtFixed(logStep, 3)})
              </p>
              <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                Isti korak prema dolje ({fmtFixed(1 / mult, 2)}×) daje{" "}
                <strong className="text-foreground">
                  {fmtUsd(100 / mult)}
                </strong>{" "}
                (pomak −{fmtFixed(logStep, 3)}). Dvostruko gore i upola dolje
                jednako su daleko!
              </p>
            </div>
          </div>

          <TactileSlider
            label="Isprobajte omjer oko 100 USD"
            min={1}
            max={10}
            step={0.5}
            value={mult}
            display={`${fmtFixed(mult, 1)}×`}
            onChange={setMult}
            presets={[
              { label: "2× (200 vs 50)", value: 2 },
              { label: "4× (400 vs 25)", value: 4 },
              { label: "10× (1.000 vs 10)", value: 10 },
            ]}
          />

          <div className="rounded-xl border border-border/75 bg-card p-4">
            <p className="text-sm font-semibold text-foreground">
              Pitanje za simetriju: ako je 400 USD četverostruko iznad 100 USD
              (4×), koja je cijena na potpuno jednakoj logaritamskoj udaljenosti
              ISPOD 100 USD?
            </p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Odabir simetrične cijene ispod 100 USD">
              {[75, 50, 25, 10].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={challengeLower === opt}
                  onClick={() => setChallengeLower(opt)}
                  className={`trend-tutorial-press min-h-11 rounded-xl border px-4 text-sm font-semibold tabular-nums ${
                    challengeLower === opt
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-muted/40 text-foreground hover:bg-muted"
                  }`}
                >
                  {opt} USD
                </button>
              ))}
            </div>
          </div>

          <MicroChallenge
            prompt="Odaberite cijenu koja je na logaritamskoj skali jednako daleko ispod 100 USD koliko je 400 USD iznad 100 USD."
            hint="400 je 100 × 4. Suprotna operacija na logaritamskoj skali nije oduzimanje, nego dijeljenje s 4!"
            solved={solved}
            progressHint={`Odabrano: ${challengeLower} USD`}
            solvedCopy="Briljantno! 100 ÷ 4 = 25 USD. Od 25 do 100 je ×4, i od 100 do 400 je ×4 — na log-skali to su dva potpuno jednaka koraka."
          />
        </div>
      </div>
    </article>
  )
}
