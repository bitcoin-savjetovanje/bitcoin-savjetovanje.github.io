import { useState, type CSSProperties } from "react"
import { GitCompareArrows } from "lucide-react"
import { powerLawPrice } from "../../../public/dugorocni-trend/graf/model.mjs"

const format = (number: number, digits = 2) =>
  number.toLocaleString("hr-HR", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  })

export function BandNarrowingCard() {
  const [h, setH] = useState(1)
  const ratio = (t: number, level: number) =>
    powerLawPrice(t, level) / powerLawPrice(t, 0)
  const x = (t: number) => 38 + 61 * (t - 1)
  const y = (r: number) => 83 - Math.log10(r) * 100
  const xOffset = x(h) - x(1)
  const upperOffset = y(ratio(h, 3)) - y(ratio(1, 3))
  const lowerOffset = y(ratio(h, -3)) - y(ratio(1, -3))
  const progress = `${(((h - 1) / 5) * 100).toFixed(2)}%`

  return (
    <figure
      id="suzavanje-pojaseva"
      className="trend-surface-card trend-reveal-section mt-8 scroll-mt-32 rounded-2xl border border-border/75 bg-card p-6 sm:p-8"
    >
      <div className="grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
        <div>
          <figcaption className="flex items-center gap-2 text-lg font-semibold text-foreground sm:text-xl">
            <GitCompareArrows
              aria-hidden="true"
              className="size-5 shrink-0 text-primary"
            />
            Kako se PL pojasevi sužavaju kroz cikluse?
          </figcaption>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            PL0 je na sredini, na 1×. Okomita os pokazuje omjer PL3 i PL−3 prema
            PL0 na logaritamskoj skali — sa svakim halvingom raspon se sužava za
            21 %.
          </p>
          <label className="mt-5 block text-sm font-medium text-foreground">
            Visina u ciklusima · H = {h}
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={h}
              style={{ "--range-progress": progress } as CSSProperties}
              onChange={(event) => setH(event.currentTarget.valueAsNumber)}
              className="trend-range mt-1 block w-full"
            />
          </label>
          <p className="mt-1 text-sm leading-6 text-foreground" aria-live="polite">
            Pri H = {h} gornja linija PL3 iznosi{" "}
            <strong>{format(ratio(h, 3))}× PL0</strong>, a donja PL−3{" "}
            <strong>{format(ratio(h, -3))}× PL0</strong>.
          </p>
        </div>

        <svg
          viewBox="0 0 364 172"
          className="mx-auto block w-full max-w-[540px]"
          aria-hidden="true"
        >
          {[4, 1, 0.25].map((r) => (
            <g key={r}>
              <line
                x1="38"
                x2="343"
                y1={y(r)}
                y2={y(r)}
                stroke="var(--trend-rule)"
              />
              <text
                x="32"
                y={y(r) + 4}
                textAnchor="end"
                fill="var(--trend-muted)"
                fontSize="11"
              >
                {format(r, r === 0.25 ? 2 : 0)}×
              </text>
            </g>
          ))}
          <line
            x1={x(1)}
            x2={x(1)}
            y1="16"
            y2="149"
            stroke="var(--trend-guide)"
            strokeDasharray="3 4"
            className="trend-svg-smooth"
            style={{ transform: `translateX(${xOffset}px)` }}
          />
          {[3, 0, -3].map((level) => {
            const color =
              level === 0
                ? "var(--trend-pl0)"
                : level > 0
                  ? "var(--trend-pl3)"
                  : "var(--trend-pl-3)"
            const points = Array.from({ length: 101 }, (_, i) => {
              const t = 1 + i / 20
              return x(t) + "," + y(ratio(t, level))
            }).join(" ")
            const dy =
              level === 3 ? upperOffset : level === -3 ? lowerOffset : 0
            return (
              <g key={level}>
                <polyline
                  points={points}
                  fill="none"
                  stroke={color}
                  strokeWidth="2.5"
                />
                <g
                  className="trend-svg-smooth"
                  style={{ transform: `translate(${xOffset}px, ${dy}px)` }}
                >
                  <circle
                    cx={x(1)}
                    cy={y(ratio(1, level))}
                    r="4.5"
                    fill={color}
                  />
                </g>
              </g>
            )
          })}
          <text
            x={x(h) + (h >= 5 ? -10 : 10)}
            y={y(ratio(h, 3)) - 8}
            textAnchor={h >= 5 ? "end" : "start"}
            fill="var(--trend-pl3)"
            fontSize="11"
            fontWeight="600"
            className="tabular-nums"
          >
            {format(ratio(h, 3))}×
          </text>
          <text
            x={x(h) + (h >= 5 ? -10 : 10)}
            y={y(ratio(h, -3)) + 14}
            textAnchor={h >= 5 ? "end" : "start"}
            fill="var(--trend-pl-3)"
            fontSize="11"
            fontWeight="600"
            className="tabular-nums"
          >
            {format(ratio(h, -3))}×
          </text>
          {[1, 2, 3, 4, 5, 6].map((t) => (
            <text
              key={t}
              x={x(t)}
              y="166"
              fill="var(--trend-muted)"
              textAnchor="middle"
              fontSize="11"
            >
              H{t}
            </text>
          ))}
        </svg>
      </div>
    </figure>
  )
}
