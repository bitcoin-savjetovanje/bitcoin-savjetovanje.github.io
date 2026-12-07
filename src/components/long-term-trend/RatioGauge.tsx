import { ArrowDown, ArrowUp, TrendingUp, Waves } from "lucide-react"
import type { Pl0HistorySummary } from "@/lib/pl0History"

const integer = new Intl.NumberFormat("hr-HR")
const ratioFormat = new Intl.NumberFormat("hr-HR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const percent = new Intl.NumberFormat("hr-HR", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const usd = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

type Comparison = NonNullable<Pl0HistorySummary["comparisons"]>["PL0"]

function dayCount(n: number) {
  return integer.format(n) + (n % 10 === 1 && n % 100 !== 11 ? " dan" : " dana")
}

export function Needle({
  share,
  label,
  description,
  large = false,
}: {
  share: number
  label: string
  description: string
  large?: boolean
}) {
  const value = share * 100
  return (
    <div
      className={
        "mx-auto mt-3 w-full " +
        (large ? "max-w-[420px]" : "max-w-[216px] sm:max-w-[264px]")
      }
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Number(value.toFixed(2))}
      aria-valuetext={description}
    >
      <svg
        viewBox="0 0 260 155"
        className="block h-auto w-full"
        aria-hidden="true"
      >
        <path
          d="M 28 123 A 102 102 0 0 1 232 123"
          fill="none"
          stroke="var(--trend-rule)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {share > 0 && (
          <path
            d="M 28 123 A 102 102 0 0 1 232 123"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={value + " 101"}
          />
        )}
        {[0, 25, 50, 75, 100].map((t) => (
          <line
            key={t}
            x1="130"
            x2="130"
            y1="31"
            y2="36"
            transform={`rotate(${-90 + t * 1.8} 130 123)`}
            stroke="var(--trend-guide)"
            strokeWidth="1.5"
          />
        ))}
        <g transform={`rotate(${-90 + value * 1.8} 130 123)`}>
          <path d="M 126 123 L 130 38 L 134 123 Z" fill="var(--trend-ink)" />
        </g>
        <circle
          cx="130"
          cy="123"
          r="6"
          fill="var(--trend-paper)"
          stroke="var(--trend-ink)"
          strokeWidth="3"
        />
        <g
          fill="var(--trend-muted)"
          fontSize="13"
          fontWeight="600"
          textAnchor="middle"
        >
          <text x="28" y="146">
            0 %
          </text>
          <text x="130" y="13">
            50 %
          </text>
          <text x="232" y="146">
            100 %
          </text>
        </g>
      </svg>
    </div>
  )
}

export function RatioGauge({
  line,
  price,
  modelPrice,
  comparison,
  failed,
}: {
  line: "PL0" | "W0"
  price: number
  modelPrice: number
  comparison: Comparison | null
  failed: boolean
}) {
  const Icon = line === "PL0" ? TrendingUp : Waves
  const ratio = price / modelPrice
  const share =
    comparison && comparison.count > 0
      ? comparison.below / comparison.count
      : null
  return (
    <article
      className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-7"
      data-ratio-gauge={line}
    >
      <h4 className="flex items-center gap-2 text-base font-semibold">
        <Icon
          aria-hidden="true"
          className={
            line === "PL0"
              ? "size-5 text-[var(--trend-pl0)]"
              : "size-5 text-fuchsia-800 dark:text-fuchsia-300"
          }
        />
        {line === "PL0" ? "Dugoročni trend" : "Valni trend"} · {line}
      </h4>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
        <strong className="text-3xl font-semibold tracking-tight tabular-nums">
          {percent.format(Math.abs(ratio - 1))}
        </strong>
        <span className="font-medium">
          {ratio === 1 ? "na razini" : ratio < 1 ? "ispod" : "iznad"} {line}
        </span>
      </p>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        {line} iznosi {usd.format(modelPrice)} · omjer{" "}
        {ratioFormat.format(ratio)}×
      </p>
      {comparison && share !== null ? (
        <>
          <div
            className={
              line === "PL0"
                ? "text-[var(--trend-pl0)]"
                : "text-fuchsia-800 dark:text-fuchsia-300"
            }
          >
            <p className="mt-5 border-t border-border pt-4 text-sm leading-6 font-medium text-foreground">
              Niži omjer zabilježen je u{" "}
              <strong className="whitespace-nowrap tabular-nums">
                {percent.format(share)}
              </strong>{" "}
              ranijih dana.
            </p>
            <Needle
              share={share}
              label={`Povijesni položaj omjera prema ${line}`}
              description={
                percent.format(share) + " ranijih dana imalo je niži omjer"
              }
            />
          </div>
          <dl className="mt-2 grid grid-cols-2 gap-3 border-t border-border pt-4">
            {(
              [
                ["Niži omjer", comparison.below, ArrowDown],
                ["Viši omjer", comparison.above, ArrowUp],
              ] as const
            ).map(([label, n, Direction]) => (
              <div key={label}>
                <dt className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Direction className="size-4 shrink-0" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums">
                  {percent.format(n / comparison.count)}
                  <span className="block text-sm font-normal text-muted-foreground">
                    {dayCount(n)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          {comparison.equal > 0 && (
            <p className="mt-3 text-sm text-muted-foreground">
              Jednak omjer imalo je {dayCount(comparison.equal)} (
              {percent.format(comparison.equal / comparison.count)}).
            </p>
          )}
        </>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground" role="status">
          {failed
            ? "Povijesna usporedba trenutačno nije dostupna. Dohvat će se ponoviti."
            : "Za povijesni položaj čekamo usporediva dnevna očitanja."}
        </p>
      )}
    </article>
  )
}
