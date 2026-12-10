import {
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"
import { Loader2, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { SearchEntry } from "@/content/search"
import {
  BITCOIN_STANDARD_CHECK_PATH,
  BUDGET_ZERO_PATH,
  CONVERSATION_PATH,
  HOW_BITCOIN_WORKS_PATH,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  SELF_CUSTODY_SERIES_PATH,
} from "@/content/site"

type LoadState = "idle" | "loading" | "ready" | "error"

type IndexedSearchEntry = SearchEntry & {
  normalizedTitle: string
  normalizedCategory: string
  normalizedDescription: string
  normalizedKeywords: string
  normalizedHref: string
  normalizedText: string
}

type SiteSearchProps = {
  onOpen?: () => void
}

const EMPTY_QUERY_LIMIT = 6
const QUERY_RESULT_LIMIT = 8
const CURATED_QUICK_MENU_HREFS = [
  BITCOIN_STANDARD_CHECK_PATH,
  BUDGET_ZERO_PATH,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  SELF_CUSTODY_SERIES_PATH,
  HOW_BITCOIN_WORKS_PATH,
  CONVERSATION_PATH,
] as const

function normalizeHref(href: string) {
  const clean = href.split("#")[0] || "/"

  return clean.length > 1 && clean.endsWith("/") ? clean.slice(0, -1) : clean
}

function getCuratedQuickEntries(entries: IndexedSearchEntry[]) {
  const byNormalizedHref = new Map<string, IndexedSearchEntry>()

  for (const entry of entries) {
    const key = normalizeHref(entry.href)

    if (!byNormalizedHref.has(key)) {
      byNormalizedHref.set(key, entry)
    }
  }

  const curated: IndexedSearchEntry[] = []
  const seenHrefs = new Set<string>()

  for (const href of CURATED_QUICK_MENU_HREFS) {
    const match = byNormalizedHref.get(normalizeHref(href))

    if (match && !seenHrefs.has(match.href)) {
      curated.push(match)
      seenHrefs.add(match.href)
    }
  }

  if (curated.length < EMPTY_QUERY_LIMIT) {
    for (const entry of entries) {
      if (curated.length >= EMPTY_QUERY_LIMIT) {
        break
      }

      if (!seenHrefs.has(entry.href)) {
        curated.push(entry)
        seenHrefs.add(entry.href)
      }
    }
  }

  return curated
}

function normalizeSearchText(value: string) {
  return value
    .toLocaleLowerCase("hr-HR")
    .replace(/[đĐ]/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{Letter}\p{Number}\s/-]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function indexEntry(entry: SearchEntry): IndexedSearchEntry {
  const normalizedTitle = normalizeSearchText(entry.title)
  const normalizedCategory = normalizeSearchText(entry.category)
  const normalizedDescription = normalizeSearchText(entry.description)
  const normalizedKeywords = normalizeSearchText(entry.keywords)
  const normalizedHref = normalizeSearchText(entry.href)

  return {
    ...entry,
    normalizedTitle,
    normalizedCategory,
    normalizedDescription,
    normalizedKeywords,
    normalizedHref,
    normalizedText: [
      normalizedTitle,
      normalizedCategory,
      normalizedDescription,
      normalizedKeywords,
      normalizedHref,
    ].join(" "),
  }
}

function scoreEntry(
  entry: IndexedSearchEntry,
  normalizedQuery: string,
  tokens: string[]
) {
  let score = 0

  for (const token of tokens) {
    if (!entry.normalizedText.includes(token)) {
      return 0
    }

    if (entry.normalizedTitle.startsWith(token)) {
      score += 14
    } else if (entry.normalizedTitle.includes(token)) {
      score += 9
    }

    if (entry.normalizedCategory.includes(token)) {
      score += 4
    }

    if (entry.normalizedDescription.includes(token)) {
      score += 3
    }

    if (entry.normalizedKeywords.includes(token)) {
      score += 1
    }

    if (entry.normalizedHref.includes(token)) {
      score += 2
    }
  }

  if (entry.normalizedTitle === normalizedQuery) {
    score += 20
  } else if (entry.normalizedTitle.includes(normalizedQuery)) {
    score += 8
  }

  return score
}

function searchEntries(entries: IndexedSearchEntry[], query: string) {
  const normalizedQuery = normalizeSearchText(query)

  if (!normalizedQuery) {
    return getCuratedQuickEntries(entries)
  }

  const tokens = normalizedQuery.split(" ").filter(Boolean)

  return entries
    .map((entry, index) => ({
      entry,
      index,
      score: scoreEntry(entry, normalizedQuery, tokens),
    }))
    .filter((result) => result.score > 0)
    .sort((first, second) => {
      if (first.score !== second.score) {
        return second.score - first.score
      }

      return first.index - second.index
    })
    .slice(0, QUERY_RESULT_LIMIT)
    .map((result) => result.entry)
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  const tagName = target.tagName.toLowerCase()

  return (
    target.isContentEditable ||
    tagName === "input" ||
    tagName === "textarea" ||
    tagName === "select"
  )
}

function resultCountLabel(count: number) {
  const mod10 = count % 10
  const mod100 = count % 100

  if (mod10 === 1 && mod100 !== 11) {
    return `${count} rezultat`
  }

  return `${count} rezultata`
}

export function SiteSearch({ onOpen }: SiteSearchProps) {
  const searchId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const loadPromiseRef = useRef<Promise<void> | null>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const deferredQuery = useDeferredValue(query)
  const [entries, setEntries] = useState<SearchEntry[]>([])
  const [loadState, setLoadState] = useState<LoadState>("idle")

  const loadEntries = useCallback(() => {
    if (loadPromiseRef.current) {
      return
    }

    setLoadState((current) => (current === "ready" ? current : "loading"))

    loadPromiseRef.current = import("@/content/search")
      .then((module) => {
        setEntries(module.searchEntries)
        setLoadState("ready")
      })
      .catch(() => {
        loadPromiseRef.current = null
        setLoadState("error")
      })
  }, [])

  const openSearch = useCallback(() => {
    setOpen(true)
    onOpen?.()
    loadEntries()
  }, [loadEntries, onOpen])

  const closeSearch = useCallback(() => {
    dialogRef.current?.close()
  }, [])

  const indexedEntries = useMemo(
    () => entries.map((entry) => indexEntry(entry)),
    [entries]
  )
  const results = useMemo(
    () => searchEntries(indexedEntries, deferredQuery),
    [deferredQuery, indexedEntries]
  )
  const hasQuery = normalizeSearchText(deferredQuery).length > 0
  const panelId = `${searchId}-panel`
  const searchTitleId = `${searchId}-title`
  const inputId = `${searchId}-input`
  const statusId = `${searchId}-status`

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    if (open) {
      if (!dialog.open) {
        dialog.showModal()
      }

      inputRef.current?.focus()

      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus()
      })

      return () => {
        window.cancelAnimationFrame(frame)
      }
    }

    if (dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLocaleLowerCase("hr-HR") === "k"
      ) {
        event.preventDefault()
        openSearch()
        return
      }

      if (event.key === "/" && !isTypingTarget(event.target)) {
        event.preventDefault()
        openSearch()
      }
    }

    window.addEventListener("keydown", handleKeydown)

    return () => {
      window.removeEventListener("keydown", handleKeydown)
    }
  }, [openSearch])

  useEffect(() => {
    const dialog = dialogRef.current

    if (!open || !dialog || "closedBy" in HTMLDialogElement.prototype) {
      return
    }

    let pressedOutside = false

    function isOutside(event: PointerEvent, targetDialog: HTMLDialogElement) {
      const rect = targetDialog.getBoundingClientRect()

      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    function handlePointerDown(event: PointerEvent) {
      if (dialog) {
        pressedOutside = isOutside(event, dialog)
      }
    }

    function handlePointerUp(event: PointerEvent) {
      if (dialog && pressedOutside && isOutside(event, dialog)) {
        dialog.close()
      }

      pressedOutside = false
    }

    function handlePointerCancel() {
      pressedOutside = false
    }

    dialog.addEventListener("pointerdown", handlePointerDown)
    dialog.addEventListener("pointerup", handlePointerUp)
    dialog.addEventListener("pointercancel", handlePointerCancel)

    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown)
      dialog.removeEventListener("pointerup", handlePointerUp)
      dialog.removeEventListener("pointercancel", handlePointerCancel)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [deferredQuery])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const targetResult = results[activeIndex] ?? results[0]

    if (!targetResult) {
      return
    }

    window.location.assign(targetResult.href)
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault()
      closeSearch()
      return
    }

    if (!results.length) {
      return
    }

    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((current) => (current + 1) % results.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((current) => (current - 1 + results.length) % results.length)
    }
  }

  return (
    <div className="site-search">
      <Button
        ref={buttonRef}
        type="button"
        variant="outline"
        className="site-search__trigger"
        aria-label="Pretražite stranicu"
        title="Pretražite stranicu (⌘K ili /)"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (open) {
            closeSearch()
            return
          }

          openSearch()
        }}
      >
        <Search className="size-4" aria-hidden="true" />
        <kbd className="site-search__shortcut" aria-hidden="true">
          ⌘K
        </kbd>
      </Button>

      <dialog
        ref={dialogRef}
        id={panelId}
        className="site-search__dialog"
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={searchTitleId}
        onClose={() => setOpen(false)}
      >
        <div
          className="site-search__panel"
          role="search"
          aria-labelledby={searchTitleId}
        >
          <h2 id={searchTitleId} className="sr-only">
            Pretraga stranice
          </h2>
          <form className="site-search__form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor={inputId}>
              Pretražite vodiče i stranice
            </label>
            <div className="site-search__field">
              <Search className="site-search__field-icon size-4" />
              <input
                ref={inputRef}
                id={inputId}
                className="site-search__input"
                type="search"
                value={query}
                placeholder="Pretražite vodiče i stranice"
                autoComplete="off"
                aria-describedby={statusId}
                onFocus={loadEntries}
                onKeyDown={handleInputKeyDown}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button
                type="button"
                className="site-search__clear"
                aria-label={query ? "Obrišite pretragu" : undefined}
                aria-hidden={!query}
                data-visible={query ? "true" : undefined}
                disabled={!query}
                tabIndex={query ? undefined : -1}
                onClick={() => {
                  setQuery("")
                  inputRef.current?.focus()
                }}
              >
                <X className="size-4" />
              </button>
            </div>
          </form>

          <p id={statusId} className="site-search__status" aria-live="polite">
            {hasQuery ? resultCountLabel(results.length) : "Brzi izbornik"}
          </p>

          {loadState === "loading" && entries.length === 0 ? (
            <div className="site-search__state">
              <Loader2 className="size-4 animate-spin" />
              Učitavanje pretrage...
            </div>
          ) : null}

          {loadState === "error" ? (
            <div className="site-search__state site-search__state--error">
              <p>Pretraga se nije učitala.</p>
              <button type="button" onClick={loadEntries}>
                Pokušajte ponovno
              </button>
            </div>
          ) : null}

          {loadState !== "error" && entries.length > 0 ? (
            results.length > 0 ? (
              <ul className="site-search__results">
                {results.map((result, idx) => (
                  <li key={`${result.kind}-${result.href}`}>
                    <a
                      className="site-search__result"
                      data-highlighted={idx === activeIndex ? "true" : undefined}
                      href={result.href}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={closeSearch}
                    >
                      <span className="site-search__result-top">
                        <span className="site-search__result-title">
                          {result.title}
                        </span>
                        <span className="site-search__result-kind">
                          {result.kind}
                        </span>
                      </span>
                      <span className="site-search__result-description">
                        {result.description}
                      </span>
                      <span className="site-search__result-category">
                        {result.category}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="site-search__state">
                Nema rezultata za upisanu pretragu.
              </div>
            )
          ) : null}
        </div>
      </dialog>
    </div>
  )
}
