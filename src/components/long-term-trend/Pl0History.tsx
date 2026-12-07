import { ArrowDownFromLine, ArrowUpFromLine, ChartScatter } from "lucide-react"

import { formatDate } from "@/lib/formatDate"
import type { Pl0HistorySummary } from "@/lib/pl0History"

const integer = new Intl.NumberFormat("hr-HR")
const percent = new Intl.NumberFormat("hr-HR", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function Pl0History({
  history,
  failed,
}: {
  history: Pl0HistorySummary | null
  failed: boolean
}) {
  return (
    <section
      id="povijest-pl0"
      aria-labelledby="povijest-pl0-naslov"
      className="mt-10 scroll-mt-24 border-t border-border/70 pt-10 sm:mt-12 sm:pt-12"
    >
      <h3
        id="povijest-pl0-naslov"
        className="text-2xl font-semibold text-foreground sm:text-3xl"
      >
        Povijest cijene u odnosu na PL0
      </h3>
      {history ? (
        <>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <HistoryCard
              kind="below"
              label="Ispod PL0"
              value={integer.format(history.below) + " dana"}
              detail={percent.format(history.below / history.count)}
              share={history.below / history.count}
            />
            <HistoryCard
              kind="above"
              label="Iznad PL0"
              value={integer.format(history.above) + " dana"}
              detail={percent.format(history.above / history.count)}
              share={history.above / history.count}
            />
            <HistoryCard
              kind="fit"
              label="R² za PL0"
              value={
                history.rSquared === null
                  ? "—"
                  : percent.format(history.rSquared)
              }
              detail="Na logaritamskoj skali"
            />
            <HistoryCard
              kind="fit"
              label="R² za W0"
              value={
                history.waveRSquared === null
                  ? "—"
                  : percent.format(history.waveRSquared)
              }
              detail="Na logaritamskoj skali"
            />
          </dl>
          <p className="mt-4 max-w-4xl text-sm leading-6 text-muted-foreground">
            Obuhvaćeno je {integer.format(history.count)} dana od{" "}
            {formatDate(history.first)} do {formatDate(history.last)}
            {history.missing > 0 &&
              ` · dana bez zapisa: ${integer.format(history.missing)}`}
            {history.equal > 0 &&
              ` · dana točno na PL0: ${integer.format(history.equal)}`}
            . Za završene dane koristi se dnevna cijena, a za tekući dan
            posljednja dostupna cijena. R² uspoređuje svaku liniju s istim nizom
            dnevnih cijena na logaritamskoj skali. Vrijednost od 100 % znači da
            se linija poklopila s cijenom svakog promatranog dana.
          </p>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-muted-foreground">
            Arhivska očitanja koriste izvorne datume modela. Deset praznina
            dopunjeno je posljednjom zabilježenom trgovinom dana prema UTC-u na
            burzama BitcoinMarket, TradeHill i Bitstamp. Dani bez potvrđene
            cijene izostavljeni su iz izračuna.{" "}
            <a
              className="font-medium text-primary underline underline-offset-4"
              href="/dugorocni-trend/graf/provjera-datuma-2026-11-27.csv"
              download
            >
              Preuzmite popis provjerenih datuma, cijena i izvora (CSV)
            </a>
          </p>
          <a
            className="mt-3 inline-block font-medium text-primary underline underline-offset-4"
            href="#formule-modela"
          >
            Kako se računaju PL0 i W0?
          </a>
          {failed && (
            <p role="status" className="mt-2 text-sm text-muted-foreground">
              Prikazana je posljednja dostupna povijest cijene. Dohvat će se
              ponoviti.
            </p>
          )}
        </>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground" role="status">
          {failed
            ? "Dnevne cijene trenutačno nisu dostupne. Dohvat će se ponoviti."
            : "Učitavanje povijesti cijene…"}
        </p>
      )}
    </section>
  )
}

const historyIcons = {
  below: ArrowDownFromLine,
  above: ArrowUpFromLine,
  fit: ChartScatter,
}

function HistoryCard({
  kind,
  share,
  label,
  value,
  detail,
}: {
  kind: keyof typeof historyIcons
  share?: number
  label: string
  value: string
  detail: string
}) {
  const Icon = historyIcons[kind]
  return (
    <div
      className={`trend-history--${kind} trend-value-panel grid min-w-0 content-start rounded-2xl p-5 sm:p-6`}
    >
      <dt className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Icon className="trend-history-icon size-5" aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-2 text-2xl font-semibold break-words text-foreground tabular-nums">
        {value}
      </dd>
      <dd className="mt-1 text-sm text-muted-foreground">
        {detail}
        {share !== undefined && (
          <span className="trend-history-track mt-4" aria-hidden="true">
            <span style={{ width: `${100 * share}%` }} />
          </span>
        )}
      </dd>
    </div>
  )
}
