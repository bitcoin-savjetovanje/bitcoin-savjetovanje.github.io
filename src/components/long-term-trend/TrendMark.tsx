type Series = "price" | "model" | "halving" | "wave" | "bands"

export function TrendMark({ series }: { series: Series }) {
  return (
    <svg
      className={`trend-mark trend-mark--${series}`}
      viewBox="0 0 36 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {series === "price" && <path d="m2 14 6-4 5 3 6-8 5 5 10-7" />}
      {series === "model" && <path d="M2 15 34 5" />}
      {series === "wave" && (
        <path d="M2 12 Q6 2 11 10 T20 10 T29 9 T34 7" stroke="#dc27c3" />
      )}
      {series === "bands" && (
        <g>
          <path d="M3 9 32 2" stroke="var(--trend-pl2)" />
          <path d="M3 14 32 7" stroke="var(--trend-pl0)" />
          <path d="M3 19 32 12" stroke="var(--trend-pl-2)" />
        </g>
      )}
      {series === "halving" && (
        <path d="M11 2v16m14-16v16" strokeDasharray="3 4" />
      )}
    </svg>
  )
}
