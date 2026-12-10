import { formatDate } from "@/lib/formatDate"
import { fetchBitcoinSnapshot } from "@/lib/bitcoinSnapshot"
import { useEffect, useState } from "react"
import { Layers, CalendarDays } from "lucide-react"
import { Needle, RatioGauge } from "./RatioGauge"
import { wavePrice } from "../../../public/dugorocni-trend/graf/model.mjs"

import {
  MAX_H_VALUE,
  POWER_LAW_MAX_LEVEL,
  POWER_LAW_MIN_LEVEL,
  hForBlock,
  powerLawBandPosition,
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

const usdFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

const eurFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
})

const fxRateFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
})

type DisplayCurrency = "EUR" | "USD"

type FxRateState = {
  usdPerEur: number
  sourceLabel: string
}

function formatMoney(usdValue: number, currency: DisplayCurrency, fx: FxRateState | null) {
  if (currency === "EUR" && fx && fx.usdPerEur > 0) {
    return eurFormatter.format(usdValue / fx.usdPerEur)
  }
  return usdFormatter.format(usdValue)
}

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

const BAND_SEGMENTS = [
  { lower: -5, color: "var(--trend-pl-5)" },
  { lower: -4, color: "var(--trend-pl-4)" },
  { lower: -3, color: "var(--trend-pl-3)" },
  { lower: -2, color: "var(--trend-pl-2)" },
  { lower: -1, color: "var(--trend-pl-1)" },
  { lower: 0, color: "var(--trend-pl0)" },
  { lower: 1, color: "var(--trend-pl1)" },
  { lower: 2, color: "var(--trend-pl2)" },
  { lower: 3, color: "var(--trend-pl3)" },
  { lower: 4, color: "var(--trend-pl4)" },
] as const

function ZoneBandStrip({
  position,
  zone,
}: {
  position: number | null
  zone: PowerLawZone | null
}) {
  if (position === null) return null
  const clamped = Math.max(
    POWER_LAW_MIN_LEVEL,
    Math.min(POWER_LAW_MAX_LEVEL, position)
  )
  const percentPos =
    ((clamped - POWER_LAW_MIN_LEVEL) /
      (POWER_LAW_MAX_LEVEL - POWER_LAW_MIN_LEVEL)) *
    100
  const formattedPosition =
    "PL" +
    (position < 0 ? "−" : "+") +
    Math.abs(position).toLocaleString("hr-HR", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    })

  return (
    <div className="mt-5 rounded-xl bg-muted/30 px-4 py-4 sm:px-5">
      <div className="mb-2.5 flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
        <span>Karta svih 10 PL pojaseva</span>
        <span className="font-semibold text-foreground tabular-nums">
          Položaj: {formattedPosition}
        </span>
      </div>
      <div className="trend-zone-strip" aria-hidden="true">
        {BAND_SEGMENTS.map((segment) => (
          <span
            key={segment.lower}
            className="trend-zone-segment"
            data-active={
              zone?.kind === "between" && zone.lowerLevel === segment.lower
                ? "true"
                : "false"
            }
            style={{ backgroundColor: segment.color }}
          />
        ))}
        <span
          className="trend-zone-marker"
          style={{ left: `${percentPos}%` }}
        />
      </div>
      <div
        className="mt-2 flex justify-between text-xs font-medium text-muted-foreground tabular-nums"
        aria-hidden="true"
      >
        <span>PL−5</span>
        <span>PL0</span>
        <span>PL+5</span>
      </div>
    </div>
  )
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
  const [selected, setSelected] = useState<PeriodGroup | null>(null)
  const [currency, setCurrency] = useState<DisplayCurrency>("USD")
  const [fxState, setFxState] = useState<FxRateState | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadFxRate() {
      try {
        const snapshot = await fetchBitcoinSnapshot(controller.signal)
        const snapPrice = snapshot.price.value
        if (snapPrice && snapPrice.eur > 0 && snapPrice.usd > 0) {
          const usdPerEur = snapPrice.usd / snapPrice.eur
          if (!controller.signal.aborted) {
            setFxState({
              usdPerEur,
              sourceLabel: `Tečaj uživo (1 EUR = ${fxRateFormatter.format(usdPerEur)} USD · /api/bitcoin-snapshot)`,
            })
          }
          return
        }
      } catch {
        if (controller.signal.aborted) return
      }

      try {
        const response = await fetch("/dugorocni-trend/zlato/eur-usd.json", {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        })
        if (!response.ok) return
        const payload = (await response.json()) as {
          rates?: Record<string, number>
        }
        if (!payload?.rates) return
        const rateDates = Object.keys(payload.rates).sort()
        const latestDate =
          [...rateDates].reverse().find((d) => d <= date) ??
          rateDates[rateDates.length - 1]
        const usdPerEur = latestDate ? payload.rates[latestDate] : undefined
        if (
          latestDate &&
          typeof usdPerEur === "number" &&
          Number.isFinite(usdPerEur) &&
          usdPerEur > 0 &&
          !controller.signal.aborted
        ) {
          setFxState({
            usdPerEur,
            sourceLabel: `Referentni tečaj ESB-a (1 EUR = ${fxRateFormatter.format(usdPerEur)} USD · ${formatDate(latestDate)})`,
          })
        }
      } catch {
        // EUR toggle remains disabled when FX rate is unavailable.
      }
    }

    void loadFxRate()
    return () => controller.abort()
  }, [date])

  const activeCurrency: DisplayCurrency =
    currency === "EUR" && fxState ? "EUR" : "USD"
  const h = hForBlock(block)
  const pl0 = powerLawBandPrice(h, 0)
  const w0 = wavePrice(h, 0)
  if (!mapper || !Number.isFinite(price) || price <= 0 || pl0 <= 0 || w0 <= 0)
    return null
  const minBandLabel = levelLabel(POWER_LAW_MIN_LEVEL)
  const lowerBand = powerLawBandPrice(h, POWER_LAW_MIN_LEVEL)
  const zone = powerLawZone(h, price)
  const bandPosition = powerLawBandPosition(h, price)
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

  const zoneTotal = zoneHistory ? (history?.count ?? 0) : 0
  const zoneLower =
    history && zoneHistory
      ? history.count - zoneHistory.matchingDays - zoneHistory.higherDays
      : 0
  const zoneSame = zoneHistory?.matchingDays ?? 0
  const zoneHigher = zoneHistory?.higherDays ?? 0
  const zoneShare = zoneTotal ? (zoneLower + zoneSame) / zoneTotal : null
  const zoneRows: { id: PeriodGroup; label: string; count: number }[] = [
    ...(zone?.kind === "below"
      ? []
      : [{ id: "zoneLower" as const, label: "Niža zona", count: zoneLower }]),
    { id: "zoneSame", label: "Ista zona", count: zoneSame },
    ...(zone?.kind === "above"
      ? []
      : [{ id: "zoneHigher" as const, label: "Viša zona", count: zoneHigher }]),
  ]
  const zoneGaugeLabel =
    zone?.kind === "below"
      ? "Dani u istoj PL zoni"
      : "Dani u istoj ili nižoj PL zoni"
  const activeZone = zoneRows.find(
    (row) => row.id === selected && row.count > 0
  )

  const ratioTotal = exact?.count ?? 0
  const ratioLower = exact?.below ?? 0
  const ratioHigher = exact?.above ?? 0
  const ratioShare = ratioTotal ? ratioLower / ratioTotal : null
  const ratioRows: { id: PeriodGroup; label: string; count: number }[] = [
    { id: "ratioLower", label: "Niži omjer", count: ratioLower },
    { id: "ratioHigher", label: "Viši omjer", count: ratioHigher },
  ]
  const ratioGaugeLabel = `Raniji dani s nižim omjerom prema ${minBandLabel}`
  const activeRatio = ratioRows.find(
    (row) => row.id === selected && row.count > 0
  )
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
    <section id="trenutna-interpretacija" className="scroll-mt-32">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Trenutačna cijena prema PL0 i W0
        </h3>

        <div
          className="inline-flex items-center rounded-xl border border-border/75 bg-muted/50 p-1"
          role="group"
          aria-label="Valuta prikaza cijene i PL0 trenda"
        >
          {(["EUR", "USD"] as const).map((option) => {
            const isSelected = activeCurrency === option
            const isDisabled = option === "EUR" && !fxState
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                disabled={isDisabled}
                title={
                  isDisabled
                    ? "EUR/USD tečaj trenutačno nije dostupan"
                    : `Prikaži u ${option}`
                }
                onClick={() => setCurrency(option)}
                className={
                  "min-h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors " +
                  (isSelected
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50")
                }
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <strong className="text-3xl font-semibold tracking-tight text-[var(--trend-btc)] tabular-nums">
          {formatMoney(price, activeCurrency, fxState)}
        </strong>
        <span className="text-sm text-muted-foreground">
          {priceIsLive
            ? "Tržišna cijena BTC-a uživo"
            : "Posljednja dostupna cijena BTC-a"}{" "}
          · {formatDate(date)}
        </span>
      </div>

      <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted-foreground tabular-nums">
        <span>
          <strong className="font-semibold text-foreground">
            PL0 trend danas: {formatMoney(pl0, activeCurrency, fxState)}
          </strong>{" "}
          (tržište{" "}
          {price === pl0
            ? "na razini PL0"
            : `${formatPercent(price / pl0 - 1)} ${price < pl0 ? "ispod" : "iznad"} PL0`}
          )
        </span>
        {fxState ? (
          <span className="text-xs text-muted-foreground">
            · {fxState.sourceLabel}
          </span>
        ) : null}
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
        <div className="trend-stagger-grid mt-6 grid gap-5 sm:gap-6 md:grid-cols-2">
          <RatioGauge
            line="PL0"
            price={price}
            modelPrice={pl0}
            comparison={history?.comparisons?.PL0 ?? null}
            rSquared={history?.rSquared ?? null}
            failed={historyFailed}
          />
          <RatioGauge
            line="W0"
            price={price}
            modelPrice={w0}
            comparison={history?.comparisons?.W0 ?? null}
            rSquared={history?.waveRSquared ?? null}
            failed={historyFailed}
          />
        </div>
        {history?.comparisons && (
          <p className="mt-3 text-sm text-muted-foreground">
            Usporedba obuhvaća{" "}
            {numberFormatter.format(history.comparisons.PL0.count)} ranijih dana
            s cjenovnim zapisom. Današnje očitanje služi kao prag usporedbe, a R²
            mjeri uklapanje svake linije na logaritamskoj skali.
          </p>
        )}
      </div>
      <div
        id="povijesni-polozaj-zone"
        className="trend-reveal-section mt-12 scroll-mt-32 border-t border-border/60 pt-10 sm:mt-14 sm:pt-12"
      >
        <h4 className="flex items-center gap-2 text-xl font-semibold">
          <Layers aria-hidden="true" className="size-5 shrink-0 text-primary" />
          Povijesni položaj cijene u PL pojasu
        </h4>
        <p className="mt-2 max-w-3xl text-base leading-7">
          Cijena je <strong>{zoneLabel(zone)}</strong>. Donji pojas{" "}
          {minBandLabel} iznosi{" "}
          {formatMoney(lowerBand, activeCurrency, fxState)}. Tržišna cijena je{" "}
          {price === lowerBand
            ? "na toj razini"
            : formatPercent(price / lowerBand - 1) +
              (price < lowerBand ? " ispod njega" : " iznad njega")}
          .
        </p>
        <ZoneBandStrip position={bandPosition} zone={zone} />
        <div
          id="ocitanje-pl-zone"
          className="trend-stagger-grid mt-6 grid gap-5 sm:gap-6 md:grid-cols-2"
        >
          {zoneShare !== null && zoneTotal > 0 && ratioShare !== null && ratioTotal > 0 ? (
            <>
              <article className="trend-surface-card min-w-0 rounded-2xl border border-border/75 bg-card p-6 sm:p-8">
                <h5 className="text-base font-semibold text-foreground">
                  PL zone
                </h5>
                <div className="mt-4 text-center text-[var(--trend-pl0)]">
                  <Needle
                    share={zoneShare}
                    label={zoneGaugeLabel}
                    description={
                      zoneShareFormatter.format(zoneShare) +
                      " · " +
                      zoneGaugeLabel
                    }
                  />
                  <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
                    {zoneShareFormatter.format(zoneShare)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {zoneGaugeLabel}
                  </p>
                </div>
                <div className="mt-6 border-t border-border/45 pt-5">
                  <p className="text-lg font-semibold">
                    Koliko je dana cijena bila u svakoj zoni?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {zone?.kind === "below"
                      ? `Kazaljka pokazuje udio dana kada je cijena bila ispod tadašnjeg ${minBandLabel}, u najnižoj prikazanoj zoni.`
                      : "Za svaki dan uspoređujemo cijenu s tadašnjim PL pojasevima. Kazaljka zbraja dane u današnjoj zoni i svim nižim zonama."}
                  </p>
                  <dl className="mt-5 divide-y divide-border/45">
                    {zoneRows.map(({ id, label, count }) => (
                      <div
                        key={id}
                        className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3"
                      >
                        <dt className="font-medium text-foreground">{label}</dt>
                        <dd className="text-right font-semibold tabular-nums">
                          <span className="block">
                            {zoneShareFormatter.format(count / zoneTotal)}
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
                              className="min-h-11 rounded-sm text-sm font-medium text-primary underline underline-offset-4 transition-transform duration-150 active:scale-[0.96]"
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
                  {activeZone && history && (
                    <HistoryPeriods
                      key={activeZone.id}
                      label={activeZone.label}
                      periods={history.periods[activeZone.id]}
                      onClose={() => setSelected(null)}
                      onOpenChart={onOpenChart}
                    />
                  )}
                  {history && (
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      Razdoblje od {formatDate(history.first)} do{" "}
                      {formatDate(history.last)} Ukupno{" "}
                      {numberFormatter.format(zoneTotal)} dana s očitanjem.
                    </p>
                  )}
                  {zoneHistory?.streak && (
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      Cijena je u ovoj zoni{" "}
                      {numberFormatter.format(zoneHistory.streak.days)}{" "}
                      {plural(zoneHistory.streak.days, ["dan", "dana", "dana"])}{" "}
                      zaredom, od {formatDate(zoneHistory.streak.start)}
                    </p>
                  )}
                </div>
              </article>

              <article className="trend-surface-card min-w-0 rounded-2xl border border-border/75 bg-card p-6 sm:p-8">
                <h5 className="text-base font-semibold text-foreground">
                  Omjer prema {minBandLabel}
                </h5>
                <div className="mt-4 text-center text-[var(--trend-pl0)]">
                  <Needle
                    share={ratioShare}
                    label={ratioGaugeLabel}
                    description={
                      zoneShareFormatter.format(ratioShare) +
                      " · " +
                      ratioGaugeLabel
                    }
                  />
                  <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
                    {zoneShareFormatter.format(ratioShare)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {ratioGaugeLabel}
                  </p>
                </div>
                <div className="mt-6 border-t border-border/45 pt-5">
                  <p className="text-lg font-semibold">
                    Koliko je dana omjer bio niži od današnjeg?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Za svaki dan dijelimo cijenu s tadašnjom vrijednošću{" "}
                    {minBandLabel}. Što je kazaljka bliže nuli, to je manje
                    ranijih dana imalo niži omjer.
                  </p>
                  <dl className="mt-5 divide-y divide-border/45">
                    {ratioRows.map(({ id, label, count }) => (
                      <div
                        key={id}
                        className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3"
                      >
                        <dt className="font-medium text-foreground">{label}</dt>
                        <dd className="text-right font-semibold tabular-nums">
                          <span className="block">
                            {zoneShareFormatter.format(count / ratioTotal)}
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
                              className="min-h-11 rounded-sm text-sm font-medium text-primary underline underline-offset-4 transition-transform duration-150 active:scale-[0.96]"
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
                  {activeRatio && history && (
                    <HistoryPeriods
                      key={activeRatio.id}
                      label={activeRatio.label}
                      periods={history.periods[activeRatio.id]}
                      onClose={() => setSelected(null)}
                      onOpenChart={onOpenChart}
                    />
                  )}
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Usporedba obuhvaća {numberFormatter.format(ratioTotal)} dana
                    prije današnjeg očitanja.
                  </p>
                </div>
              </article>
            </>
          ) : (
            <p
              role="status"
              className="text-sm text-muted-foreground md:col-span-2"
            >
              {historyFailed
                ? "Povijesna usporedba trenutačno nije dostupna."
                : "Za usporedbu su potrebna dnevna očitanja i aktualna cijena."}
            </p>
          )}
        </div>
        <div className="mt-6 space-y-3 rounded-xl bg-muted/35 p-4 sm:p-5">
          {minimum && exact && (
            <p className="text-sm leading-6 text-foreground">
              <strong>Najniži raniji omjer prema {minBandLabel}</strong>{" "}
              iznosio je {ratioText(minimum.ratio)} ({formatDate(minimum.day)}).
              Današnji omjer je {ratioText(exact.ratio)}
              {exact.ratio === minimum.ratio
                ? ", jednak ranijem minimumu."
                : ", odnosno " +
                  formatPercent(exact.ratio / minimum.ratio - 1) +
                  (exact.ratio < minimum.ratio
                    ? " ispod ranijeg minimuma."
                    : " iznad ranijeg minimuma.")}
            </p>
          )}
          <p className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground">
            <CalendarDays
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-primary"
            />
            <span>
              <strong className="text-foreground">
                PL0 ekvivalentni datum.
              </strong>{" "}
              {timingText}
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
