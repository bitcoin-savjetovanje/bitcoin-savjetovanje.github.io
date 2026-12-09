import { trendSectionWidth } from "@/components/long-term-trend/trendLayout"
import { useState } from "react"
import { Activity, GitCompareArrows, Ruler } from "lucide-react"

const paragraph = "mt-4 max-w-[72ch] text-base leading-8 text-muted-foreground"
const heading =
  "mt-14 flex items-center gap-3 text-xl font-semibold tracking-tight sm:text-2xl"
const figure =
  "trend-surface-card mt-6 min-w-0 rounded-2xl border border-border/75 bg-card p-6 sm:p-8"
const link = "text-primary underline underline-offset-4"
const format = (number: number, digits = 2) =>
  number.toLocaleString("hr-HR", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  })

// Fixed, completed halving epochs. The archive's last observation on each UTC day
// supplies the price, as in summarizePl0History. Volatility uses adjacent dates only.
const epochs = [
  {
    cycle: "H1–H2",
    years: "2012.–2016.",
    low: 0.31,
    high: 10.24,
    volatility: 5.06,
  },
  {
    cycle: "H2–H3",
    years: "2016.–2020.",
    low: 0.42,
    high: 6.22,
    volatility: 4.3,
  },
  {
    cycle: "H3–H4",
    years: "2020.–2024.",
    low: 0.51,
    high: 3.9,
    volatility: 3.3,
  },
]

function ErrorFigure() {
  const [estimate, setEstimate] = useState(50)
  const error = Math.log10(100) - Math.log10(estimate)
  const squared = error ** 2
  const logY = (price: number) => 114 - (Math.log10(price) - 1) * 44
  const actualY = logY(100)
  const estimateY = logY(estimate)
  const errorPx = Math.abs(actualY - estimateY)
  const squareSide = Math.min(46, Math.round(errorPx * 0.72))
  const squareTop = Math.min(actualY, estimateY) + (errorPx - squareSide) / 2
  return (
    <figure className={figure}>
      <figcaption className="font-semibold">
        Tri dana za razumijevanje R²
      </figcaption>
      <p className="mt-2 text-sm leading-6">
        U ovom izmišljenom primjeru cijene su 10, 100 i 1.000 USD. Njihovi
        logaritmi su 1, 2 i 3. Linija prvi i treći dan pogađa točno. Odaberite
        koliko pokazuje drugog dana.
      </p>
      <svg
        viewBox="0 0 340 144"
        className="mt-4 block w-full"
        aria-hidden="true"
      >
        {[10, 100, 1000].map((price) => (
          <g key={price}>
            <line
              x1="56"
              x2="316"
              y1={logY(price)}
              y2={logY(price)}
              stroke="var(--trend-rule)"
            />
            <text
              x="48"
              y={logY(price) + 4}
              textAnchor="end"
              fill="var(--trend-muted)"
              fontSize="10.5"
            >
              {price === 1000 ? "1.000 $" : `${price} $`}
            </text>
          </g>
        ))}
        <polyline
          points={`82,${logY(10)} 186,${estimateY} 290,${logY(1000)}`}
          fill="none"
          stroke="var(--trend-pl0)"
          strokeWidth="2.2"
          strokeDasharray="4 4"
        />
        <line
          x1="186"
          x2="186"
          y1={actualY}
          y2={estimateY}
          stroke="var(--trend-pl4)"
          strokeWidth="2.5"
        />
        {squareSide > 2 && (
          <rect
            x="194"
            y={squareTop}
            width={squareSide}
            height={squareSide}
            rx="3"
            fill="var(--trend-pl4)"
            fillOpacity="0.16"
            stroke="var(--trend-pl4)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        )}
        <circle cx="82" cy={logY(10)} r="4.5" fill="var(--trend-btc)" />
        <circle cx="186" cy={actualY} r="4.5" fill="var(--trend-btc)" />
        <circle cx="290" cy={logY(1000)} r="4.5" fill="var(--trend-btc)" />
        <circle
          cx="186"
          cy={estimateY}
          r="5"
          fill="var(--trend-paper)"
          stroke="var(--trend-pl0)"
          strokeWidth="2.5"
        />
        {[
          [82, "1. dan"],
          [186, "2. dan"],
          [290, "3. dan"],
        ].map(([cx, label]) => (
          <text
            key={label}
            x={cx}
            y="136"
            textAnchor="middle"
            fill="var(--trend-muted)"
            fontSize="10.5"
          >
            {label}
          </text>
        ))}
      </svg>
      <div
        role="group"
        aria-label="Vrijednost linije drugog dana"
        className="mt-4 flex flex-wrap gap-2"
      >
        {[10, 50, 100, 200].map((n) => (
          <button
            type="button"
            key={n}
            aria-pressed={estimate === n}
            onClick={() => setEstimate(n)}
            className="min-h-11 rounded-lg border border-border px-3 text-sm font-medium transition-[background-color,border-color,color,scale] duration-150 active:scale-[0.96] aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {n} USD
          </button>
        ))}
      </div>
      <div className="mt-5 border-t border-border/45 pt-4" aria-live="polite">
        <p className="text-sm leading-6">
          Logaritamska pogreška drugog dana iznosi {format(error, 3)}.
          Kvadriranjem dobivamo {format(squared, 3)}. Druga dva dana dodaju
          nulu.
        </p>
        <p className="mt-2 font-semibold tabular-nums">
          R² = 1 − {format(squared, 3)} / 2 ≈ {format((1 - squared / 2) * 100)}{" "}
          %
        </p>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Zašto dijelimo s 2? Prosjek logaritama je 2. Zbroj kvadrata udaljenosti
        od tog prosjeka iznosi (1 − 2)² + (2 − 2)² + (3 − 2)² = 2.
      </p>
    </figure>
  )
}

export function ReadingEssay() {
  return (
    <article
      id="kako-tumaciti-trend"
      aria-labelledby="esej-naslov"
      className="trend-reveal-section scroll-mt-32 border-t border-border/70"
    >
      <div className={trendSectionWidth + " py-14 sm:py-20"}>
        <h2
          id="esej-naslov"
          className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Zašto se pojasevi približavaju dugoročnom trendu?
        </h2>
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-16">
          <p className={paragraph}>
            Zamislite da je bitcoin u dva različita ciklusa pao za 10.000
            dolara. Je li pad oba puta bio jednako velik? S cijene od 20.000
            dolara izgubio je polovicu vrijednosti. S cijene od 100.000 dolara
            izgubio je desetinu. Isti problem javlja se kad pokušamo usporediti
            koliko je tržište u različitim godinama bilo udaljeno od dugoročnog
            trenda. Za usporedbu nam treba zajedničko mjerilo.
          </p>
          <p className={paragraph}>
            Na ovom grafu to mjerilo daje PL0. Za odabrani dan podijelite
            tržišnu cijenu s vrijednošću zelene linije. Omjer 2× znači da je
            tržište plaćalo dvostruku cijenu u odnosu na trend. Omjer 0,5× znači
            da je plaćalo polovicu. Na logaritamskoj skali te su dvije točke
            jednako udaljene od PL0, svaka na svoju stranu. Tako možemo staviti
            rane i kasnije cikluse na isto ravnalo.
          </p>
        </div>
        <h3 className={heading}>
          <Activity
            aria-hidden="true"
            className="size-5 shrink-0 text-primary"
          />
          Što se doista dogodilo u tri ciklusa?
        </h3>
        <div className="lg:grid lg:grid-flow-row-dense lg:grid-cols-2 lg:items-start lg:gap-x-16 lg:[&>figure]:col-start-2 lg:[&>figure]:row-span-5 lg:[&>figure]:row-start-1 lg:[&>p]:col-start-1">
          <p className={paragraph}>
            Od prvog do drugog halvinga najviše dnevno očitanje dosegnulo je
            više od deset puta tadašnji PL0. Od trećeg do četvrtog halvinga
            najviše je očitanje iznosilo 3,90 puta tadašnji PL0. Promijenila se
            i donja krajnost. U prvom od tih ciklusa tržište se spustilo na 31 %
            tadašnjeg PL0, a u posljednjem od tri na 51 %. U tim su se zapisima
            i vrhovi i dna približili središnjoj liniji.
          </p>
          <figure className={figure}>
            <figcaption className="font-semibold">
              Zabilježena odstupanja po završenom ciklusu
            </figcaption>
            <table className="mt-4 w-full table-fixed text-left text-xs leading-5 sm:text-sm">
              <thead className="border-b border-border/55 text-muted-foreground">
                <tr>
                  <th scope="col" className="py-2">
                    Ciklus
                  </th>
                  <th scope="col" className="px-1">
                    Najniži omjer
                  </th>
                  <th scope="col" className="px-1">
                    Najviši omjer
                  </th>
                  <th scope="col" className="pl-1">
                    Dnevna volatilnost
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/45">
                {epochs.map((row) => (
                  <tr key={row.cycle}>
                    <th scope="row" className="py-3">
                      {row.cycle}
                      <span className="block font-normal text-muted-foreground">
                        {row.years}
                      </span>
                    </th>
                    <td className="px-1 tabular-nums">{format(row.low)}×</td>
                    <td className="px-1 tabular-nums">{format(row.high)}×</td>
                    <td className="pl-1 tabular-nums">{format(row.volatility)} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Omjeri su dnevna cijena podijeljena s PL0 za isti dan. Dnevna
              volatilnost je uzoračka standardna devijacija prirodnih logaritama
              omjera dviju uzastopnih dnevnih cijena unutar ciklusa. Parove s
              danom koji nedostaje preskačemo.{" "}
              <a
                className={link}
                href="/dugorocni-trend/graf/bitcoin-wave-daily-v2.json"
              >
                Arhivska očitanja grafa
              </a>
            </p>
          </figure>
          <p className={paragraph}>
            Posljednji stupac odgovara na drugo pitanje. Koliko su se dnevne
            promjene cijene raspršile oko svoje prosječne promjene? Ta je mjera
            pala s 5,06 % na 3,30 %. Razliku je lako zamisliti. Cijena se može
            tjednima pomicati malim koracima u istom smjeru i završiti daleko od
            PL0. Zato je za čitanje jednog ciklusa korisno pogledati i kolebanje
            od dana do dana i najveće odstupanje od trenda.
          </p>
        </div>
        <h3 className={heading}>
          <GitCompareArrows
            aria-hidden="true"
            className="size-5 shrink-0 text-primary"
          />
          Kako formula opisuje sužavanje?
        </h3>
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-16">
          <p className={paragraph}>
            Za svaki pojas model uzima PL0 kao polazište. Udaljenost pojasa PL3
            od te sredine na logaritamskoj skali iznosi A = 0,79<sup>H + 1</sup>
            . Za PL−3 udaljenost ima isti iznos i suprotan predznak. PL1 i PL−1
            nalaze se na trećini te udaljenosti. Općenito, za razinu n vrijedi
            log₁₀(PLn / PL0) = (n / 3) × A.
          </p>
          <p className={paragraph}>
            Kada prođe još 210.000 blokova, H poraste za jedan. U formuli se
            tada pojavi još jedan faktor 0,79. Svakom pojasu ostaje 79 %
            prethodne logaritamske udaljenosti od PL0. Odatle dolazi sužavanje
            od 21 % po ciklusu. Tako model aproksimira povijesni obrazac. Broj
            21 % ugrađen je u formulu. Stvarna dnevna volatilnost svakog ciklusa
            može se promijeniti drukčijim tempom.
          </p>
          <p className={paragraph}>
            U{" "}
            <a className={link} href="#suzavanje-pojaseva">
              interaktivnom prikazu sužavanja pojaseva
            </a>{" "}
            iznad, pomicanjem klizača udesno gornji omjer pada prema 1×, a donji
            raste prema 1×. Sama cijena PL0 pritom raste, pa se i manji
            relativni razmak može pretvoriti u veći broj dolara. W0 koristi istu
            opadajuću amplitudu, ali joj dodaje položaj unutar vala. Zato W0 u
            jednom dijelu ciklusa prolazi iznad PL0, u drugom ispod njega.
            Tržišna cijena može prijeći i krajnji prikazani pojas.
          </p>
        </div>
        <h3 className={heading}>
          <Ruler aria-hidden="true" className="size-5 shrink-0 text-primary" />
          Kako čitati R² uz pojedinu liniju?
        </h3>
        <div className="lg:grid lg:grid-flow-row-dense lg:grid-cols-2 lg:items-start lg:gap-x-16 lg:[&>figure]:col-start-2 lg:[&>figure]:row-span-5 lg:[&>figure]:row-start-1 lg:[&>p]:col-start-1">
          <p className={paragraph}>
            Sada postavite jedno pitanje za svaki zabilježeni dan. Koliko bi
            linija pogriješila da ste s nje očitali cijenu? Stranica uzima
            logaritam tržišne cijene i od njega oduzima logaritam cijene linije
            na istoj visini bloka. Tako dvostruko precijenjena i upola preniska
            vrijednost daju jednako veliku pogrešku, sa suprotnim predznakom.
            Pogrešku svakog dana kvadriramo i sve kvadrate zbrojimo. Time se
            pogreške iznad i ispod linije ne poništavaju.
          </p>
          <p className={paragraph}>
            Za usporedbu napravimo isti račun s jednom vodoravnom linijom na
            prosjeku svih promatranih logaritama tržišne cijene. Podijelimo
            zbroj kvadrata pogrešaka modela sa zbrojem za tu vodoravnu liniju.
            Kad dobiveni omjer oduzmemo od 1, dobivamo R². Za svaku PL i W
            liniju uzimaju se isti dani. Svaki ima jednaku težinu, a za tekući
            dan koristi se posljednja dostupna cijena.
          </p>
          <ErrorFigure />
          <p className={paragraph}>
            Ako uz neku liniju vidite R² od 98 %, njezin zbroj kvadrata
            pogrešaka iznosi 2 % onoga koji daje vodoravna linija. Drugim
            riječima, linija vrlo dobro prati veliki povijesni raspon cijena, od
            ranih godina do danas. U takvom nizu čak i veće odstupanje tijekom
            nekoliko mjeseci može ostaviti visok ukupni R². Iz te brojke ne
            možemo iščitati vjerojatnost sutrašnjeg rasta ni koliko često cijena
            dodiruje pojedini pojas.
          </p>
          <p className={paragraph}>
            Zato pogled na graf završite pitanjem koje vas je dovelo do njega.
            Za današnju udaljenost od trenda očitajte omjer prema PL0. Za
            učestalost takvog položaja pogledajte koliko je ranijih dana imalo
            niži ili viši omjer. Za usporedbu povijesnog uklapanja PL0 i W0
            usporedite njihov R². Mogućnost predviđanja budućih cijena tražila
            bi zasebnu provjeru na kasnijim podacima, uz parametre utvrđene
            prije početka tog razdoblja.
          </p>
        </div>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">
          <a className={link} href="#detalji-linija">
            Formule i aktualni R² svih linija
          </a>{" "}
          ·{" "}
          <a className={link} href="/dugorocni-trend/graf/model.mjs">
            Jednadžbe grafa
          </a>{" "}
          ·{" "}
          <a
            className={link}
            href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.r2_score.html"
          >
            Definicija koeficijenta R²
          </a>
        </p>
      </div>
    </article>
  )
}
