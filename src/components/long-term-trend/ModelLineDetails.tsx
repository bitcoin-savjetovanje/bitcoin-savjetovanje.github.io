import { ChevronDown } from "lucide-react"
import { trendSectionWidth } from "@/components/long-term-trend/trendLayout"
import { TrendMark } from "./TrendMark"
import { formatDate } from "@/lib/formatDate"
import { modelLines, type Pl0HistorySummary } from "@/lib/pl0History"

const percent = new Intl.NumberFormat("hr-HR", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function LineFormula({ family, level }: { family: "PL" | "W"; level: number }) {
  if (family === "PL" && level === 0)
    return (
      <>
        10<sup>1,47</sup> × H<sup>5,38</sup>
      </>
    )
  let exponent: string
  if (family === "W") {
    exponent =
      level === 2
        ? "A × (S + 5/6)"
        : level === -2
          ? "A × (S − 5/6)"
          : "A × S"
  } else {
    const sign = level < 0 ? "−" : ""
    const n = Math.abs(level)
    exponent = sign + (n === 3 ? "A" : (n === 1 ? "A" : n + "A") + "/3")
  }
  return (
    <>
      PL0 × 10<sup>{exponent}</sup>
    </>
  )
}

export function ModelLineDetails({
  history,
  failed,
}: {
  history: Pl0HistorySummary | null
  failed: boolean
}) {
  return (
    <section
      id="detalji-linija"
      aria-labelledby="detalji-linija-naslov"
      className="trend-reveal-section scroll-mt-32 border-b border-border/70 bg-background"
    >
      <div className={trendSectionWidth + " py-12 sm:py-16"}>
        <details className="trend-details trend-surface-card rounded-2xl border border-border/75 bg-card p-6 sm:p-8">
          <summary className="flex cursor-pointer items-center justify-between gap-3 rounded-sm text-xl font-semibold text-foreground sm:text-2xl">
            <h2 id="detalji-linija-naslov" className="inline">
              Formule i R² za sve linije
            </h2>
            <ChevronDown
              className="trend-details-chevron size-5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            Svaki redak daje cijenu linije u dolarima. H je visina bloka
            podijeljena s 210.000, A = 0,79<sup>H + 1</sup> je amplituda, a S =
            sin(2π × (H − d)) položaj u valu. Pomak d izračunava se kao u{" "}
            <a
              href="#formule-modela"
              className="text-primary underline underline-offset-4"
            >
              objašnjenju za W0
            </a>
            .
          </p>
          <p
            className="mt-3 text-sm leading-6 text-muted-foreground"
            role="status"
          >
            {history ? (
              <>
                R² je izračunat za {history.count.toLocaleString("hr-HR")} dana,
                od {formatDate(history.first)} do {formatDate(history.last)}{" "}
                Sve se linije uspoređuju s istim cijenama na logaritamskoj
                skali. Za tekući dan uzima se posljednja dostupna cijena.
              </>
            ) : failed ? (
              "Povijest cijene trenutačno nije dostupna. Dohvat će se ponoviti."
            ) : (
              "Učitavanje cijena za izračun R²…"
            )}
          </p>
          {(["PL", "W"] as const).map((family) => (
            <div key={family} className="mt-7">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <TrendMark series={family === "PL" ? "bands" : "wave"} />
                {family === "PL" ? "Pojasevi oko PL0" : "Cikličke linije W"}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                {family === "PL" ? (
                  <>
                    Svaki korak iznad PL0 množi cijenu s 10<sup>A/3</sup>. Za
                    korak ispod PL0 cijena se dijeli istim faktorom. Tako se,
                    primjerice, do PL2 stiže s dva množenja, a do PL−2 s dva
                    dijeljenja.
                  </>
                ) : (
                  <>
                    Za W2 sinusu se dodaje 5/6, a za W−2 oduzima se 5/6,
                    simetrično oko središnje valne linije W0.
                  </>
                )}
              </p>
              <table
                className="mt-4 w-full text-left text-sm"
                aria-label={
                  family === "PL"
                    ? "Formule i R² za linije PL"
                    : "Formule i R² za linije W"
                }
              >
                <thead className="border-b border-border/60 text-muted-foreground">
                  <tr>
                    <th scope="col" className="py-2 pr-2">
                      Linija
                    </th>
                    <th scope="col" className="py-2 pr-2">
                      Formula cijene
                    </th>
                    <th scope="col" className="py-2 text-right">
                      R²
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {modelLines
                    .filter((line) => line.family === family)
                    .map((line) => {
                      const fit = history?.fits[line.name]
                      const colorVar = `var(--trend-${line.name.toLowerCase()})`
                      const isPrimary = line.level === 0
                      return (
                        <tr
                          key={line.name}
                          className={
                            isPrimary
                              ? "bg-muted/40 transition-colors duration-150 hover:bg-muted/60"
                              : "transition-colors duration-150 hover:bg-muted/35"
                          }
                        >
                          <th scope="row" className="py-3.5 pr-2 font-semibold">
                            <span className="inline-flex items-center gap-2.5">
                              <span
                                aria-hidden="true"
                                className="inline-block h-[3px] w-3.5 shrink-0 rounded-full"
                                style={{ backgroundColor: colorVar }}
                              />
                              {line.name.replace("-", "−")}
                            </span>
                          </th>
                          <td className="py-3.5 pr-2 leading-6">
                            <LineFormula family={family} level={line.level} />
                          </td>
                          <td className="py-3.5 text-right font-semibold whitespace-nowrap tabular-nums">
                            <span className="inline-flex items-center justify-end gap-2.5">
                              {fit != null && (
                                <span
                                  className="trend-r2-bar hidden sm:inline-block"
                                  aria-hidden="true"
                                >
                                  <span
                                    style={{
                                      backgroundColor: colorVar,
                                      transform: `scaleX(${Math.max(0, Math.min(1, fit))})`,
                                    }}
                                  />
                                </span>
                              )}
                              <span>
                                {fit == null ? "—" : percent.format(fit)}
                              </span>
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            </div>
          ))}
        </details>
      </div>
    </section>
  )
}
