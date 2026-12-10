import { ChevronDown, ListChecks } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export type GuideTocSection = {
  id: string
  heading: string
}

/**
 * Desktop sticky table of contents with IntersectionObserver scroll-spy
 * and automatic internal scrolling for long guides.
 */
export function GuideTocSidebar({
  sections,
}: {
  sections: GuideTocSection[]
}) {
  const sectionsKey = sections.map((section) => section.id).join("|")
  const [activeState, setActiveState] = useState<{
    key: string
    id: string
  }>({
    key: sectionsKey,
    id: sections[0]?.id ?? "",
  })
  const activeId =
    activeState.key === sectionsKey &&
    sections.some((section) => section.id === activeState.id)
      ? activeState.id
      : (sections[0]?.id ?? "")

  const listRef = useRef<HTMLOListElement>(null)
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>())

  useEffect(() => {
    if (sections.length < 4 || typeof window === "undefined") {
      return
    }

    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (targets.length === 0) {
      return
    }

    const resolveActiveByScrollPosition = () => {
      const threshold = Math.min(window.innerHeight * 0.28, 220)
      let current = targets[0].id

      for (const target of targets) {
        if (target.getBoundingClientRect().top <= threshold) {
          current = target.id
        } else {
          break
        }
      }

      return current
    }

    const frameId = window.requestAnimationFrame(() => {
      setActiveState({
        key: sectionsKey,
        id: resolveActiveByScrollPosition(),
      })
    })

    if (!("IntersectionObserver" in window)) {
      return () => window.cancelAnimationFrame(frameId)
    }

    const intersectingIds = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingIds.add(entry.target.id)
          } else {
            intersectingIds.delete(entry.target.id)
          }
        }

        if (intersectingIds.size > 0) {
          const firstVisible = targets.find((element) =>
            intersectingIds.has(element.id)
          )

          if (firstVisible) {
            setActiveState({ key: sectionsKey, id: firstVisible.id })
            return
          }
        }

        setActiveState({
          key: sectionsKey,
          id: resolveActiveByScrollPosition(),
        })
      },
      {
        rootMargin: "-14% 0px -68% 0px",
        threshold: [0, 0.1],
      }
    )

    targets.forEach((target) => observer.observe(target))

    return () => {
      window.cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [sections, sectionsKey])

  useEffect(() => {
    const container = listRef.current
    const activeLink = activeId ? linkRefs.current.get(activeId) : undefined

    if (!container || !activeLink) {
      return
    }

    if (container.scrollHeight <= container.clientHeight) {
      return
    }

    const linkTop = activeLink.offsetTop
    const linkBottom = linkTop + activeLink.offsetHeight
    const viewTop = container.scrollTop
    const viewBottom = viewTop + container.clientHeight
    const padding = 12

    if (linkTop < viewTop + padding || linkBottom > viewBottom - padding) {
      const targetTop = Math.max(
        0,
        linkTop - container.clientHeight / 2 + activeLink.offsetHeight / 2
      )
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches

      container.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      })
    }
  }, [activeId])

  if (sections.length < 4) {
    return null
  }

  return (
    <nav className="guide-toc" aria-label="Sadržaj vodiča">
      <p className="guide-toc__title">Sadržaj vodiča</p>
      <ol ref={listRef} className="guide-toc__list">
        {sections.map((section, index) => {
          const isCurrent = activeId === section.id

          return (
            <li key={`${section.id}-${index}`}>
              <a
                ref={(node) => {
                  if (node) {
                    linkRefs.current.set(section.id, node)
                  } else {
                    linkRefs.current.delete(section.id)
                  }
                }}
                href={`#${section.id}`}
                className="guide-toc__link"
                aria-current={isCurrent ? "true" : undefined}
                onClick={() =>
                  setActiveState({ key: sectionsKey, id: section.id })
                }
              >
                <span className="guide-toc__num tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="guide-toc__label">{section.heading}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/**
 * Compact collapsible table of contents shown near the top of long guides
 * on viewports below the desktop sidebar breakpoint.
 */
export function GuideTocMobile({
  sections,
}: {
  sections: GuideTocSection[]
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null)

  if (sections.length < 4) {
    return null
  }

  return (
    <details ref={detailsRef} className="guide-mobile-toc">
      <summary className="guide-mobile-toc__summary">
        <span className="guide-mobile-toc__summary-label">
          <ListChecks className="size-4 shrink-0" aria-hidden="true" />
          <span>Sadržaj vodiča ({sections.length})</span>
        </span>
        <ChevronDown
          className="guide-mobile-toc__chevron size-4 shrink-0"
          aria-hidden="true"
        />
      </summary>
      <ol className="guide-mobile-toc__list">
        {sections.map((section, index) => (
          <li key={`${section.id}-${index}`}>
            <a
              href={`#${section.id}`}
              className="guide-mobile-toc__link"
              onClick={() => {
                detailsRef.current?.removeAttribute("open")
              }}
            >
              <span className="guide-mobile-toc__num tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{section.heading}</span>
            </a>
          </li>
        ))}
      </ol>
    </details>
  )
}
