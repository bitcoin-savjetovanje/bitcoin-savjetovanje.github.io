import { useEffect, useRef } from "react"
import { formatDate } from "@/lib/formatDate"
import type { HistoryPeriod } from "@/lib/pl0History"

export function HistoryPeriods({
  periods,
  label,
  onClose,
  onOpenChart,
}: {
  periods: HistoryPeriod[]
  label: string
  onClose: () => void
  onOpenChart: () => void
}) {
  const focusRange = useRef<number[] | null>(null)
  const frame = () =>
    document.querySelector<HTMLIFrameElement>("#trend-chart-frame")
  useEffect(() => {
    const ranges = periods.map((p) => [p.firstH, p.lastH] as [number, number])
    window.dispatchEvent(
      new CustomEvent("trend-periods-sync", { detail: { ranges, focus: null } })
    )
    const target = frame()?.contentWindow
    const send = (focus: number[] | null) =>
      target?.postMessage(
        {
          type: "trend-periods",
          ranges,
          focus,
        },
        location.origin
      )
    const ready = (event: MessageEvent) => {
      if (
        event.origin === location.origin &&
        event.source === target &&
        event.data?.type === "trend-chart-ready"
      )
        send(focusRange.current)
    }
    window.addEventListener("message", ready)
    send(null)
    return () => {
      window.removeEventListener("message", ready)
      window.dispatchEvent(
        new CustomEvent("trend-periods-sync", {
          detail: { ranges: [], focus: null },
        })
      )
      target?.postMessage({ type: "trend-periods", ranges: [] }, location.origin)
    }
  }, [periods])
  function show(firstH: number, lastH: number) {
    const focus: [number, number] = [firstH, lastH]
    focusRange.current = focus
    const ranges = periods.map((p) => [p.firstH, p.lastH] as [number, number])
    window.dispatchEvent(
      new CustomEvent("trend-periods-sync", { detail: { ranges, focus } })
    )
    const iframe = frame()
    if (iframe && iframe.offsetParent !== null) {
      iframe.contentWindow?.postMessage(
        { type: "trend-period-focus", focus },
        location.origin
      )
      onOpenChart()
      iframe.scrollIntoView({ block: "center" })
      iframe.focus({ preventScroll: true })
    } else {
      document
        .getElementById("interaktivni-graf")
        ?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }
  return (
    <section
      id="oznacena-razdoblja"
      className="trend-periods-reveal mt-5 border-t border-border pt-5"
    >
      <h5 className="font-semibold">Označena razdoblja · {label}</h5>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        Zlatne trake pri vrhu grafa označavaju odabrane dane. Traka se prekida
        kad dan pripada drugoj skupini ili nema cjenovnog zapisa. Odaberite
        razdoblje za povećanje.
      </p>
      <ul
        className="mt-3 max-h-64 divide-y divide-border overflow-y-auto"
        aria-label="Razdoblja od najnovijeg"
      >
        {periods
          .slice()
          .reverse()
          .map((p) => (
            <li key={p.first}>
              <button
                type="button"
                className="flex min-h-11 w-full flex-wrap items-center justify-between gap-x-3 rounded-sm px-2 text-left text-sm transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 active:scale-[0.98]"
                onClick={() => show(p.firstH, p.lastH)}
              >
                <span className="font-medium text-primary underline underline-offset-4">
                  {formatDate(p.first)}
                  {p.last !== p.first && " – " + formatDate(p.last)}
                </span>
                <span className="tabular-nums">
                  {p.days.toLocaleString("hr-HR")}{" "}
                  {p.days % 10 === 1 && p.days % 100 !== 11 ? "dan" : "dana"}
                </span>
              </button>
            </li>
          ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-x-5">
        <button
          type="button"
          className="min-h-11 text-sm font-semibold text-primary underline underline-offset-4 transition-transform duration-150 active:scale-[0.96]"
          onClick={() =>
            show(periods[0].firstH, periods[periods.length - 1].lastH)
          }
        >
          Pogledajte sva razdoblja na grafu
        </button>
        <button
          type="button"
          className="min-h-11 text-sm font-medium underline underline-offset-4 transition-transform duration-150 active:scale-[0.96]"
          onClick={onClose}
        >
          Uklonite oznake
        </button>
      </div>
    </section>
  )
}
