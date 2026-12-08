import { Check, Link2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function GuideHeadingLink({
  id,
  heading,
}: {
  id: string
  heading: string
}) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  async function handleCopy() {
    const url = `${window.location.origin}${window.location.pathname}#${id}`

    try {
      await navigator.clipboard.writeText(url)
      window.history.replaceState(window.history.state, "", `#${id}`)
      setCopied(true)
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2200)
    } catch {
      window.location.hash = id
    }
  }

  return (
    <button
      type="button"
      className="guide-heading-anchor"
      onClick={() => void handleCopy()}
      data-copied={copied ? "true" : undefined}
      aria-label={`Kopirajte poveznicu na poglavlje: ${heading}`}
      title="Kopirajte poveznicu na poglavlje"
    >
      <span className="icon-morph" aria-hidden="true">
        <Link2
          className="icon-morph__item size-4"
          data-visible={!copied ? "true" : undefined}
        />
        <Check
          className="icon-morph__item size-4"
          data-visible={copied ? "true" : undefined}
        />
      </span>
      <span className="guide-heading-anchor__toast" aria-live="polite">
        {copied ? "Kopirano" : ""}
      </span>
    </button>
  )
}
