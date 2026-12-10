import { formatDate, formatDateTime } from "@/lib/formatDate"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  Bitcoin,
  Blocks,
  CalendarClock,
  CircleGauge,
  Clock3,
  Gauge,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  BITCOIN_MONEY_PATH,
  BITCOIN_STANDARD_CHECK_PATH,
  CUSTODY_SECURITY_PATH,
  HOW_BITCOIN_WORKS_PATH,
  LONG_TERM_TREND_PATH,
} from "@/content/site"
import {
  ageBitcoinSnapshot,
  fetchBitcoinSnapshot,
  type BitcoinSnapshot,
} from "@/lib/bitcoinSnapshot"
import {
  BITS_PER_BTC,
  SATS_PER_BIT,
  convertBitsToEuros,
  convertEurosToBits,
  getBitsPerEuro,
  getHalvingCountdown,
  parseLocalizedBitcoinAmount,
} from "@/lib/bitcoinTodayMetrics"
import {
  POWER_LAW_MAX_LEVEL,
  POWER_LAW_MIN_LEVEL,
} from "@/lib/bitcoinWaveCalculator"

import { MiniLineChart } from "./MiniLineChart"
import { MarketSentiment } from "./MarketSentiment"
import { MiningEnergyPulse } from "./MiningEnergyPulse"
import {
  EmptyValue,
  MethodDetails,
  MetricCard,
  MetricItem,
  SnapshotMeta,
} from "./MetricPrimitives"

const REFRESH_INTERVAL_MS = 60_000

const integerFormatter = new Intl.NumberFormat("hr-HR", {
  maximumFractionDigits: 0,
})
const decimalFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})
const percentageFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const feeFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})
const bitFormatter = new Intl.NumberFormat("hr-HR", {
  maximumFractionDigits: 2,
})
const calculatorEurFormatter = new Intl.NumberFormat("hr-HR", {
  useGrouping: false,
  maximumFractionDigits: 2,
})
const calculatorSatFormatter = new Intl.NumberFormat("hr-HR", {
  useGrouping: false,
  maximumFractionDigits: 0,
})
const calculatorBitFormatter = new Intl.NumberFormat("hr-HR", {
  useGrouping: false,
  maximumFractionDigits: 2,
})
const calculatorBtcFormatter = new Intl.NumberFormat("hr-HR", {
  useGrouping: false,
  maximumFractionDigits: 8,
})
const feeActionEurFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

type ConverterUnit = "sats" | "bits" | "btc"

const CONVERTER_UNIT_META: Record<
  ConverterUnit,
  {
    toggleLabel: string
    fieldLabel: string
    suffix: string
    titleSuffix: string
    formatter: Intl.NumberFormat
  }
> = {
  sats: {
    toggleLabel: "sats",
    fieldLabel: "Satoshiji",
    suffix: "sats",
    titleSuffix: "satoshiji",
    formatter: calculatorSatFormatter,
  },
  bits: {
    toggleLabel: "bitovi",
    fieldLabel: "Bitovi",
    suffix: "bitova",
    titleSuffix: "bitovi",
    formatter: calculatorBitFormatter,
  },
  btc: {
    toggleLabel: "BTC",
    fieldLabel: "Bitcoin (BTC)",
    suffix: "BTC",
    titleSuffix: "BTC",
    formatter: calculatorBtcFormatter,
  },
}

const FEE_ACTION_ESTIMATES = [
  {
    id: "standard-send",
    label: "Standardno slanje",
    vbytes: 140,
  },
  {
    id: "lightning-open",
    label: "Otvaranje Lightning kanala",
    vbytes: 165,
  },
  {
    id: "utxo-consolidation",
    label: "Konsolidacija 5 UTXO-a u trezor",
    vbytes: 450,
  },
] as const

const SATS_PER_BTC = BITS_PER_BTC * SATS_PER_BIT

function bitsToCryptoUnit(bits: number, unit: ConverterUnit) {
  if (unit === "sats") return bits * SATS_PER_BIT
  if (unit === "btc") return bits / BITS_PER_BTC
  return bits
}

function cryptoUnitToBits(amount: number, unit: ConverterUnit) {
  if (unit === "sats") return amount / SATS_PER_BIT
  if (unit === "btc") return amount * BITS_PER_BTC
  return amount
}

function formatFeeActionEur(eur: number) {
  if (eur > 0 && eur < 0.005) return "< 0,01 €"
  return feeActionEurFormatter.format(eur)
}
const btcFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 3,
})
const eurFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
})
const usdFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
function formatBlockAge(value: string, now: number | null) {
  if (now === null) return "Računam starost bloka…"
  const timestamp = new Date(value).getTime()
  if (!Number.isFinite(timestamp)) return "Vrijeme bloka nije dostupno"
  const elapsed = Math.max(0, Math.floor((now - timestamp) / 1_000))
  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  if (minutes === 0) return `prije ${seconds} s`
  if (minutes < 60) return `prije ${minutes} min ${seconds} s`
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  return `prije ${hours} h ${remainingMinutes} min`
}

function formatDifficulty(value: number) {
  if (value >= 1_000_000_000_000) {
    return `${decimalFormatter.format(value / 1_000_000_000_000)} T`
  }
  return integerFormatter.format(value)
}

function formatVirtualMegabytes(value: number) {
  return `${decimalFormatter.format(value / 1_000_000)} virtualnih MB`
}

function formatAdjustment(value: number) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : ""
  return `${sign}${percentageFormatter.format(Math.abs(value))} %`
}

function formatPl0Deviation(ratio: number) {
  if (ratio === 1) return "0 % · na razini PL0"

  const percent = Math.abs(ratio - 1) * 100
  const amount = percent < 0.005 ? "< 0,01" : percentageFormatter.format(percent)
  return `${amount} % ${ratio < 1 ? "ispod" : "iznad"} PL0`
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message
  return "Podatke trenutačno nije moguće dohvatiti."
}

function useBitcoinSnapshot() {
  const [snapshot, setSnapshot] = useState<BitcoinSnapshot | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const activeRequest = useRef<AbortController | null>(null)

  const refresh = useCallback(async () => {
    activeRequest.current?.abort()
    const controller = new AbortController()
    activeRequest.current = controller
    setIsRefreshing(true)

    try {
      const nextSnapshot = await fetchBitcoinSnapshot(controller.signal)
      if (activeRequest.current !== controller) return
      setSnapshot(nextSnapshot)
      setError(null)
    } catch (requestError) {
      if (controller.signal.aborted || activeRequest.current !== controller) {
        return
      }
      setError(getErrorMessage(requestError))
    } finally {
      if (activeRequest.current === controller) {
        activeRequest.current = null
        setIsRefreshing(false)
      }
    }
  }, [])

  useEffect(() => {
    void refresh()

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh()
    }, REFRESH_INTERVAL_MS)

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") void refresh()
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      activeRequest.current?.abort()
    }
  }, [refresh])

  return { snapshot, isRefreshing, error, refresh }
}

function useCurrentTime() {
  const [now, setNow] = useState<number | null>(() =>
    typeof window === "undefined" ? null : Date.now()
  )

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1_000)
    return () => window.clearInterval(interval)
  }, [])

  return now
}

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="bitcoin-today-section-intro">
      <p className="bitcoin-today-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function GuideLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="bitcoin-today-guide-link" href={href}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" />
    </a>
  )
}

export function BitcoinTodayDashboard() {
  const { snapshot, isRefreshing, error, refresh } = useBitcoinSnapshot()
  const now = useCurrentTime()
  const displaySnapshot = useMemo(
    () =>
      snapshot && now !== null ? ageBitcoinSnapshot(snapshot, now) : snapshot,
    [now, snapshot]
  )
  const price = displaySnapshot?.price.value ?? null
  const chain = displaySnapshot?.chain.value ?? null
  const fees = displaySnapshot?.fees.value ?? null
  const mining = displaySnapshot?.mining.value ?? null
  const trend = displaySnapshot?.trend.value ?? null
  const pl0Eur = trend && price && price.usd > 0 && price.eur > 0
    ? trend.pl0Usd * (price.eur / price.usd)
    : null
  const generatedAt = formatDateTime(snapshot?.generatedAt, true)
  const availableGroups = displaySnapshot
    ? [
        displaySnapshot.price,
        displaySnapshot.chain,
        displaySnapshot.fees,
        displaySnapshot.mining,
        displaySnapshot.trend,
        displaySnapshot.sentiment,
      ].filter(
        (group) => group.status !== "unavailable" && group.value !== null
      ).length
    : 0
  const allDataUnavailable = Boolean(displaySnapshot && availableGroups === 0)
  const hasPartialData = Boolean(
    displaySnapshot && availableGroups > 0 && availableGroups < 6
  )
  const miningHistory = useMemo(() => mining?.history ?? [], [mining?.history])
  const gaugePosition = trend
    ? Math.min(
        100,
        Math.max(
          0,
          ((trend.bandPosition - POWER_LAW_MIN_LEVEL) /
            (POWER_LAW_MAX_LEVEL - POWER_LAW_MIN_LEVEL)) *
            100
        )
      )
    : null
  const [cryptoUnit, setCryptoUnit] = useState<ConverterUnit>("bits")
  const [converterInput, setConverterInput] = useState<{
    source: "eur" | "crypto"
    value: string
  }>({ source: "eur", value: "100" })
  const activeUnitMeta = CONVERTER_UNIT_META[cryptoUnit]
  const converterNumber = parseLocalizedBitcoinAmount(converterInput.value)
  const converterHasError =
    converterInput.value !== "" && converterNumber === null
  const convertedNumber =
    price && converterNumber !== null
      ? converterInput.source === "eur"
        ? bitsToCryptoUnit(
            convertEurosToBits(converterNumber, price.eur) ?? 0,
            cryptoUnit
          )
        : convertBitsToEuros(
            cryptoUnitToBits(converterNumber, cryptoUnit),
            price.eur
          )
      : null
  const eurInputValue =
    converterInput.source === "eur"
      ? converterInput.value
      : convertedNumber === null
        ? ""
        : calculatorEurFormatter.format(convertedNumber)
  const cryptoInputValue =
    converterInput.source === "crypto"
      ? converterInput.value
      : convertedNumber === null
        ? ""
        : activeUnitMeta.formatter.format(convertedNumber)
  const handleUnitChange = (nextUnit: ConverterUnit) => {
    if (nextUnit === cryptoUnit) return
    if (converterInput.source === "crypto" && converterNumber !== null) {
      const asBits = cryptoUnitToBits(converterNumber, cryptoUnit)
      const nextValue = bitsToCryptoUnit(asBits, nextUnit)
      setConverterInput({
        source: "crypto",
        value: CONVERTER_UNIT_META[nextUnit].formatter.format(nextValue),
      })
    }
    setCryptoUnit(nextUnit)
  }
  const bitsPerEuro = price ? getBitsPerEuro(price.eur) : null
  const halvingCountdown =
    chain && now !== null
      ? getHalvingCountdown(chain.estimatedHalvingAt, now)
      : null

  const headerStatus = isRefreshing
    ? snapshot
      ? "Osvježavam podatke…"
      : "Dohvaćam prve podatke…"
    : generatedAt
      ? `Osvježeno ${generatedAt}`
      : "Čekam prve podatke"

  return (
    <div className="bitcoin-today-page">
      <header className="bitcoin-today-hero-stage">
        <div className="bitcoin-today-shell bitcoin-today-hero__layout">
          <div className="bitcoin-today-hero__copy">
            <p className="bitcoin-today-eyebrow">MREŽA · NOVAC · KONTEKST</p>
            <h1>Bitcoin danas</h1>
            <p className="bitcoin-today-hero__lead">
              Ključni podaci o Bitcoinu, objašnjeni bez trgovačke buke.
              Pogledajte što se upravo događa na mreži i zašto je to važno u
              dugoročnom okviru.
            </p>
          </div>

          <figure className="bitcoin-today-hero__visual">
            <img
              src="/images/bitcoin-danas-hero-20261210.webp"
              alt="Mjedeni sunčani sat, džepni kronometar, otvorena bilježnica i klesana kamena kocka na osunčanoj mediteranskoj terasi uz more."
              width="1536"
              height="1024"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </figure>
        </div>
      </header>

      <section className="bitcoin-today-hero bitcoin-today-hero--metrics">
        <div className="bitcoin-today-shell">

          <div className="bitcoin-today-refresh-panel" aria-live="polite">
            <div>
              <span
                className={`bitcoin-today-refresh-panel__indicator${isRefreshing ? " is-refreshing" : ""}`}
                aria-hidden="true"
              />
              <span>{headerStatus}</span>
            </div>
            <Button
              type="button"
              variant="outline"
              className="bitcoin-today-refresh-button"
              onClick={() => void refresh()}
              disabled={isRefreshing}
            >
              <RefreshCw
                className={isRefreshing ? "is-spinning" : undefined}
                aria-hidden="true"
              />
              {isRefreshing ? "Osvježavam" : "Osvježite"}
            </Button>
          </div>

          {error ? (
            <div className="bitcoin-today-notice" role="status">
              <strong>
                {allDataUnavailable
                  ? "Podaci uživo trenutačno nisu dostupni."
                  : snapshot
                    ? "Zadržani su posljednji dostupni podaci."
                    : "Podaci uživo trenutačno nisu dostupni."}
              </strong>{" "}
              <span>{error}</span>
            </div>
          ) : allDataUnavailable ? (
            <div className="bitcoin-today-notice" role="status">
              Podaci su privremeno nedostupni. Pokušajte ponovno za koju minutu.
            </div>
          ) : hasPartialData ? (
            <div className="bitcoin-today-notice" role="status">
              Dio izvora trenutačno nije dostupan. Ostale cjeline nastavljaju se
              neovisno osvježavati.
            </div>
          ) : null}

          <div
            className="bitcoin-today-summary-grid"
            aria-busy={isRefreshing && !snapshot}
          >
            <MetricCard
              icon={Bitcoin}
              label="Cijena Bitcoina"
              value={
                price ? (
                  eurFormatter.format(price.eur)
                ) : (
                  <EmptyValue status={displaySnapshot?.price.status} />
                )
              }
              secondary={
                price ? (
                  <span className="bitcoin-today-price-equivalence">
                    <strong>
                      1 € ={" "}
                      {bitsPerEuro === null
                        ? "—"
                        : `${bitFormatter.format(bitsPerEuro)} bitova`}
                    </strong>
                    <span className="tabular-nums">
                      Za 100 € danas:{" "}
                      {integerFormatter.format(price.satsPer100Eur)} sats
                    </span>
                    <small>1 bit = 100 satoshija</small>
                  </span>
                ) : (
                  <span className="bitcoin-today-price-equivalence">
                    <strong>1 € = — bitova</strong>
                    <span>Protuvrijednost se prikazuje uz aktualnu cijenu</span>
                    <small>1 bit = 100 satoshija</small>
                  </span>
                )
              }
              status={displaySnapshot?.price.status}
              asOf={displaySnapshot?.price.asOf}
              sources={displaySnapshot?.price.sources}
            />
            <MetricCard
              icon={Blocks}
              label="Posljednji blok"
              value={
                chain ? (
                  `#${integerFormatter.format(chain.height)}`
                ) : (
                  <EmptyValue status={displaySnapshot?.chain.status} />
                )
              }
              secondary={
                chain
                  ? formatBlockAge(chain.lastBlockAt, now)
                  : "Visina i starost posljednjeg bloka"
              }
              status={displaySnapshot?.chain.status}
              asOf={displaySnapshot?.chain.asOf}
              sources={displaySnapshot?.chain.sources}
            />
            <MetricCard
              icon={Gauge}
              label="Preporučena naknada"
              value={
                fees ? (
                  `${feeFormatter.format(fees.halfHour)} sat/vB`
                ) : (
                  <EmptyValue status={displaySnapshot?.fees.status} />
                )
              }
              secondary={
                fees ? (
                  <>
                    Prioritet: {feeFormatter.format(fees.fastest)} · ekonomično:{" "}
                    {feeFormatter.format(fees.economy)} sat/vB
                  </>
                ) : (
                  "Procjena za potvrdu unutar približno 30 minuta"
                )
              }
              status={displaySnapshot?.fees.status}
              asOf={displaySnapshot?.fees.asOf}
              sources={displaySnapshot?.fees.sources}
            />
            <MetricCard
              icon={Waves}
              label="Stanje mempoola"
              value={
                fees ? (
                  `${integerFormatter.format(fees.mempoolTransactions)} transakcija`
                ) : (
                  <EmptyValue status={displaySnapshot?.fees.status} />
                )
              }
              secondary={
                fees
                  ? `${formatVirtualMegabytes(fees.mempoolVbytes)} · oko ${integerFormatter.format(fees.estimatedBlocks)} blokova`
                  : "Transakcije koje čekaju potvrdu"
              }
              status={displaySnapshot?.fees.status}
              asOf={displaySnapshot?.fees.asOf}
              sources={displaySnapshot?.fees.sources}
            />
          </div>

          <section
            className="mt-4 rounded-3xl border border-border/75 bg-card p-5 shadow-xs sm:p-6"
            aria-labelledby="bitcoin-today-fee-actions-title"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="bitcoin-today-converter__eyebrow">
                  Trošak transakcije u praksi
                </p>
                <h2
                  id="bitcoin-today-fee-actions-title"
                  className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-xl"
                >
                  Koliko trenutačne naknade koštaju u eurima?
                </h2>
              </div>
              <p className="text-xs text-muted-foreground tabular-nums">
                {fees
                  ? `Prema preporučenoj naknadi: ${feeFormatter.format(fees.halfHour)} sat/vB (~30 min)`
                  : "Čekam podatke o naknadama"}
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {FEE_ACTION_ESTIMATES.map((action) => {
                const sats =
                  fees !== null ? Math.round(fees.halfHour * action.vbytes) : null
                const eur =
                  fees !== null && price !== null
                    ? ((fees.halfHour * action.vbytes) / SATS_PER_BTC) * price.eur
                    : null

                return (
                  <article
                    key={action.id}
                    className="rounded-2xl border border-border/70 bg-muted/35 p-4"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {action.label}{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        (~{action.vbytes} vB)
                      </span>
                    </p>
                    <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                      {eur !== null ? formatFeeActionEur(eur) : "—"}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                      {sats !== null
                        ? `${integerFormatter.format(sats)} sats`
                        : "Izračun uz aktualnu cijenu i naknade"}
                    </p>
                  </article>
                )
              })}
            </div>

            {fees && fees.halfHour <= 10 ? (
              <div
                className="mt-4 flex flex-col gap-3 rounded-2xl border border-primary/25 bg-accent/65 p-4 sm:flex-row sm:items-center sm:justify-between"
                role="status"
              >
                <p className="m-0 text-sm leading-6 text-foreground">
                  Naknade su trenutačno niske — povoljan trenutak za
                  konsolidaciju UTXO-a u vašem samostalnom trezoru.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                  <a
                    href="/vodici/bitcoin-core-standard/"
                    className="inline-flex min-h-10 items-center text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Bitcoin Core standard
                  </a>
                  <a
                    href="/razgovor/?tema=sigurnost"
                    className="inline-flex min-h-10 items-center text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Razgovor o sigurnosti
                  </a>
                </div>
              </div>
            ) : null}
          </section>

          <div className="bitcoin-today-market-tools">
            <section
              className="bitcoin-today-converter"
              aria-labelledby="bitcoin-today-converter-title"
            >
              <div className="bitcoin-today-converter__intro">
                <span
                  className="bitcoin-today-icon-medallion"
                  aria-hidden="true"
                >
                  <ArrowLeftRight />
                </span>
                <div>
                  <p className="bitcoin-today-converter__eyebrow">
                    Brzi pretvarač
                  </p>
                  <h2 id="bitcoin-today-converter-title">
                    Euri i {activeUnitMeta.titleSuffix}
                  </h2>
                  <p>
                    Unesite iznos u bilo koje polje. Računamo prema trenutačnom
                    BTC/EUR tečaju.
                  </p>
                  <div
                    className="mt-3 inline-flex items-center rounded-xl border border-border/75 bg-muted/60 p-1"
                    role="group"
                    aria-label="Jedinica za pretvarač"
                  >
                    {(["sats", "bits", "btc"] as const).map((unitOption) => {
                      const active = cryptoUnit === unitOption
                      return (
                        <button
                          key={unitOption}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleUnitChange(unitOption)}
                          className={
                            "min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors " +
                            (active
                              ? "bg-card text-foreground shadow-xs"
                              : "text-muted-foreground hover:text-foreground")
                          }
                        >
                          {CONVERTER_UNIT_META[unitOption].toggleLabel}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="bitcoin-today-converter__fields">
                <label>
                  <span>Euri</span>
                  <span className="bitcoin-today-converter__input-wrap">
                    <input
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      spellCheck={false}
                      value={eurInputValue}
                      placeholder={price ? "0" : "Čekam cijenu"}
                      aria-describedby="bitcoin-today-converter-help"
                      aria-invalid={
                        converterInput.source === "eur" && converterHasError
                      }
                      aria-errormessage={
                        converterInput.source === "eur" && converterHasError
                          ? "bitcoin-today-converter-error"
                          : undefined
                      }
                      onFocus={() => {
                        if (converterInput.source !== "eur" && price) {
                          setConverterInput({
                            source: "eur",
                            value: eurInputValue,
                          })
                        }
                      }}
                      onChange={(event) =>
                        setConverterInput({
                          source: "eur",
                          value: event.target.value,
                        })
                      }
                    />
                    <span aria-hidden="true">€</span>
                  </span>
                </label>

                <ArrowLeftRight
                  className="bitcoin-today-converter__arrow"
                  aria-hidden="true"
                />

                <label>
                  <span>{activeUnitMeta.fieldLabel}</span>
                  <span className="bitcoin-today-converter__input-wrap">
                    <input
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      spellCheck={false}
                      value={cryptoInputValue}
                      placeholder={price ? "0" : "Čekam cijenu"}
                      aria-describedby="bitcoin-today-converter-help"
                      aria-invalid={
                        converterInput.source === "crypto" && converterHasError
                      }
                      aria-errormessage={
                        converterInput.source === "crypto" && converterHasError
                          ? "bitcoin-today-converter-error"
                          : undefined
                      }
                      onFocus={() => {
                        if (converterInput.source !== "crypto" && price) {
                          setConverterInput({
                            source: "crypto",
                            value: cryptoInputValue,
                          })
                        }
                      }}
                      onChange={(event) =>
                        setConverterInput({
                          source: "crypto",
                          value: event.target.value,
                        })
                      }
                    />
                    <span aria-hidden="true">{activeUnitMeta.suffix}</span>
                  </span>
                </label>
              </div>

              <p
                id="bitcoin-today-converter-help"
                className="bitcoin-today-converter__help"
              >
                {converterHasError ? (
                  <span
                    id="bitcoin-today-converter-error"
                    className="bitcoin-today-converter__error"
                  >
                    Unesite nenegativan broj koristeći decimalni zarez ili
                    točku.
                  </span>
                ) : null}
                1 BTC = 1.000.000 bitova = 100.000.000 satoshija · 1 bit = 100
                satoshija
              </p>
              <SnapshotMeta
                status={displaySnapshot?.price.status}
                asOf={displaySnapshot?.price.asOf}
                sources={displaySnapshot?.price.sources}
              />
            </section>

            <MarketSentiment group={displaySnapshot?.sentiment} />
          </div>

          <div className="bitcoin-today-explainer">
            <div>
              <p className="bitcoin-today-explainer__label">Što ovo znači?</p>
              <p>
                Cijena pokazuje trenutačni tržišni odnos, a indeks straha i
                pohlepe sažima šire tržišno raspoloženje. Blok potvrđuje ritam
                mreže, dok naknade i mempool opisuju potražnju za prostorom u
                sljedećim blokovima. Nijedna od tih brojki sama po sebi nije
                preporuka za kupnju ni prodaju.
              </p>
            </div>
            <GuideLink href={CUSTODY_SECURITY_PATH}>
              Skrbništvo i sigurnost
            </GuideLink>
          </div>

          <MethodDetails
            methodology="Cijena je tržišna snimka u EUR i USD. Pretvarač koristi odnos 1 BTC = 1.000.000 bitova, odnosno 1 bit = 100 satoshija. Dnevni indeks straha i pohlepe preuzima kompozitno očitanje tržišnog raspoloženja. Procjene naknada temelje se na trenutačnom mempoolu, starost bloka računa se lokalno od vremenske oznake posljednjeg potvrđenog bloka, a približan broj blokova dijeljenjem ukupne virtualne veličine s 1.000.000 vB."
            limitation="Cijene ovise o izvoru i trenutku mjerenja. Indeks sentimenta nije dio Bitcoin protokola, predviđanje cijene ni signal za trgovanje. Naknade su procjene, ne jamstvo potvrde; stvarni trošak ovisi o veličini transakcije, a broj potrebnih blokova o sastavu transakcija koje rudari uključe."
            sources={[
              ...(displaySnapshot?.price.sources ?? []),
              ...(displaySnapshot?.chain.sources ?? []),
              ...(displaySnapshot?.fees.sources ?? []),
              ...(displaySnapshot?.sentiment.sources ?? []),
            ]}
          />
        </div>
      </section>

      <section className="bitcoin-today-section bitcoin-today-section--muted">
        <div className="bitcoin-today-shell">
          <SectionIntro
            eyebrow="DUGOROČNI KONTEKST"
            title="Gdje je cijena prema PL0 modelu"
            description="PL0 je središnja putanja dugoročnog power-law modela. Ona daje mjerilo za odnos cijene i vremena, ali nije cilj cijene niti predviđanje."
          />

          <div className="bitcoin-today-trend-panel">
            <div className="bitcoin-today-trend-panel__summary">
              <div>
                <span>PL0 danas</span>
                <strong className="tabular-nums">
                  {pl0Eur !== null ? (
                    eurFormatter.format(pl0Eur)
                  ) : (
                    <EmptyValue status={trend ? displaySnapshot?.price.status : displaySnapshot?.trend.status} />
                  )}
                </strong>
                {trend && (
                  <small className="bitcoin-today-trend-detail tabular-nums">
                    {usdFormatter.format(trend.pl0Usd)}
                  </small>
                )}
              </div>
              <div>
                <span>Tržišna cijena / PL0</span>
                <strong className="tabular-nums">
                  {trend ? (
                    formatPl0Deviation(trend.ratioToPl0)
                  ) : (
                    <EmptyValue status={displaySnapshot?.trend.status} />
                  )}
                </strong>
                {trend && (
                  <small className="bitcoin-today-trend-detail tabular-nums">
                    {percentageFormatter.format(trend.ratioToPl0)}×
                  </small>
                )}
              </div>
              <div>
                <span>Zona modela</span>
                <strong>
                  {trend?.zoneLabel ?? (
                    <EmptyValue status={displaySnapshot?.trend.status} />
                  )}
                </strong>
              </div>
            </div>

            <div className="bitcoin-today-gauge-wrap">
              <div className="bitcoin-today-gauge__labels" aria-hidden="true">
                <span>PL−5</span>
                <span>PL0</span>
                <span>PL+5</span>
              </div>
              <div
                className="bitcoin-today-gauge"
                role={trend ? "meter" : undefined}
                aria-label="Položaj tržišne cijene u rasponu power-law modela"
                aria-valuemin={trend ? POWER_LAW_MIN_LEVEL : undefined}
                aria-valuemax={trend ? POWER_LAW_MAX_LEVEL : undefined}
                aria-valuenow={
                  trend
                    ? Math.min(
                        POWER_LAW_MAX_LEVEL,
                        Math.max(POWER_LAW_MIN_LEVEL, trend.bandPosition)
                      )
                    : undefined
                }
              >
                <span
                  className="bitcoin-today-gauge__center"
                  aria-hidden="true"
                />
                {gaugePosition !== null ? (
                  <span
                    className="bitcoin-today-gauge__marker"
                    style={{ left: `${gaugePosition}%` }}
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <p className="bitcoin-today-gauge__position tabular-nums">
                {trend
                  ? `Položaj: PL${trend.bandPosition >= 0 ? "+" : ""}${decimalFormatter.format(trend.bandPosition)}`
                  : "Položaj će se prikazati nakon učitavanja podataka."}
              </p>
            </div>
          </div>

          <SnapshotMeta
            status={displaySnapshot?.trend.status}
            asOf={displaySnapshot?.trend.asOf}
            sources={displaySnapshot?.trend.sources}
          />

          <div className="bitcoin-today-explainer">
            <div>
              <p className="bitcoin-today-explainer__label">Što ovo znači?</p>
              <p>
                Omjer iznad 1× znači da je tržišna cijena iznad središnje PL0
                putanje, a omjer ispod 1× da je ispod nje. Model pomaže
                smjestiti današnju cijenu u širi vremenski kontekst, ne govori
                što vi trebate napraviti.
              </p>
            </div>
            <GuideLink href={LONG_TERM_TREND_PATH}>
              Otvorite puni dugoročni graf
            </GuideLink>
          </div>

          <MethodDetails
            methodology="PL0 vrijednost računa se postojećom metodologijom Bitcoin Wave power-law modela iz trenutačne visine bloka. Iznos u eurima dobivamo iz odnosa cijena Bitcoina u eurima i dolarima u istoj tržišnoj snimci. Omjer uspoređuje tržišnu cijenu u dolarima sa središnjom putanjom."
            limitation="Matematički model pojednostavljuje stvarno tržište. Ne predviđa buduću cijenu, nije financijski savjet i nije jamstvo budućih rezultata."
            sources={[
              ...(displaySnapshot?.trend.sources ?? []),
              ...(displaySnapshot?.price.sources ?? []),
            ]}
          />
        </div>
      </section>

      <section className="bitcoin-today-section">
        <div className="bitcoin-today-shell">
          <SectionIntro
            eyebrow="MONETARNA PRAVILA"
            title="Bitcoinov monetarni sat"
            description="Ponuda napreduje blok po blok prema unaprijed poznatom maksimumu. Ovdje se ne procjenjuje monetarna politika — ovdje se prati njezino izvršavanje."
          />

          <div className="bitcoin-today-section-grid bitcoin-today-section-grid--monetary">
            <div className="bitcoin-today-metric-panel">
              <dl className="bitcoin-today-metric-list">
                <MetricItem
                  label="Izdana količina"
                  value={
                    chain ? (
                      `${btcFormatter.format(chain.supplyBtc)} BTC`
                    ) : (
                      <EmptyValue status={displaySnapshot?.chain.status} />
                    )
                  }
                  note="Procijenjena cirkulirajuća ponuda"
                />
                <MetricItem
                  label="Iskopano od 21 milijun"
                  value={
                    chain ? (
                      `${percentageFormatter.format(chain.minedPercent)} %`
                    ) : (
                      <EmptyValue status={displaySnapshot?.chain.status} />
                    )
                  }
                />
                <MetricItem
                  label="Subvencija po bloku"
                  value={
                    chain ? (
                      `${btcFormatter.format(chain.subsidyBtc)} BTC`
                    ) : (
                      <EmptyValue status={displaySnapshot?.chain.status} />
                    )
                  }
                />
                <MetricItem
                  label="Približna dnevna emisija"
                  value={
                    chain ? (
                      `${btcFormatter.format(chain.dailyIssuanceBtc)} BTC`
                    ) : (
                      <EmptyValue status={displaySnapshot?.chain.status} />
                    )
                  }
                  note="Pri ciljnom prosjeku od 144 bloka dnevno"
                />
              </dl>

              <div className="bitcoin-today-supply-progress">
                <div className="bitcoin-today-supply-progress__labels">
                  <span>0 BTC</span>
                  <span>21.000.000 BTC</span>
                </div>
                <div
                  className="bitcoin-today-supply-progress__track"
                  role="progressbar"
                  aria-label="Udio izdane količine Bitcoina"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={chain?.minedPercent}
                >
                  {chain ? (
                    <span
                      style={{
                        width: `${Math.min(100, Math.max(0, chain.minedPercent))}%`,
                      }}
                    />
                  ) : null}
                </div>
              </div>
            </div>

            <aside className="bitcoin-today-countdown-panel">
              <span className="bitcoin-today-icon-medallion" aria-hidden="true">
                <CalendarClock />
              </span>
              <p className="bitcoin-today-countdown-panel__eyebrow">
                Do sljedećeg halvinga
              </p>
              <div
                className="bitcoin-today-countdown-clock tabular-nums"
                role="timer"
                aria-live="off"
                aria-label={
                  halvingCountdown
                    ? `${integerFormatter.format(halvingCountdown.days)} dana, ${halvingCountdown.hours} sati, ${halvingCountdown.minutes} minuta i ${halvingCountdown.seconds} sekundi do procijenjenog halvinga`
                    : displaySnapshot?.chain.status === "unavailable"
                      ? "Procjena vremena do halvinga privremeno nije dostupna"
                      : "Čekam procijenjeno vrijeme do sljedećeg halvinga"
                }
              >
                {[
                  [halvingCountdown?.days, "dana"],
                  [halvingCountdown?.hours, "sati"],
                  [halvingCountdown?.minutes, "min"],
                  [halvingCountdown?.seconds, "sek"],
                ].map(([value, label]) => (
                  <span key={String(label)} aria-hidden="true">
                    <strong>
                      {typeof value === "number"
                        ? integerFormatter.format(value)
                        : "—"}
                    </strong>
                    <small>{label}</small>
                  </span>
                ))}
              </div>
              <p className="bitcoin-today-countdown-panel__blocks tabular-nums">
                {chain ? (
                  <>
                    Još približno{" "}
                    <strong>
                      {integerFormatter.format(chain.blocksToHalving)} blokova
                    </strong>
                  </>
                ) : (
                  <EmptyValue status={displaySnapshot?.chain.status} />
                )}
              </p>
              <div className="bitcoin-today-countdown-panel__date">
                <span>Procijenjeni datum</span>
                <strong className="tabular-nums">
                  {formatDate(chain?.estimatedHalvingAt, "Europe/Zagreb") ?? "—"}
                </strong>
              </div>
              <p className="bitcoin-today-countdown-panel__note">
                Datum je približan jer stvarni blokovi ne stižu točno svakih
                deset minuta.
              </p>
            </aside>
          </div>

          <SnapshotMeta
            status={displaySnapshot?.chain.status}
            asOf={displaySnapshot?.chain.asOf}
            sources={displaySnapshot?.chain.sources}
          />

          <div className="bitcoin-today-explainer">
            <div>
              <p className="bitcoin-today-explainer__label">Što ovo znači?</p>
              <p>
                Bitcoinova ponuda nije prilagodljiva raspoloženju tržišta.
                Subvencija se prepolovljuje svakih 210.000 blokova, pa se nova
                emisija kroz vrijeme smanjuje prema konačnoj granici.
              </p>
            </div>
            <GuideLink href={BITCOIN_MONEY_PATH}>Bitcoin kao novac</GuideLink>
          </div>

          <MethodDetails
            methodology="Ponuda i subvencija izvode se iz visine bloka i Bitcoinovog rasporeda emisije. Dnevna emisija množi važeću subvenciju s ciljnih 144 bloka dnevno."
            limitation="Izračun ponude ne pokušava procijeniti izgubljene kovanice. Datum halvinga je projekcija temeljena na trenutačnom ritmu blokova i mijenjat će se."
            sources={displaySnapshot?.chain.sources ?? []}
          />
        </div>
      </section>

      <section className="bitcoin-today-section bitcoin-today-section--muted">
        <div className="bitcoin-today-shell">
          <SectionIntro
            eyebrow="SIGURNOST MREŽE"
            title="Rad koji čuva zajedničku knjigu"
            description="Hash rate opisuje procijenjenu računalnu snagu usmjerenu na Bitcoin, a težina održava ritam blokova blizu ciljanih deset minuta."
          />

          <div className="bitcoin-today-network-metrics">
            <MetricCard
              icon={Activity}
              label="Procijenjeni hash rate"
              value={
                mining ? (
                  `${decimalFormatter.format(mining.hashrateEh)} EH/s`
                ) : (
                  <EmptyValue status={displaySnapshot?.mining.status} />
                )
              }
              secondary="Izvedena procjena, ne izravno mjerenje"
              status={displaySnapshot?.mining.status}
              asOf={displaySnapshot?.mining.asOf}
              sources={displaySnapshot?.mining.sources}
            />
            <MetricCard
              icon={ShieldCheck}
              label="Težina mreže"
              value={
                mining ? (
                  formatDifficulty(mining.difficulty)
                ) : (
                  <EmptyValue status={displaySnapshot?.mining.status} />
                )
              }
              secondary="Trenutačni cilj proof-of-worka"
              status={displaySnapshot?.mining.status}
              asOf={displaySnapshot?.mining.asOf}
              sources={displaySnapshot?.mining.sources}
            />
            <MetricCard
              icon={CircleGauge}
              label="Sljedeća prilagodba"
              value={
                mining ? (
                  formatAdjustment(mining.adjustmentPercent)
                ) : (
                  <EmptyValue status={displaySnapshot?.mining.status} />
                )
              }
              secondary={
                mining
                  ? `Za ${integerFormatter.format(mining.remainingBlocks)} blokova`
                  : "Procjena promjene težine"
              }
              status={displaySnapshot?.mining.status}
              asOf={displaySnapshot?.mining.asOf}
              sources={displaySnapshot?.mining.sources}
            />
            <MetricCard
              icon={Clock3}
              label="Procijenjena prilagodba"
              value={
                formatDate(mining?.estimatedRetargetAt, "Europe/Zagreb") ?? (
                  <EmptyValue status={displaySnapshot?.mining.status} />
                )
              }
              secondary="Približan datum završetka epohe težine"
              status={displaySnapshot?.mining.status}
              asOf={displaySnapshot?.mining.asOf}
              sources={displaySnapshot?.mining.sources}
            />
          </div>

          <div className="bitcoin-today-chart-grid">
            <MiniLineChart
              title="Hash rate"
              description="Procijenjeni hash rate Bitcoin mreže kroz posljednjih 90 dana."
              points={miningHistory.map((point) => ({
                at: point.at,
                value: point.hashrateEh,
              }))}
              formatValue={(value) => `${decimalFormatter.format(value)} EH/s`}
            />
            <MiniLineChart
              title="Težina mreže"
              description="Težina rudarenja na Bitcoin mreži kroz posljednjih 90 dana."
              points={miningHistory.map((point) => ({
                at: point.at,
                value: point.difficulty,
              }))}
              formatValue={formatDifficulty}
              tone="secondary"
            />
          </div>

          <MiningEnergyPulse
            hashrateEh={mining?.hashrateEh}
            status={displaySnapshot?.mining.status}
          />

          <div className="bitcoin-today-explainer">
            <div>
              <p className="bitcoin-today-explainer__label">Što ovo znači?</p>
              <p>
                Više angažiranog računalnog rada povećava trošak napada na
                povijest transakcija. Težina se zatim prilagođava svaka 2.016
                bloka kako bi se, unatoč promjeni hash ratea, očuvao stabilan
                ritam izdavanja blokova.
              </p>
            </div>
            <GuideLink href={HOW_BITCOIN_WORKS_PATH}>
              Kako Bitcoin radi (interaktivno)
            </GuideLink>
          </div>

          <MethodDetails
            methodology="Hash rate se procjenjuje iz pronađenih blokova i trenutačne težine; povijesni niz prikazuje približno posljednjih 90 dana. Prilagodba težine procjenjuje se iz dosadašnjeg ritma epohe."
            limitation="Hash rate nije moguće izravno prebrojiti i kratkoročno oscilira zbog statističke slučajnosti pronalaska blokova. Procjena prilagodbe može se promijeniti prije završetka epohe."
            sources={displaySnapshot?.mining.sources ?? []}
          />
        </div>
      </section>

      <section className="bitcoin-today-final">
        <div className="bitcoin-today-shell">
          <div className="bitcoin-today-final__panel">
            <span className="bitcoin-today-icon-medallion" aria-hidden="true">
              <Sparkles />
            </span>
            <div>
              <h2>Brojke opisuju Bitcoin. Ne opisuju vašu situaciju.</h2>
              <p>
                Vaš Bitcoin standard ovisi o novčanom toku, dugu, obvezama,
                vremenskom horizontu, skrbništvu i ljudima koji ovise o vama.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="cta-primary bitcoin-today-final__cta"
            >
              <a
                href={BITCOIN_STANDARD_CHECK_PATH}
                data-cta="bitcoin-today-standard-check"
              >
                Provjerite svoj Bitcoin standard
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
