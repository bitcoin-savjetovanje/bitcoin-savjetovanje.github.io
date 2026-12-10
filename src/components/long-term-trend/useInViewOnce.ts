import { useEffect, useState, type RefObject } from "react"

export function useInViewOnce(
  ref: RefObject<Element | null>,
  threshold = 0.18
) {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    if (entered) return
    const element = ref.current
    if (!element) return

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const id = window.requestAnimationFrame(() => setEntered(true))
      return () => window.cancelAnimationFrame(id)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [entered, ref, threshold])

  return entered
}
