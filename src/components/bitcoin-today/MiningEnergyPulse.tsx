import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"
import {
  ArrowUp,
  Factory,
  Gauge,
  Home,
  Lightbulb,
  Timer,
  Truck,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react"

import {
  estimateGigawattIntuition,
  estimateMiningEnergy,
  estimateNetworkSecondComparisons,
  MINING_ENERGY_ASSUMPTIONS,
  NETWORK_SECOND_ASSUMPTIONS,
} from "@/lib/miningEnergy"
import type { SnapshotStatus } from "@/lib/bitcoinSnapshot"

const decimalFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const integerFormatter = new Intl.NumberFormat("hr-HR", {
  maximumFractionDigits: 0,
})

const twoDecimalFormatter = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const billionPluralRules = new Intl.PluralRules("hr-HR")

const comparisonFormatter = new Intl.NumberFormat("hr-HR", {
  maximumSignificantDigits: 3,
})

const comparisonPluralRules = new Intl.PluralRules("hr-HR", {
  maximumSignificantDigits: 3,
})

const {
  householdKwhPerDay,
  truckKwhPerKm,
  tripKm,
  smeltingKwhPerKg,
} = NETWORK_SECOND_ASSUMPTIONS

const EFFICIENCY_PRESETS = [
  MINING_ENERGY_ASSUMPTIONS.efficientFleetJoulesPerTerahash,
  MINING_ENERGY_ASSUMPTIONS.referenceFleetJoulesPerTerahash,
  MINING_ENERGY_ASSUMPTIONS.lessEfficientFleetJoulesPerTerahash,
] as const

type ComparisonScale = "second" | "block" | "day"

const COMPARISON_SCALES: Record<
  ComparisonScale,
  {
    label: string
    shortLabel: string
    seconds: number
    heading: string
    liveLabel: string
    staleLabel: string
    exampleLabel: string
    phrase: string
  }
> = {
  second: {
    label: "1 sekunda",
    shortLabel: "1 s",
    seconds: 1,
    heading: "Jedna sekunda rada mreže",
    liveLabel: "Jedna sekunda mreže",
    staleLabel: "Posljednja procjena · 1 s",
    exampleLabel: "Primjer pri 1 GW · 1 s",
    phrase: "U jednoj sekundi to je oko",
  },
  block: {
    label: "1 blok",
    shortLabel: "10 min",
    seconds: MINING_ENERGY_ASSUMPTIONS.targetBlockIntervalSeconds,
    heading: "Jedan blok rada mreže (10 min)",
    liveLabel: "Jedan blok mreže (10 min)",
    staleLabel: "Posljednja procjena · 1 blok",
    exampleLabel: "Primjer pri 1 GW · 1 blok",
    phrase: "U deset minuta ciljnog intervala jednog bloka to je oko",
  },
  day: {
    label: "1 dan",
    shortLabel: "24 h",
    seconds: 86_400,
    heading: "Jedan dan rada mreže (24 h)",
    liveLabel: "Jedan dan mreže (24 h)",
    staleLabel: "Posljednja procjena · 1 dan",
    exampleLabel: "Primjer pri 1 GW · 1 dan",
    phrase: "U jednom danu (24 sata) neprekidnog rada to je oko",
  },
}

function formatComparisonCount(
  value: number,
  one: string,
  few: string,
  other: string
): string {
  if (value >= 1_000_000) {
    const millions = Number((value / 1_000_000).toPrecision(3))
    const category = comparisonPluralRules.select(millions)
    const millionWord =
      category === "one"
        ? "milijun"
        : category === "few"
          ? "milijuna"
          : "milijuna"
    return `${comparisonFormatter.format(millions)} ${millionWord} ${other}`
  }

  const rounded = value >= 10 ? Math.round(value) : value
  const category = comparisonPluralRules.select(rounded)
  const word = category === "one" ? one : category === "few" ? few : other
  return `${comparisonFormatter.format(rounded)} ${word}`
}

function formatScaledEnergy(energyKwh: number): string {
  if (energyKwh >= 10_000_000) {
    return `${comparisonFormatter.format(energyKwh / 1_000_000)} GWh`
  }
  if (energyKwh >= 100_000) {
    return `${comparisonFormatter.format(energyKwh / 1_000)} MWh`
  }
  return `${comparisonFormatter.format(energyKwh)} kWh`
}

function formatAluminiumAmount(kilograms: number): string {
  if (kilograms >= 10_000) {
    return `${comparisonFormatter.format(kilograms / 1_000)} t aluminija`
  }
  return `${comparisonFormatter.format(kilograms)} kg aluminija`
}

function NetworkSecondStory({
  scene,
  alt,
  icon: Icon,
  category,
  title,
  unit,
  unitEnergy,
  children,
  estimateLabel,
  equivalent,
  live,
  source,
  href,
}: {
  scene: "naselje" | "kamion" | "aluminij"
  alt: string
  icon: LucideIcon
  category: string
  title: string
  unit: string
  unitEnergy: string
  children: ReactNode
  estimateLabel: string
  equivalent: string
  live: boolean
  source: string
  href: string
}) {
  return (
    <article className="bitcoin-energy-story bitcoin-energy-story--comparison">
      <div
        className={`bitcoin-energy-story__image bitcoin-energy-scene bitcoin-energy-scene--${scene}`}
      >
        <div className="bitcoin-energy-scene__crop">
          <div className="bitcoin-energy-scene__frame">
            <img
              src={`/images/bitcoin-today/sekunda-${scene}.webp`}
              alt={alt}
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <span className="bitcoin-energy-story__media-icon" aria-hidden="true">
          <Icon />
        </span>
      </div>
      <div className="bitcoin-energy-story__copy">
        <p className="bitcoin-energy-story__kicker">{category}</p>
        <h5>{title}</h5>
        <p className="bitcoin-energy-story__equation tabular-nums">
          <span>{unit}</span>{" "}
          <b>≈ {unitEnergy}</b>
        </p>
        <p className="bitcoin-energy-story__description">{children}</p>
        <div className="bitcoin-energy-story__live">
          <span>
            {live ? <i aria-hidden="true" /> : null} {estimateLabel}
          </span>
          <strong className="tabular-nums">≈ {equivalent}</strong>
        </div>
        <small>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {source}
          </a>
        </small>
      </div>
    </article>
  )
}

function NetworkSecondComparisons({
  powerGw,
  status,
  scale,
  onScaleChange,
}: {
  powerGw: number | undefined
  status?: SnapshotStatus
  scale: ComparisonScale
  onScaleChange: (scale: ComparisonScale) => void
}) {
  const headingId = useId()
  const hasPower = status !== "unavailable" && powerGw !== undefined
  const activePowerGw = hasPower ? powerGw : 1
  const comparisons = estimateNetworkSecondComparisons(activePowerGw)

  if (!comparisons) return null

  const scaleMeta = COMPARISON_SCALES[scale]
  const multiplier = scaleMeta.seconds
  const scaledEnergyKwh = comparisons.energyKwh * multiplier
  const scaledHouseholdDays = comparisons.householdDays * multiplier
  const scaledTruckTrips = comparisons.truckTrips * multiplier
  const scaledAluminiumKg = comparisons.aluminiumKg * multiplier

  const sharedStoryProps = {
    estimateLabel: hasPower
      ? status === "stale"
        ? scaleMeta.staleLabel
        : scaleMeta.liveLabel
      : scaleMeta.exampleLabel,
    live: hasPower && status === "live",
  }

  return (
    <section
      id="jedna-sekunda-rada-mreze"
      className="bitcoin-energy-pulse__intuition scroll-mt-24"
      aria-labelledby={headingId}
    >
      <header className="bitcoin-energy-pulse__intuition-header bitcoin-energy-pulse__intuition-header--with-toggle">
        <div>
          <h4 id={headingId}>{scaleMeta.heading}</h4>
          <span>
            {hasPower
              ? `Prema ${status === "stale" ? "posljednjem dostupnom" : "trenutačnom"} hash rateu, procijenjena snaga mreže iznosi ${comparisonFormatter.format(activePowerGw)} GW.`
              : "Dok procjena mreže nije dostupna, prikazan je primjer pri snazi od 1 GW."}{" "}
            {scaleMeta.phrase}{" "}
            <strong className="tabular-nums">
              {formatScaledEnergy(scaledEnergyKwh)}
            </strong>
            . Svaki prizor pokazuje koliko bi se moglo učiniti istom količinom
            struje.
          </span>
        </div>

        <div
          className="bitcoin-energy-pulse__scale-toggle"
          role="group"
          aria-label="Odabir vremenskog mjerila usporedbe"
        >
          {(Object.keys(COMPARISON_SCALES) as ComparisonScale[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={scale === key}
              onClick={() => onScaleChange(key)}
            >
              {COMPARISON_SCALES[key].label}
            </button>
          ))}
        </div>
      </header>

      <div className="bitcoin-energy-pulse__stories">
        <NetworkSecondStory
          {...sharedStoryProps}
          scene="naselje"
          icon={Home}
          category="Kućanstva"
          title="Dan struje za cijelo naselje"
          alt="Obiteljske kuće u sumrak, s toplim svjetlom iza prozora."
          unit="1 dom"
          unitEnergy={`${householdKwhPerDay} kWh dnevno`}
          equivalent={`${formatComparisonCount(scaledHouseholdDays, "kućanstvo", "kućanstva", "kućanstava")} za cijeli dan`}
          source="HEP ODS · potrošnja kućanstava 2025."
          href="https://www.hep.hr/ods/UserDocsImages/dokumenti/Zakoni_i_propisi/Izvjesce_o_provedbi_djelatnosti_2025.pdf"
        >
          Od hladnjaka do svjetla u prozoru, računamo svu dnevnu potrošnju
          doma. Mjerilo je zaokruženi prosjek hrvatskih kućanstava koja
          godišnje troše 2.501–5.000 kWh.
        </NetworkSecondStory>

        <NetworkSecondStory
          {...sharedStoryProps}
          scene="kamion"
          icon={Truck}
          category="Cestovni prijevoz"
          title="Kamion na autocesti"
          alt="Električni tegljač s poluprikolicom na autocesti pri izlasku sunca."
          unit={`${tripKm} km`}
          unitEnergy={`${comparisonFormatter.format(tripKm * truckKwhPerKm)} kWh`}
          equivalent={`${formatComparisonCount(scaledTruckTrips, "vožnja", "vožnje", "vožnji")} od ${tripKm} km`}
          source="Volvo Trucks · cestovni test FH Electric"
          href="https://www.volvotrucks.com/en-en/news-stories/press-releases/2022/jan/volvos-heavy-duty-electric-truck-is-put-to-the-test-excels-in-both-range-and-energy-efficiency.html"
        >
          Električni tegljač s prikolicom i teretom ukupne mase 40 t na testu
          je trošio {comparisonFormatter.format(truckKwhPerKm)} kWh/km.
          Usporedba obuhvaća vožnju, bez gubitaka pri punjenju.
        </NetworkSecondStory>

        <NetworkSecondStory
          {...sharedStoryProps}
          scene="aluminij"
          icon={Factory}
          category="Industrija"
          title="Od glinice do aluminija"
          alt="Iz industrijskog lonca u kalup teče srebrnast mlaz tekućeg aluminija."
          unit="1 kg"
          unitEnergy={`${smeltingKwhPerKg} kWh`}
          equivalent={formatAluminiumAmount(scaledAluminiumKg)}
          source="International Aluminium Institute · energija u talionici"
          href="https://international-aluminium.org/wp-content/uploads/2022/09/Making-1.5-Aligned-Aluminium-possible.pdf"
        >
          Prije lijevanja u kalup, talionica elektrolizom izdvaja aluminij iz
          glinice. Usporedba obuhvaća struju za taj korak. Iskop rude i prerada
          u glinicu zasebni su procesi.
        </NetworkSecondStory>
      </div>
    </section>
  )
}

function formatBulbScale(value: number): string {
  if (value >= 1_000_000_000) {
    const billions = Number((value / 1_000_000_000).toFixed(1))
    const pluralCategory = billionPluralRules.select(billions)
    const unit =
      pluralCategory === "one"
        ? "milijarda"
        : pluralCategory === "few"
          ? "milijarde"
          : "milijardi"

    return `${decimalFormatter.format(billions)} ${unit}`
  }

  return `${integerFormatter.format(value / 1_000_000)} milijuna`
}

type PowerCellStyle = CSSProperties & {
  "--bitcoin-energy-cell-fill": string
  "--bitcoin-energy-cell-delay": string
}

type PowerCell = {
  key: number
  style: PowerCellStyle
}

export type MiningEnergyPulseProps = {
  hashrateEh: number | null | undefined
  status?: SnapshotStatus
}

function buildPowerCells(powerGw: number): {
  gigawattsPerCell: number
  cells: PowerCell[]
} {
  const maximumCellCount = 36
  const gigawattsPerCell = Math.max(1, Math.ceil(powerGw / maximumCellCount))
  const cellCount = Math.ceil(powerGw / gigawattsPerCell)

  return {
    gigawattsPerCell,
    cells: Array.from({ length: cellCount }, (_, index) => {
      const representedBeforeCell = index * gigawattsPerCell
      const cellFill = Math.min(
        1,
        Math.max(0, (powerGw - representedBeforeCell) / gigawattsPerCell)
      )

      const style: PowerCellStyle = {
        "--bitcoin-energy-cell-fill": `${cellFill * 100}%`,
        "--bitcoin-energy-cell-delay": `${(index % 12) * -170}ms`,
      }

      return {
        key: index,
        style,
      }
    }),
  }
}

export function MiningEnergyPulse({
  hashrateEh,
  status,
}: MiningEnergyPulseProps) {
  const titleId = useId()
  const intuitionTitleId = useId()
  const efficiencyInputId = useId()
  const figureRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [fleetEfficiency, setFleetEfficiency] = useState<number>(
    MINING_ENERGY_ASSUMPTIONS.referenceFleetJoulesPerTerahash
  )
  const [comparisonScale, setComparisonScale] =
    useState<ComparisonScale>("second")

  useEffect(() => {
    const node = figureRef.current
    if (!node || typeof window === "undefined") return
    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setInView(true))
      return () => window.cancelAnimationFrame(id)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { threshold: 0.02 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const emptyLabel = status === "unavailable" ? "Privremeno nije dostupno" : "—"
  const oneGigawatt = estimateGigawattIntuition(1)
  const baseEstimate =
    typeof hashrateEh === "number" ? estimateMiningEnergy(hashrateEh) : null
  const activePowerGw = baseEstimate
    ? baseEstimate.referencePowerGw *
      (fleetEfficiency /
        MINING_ENERGY_ASSUMPTIONS.referenceFleetJoulesPerTerahash)
    : null
  const activeIntuition =
    activePowerGw !== null ? estimateGigawattIntuition(activePowerGw) : null
  const activeIntervalEnergyGwh =
    activePowerGw !== null
      ? activePowerGw *
        (MINING_ENERGY_ASSUMPTIONS.targetBlockIntervalSeconds / (60 * 60))
      : null
  const powerCells =
    activePowerGw !== null ? buildPowerCells(activePowerGw) : null
  const isReferenceEfficiency =
    fleetEfficiency ===
    MINING_ENERGY_ASSUMPTIONS.referenceFleetJoulesPerTerahash
  const liveEstimateCaption = isReferenceEfficiency
    ? "Trenutačna referentna procjena"
    : `Trenutačna procjena · ${fleetEfficiency} J/TH`

  return (
    <figure
      ref={figureRef}
      className="bitcoin-energy-pulse"
      data-in-view={inView ? "true" : "false"}
      aria-labelledby={titleId}
    >
      <header className="bitcoin-energy-pulse__header">
        <div>
          <p className="bitcoin-energy-pulse__eyebrow">
            ILUSTRATIVNA PRETVORBA
          </p>
          <h3 id={titleId}>Energetski puls mreže</h3>
          <p>
            Hash rate možemo prevesti u približnu električnu snagu ako
            pretpostavimo koliko je učinkovita ukupna rudarska flota.
          </p>
        </div>
        <span className="bitcoin-energy-pulse__icon" aria-hidden="true">
          <Zap />
        </span>
      </header>

      <div className="bitcoin-energy-pulse__body">
        <div className="bitcoin-energy-pulse__visual">
          <div className="bitcoin-energy-pulse__reading">
            <span>
              {isReferenceEfficiency
                ? "Referentna procjena pri 25 J/TH"
                : `Procjena pri odabranih ${fleetEfficiency} J/TH`}
            </span>
            <strong
              className={`tabular-nums${activePowerGw !== null ? "" : " bitcoin-energy-pulse__reading--empty"}`}
            >
              {activePowerGw !== null
                ? `≈ ${decimalFormatter.format(activePowerGw)} GW`
                : emptyLabel}
            </strong>
          </div>

          <div className="bitcoin-energy-pulse__efficiency">
            <div className="bitcoin-energy-pulse__efficiency-head">
              <label htmlFor={efficiencyInputId}>
                Pretpostavljena učinkovitost flote
              </label>
              <strong className="tabular-nums">{fleetEfficiency} J/TH</strong>
            </div>
            <input
              id={efficiencyInputId}
              type="range"
              min={MINING_ENERGY_ASSUMPTIONS.efficientFleetJoulesPerTerahash}
              max={
                MINING_ENERGY_ASSUMPTIONS.lessEfficientFleetJoulesPerTerahash
              }
              step={1}
              value={fleetEfficiency}
              aria-valuetext={`${fleetEfficiency} džula po terahashu`}
              onChange={(event) =>
                setFleetEfficiency(event.currentTarget.valueAsNumber)
              }
            />
            <div
              className="bitcoin-energy-pulse__efficiency-presets"
              role="group"
              aria-label="Brzi odabir učinkovitosti ASIC flote"
            >
              {EFFICIENCY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={fleetEfficiency === preset}
                  onClick={() => setFleetEfficiency(preset)}
                >
                  {preset} J/TH
                  {preset === 15
                    ? " · nova"
                    : preset === 25
                      ? " · sredina"
                      : " · starija"}
                </button>
              ))}
            </div>
          </div>

          {powerCells ? (
            <>
              <div className="bitcoin-energy-pulse__cells" aria-hidden="true">
                {powerCells.cells.map((cell) => (
                  <span key={cell.key} style={cell.style}>
                    <i />
                  </span>
                ))}
              </div>
              <p className="bitcoin-energy-pulse__legend">
                Svaki segment predstavlja približno{" "}
                <strong className="tabular-nums">
                  {integerFormatter.format(powerCells.gigawattsPerCell)} GW
                </strong>{" "}
                kontinuirane snage.
              </p>
            </>
          ) : (
            <div className="bitcoin-energy-pulse__empty">
              {status === "unavailable"
                ? "Energetska procjena trenutačno nije dostupna."
                : "Procjena će se prikazati kada stigne hash rate."}
            </div>
          )}
        </div>

        <dl className="bitcoin-energy-pulse__metrics">
          <div>
            <dt>
              <span
                className="bitcoin-energy-pulse__metric-icon"
                aria-hidden="true"
              >
                <Gauge />
              </span>
              Raspon snage
            </dt>
            <dd className="tabular-nums">
              {baseEstimate
                ? `${decimalFormatter.format(baseEstimate.lowerPowerGw)}–${decimalFormatter.format(baseEstimate.upperPowerGw)} GW`
                : emptyLabel}
            </dd>
            <dd className="bitcoin-energy-pulse__metric-note">
              Pri ilustrativnih 15–35 J/TH
            </dd>
          </div>
          <div>
            <dt>
              <span
                className="bitcoin-energy-pulse__metric-icon"
                aria-hidden="true"
              >
                <Waves />
              </span>
              Bazeni na 100 m
            </dt>
            <dd className="tabular-nums">
              {activeIntuition
                ? `≈ ${decimalFormatter.format(activeIntuition.poolLiftsPerSecond)} / s`
                : emptyLabel}
            </dd>
            <dd className="bitcoin-energy-pulse__metric-note">
              Idealizirani bazeni dimenzija 50 × 25 × 2 m
            </dd>
          </div>
          <div>
            <dt>
              <span
                className="bitcoin-energy-pulse__metric-icon"
                aria-hidden="true"
              >
                <Timer />
              </span>
              Energija u 10 minuta
            </dt>
            <dd className="tabular-nums">
              {activeIntervalEnergyGwh !== null
                ? `≈ ${decimalFormatter.format(activeIntervalEnergyGwh)} GWh`
                : emptyLabel}
            </dd>
            <dd className="bitcoin-energy-pulse__metric-note">
              Pri ciljnom, a ne stvarnom intervalu jednog bloka
            </dd>
          </div>
        </dl>
      </div>

      <section
        className="bitcoin-energy-pulse__intuition"
        aria-labelledby={intuitionTitleId}
      >
        <header className="bitcoin-energy-pulse__intuition-header">
          <p>1 GW, TRI PRIZORA</p>
          <h4 id={intuitionTitleId}>Koliko je zapravo velik jedan gigavat?</h4>
          <span>
            Gigavat je milijarda vata u istom trenutku. Broj je apstraktan;
            pokret, svjetlo i poznata građevina daju mu mjerilo.
          </span>
        </header>

        <div className="bitcoin-energy-pulse__stories">
          <article className="bitcoin-energy-story bitcoin-energy-story--water">
            <div
              className="bitcoin-energy-story__water-stage"
              role="img"
              aria-label="Animirana usporedba podizanja bazena od razine tla do visine od 100 metara"
            >
              <span className="bitcoin-energy-story__height bitcoin-energy-story__height--top">
                100 m
              </span>
              <span className="bitcoin-energy-story__height bitcoin-energy-story__height--bottom">
                0 m
              </span>
              <div className="bitcoin-energy-story__shaft" aria-hidden="true">
                <span className="bitcoin-energy-story__pool bitcoin-energy-story__pool--one">
                  <Waves />
                </span>
                <span className="bitcoin-energy-story__pool bitcoin-energy-story__pool--two">
                  <Waves />
                </span>
                <span className="bitcoin-energy-story__pool bitcoin-energy-story__pool--three">
                  <Waves />
                </span>
                <span className="bitcoin-energy-story__lift-arrow">
                  <ArrowUp />
                </span>
              </div>
              <div
                className="bitcoin-energy-story__water-floor"
                aria-hidden="true"
              >
                <Waves />
                <Waves />
                <Waves />
              </div>
            </div>
            <div className="bitcoin-energy-story__copy">
              <p className="bitcoin-energy-story__kicker">Misaoni pokus</p>
              <h5>Bazen na vrhu zgrade</h5>
              <p className="bitcoin-energy-story__equation tabular-nums">
                <span>1 GW</span>{" "}
                <b>
                  ≈{" "}
                  {oneGigawatt
                    ? integerFormatter.format(oneGigawatt.waterTonnesPerSecond)
                    : "—"}{" "}
                  t vode / s
                </b>
              </p>
              <p className="bitcoin-energy-story__description">
                Dovoljno za podizanje cijelog bazena 50 × 25 × 2 m na 100 metara
                svake približno 2,5 sekunde.
              </p>
              <div className="bitcoin-energy-story__live">
                <span>
                  <i aria-hidden="true" /> {liveEstimateCaption}
                </span>
                <strong className="tabular-nums">
                  {activeIntuition
                    ? `≈ ${decimalFormatter.format(activeIntuition.poolLiftsPerSecond)} bazena / s`
                    : emptyLabel}
                </strong>
              </div>
              <small>Idealizirana pretvorba bez gubitaka.</small>
            </div>
          </article>

          <article className="bitcoin-energy-story bitcoin-energy-story--bulbs">
            <div className="bitcoin-energy-story__image" aria-hidden="true">
              <img
                src="/images/bitcoin-today/gigavat-led-polje-v1.webp"
                alt=""
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <span className="bitcoin-energy-story__light-wave" />
              <span className="bitcoin-energy-story__spark bitcoin-energy-story__spark--one" />
              <span className="bitcoin-energy-story__spark bitcoin-energy-story__spark--two" />
              <span className="bitcoin-energy-story__spark bitcoin-energy-story__spark--three" />
              <span className="bitcoin-energy-story__media-icon">
                <Lightbulb />
              </span>
            </div>
            <div className="bitcoin-energy-story__copy">
              <p className="bitcoin-energy-story__kicker">More svjetla</p>
              <h5>Sto milijuna žarulja</h5>
              <p className="bitcoin-energy-story__equation tabular-nums">
                <span>1 GW</span>{" "}
                <b>= 100.000.000 LED žarulja</b>
              </p>
              <p className="bitcoin-energy-story__description">
                Kada bi sve žarulje od 10 W bile upaljene istodobno — polje
                svjetla koje je gotovo nemoguće prebrojiti.
              </p>
              <div className="bitcoin-energy-story__live">
                <span>
                  <i aria-hidden="true" /> {liveEstimateCaption}
                </span>
                <strong className="tabular-nums">
                  {activeIntuition
                    ? `≈ ${formatBulbScale(activeIntuition.ledBulbs)} žarulja`
                    : emptyLabel}
                </strong>
              </div>
              <small>Pretpostavljena nazivna snaga jedne žarulje: 10 W.</small>
            </div>
          </article>

          <article className="bitcoin-energy-story bitcoin-energy-story--krsko">
            <div className="bitcoin-energy-story__image" aria-hidden="true">
              <img
                src="/images/bitcoin-today/gigavat-ne-krsko-v1.webp"
                alt=""
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <div className="bitcoin-energy-story__power-rings">
                <span />
                <span />
                <span />
              </div>
              <span className="bitcoin-energy-story__current" />
              <span className="bitcoin-energy-story__media-icon">
                <Factory />
              </span>
            </div>
            <div className="bitcoin-energy-story__copy">
              <p className="bitcoin-energy-story__kicker">Lokalno mjerilo</p>
              <h5>Snaga NE Krško</h5>
              <p className="bitcoin-energy-story__equation tabular-nums">
                <span>1 GW</span>{" "}
                <b>
                  ≈{" "}
                  {oneGigawatt
                    ? twoDecimalFormatter.format(
                        oneGigawatt.krskoNetPowerEquivalent
                      )
                    : "—"}{" "}
                  × neto snage
                </b>
              </p>
              <p className="bitcoin-energy-story__description">
                Jedan gigavat odgovara približno 1,44 puta službeno navedenoj
                neto snazi elektrane od 696 MW.
              </p>
              <div className="bitcoin-energy-story__live">
                <span>
                  <i aria-hidden="true" /> {liveEstimateCaption}
                </span>
                <strong className="tabular-nums">
                  {activeIntuition
                    ? `≈ ${decimalFormatter.format(activeIntuition.krskoNetPowerEquivalent)} × neto snage`
                    : emptyLabel}
                </strong>
              </div>
              <small>
                Stilizirana ilustracija; usporedba snage, ne izvora energije.{" "}
                <a
                  href="https://www.nek.si/hr/pogon/tehnicki-podaci"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Izvor: NE Krško
                </a>
                .
              </small>
            </div>
          </article>
        </div>
      </section>

      <NetworkSecondComparisons
        powerGw={activePowerGw ?? undefined}
        status={status}
        scale={comparisonScale}
        onScaleChange={setComparisonScale}
      />

      <div className="bitcoin-energy-pulse__formula">
        <span>Hash rate</span>
        <b aria-hidden="true">×</b>
        <span>J/TH flote</span>
        <b aria-hidden="true">=</b>
        <span>električna snaga</span>
      </div>

      <figcaption>
        Ovo nije izravno mjerenje potrošnje i ne govori koristi li mreža hidro,
        nuklearnu, fosilnu ili drugu energiju. Prikazuje samo red veličine
        ulazne snage uz zadane pretpostavke učinkovitosti.
      </figcaption>

      <details className="bitcoin-energy-pulse__details">
        <summary>Metodologija i ograničenja</summary>
        <div>
          <p>
            Račun koristi odnos 1 EH/s = 1.000.000 TH/s i činjenicu da je J/TH ×
            TH/s jednak vatima. Referentna sredina je{" "}
            {MINING_ENERGY_ASSUMPTIONS.referenceFleetJoulesPerTerahash} J/TH, uz
            prikaz raspona od{" "}
            {MINING_ENERGY_ASSUMPTIONS.efficientFleetJoulesPerTerahash} do{" "}
            {MINING_ENERGY_ASSUMPTIONS.lessEfficientFleetJoulesPerTerahash}{" "}
            J/TH.
          </p>
          <p>
            Usporedba s vodom koristi P = m × g × h / t, standardnu gravitaciju
            i idealnu pretvorbu bez gubitaka. Bazen je ovdje izričito definiran
            dimenzijama 50 × 25 × 2 m. Usporedba sa svjetlom pretpostavlja LED
            žarulje nazivne snage 10 W.
          </p>
          <p>
            Stvarna učinkovitost i pomoćna potrošnja rudarskih lokacija nisu
            javno poznate. NE Krško služi samo kao lokalna usporedba električne
            snage prema službenoj neto vrijednosti od 696 MW; ne tvrdi da rudari
            koriste tu elektranu ili nuklearnu energiju. Za širi metodološki
            kontekst pogledajte{" "}
            <a
              href="https://ccaf.io/cbnsi/cbeci/methodology"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cambridgeov CBECI model
            </a>
            .
          </p>
        </div>
      </details>
    </figure>
  )
}
