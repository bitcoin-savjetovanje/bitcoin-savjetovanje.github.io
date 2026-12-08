import { Check } from "lucide-react"

import type { GuideMidBreak } from "@/content/guideEnhancements"

export function GuideMidBreakCard({
  midBreak,
}: {
  midBreak: GuideMidBreak
}) {
  if (midBreak.type === "comparison") {
    return (
      <aside className="guide-mid-break" aria-label={midBreak.title}>
        <div className="guide-mid-break__header">
          <p className="guide-mid-break__eyebrow">{midBreak.eyebrow}</p>
          <h3>{midBreak.title}</h3>
        </div>
        <div className="guide-mid-break__comparison">
          <div className="guide-mid-break__column">
            <h4>{midBreak.left.label}</h4>
            <ul>
              {midBreak.left.items.map((item, idx) => (
                <li key={`left-${idx}`}>{item}</li>
              ))}
            </ul>
          </div>
          <div
            className={`guide-mid-break__column ${
              midBreak.right.highlight ? "is-highlighted" : ""
            }`}
          >
            <h4>{midBreak.right.label}</h4>
            <ul>
              {midBreak.right.items.map((item, idx) => (
                <li key={`right-${idx}`}>
                  <Check className="size-4 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    )
  }

  if (midBreak.type === "flow") {
    return (
      <aside className="guide-mid-break" aria-label={midBreak.title}>
        <div className="guide-mid-break__header">
          <p className="guide-mid-break__eyebrow">{midBreak.eyebrow}</p>
          <h3>{midBreak.title}</h3>
        </div>
        <ol className="guide-mid-break__flow">
          {midBreak.steps.map((step, idx) => (
            <li key={`step-${idx}`}>
              <span className="guide-mid-break__step-num">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </aside>
    )
  }

  return (
    <aside className="guide-mid-break" aria-label={midBreak.title}>
      <div className="guide-mid-break__header">
        <p className="guide-mid-break__eyebrow">{midBreak.eyebrow}</p>
        <h3>{midBreak.title}</h3>
      </div>
      <div className="guide-mid-break__scenarios">
        {midBreak.items.map((item, idx) => (
          <article key={`scenario-${idx}`}>
            <p className="guide-mid-break__badge">{item.badge}</p>
            <h4>{item.title}</h4>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </aside>
  )
}
