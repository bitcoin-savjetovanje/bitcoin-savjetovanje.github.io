import { useEffect, useRef } from "react"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
} from "lucide-react"

import {
  BITCOIN_MONEY_PATH,
  BUDGET_PATH,
  CONVERSATION_PATH,
  CUSTODY_SECURITY_PATH,
  DEBT_PATH,
  GIVING_PATH,
  NET_WORTH_PATH,
  PRACTICAL_BITCOIN_STANDARD_URL,
  SELF_CUSTODY_SERIES_PATH,
  TIME_VOLATILITY_PATH,
} from "@/content/site"

export type BookPartNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7

export type BookPartDefinition = {
  part: BookPartNumber
  roman: string
  shortTitle: string
  title: string
  href: string
}

export const BOOK_PARTS: readonly BookPartDefinition[] = [
  {
    part: 1,
    roman: "I",
    shortTitle: "I. Proračun",
    title: "Proračun",
    href: BUDGET_PATH,
  },
  {
    part: 2,
    roman: "II",
    shortTitle: "II. Dug",
    title: "Dug",
    href: DEBT_PATH,
  },
  {
    part: 3,
    roman: "III",
    shortTitle: "III. Davanje",
    title: "Davanje",
    href: GIVING_PATH,
  },
  {
    part: 4,
    roman: "IV",
    shortTitle: "IV. Primarni novac",
    title: "Primarni novac",
    href: BITCOIN_MONEY_PATH,
  },
  {
    part: 5,
    roman: "V",
    shortTitle: "V. Neto imovina",
    title: "Neto imovina",
    href: NET_WORTH_PATH,
  },
  {
    part: 6,
    roman: "VI",
    shortTitle: "VI. Vrijeme i volatilnost",
    title: "Vrijeme i volatilnost",
    href: TIME_VOLATILITY_PATH,
  },
  {
    part: 7,
    roman: "VII",
    shortTitle: "VII. Skrbništvo i sigurnost",
    title: "Skrbništvo i sigurnost",
    href: CUSTODY_SECURITY_PATH,
  },
] as const

type BookChapterNavProps = {
  currentPart: BookPartNumber
  variant?: "top" | "bottom"
}

export function BookChapterNav({
  currentPart,
  variant = "top",
}: BookChapterNavProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const currentIndex = BOOK_PARTS.findIndex((item) => item.part === currentPart)
  const current = BOOK_PARTS[currentIndex] ?? BOOK_PARTS[0]
  const previous = currentIndex > 0 ? BOOK_PARTS[currentIndex - 1] : null
  const next =
    currentIndex >= 0 && currentIndex < BOOK_PARTS.length - 1
      ? BOOK_PARTS[currentIndex + 1]
      : null

  useEffect(() => {
    if (variant !== "top") {
      return
    }
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth) {
      return
    }
    const activeLink = list.querySelector<HTMLElement>('[aria-current="page"]')
    if (!activeLink) {
      return
    }
    const targetLeft = Math.max(
      0,
      activeLink.offsetLeft - list.clientWidth / 2 + activeLink.offsetWidth / 2
    )
    list.scrollTo({ left: targetLeft, behavior: "auto" })
  }, [currentPart, variant])

  if (variant === "top") {
    return (
      <nav
        className="book-chapter-nav book-chapter-nav--top"
        aria-label="Sedam dijelova knjige Bitcoin kao novac"
      >
        <div className="book-chapter-nav__shell">
          <span className="book-chapter-nav__eyebrow">
            Knjiga · 7 dijelova
          </span>
          <ol ref={listRef} className="book-chapter-nav__list">
            {BOOK_PARTS.map((item) => {
              const isActive = item.part === currentPart

              return (
                <li key={item.part}>
                  <a
                    href={item.href}
                    className="book-chapter-nav__link"
                    aria-current={isActive ? "page" : undefined}
                    data-active={isActive ? "true" : undefined}
                    data-link={`book-nav-top-part-${item.part}`}
                  >
                    {item.shortTitle}
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
      </nav>
    )
  }

  return (
    <nav
      className="book-chapter-nav book-chapter-nav--bottom"
      aria-label="Navigacija kroz dijelove knjige Bitcoin kao novac"
    >
      <div className="book-chapter-nav__card">
        <div className="book-chapter-nav__header">
          <p className="book-chapter-nav__eyebrow">
            Slijed knjige Bitcoin kao novac
          </p>
          <span className="book-chapter-nav__progress">
            Dio {current.roman} od VII
          </span>
        </div>

        <div className="book-chapter-nav__grid">
          {previous ? (
            <a
              href={previous.href}
              className="book-chapter-nav__step book-chapter-nav__step--prev"
              data-link={`book-nav-bottom-prev-${previous.part}`}
            >
              <span className="book-chapter-nav__step-icon" aria-hidden="true">
                <ArrowLeft />
              </span>
              <span className="book-chapter-nav__step-copy">
                <span className="book-chapter-nav__step-kicker">
                  Prethodni dio
                </span>
                <strong>{previous.shortTitle}</strong>
              </span>
            </a>
          ) : (
            <a
              href={PRACTICAL_BITCOIN_STANDARD_URL}
              className="book-chapter-nav__step book-chapter-nav__step--guides"
              data-link="book-nav-bottom-all-guides"
            >
              <span className="book-chapter-nav__step-icon" aria-hidden="true">
                <BookOpen />
              </span>
              <span className="book-chapter-nav__step-copy">
                <span className="book-chapter-nav__step-kicker">
                  Cjelokupna biblioteka
                </span>
                <strong>Svi vodiči za knjigu Bitcoin kao novac</strong>
              </span>
            </a>
          )}

          {next ? (
            <a
              href={next.href}
              className="book-chapter-nav__step book-chapter-nav__step--next"
              data-link={`book-nav-bottom-next-${next.part}`}
            >
              <span className="book-chapter-nav__step-copy">
                <span className="book-chapter-nav__step-kicker">
                  Sljedeći dio
                </span>
                <strong>{next.shortTitle}</strong>
              </span>
              <span className="book-chapter-nav__step-icon" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>
          ) : (
            <div className="book-chapter-nav__finale">
              <div className="book-chapter-nav__finale-header">
                <span className="book-chapter-nav__step-kicker">
                  Sljedeći koraci nakon Dijela VII
                </span>
                <p>
                  Tehničku provedbu nastavite kroz serijal o samostalnoj pohrani
                  ili provjerite svoj sustav u razgovoru.
                </p>
              </div>
              <div className="book-chapter-nav__finale-actions">
                <a
                  href={SELF_CUSTODY_SERIES_PATH}
                  className="book-chapter-nav__finale-link"
                  data-link="book-nav-bottom-custody-series"
                >
                  <span>Serijal: Bitcoin Core samostalna pohrana</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={`${CONVERSATION_PATH}?tema=sigurnost`}
                  className="book-chapter-nav__finale-link"
                  data-link="book-nav-bottom-security-conversation"
                >
                  <CalendarDays aria-hidden="true" />
                  <span>Sigurnosni razgovor</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
