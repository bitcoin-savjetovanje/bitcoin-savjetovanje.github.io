import {
  ArrowRight,
  CalendarDays,
  Check,
  HeartHandshake,
  HelpCircle,
  Link2,
  X,
} from "lucide-react"
import { useEffect, useId, useRef, useState } from "react"

import { CONVERSATION_PATH, SUPPORT_WORK_PATH } from "@/content/site"

const LONG_FORM_PATHS = new Set([
  "/bitcoin-kao-novac",
  "/proracun",
  "/dug",
  "/davanje",
  "/bitcoin-i-neto-imovina",
  "/bitcoin-vrijeme-i-volatilnost",
  "/dugorocni-trend",
  "/dugorocni-trend/zlato",
  "/kako-bitcoin-radi",
  "/skrbnistvo-i-sigurnost",
  "/mogao-sam-kupiti-bitcoin-ranije",
  "/primjer-osobnog-bitcoin-standarda",
  "/kanon",
  "/pavao-pahljina",
  "/sigurnost",
])

function isV4VReaderPath(path: string) {
  return path.startsWith("/vodici/") || LONG_FORM_PATHS.has(path)
}

export function V4VReaderPill({
  currentPath,
  stickyMobileCtaVisible = false,
  suppressOnMobile = false,
}: {
  currentPath: string
  stickyMobileCtaVisible?: boolean
  suppressOnMobile?: boolean
}) {
  const enabled = isV4VReaderPath(currentPath)
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [copied, setCopied] = useState(false)
  const [alignRight, setAlignRight] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const copyTimerRef = useRef<number | null>(null)
  const popoverId = useId()

  useEffect(() => {
    let raf = 0

    function measure() {
      raf = 0

      if (!enabled) {
        setVisible(false)
        setOpen(false)
        return
      }

      const hasLeftSidebar = Boolean(
        document.querySelector("[data-left-sidebar]")
      )
      setAlignRight(hasLeftSidebar)

      const article =
        document.querySelector<HTMLElement>("[data-guide-article]") ??
        document.querySelector<HTMLElement>("main")

      const scrollY = window.scrollY
      let nextProgress = 0

      if (article) {
        const start = article.offsetTop
        const end = start + article.offsetHeight - window.innerHeight
        const distance = Math.max(end - start, 1)
        nextProgress = Math.round(
          (Math.min(Math.max(scrollY - start, 0), distance) / distance) * 100
        )
      }

      setProgress(nextProgress)

      const footerEl = document.querySelector("footer")
      const bottomSentinels = Array.from(
        document.querySelectorAll<HTMLElement>("[data-v4v-bottom-sentinel]")
      )
      const guardTargets = [
        ...(footerEl ? [footerEl] : []),
        ...bottomSentinels,
      ]
      const bottomGuardMargin = stickyMobileCtaVisible ? 96 : 24
      const nearBottomZone = guardTargets.some((target) => {
        const rect = target.getBoundingClientRect()
        return rect.top < window.innerHeight + bottomGuardMargin
      })

      const shouldShow =
        !nearBottomZone && (scrollY > 280 || nextProgress >= 8)

      setVisible(shouldShow)
      if (!shouldShow) {
        setOpen(false)
      }
    }

    function scheduleMeasure() {
      if (raf) {
        return
      }
      raf = window.requestAnimationFrame(measure)
    }

    scheduleMeasure()
    window.addEventListener("scroll", scheduleMeasure, { passive: true })
    window.addEventListener("resize", scheduleMeasure)

    let resizeObserver: ResizeObserver | null = null
    if ("ResizeObserver" in window && document.body) {
      resizeObserver = new ResizeObserver(scheduleMeasure)
      resizeObserver.observe(document.body)
    }

    return () => {
      if (raf) {
        window.cancelAnimationFrame(raf)
      }
      window.removeEventListener("scroll", scheduleMeasure)
      window.removeEventListener("resize", scheduleMeasure)
      resizeObserver?.disconnect()
    }
  }, [currentPath, enabled, stickyMobileCtaVisible])

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handlePointerDown)
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  if (!enabled) {
    return null
  }

  const radius = 8.5
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (progress / 100) * circumference

  async function handleCopyLink() {
    const shareUrl = `${window.location.origin}${window.location.pathname}`

    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      ref={containerRef}
      data-has-sticky-cta={stickyMobileCtaVisible ? "true" : undefined}
      data-popover-open={open ? "true" : undefined}
      className={`v4v-reader ${alignRight ? "v4v-reader--right" : "v4v-reader--left"} ${
        visible ? "is-visible" : ""
      } ${suppressOnMobile ? "hidden lg:block" : ""}`}
      aria-hidden={!visible}
    >
      {open ? (
        <div
          id={popoverId}
          className="v4v-reader-popover"
          role="dialog"
          aria-label="Podrška radu i brze radnje"
        >
          <div className="v4v-reader-popover__header">
            <div>
              <p className="v4v-reader-popover__eyebrow">VALUE FOR VALUE</p>
              <p className="v4v-reader-popover__title">
                Koristi li vam ovaj sadržaj?
              </p>
            </div>
            <button
              type="button"
              className="v4v-reader-popover__close"
              onClick={() => setOpen(false)}
              aria-label="Zatvorite izbornik podrške"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="v4v-reader-popover__progress">
            <span className="tabular-nums">Pročitano {progress}%</span>
            <div className="v4v-reader-popover__track" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className="v4v-reader-popover__actions">
            <a
              href={SUPPORT_WORK_PATH}
              className="v4v-reader-popover__action is-primary"
              data-cta="v4v-pill-support"
              onClick={() => setOpen(false)}
            >
              <HeartHandshake className="size-4" aria-hidden="true" />
              <span>Podržite otvoreni rad</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              className="v4v-reader-popover__action"
              onClick={() => void handleCopyLink()}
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
              <span>{copied ? "Poveznica kopirana" : "Kopirajte poveznicu"}</span>
            </button>
            <a
              href={CONVERSATION_PATH}
              className="v4v-reader-popover__action"
              data-cta="v4v-pill-call"
              onClick={() => setOpen(false)}
            >
              <CalendarDays className="size-4" aria-hidden="true" />
              <span>Rezervirajte uvodni razgovor</span>
            </a>
            <a
              href="/#value-for-value"
              className="v4v-reader-popover__action"
              onClick={() => setOpen(false)}
            >
              <HelpCircle className="size-4" aria-hidden="true" />
              <span>Kako radi Value for Value</span>
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className="v4v-reader-pill"
        aria-expanded={open}
        aria-controls={popoverId}
        tabIndex={visible ? undefined : -1}
        onClick={() => setOpen((current) => !current)}
      >
        <svg
          className="v4v-reader-pill__ring"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="v4v-reader-pill__ring-bg"
            cx="12"
            cy="12"
            r={radius}
            fill="none"
            strokeWidth="2.5"
          />
          <circle
            className="v4v-reader-pill__ring-fg"
            cx="12"
            cy="12"
            r={radius}
            fill="none"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            transform="rotate(-90 12 12)"
          />
        </svg>
        <span className="v4v-reader-pill__pct tabular-nums">{progress}%</span>
        <span className="v4v-reader-pill__sep" aria-hidden="true" />
        <span className="v4v-reader-pill__label">
          <HeartHandshake className="size-3.5" aria-hidden="true" />
          Podržite
        </span>
      </button>
    </div>
  )
}
