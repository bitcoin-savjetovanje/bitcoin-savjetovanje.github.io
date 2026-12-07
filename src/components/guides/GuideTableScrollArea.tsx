import type { ReactNode } from "react"

export function GuideTableScrollArea({ children }: { children: ReactNode }) {
  return (
    <div className="guide-table-shell">
      <p className="guide-table-scroll-hint">Povucite tablicu vodoravno</p>
      <div
        className="guide-table-wrap"
        role="region"
        aria-label="Vodoravno pomična tablica"
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  )
}
