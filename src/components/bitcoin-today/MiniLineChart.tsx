import { formatDate } from "@/lib/formatDate"
import {
  useId,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react"

type ChartPoint = {
  at: string
  value: number
}

export function MiniLineChart({
  title,
  description,
  points,
  formatValue,
  tone = "primary",
}: {
  title: string
  description: string
  points: ChartPoint[]
  formatValue: (value: number) => string
  tone?: "primary" | "secondary"
}) {
  const titleId = useId()
  const descriptionId = useId()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const cleanPoints = points.filter(
    (point) =>
      Number.isFinite(point.value) &&
      Number.isFinite(new Date(point.at).getTime())
  )

  if (cleanPoints.length < 2) {
    return (
      <figure className="bitcoin-today-chart bitcoin-today-chart--empty">
        <figcaption>
          <span>{title}</span>
          <small>90 dana</small>
        </figcaption>
        <div role="status">Povijesni niz trenutačno nije dostupan.</div>
      </figure>
    )
  }

  const width = 640
  const height = 190
  const paddingX = 8
  const paddingY = 14
  const values = cleanPoints.map((point) => point.value)
  const minimum = Math.min(...values)
  const maximum = Math.max(...values)
  const span = maximum - minimum
  const innerWidth = width - paddingX * 2
  const innerHeight = height - paddingY * 2

  const coords = cleanPoints.map((point, index) => {
    const x = paddingX + (index / (cleanPoints.length - 1)) * innerWidth
    const normalized = span === 0 ? 0.5 : (point.value - minimum) / span
    const y = paddingY + (1 - normalized) * innerHeight
    return { x, y, point }
  })

  const path = coords
    .map(
      ({ x, y }, index) =>
        `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`
    )
    .join(" ")
  const firstPoint = cleanPoints[0]
  const lastPoint = cleanPoints.at(-1) as ChartPoint
  const activeCoord =
    activeIndex !== null && coords[activeIndex] ? coords[activeIndex] : null

  const updateFromPointer = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const relX = ((event.clientX - rect.left) / rect.width) * width
    const fraction = Math.min(1, Math.max(0, (relX - paddingX) / innerWidth))
    const nextIndex = Math.round(fraction * (cleanPoints.length - 1))
    setActiveIndex(nextIndex)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = activeIndex ?? cleanPoints.length - 1
    const step = event.shiftKey ? 5 : 1
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      setActiveIndex(Math.max(0, current - step))
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      setActiveIndex(Math.min(cleanPoints.length - 1, current + step))
    } else if (event.key === "Home") {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setActiveIndex(cleanPoints.length - 1)
    } else if (event.key === "Escape") {
      setActiveIndex(null)
    }
  }

  return (
    <figure className={`bitcoin-today-chart bitcoin-today-chart--${tone}`}>
      <figcaption>
        <span>{title}</span>
        <small>posljednjih 90 dana</small>
      </figcaption>

      <div
        className="relative rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        tabIndex={0}
        role="group"
        aria-label={`${title} — interaktivni graf za posljednjih 90 dana. Pomaknite pokazivač ili pritisnite tipke lijevo i desno za prikaz vrijednosti po datumu.`}
        onKeyDown={handleKeyDown}
        onBlur={() => setActiveIndex(null)}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={`${titleId} ${descriptionId}`}
          preserveAspectRatio="none"
          className="cursor-crosshair touch-pan-y select-none"
          onPointerMove={updateFromPointer}
          onPointerDown={updateFromPointer}
          onPointerLeave={() => setActiveIndex(null)}
        >
          <title id={titleId}>{title}</title>
          <desc id={descriptionId}>{description}</desc>
          {[0.25, 0.5, 0.75].map((position) => (
            <line
              key={position}
              className="bitcoin-today-chart__grid"
              x1={paddingX}
              x2={width - paddingX}
              y1={paddingY + innerHeight * position}
              y2={paddingY + innerHeight * position}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <path
            className="bitcoin-today-chart__line"
            d={path}
            vectorEffect="non-scaling-stroke"
          />
          {activeCoord ? (
            <g pointerEvents="none">
              <line
                x1={activeCoord.x}
                x2={activeCoord.x}
                y1={paddingY}
                y2={height - paddingY}
                stroke="currentColor"
                strokeOpacity={0.28}
                strokeWidth={1}
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={activeCoord.x}
                cy={activeCoord.y}
                r={4.5}
                fill={
                  tone === "secondary"
                    ? "var(--brass)"
                    : "var(--sea-deep)"
                }
                stroke="var(--card)"
                strokeWidth={2}
              />
            </g>
          ) : null}
        </svg>

        <div
          className="mt-2 flex min-h-8 flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/55 px-2.5 py-1 text-xs text-muted-foreground tabular-nums"
          aria-live="polite"
        >
          {activeCoord ? (
            <>
              <span className="font-medium text-foreground">
                {formatDate(activeCoord.point.at)}
              </span>
              <strong className="font-semibold text-foreground">
                {formatValue(activeCoord.point.value)}
              </strong>
            </>
          ) : (
            <span>
              Prelaskom miša ili tipkama lijevo/desno prikažite točan datum i
              vrijednost.
            </span>
          )}
        </div>
      </div>

      <div className="bitcoin-today-chart__axis mt-2 tabular-nums" aria-hidden="true">
        <span>{formatDate(firstPoint.at)}</span>
        <span>{formatValue(lastPoint.value)}</span>
        <span>{formatDate(lastPoint.at)}</span>
      </div>
    </figure>
  )
}
