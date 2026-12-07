import { formatDate } from "@/lib/formatDate"
import { useState } from "react"
import { Layers, CalendarDays } from "lucide-react"
import { Needle, RatioGauge } from "./RatioGauge"
import { wavePrice } from "../../../public/dugorocni-trend/graf/model.mjs"

import {
  MAX_H_VALUE,
  POWER_LAW_MAX_LEVEL,
  POWER_LAW_MIN_LEVEL,
  hForBlock,
  powerLawBandPrice,
  powerLawEquivalentH,
  powerLawZone,
  type BitcoinWaveDateMapper,
  type PowerLawZone,
} from "@/lib/bitcoinWaveCalculator"

import { HistoryPeriods } from "./HistoryPeriods"
import type { PeriodGroup, Pl0HistorySummary } from "@/lib/pl0History"

const MILLISECONDS_PER_DAY = 86_400_000

const numberFormatter = new Intl.NumberFormat("hr-HR", {
  maximumFractionDigits: 0,
})

const percentageFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const zoneShareFormatter = new Intl.NumberFormat("hr-HR", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const priceFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

type CurrentTrendInterpretationProps = {
  onOpenChart: () => void
  history: Pl0HistorySummary | null
  historyFailed: boolean
  mapper: BitcoinWaveDateMapper | null
  date: string
  block: number
  price: number
  priceIsLive: boolean
}

function levelLabel(level: number) {
  return level < 0 ? `PL−${Math.abs(level)}` : `PL${level}`
}

function zoneLabel(zone: PowerLawZone | null) {
  if (!zone) return "zona nije dostupna"
  if (zone.kind === "below") return `ispod ${levelLabel(POWER_LAW_MIN_LEVEL)}`
  if (zone.kind === "above") return `iznad ${levelLabel(POWER_LAW_MAX_LEVEL)}`
  return `između ${levelLabel(zone.lowerLevel as number)} i ${levelLabel(
    zone.upperLevel as number
  )}`
}

function formatPercent(value: number) {
  return `${percentageFormatter.format(Math.abs(value) * 100)} %`
}

function plural(value: number, forms: [string, string, string]) {
  const lastTwo = value % 100
  const last = value % 10
  if (last === 1 && lastTwo !== 11) return forms[0]
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return forms[1]
  return forms[2]
}

function approximateDuration(firstDate: string, secondDate: string) {
  const first = Date.parse(`${firstDate}T00:00:00Z`)
  const second = Date.parse(`${secondDate}T00:00:00Z`)
  if (!Number.isFinite(first) || !Number.isFinite(second)) return "—"

  const days = Math.abs(Math.round((second - first) / MILLISECONDS_PER_DAY))
  if (days < 45) return `${days} ${plural(days, ["dan", "dana", "dana"])}`

  const months = Math.max(1, Math.round(days / 30.4375))
  const years = Math.floor(months / 12)
  const remainingMonths = months % 12
  if (years === 0) {
    return `${months} ${plural(months, ["mjesec", "mjeseca", "mjeseci"])}`
  }

  const yearText = `${years} ${plural(years, ["godinu", "godine", "godina"])}`
  if (remainingMonths === 0) return yearText
  return `${yearText} i ${remainingMonths} ${plural(remainingMonths, [
    "mjesec",
    "mjeseca",
    "mjeseci",
  ])}`
}

export function CurrentTrendInterpretation({
  history,
  historyFailed,
  mapper,
  date,
  block,
  price,
  priceIsLive,
  onOpenChart,
}: CurrentTrendInterpretationProps) {
  const [view, setView] = useState<"zone" | "ratio">("zone")
  const [selected, setSelected] = useState<PeriodGroup | null>(null)
  const h = hForBlock(block)
  const pl0 = powerLawBandPrice(h, 0)
  const w0 = wavePrice(h, 0)
  if (!mapper || !Number.isFinite(price) || price <= 0 || pl0 <= 0 || w0 <= 0)
    return null
  const lowerBand = powerLawBandPrice(h, POWER_LAW_MIN_LEVEL)
  const zone = powerLawZone(h, price)
  const equivalentH = powerLawEquivalentH(price)
  const equivalentDate =
    equivalentH !== null && equivalentH >= 0 && equivalentH <= MAX_H_VALUE
      ? mapper.dateForH(equivalentH)
      : null
  const zoneHistory =
    history?.currentZoneHistory?.key === zone?.key
      ? history?.currentZoneHistory
      : null
  const exact = history?.comparisons?.lowerBand
  const minimum = history?.lowestPriorRatio
  const inZones = view === "zone"
  const total = inZones ? (zoneHistory ? history?.count : 0) : exact?.count
  const lower = inZones
    ? history && zoneHistory
      ? history.count - zoneHistory.matchingDays - zoneHistory.higherDays
      : 0
    : (exact?.below ?? 0)
  const same = inZones ? (zoneHistory?.matchingDays ?? 0) : (exact?.equal ?? 0)
  const higher = inZones ? (zoneHistory?.higherDays ?? 0) : (exact?.above ?? 0)
  const share = total ? (inZones ? lower + same : lower) / total : null
  const rows: { id: PeriodGroup; label: string; count: number }[] = inZones
    ? [
        ...(zone?.kind === "below"
          ? []
          : [{ id: "zoneLower" as const, label: "Niža zona", count: lower }]),
        { id: "zoneSame", label: "Ista zona", count: same },
        ...(zone?.kind === "above"
          ? []
          : [{ id: "zoneHigher" as const, label: "Viša zona", count: higher }]),
      ]
    : [
        { id: "ratioLower", label: "Niži omjer", count: lower },
        { id: "ratioHigher", label: "Viši omjer", count: higher },
      ]
  const active = rows.find((row) => row.id === selected && row.count > 0)
  const gaugeLabel = inZones
    ? zone?.kind === "below"
      ? "Dani u istoj PL zoni"
      : "Dani u istoj ili nižoj PL zoni"
    : "Raniji dani s nižim omjerom prema PL−3"
  const ratioText = (r: number) =>
    r.toLocaleString("hr-HR", {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    }) + "×"
  const timingText = (() => {
    if (!equivalentDate) {
      return "Ekvivalentni datum PL0 nalazi se izvan javno prikazanog raspona modela."
    }
    const equivalentTimestamp = Date.parse(`${equivalentDate}T00:00:00Z`)
    const currentTimestamp = Date.parse(`${date}T00:00:00Z`)
    const differenceDays = Math.round(
      Math.abs(equivalentTimestamp - currentTimestamp) / MILLISECONDS_PER_DAY
    )
    if (differenceDays <= 14) {
      return `Središnja PL0 putanja približno je na današnjoj tržišnoj cijeni (${formatDate(
        equivalentDate
      )}).`
    }
    const duration = approximateDuration(date, equivalentDate)
    if (equivalentTimestamp < currentTimestamp) {
      return `Središnja PL0 putanja istu je vrijednost imala ${formatDate(
        equivalentDate
      )} Prema ritmu modela, tržišna je cijena oko ${duration} iza današnje PL0 koordinate.`
    }
    return `Središnja PL0 putanja ovu vrijednost doseže ${formatDate(
      equivalentDate
    )} Prema ritmu modela, tržišna je cijena oko ${duration} ispred današnje PL0 koordinate.`
  })()

  return (
    <section id="trenutna-interpretacija" className="scroll-mt-24">
      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Trenutačna cijena prema PL0 i W0
      </h3>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <strong className="text-3xl font-semibold tracking-tight text-[var(--trend-btc)] tabular-nums">
          {priceFormatter.format(price)}
        </strong>
        <span className="text-sm text-muted-foreground">
          {priceIsLive
            ? "Tržišna cijena BTC-a uživo"
            : "Posljednja dostupna cijena BTC-a"}{" "}
          · {formatDate(date)}
        </span>
      </p>
      <div id="trenutni-omjer-pl0" className="mt-7 scroll-mt-24">
        <h4 className="text-xl font-semibold">
          Gdje je trenutačni omjer u povijesti?
        </h4>
        <p className="mt-2 max-w-3xl leading-7 text-muted-foreground">
          Za svaki dan podijelimo cijenu BTC-a s tadašnjom vrijednošću linije.
          Kazaljka pokazuje koliki je postotak ranijih dana imao niži omjer od
          današnjeg. Na sredini skale to je polovica dana.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <RatioGauge
            line="PL0"
            price={price}
            modelPrice={pl0}
            comparison={history?.comparisons?.PL0 ?? null}
            failed={historyFailed}
          />
          <RatioGauge
            line="W0"
            price={price}
            modelPrice={w0}
            comparison={history?.comparisons?.W0 ?? null}
            failed={historyFailed}
          />
        </div>
        {history?.comparisons && (
          <p className="mt-3 text-sm text-muted-foreground">
            Usporedba obuhvaća{" "}
            {numberFormatter.format(history.comparisons.PL0.count)} ranijih dana
            s cjenovnim zapisom. Današnje očitanje služi kao prag usporedbe.
          </p>
        )}
      </div>
      <article
        id="povijesni-polozaj-zone"
        className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-7"
      >
        <h4 className="flex items-center gap-2 text-xl font-semibold">
          <Layers aria-hidden="true" className="size-5 shrink-0 text-primary" />
          Povijesni položaj cijene u PL pojasu
        </h4>
        <p className="mt-2 text-base leading-7">
          Cijena je <strong>{zoneLabel(zone)}</strong>. Donji pojas PL−3 iznosi{" "}
          {priceFormatter.format(lowerBand)}. Tržišna cijena je{" "}
          {price === lowerBand
            ? "na toj razini"
            : formatPercent(price / lowerBand - 1) +
              (price < lowerBand ? " ispod njega" : " iznad njega")}
          .
        </p>
        <div
          role="group"
          aria-label="Odaberite povijesnu usporedbu"
          className="mt-5 inline-flex flex-wrap gap-1 rounded-xl border border-border bg-muted/40 p-1"
        >
          {(
            [
              ["zone", "PL zone"],
              ["ratio", "Omjer prema PL−3"],
            ] as const
          ).map(([key, title]) => (
            <button
              type="button"
              key={key}
              aria-pressed={view === key}
              aria-controls="ocitanje-pl-zone"
              onClick={() => {
                if (view !== key) {
                  setSelected(null)
                  setView(key)
                }
              }}
              className="min-h-11 rounded-lg px-3 text-sm font-semibold text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"
            >
              {title}
            </button>
          ))}
        </div>
        <div
          id="ocitanje-pl-zone"
          className="mt-5 grid items-center gap-6 border-t border-border pt-5 md:grid-cols-2 md:gap-10"
        >
          {share !== null && total ? (
            <>
              <div className="text-center text-[var(--trend-pl0)]">
                <Needle
                  large
                  share={share}
                  label={gaugeLabel}
                  description={
                    zoneShareFormatter.format(share) + " · " + gaugeLabel
                  }
                />
                <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
                  {zoneShareFormatter.format(share)}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {gaugeLabel}
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold">
                  {inZones
                    ? "Koliko je dana cijena bila u svakoj zoni?"
                    : "Koliko je dana omjer bio niži od današnjeg?"}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {inZones
                    ? zone?.kind === "below"
                      ? "Kazaljka pokazuje udio dana kada je cijena bila ispod tadašnjeg PL−3, u najnižoj prikazanoj zoni."
                      : "Za svaki dan uspoređujemo cijenu s tadašnjim PL pojasevima. Kazaljka zbraja dane u današnjoj zoni i svim nižim zonama."
                    : "Za svaki dan dijelimo cijenu s tadašnjom vrijednošću PL−3. Što je kazaljka bliže nuli, to je manje ranijih dana imalo niži omjer."}
                </p>
                <dl className="mt-4 divide-y divide-border border-y border-border">
                  {rows.map(({ id, label, count }) => (
                    <div
                      key={id}
                      className="grid grid-cols-[1fr_auto] items-center gap-x-3 py-1"
                    >
                      <dt className="font-medium">{label}</dt>
                      <dd className="text-right font-semibold tabular-nums">
                        <span className="block">
                          {zoneShareFormatter.format(count / total)}
                        </span>
                        {count > 0 ? (
                          <button
                            type="button"
                            aria-label={
                              label +
                              " · " +
                              numberFormatter.format(count) +
                              " " +
                              plural(count, ["dan", "dana", "dana"]) +
                              " · razdoblja"
                            }
                            aria-expanded={selected === id}
                            className="min-h-11 rounded-sm text-sm font-medium text-primary underline underline-offset-4"
                            onClick={() =>
                              setSelected(selected === id ? null : id)
                            }
                          >
                            {numberFormatter.format(count)}{" "}
                            {plural(count, ["dan", "dana", "dana"])}
                          </button>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            0 dana
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                {active && history && (
                  <HistoryPeriods
                    key={active.id}
                    label={active.label}
                    periods={history.periods[active.id]}
                    onClose={() => setSelected(null)}
                    onOpenChart={onOpenChart}
                  />
                )}
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {inZones && history ? (
                    <>
                      Razdoblje od {formatDate(history.first)} do{" "}
                      {formatDate(history.last)} Ukupno{" "}
                      {numberFormatter.format(total)} dana s očitanjem.
                    </>
                  ) : (
                    <>
                      Usporedba obuhvaća {numberFormatter.format(total)} dana
                      prije današnjeg očitanja.
                    </>
                  )}
                </p>
                {inZones && zoneHistory?.streak && (
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Cijena je u ovoj zoni{" "}
                    {numberFormatter.format(zoneHistory.streak.days)}{" "}
                    {plural(zoneHistory.streak.days, ["dan", "dana", "dana"])}{" "}
                    zaredom, od {formatDate(zoneHistory.streak.start)}
                  </p>
                )}
              </div>
            </>
          ) : (
            <p role="status" className="text-sm text-muted-foreground">
              {historyFailed
                ? "Povijesna usporedba trenutačno nije dostupna."
                : "Za usporedbu su potrebni dnevna očitanja i aktualna cijena."}
            </p>
          )}
        </div>
        {minimum && exact && (
          <p className="mt-6 border-t border-border pt-4 text-sm leading-6">
            <strong>Najniži raniji omjer prema PL−3</strong> iznosio je{" "}
            {ratioText(minimum.ratio)} ({formatDate(minimum.day)}). Današnji
            omjer je {ratioText(exact.ratio)}
            {exact.ratio === minimum.ratio
              ? ", jednak ranijem minimumu."
              : ", odnosno " +
                formatPercent(exact.ratio / minimum.ratio - 1) +
                (exact.ratio < minimum.ratio
                  ? " ispod ranijeg minimuma."
                  : " iznad ranijeg minimuma.")}
          </p>
        )}
        <p className="mt-4 flex items-start gap-2 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">
          <CalendarDays
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-primary"
          />
          <span>
            <strong className="text-foreground">PL0 ekvivalentni datum.</strong>{" "}
            {timingText}
          </span>
        </p>
      </article>
    </section>
  )
}
