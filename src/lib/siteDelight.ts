/**
 * Global visual delight & scroll choreography layer for Bitcoin Savjetovanje.
 * Runs exclusively after hydration/mount on the client, with zero impact on
 * above-the-fold LCP and full respect for prefers-reduced-motion.
 */

const SPOTLIGHT_SELECTOR = [
  ".op-area-grid > article",
  ".op-guide-grid > article",
  ".op-principles__grid > article",
  ".op-support-principle__grid > article",
  ".op-support-methods__grid > article",
  ".op-fit aside",
  ".founder-experience__grid > article",
  ".founder-public-work__grid > article",
  ".guide-takeaways__card",
  ".guide-mid-break",
  ".guide-mid-v4v",
  ".guide-related-card",
  ".guide-next-card",
  ".guide-section-card",
  ".guide-data-card",
  ".case-panel",
  ".bitcoin-today-metric-card",
].join(", ")

const REVEAL_SELECTOR = [
  ".op-section",
  ".op-value-section",
  ".op-final",
  ".op-support-principle",
  ".op-support-value",
  ".op-support-methods",
  ".founder-section",
  ".founder-final",
  ".guide-takeaways",
  ".guide-toc-details",
  ".guide-mid-break",
  ".guide-mid-v4v",
  ".guide-question-card",
  ".guide-checklist-card",
  ".guide-sequence-nav",
  ".guide-related-section",
  ".guide-final-cta-card",
  ".case-panel",
].join(", ")

const STAGGER_CHILD_SELECTOR = [
  ".op-area-grid > article",
  ".op-guide-grid > article",
  ".op-principles__grid > article",
  ".op-situation-list > li",
  ".op-steps > li",
  ".op-support-principle__grid > article",
  ".op-support-methods__grid > article",
  ".founder-timeline > li",
  ".founder-approach__list > article",
  ".founder-experience__grid > article",
  ".founder-public-work__grid > article",
  ".guide-takeaways__card",
  ".guide-card-grid > article",
  ".guide-data-grid > article",
  ".trend-stagger-grid > *",
].join(", ")

export function initSiteDelight() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => undefined
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  )
  const isMobileOrTouch = window.matchMedia(
    "(max-width: 767px), (pointer: coarse)"
  )
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")

  const observed = new WeakSet<Element>()
  const pendingReveal = new Set<HTMLElement>()
  let intersectionObserver: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null
  let scrollSweepRaf = 0

  function revealElement(el: HTMLElement) {
    el.classList.add("is-revealed")
    pendingReveal.delete(el)
    intersectionObserver?.unobserve(el)
  }

  function applyStaggerIndices(root: ParentNode) {
    const groups = new Map<HTMLElement, HTMLElement[]>()
    root.querySelectorAll<HTMLElement>(STAGGER_CHILD_SELECTOR).forEach((el) => {
      const parent = el.parentElement
      if (!parent) {
        return
      }
      const list = groups.get(parent) ?? []
      list.push(el)
      groups.set(parent, list)
    })

    for (const children of groups.values()) {
      children.forEach((child, idx) => {
        child.style.setProperty("--delight-delay", `${Math.min(idx, 6) * 55}ms`)
      })
    }
  }

  function registerRevealTargets(root: ParentNode) {
    if (prefersReducedMotion.matches || isMobileOrTouch.matches) {
      root.querySelectorAll<HTMLElement>("[data-delight-reveal]").forEach((el) => {
        el.classList.add("is-revealed")
      })
      return
    }

    const foldThreshold = window.innerHeight * 0.94

    root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
      if (observed.has(el)) {
        return
      }
      observed.add(el)

      const rect = el.getBoundingClientRect()
      if (rect.top <= foldThreshold) {
        // Above the fold stays visible immediately (zero LCP impact)
        return
      }

      el.setAttribute("data-delight-reveal", "true")
      pendingReveal.add(el)
      intersectionObserver?.observe(el)
    })

    applyStaggerIndices(root)
    sweepVisibleTargets()
  }

  function sweepVisibleTargets() {
    scrollSweepRaf = 0
    const viewportBottom = window.innerHeight + 64
    for (const el of pendingReveal) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= viewportBottom && rect.bottom >= -64) {
        revealElement(el)
      }
    }
  }

  function scheduleSweep() {
    if (scrollSweepRaf) {
      return
    }
    scrollSweepRaf = window.requestAnimationFrame(sweepVisibleTargets)
  }

  if (
    !prefersReducedMotion.matches &&
    !isMobileOrTouch.matches &&
    "IntersectionObserver" in window
  ) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            revealElement(entry.target)
          }
        }
      },
      {
        rootMargin: "0px 0px 48px 0px",
        threshold: 0,
      }
    )
  }

  registerRevealTargets(document)

  if ("MutationObserver" in window && document.body) {
    mutationObserver = new MutationObserver(() => {
      registerRevealTargets(document)
    })
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })
  }

  window.addEventListener("scroll", scheduleSweep, { passive: true })
  window.addEventListener("resize", scheduleSweep, { passive: true })
  window.addEventListener("hashchange", scheduleSweep)

  // Desktop-only cursor spotlight (rAF-throttled)
  let spotlightRaf = 0
  let lastPointerEvent: PointerEvent | null = null

  function updateSpotlight() {
    spotlightRaf = 0
    if (!lastPointerEvent || !finePointer.matches) {
      return
    }
    const target = lastPointerEvent.target
    if (!(target instanceof Element)) {
      return
    }
    const card = target.closest<HTMLElement>(SPOTLIGHT_SELECTOR)
    if (!card) {
      return
    }
    const rect = card.getBoundingClientRect()
    const x = lastPointerEvent.clientX - rect.left
    const y = lastPointerEvent.clientY - rect.top
    card.style.setProperty("--delight-x", `${x.toFixed(1)}px`)
    card.style.setProperty("--delight-y", `${y.toFixed(1)}px`)
  }

  function handlePointerMove(event: PointerEvent) {
    if (!finePointer.matches) {
      return
    }
    lastPointerEvent = event
    if (!spotlightRaf) {
      spotlightRaf = window.requestAnimationFrame(updateSpotlight)
    }
  }

  document.addEventListener("pointermove", handlePointerMove, { passive: true })

  return () => {
    intersectionObserver?.disconnect()
    mutationObserver?.disconnect()
    window.removeEventListener("scroll", scheduleSweep)
    window.removeEventListener("resize", scheduleSweep)
    window.removeEventListener("hashchange", scheduleSweep)
    document.removeEventListener("pointermove", handlePointerMove)
    if (scrollSweepRaf) {
      window.cancelAnimationFrame(scrollSweepRaf)
    }
    if (spotlightRaf) {
      window.cancelAnimationFrame(spotlightRaf)
    }
  }
}
