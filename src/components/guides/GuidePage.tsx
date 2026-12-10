import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ListChecks,
  ShieldAlert,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useState } from "react"

import { Bip110GuideArticle } from "@/components/guides/Bip110GuideArticle"
import { GuideCoverFigure } from "@/components/guides/GuideCoverFigure"
import { GuideHeadingLink } from "@/components/guides/GuideHeadingLink"
import { GuideLightboxProvider } from "@/components/guides/GuideLightbox"
import { GuideMidBreakCard } from "@/components/guides/GuideMidBreakCard"
import { GuideVisual } from "@/components/guides/GuideVisual"
import { GuideMetaBadges } from "@/components/guides/GuideMetaBadges"
import { GuideSectionVisual } from "@/components/guides/GuideSectionVisual"
import { GuideStickyCta } from "@/components/guides/GuideStickyCta"
import { GuideTableScrollArea } from "@/components/guides/GuideTableScrollArea"
import { GuideTocMobile, GuideTocSidebar } from "@/components/guides/GuideToc"
import { GuideVideoEmbed } from "@/components/guides/GuideVideoEmbed"
import { Button } from "@/components/ui/button"
import { BIP110_GUIDE_SLUG } from "@/content/bip110Guide"
import {
  getGuideMidBreak,
  getGuideTakeaways,
  resolveSectionIcon,
} from "@/content/guideEnhancements"
import { resolveGuideTheme } from "@/content/guideVisuals"
import {
  findGuide,
  guideHref,
  resolveAdjacentGuides,
  type Guide,
  type GuideCodeBlock,
  type GuideSection,
} from "@/content/guides"
import { CONVERSATION_PATH, SUPPORT_WORK_PATH } from "@/content/site"
import {
  estimateGuideReadingMinutes,
  slugifyHeading,
} from "@/utils/readingTime"
import { renderWithGlossary } from "@/utils/glossary"

function guideConversationHref(guide: Guide): string {
  switch (guide.category) {
    case "Sigurnost i obitelj":
      return `${CONVERSATION_PATH}?tema=sigurnost`
    case "Život bez duga":
      return `${CONVERSATION_PATH}?tema=dug`
    case "Poslovanje":
      return `${CONVERSATION_PATH}?tema=poslovno`
    case "Neto imovina":
      return `${CONVERSATION_PATH}?tema=imovina`
    case "Bitcoin kao novac":
      return `${CONVERSATION_PATH}?tema=bitcoin-kao-novac`
    case "Osobni proračun nulte osnove":
    case "Davanje":
    case "Vrijeme i volatilnost":
    default:
      return `${CONVERSATION_PATH}?tema=osobno`
  }
}

function linkSecurityProps(href: string) {
  if (/^https?:\/\//.test(href)) {
    return {
      target: "_blank",
      rel: "noopener noreferrer",
    }
  }

  return {}
}

function renderLinkAfter(after?: string) {
  if (!after) {
    return null
  }

  if (/^[.,;:!?)]/.test(after)) {
    return after
  }

  return ` ${after}`
}

function renderNonBreakingTerm(text: string, term: string) {
  const termIndex = text.indexOf(term)

  if (termIndex === -1) {
    return text
  }

  return (
    <>
      {text.slice(0, termIndex)}
      <span className="guide-title__nowrap">{term}</span>
      {text.slice(termIndex + term.length)}
    </>
  )
}

function isStandaloneFormula(text: string) {
  return (
    text.includes("=") &&
    /^[\d\s.,()/×÷^+−\-≈=%A-Z]+$/.test(text.trim()) &&
    text.length <= 90
  )
}

function renderGuideParagraph(paragraph: string, index: number) {
  return (
    <p
      key={`${index}-${paragraph.slice(0, 24)}`}
      className={isStandaloneFormula(paragraph) ? "guide-formula-line" : undefined}
    >
      {renderWithGlossary(paragraph)}
    </p>
  )
}

function guideListItemClass(item: string) {
  return isStandaloneFormula(item)
    ? "guide-formula-list-item"
    : "list-disc pl-1"
}

function GuidePictogram({
  icon: Icon,
  className,
}: {
  icon: LucideIcon
  className?: string
}) {
  return (
    <span className={`guide-pictogram ${className ?? ""}`} aria-hidden="true">
      <Icon className="size-4" strokeWidth={2.25} />
    </span>
  )
}

function GuideSecurityAlert({ guide }: { guide: Guide }) {
  if (!guide.securityAlert || !guide.securityReviewDate) {
    return null
  }

  const alertHeadingId = `${guide.slug}-security-alert-heading`

  return (
    <aside className="guide-security-alert" aria-labelledby={alertHeadingId}>
      <div className="guide-security-alert__header">
        <GuidePictogram
          icon={ShieldAlert}
          className="guide-security-alert__icon"
        />
        <div>
          <p className="guide-security-alert__date">
            Ažurirano {guide.securityReviewDate}
          </p>
          <h2 id={alertHeadingId}>{guide.securityAlert.title}</h2>
        </div>
      </div>
      <div className="guide-security-alert__content">
        {guide.securityAlert.body.map((paragraph, idx) => (
          <p key={`sa-body-${idx}`}>{renderWithGlossary(paragraph)}</p>
        ))}
        <ul>
          {guide.securityAlert.items.map((item, idx) => (
            <li key={`sa-item-${idx}`}>{renderWithGlossary(item)}</li>
          ))}
        </ul>
        {guide.securityAlert.afterItems?.map((paragraph, idx) => (
          <p key={`sa-after-${idx}`}>{renderWithGlossary(paragraph)}</p>
        ))}
        <p className="guide-security-alert__emphasis">
          {renderWithGlossary(guide.securityAlert.emphasis)}
        </p>
        <a
          href={guide.securityAlert.link.href}
          {...linkSecurityProps(guide.securityAlert.link.href)}
        >
          {guide.securityAlert.link.label}
        </a>
      </div>
    </aside>
  )
}

function GuideCodeBlockCard({ block }: { block: GuideCodeBlock }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      return
    }

    try {
      await navigator.clipboard.writeText(block.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="guide-code-block">
      <div className="guide-code-block__header">
        <div className="guide-code-block__meta">
          {block.title ? (
            <span className="guide-code-block__title">{block.title}</span>
          ) : null}
          {block.language ? (
            <span className="guide-code-block__lang">{block.language}</span>
          ) : null}
        </div>
        <button
          type="button"
          className="guide-code-block__copy"
          onClick={handleCopy}
          aria-label={`Kopirajte: ${block.title ?? "naredba"}`}
        >
          {copied ? (
            <>
              <Check className="size-3.5" aria-hidden="true" />
              <span>Kopirano</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>Kopirajte</span>
            </>
          )}
        </button>
      </div>
      {block.warning ? (
        <p className="guide-code-block__warning">{block.warning}</p>
      ) : null}
      <pre className="guide-code-block__pre">
        <code>{block.code}</code>
      </pre>
    </div>
  )
}

function GuideCodeBlocks({ blocks }: { blocks?: GuideCodeBlock[] }) {
  if (!blocks?.length) {
    return null
  }

  return (
    <div className="guide-code-block-list">
      {blocks.map((block, index) => (
        <GuideCodeBlockCard
          key={`${block.title ?? "code"}-${index}`}
          block={block}
        />
      ))}
    </div>
  )
}

function GuideSeriesBanner({ guide }: { guide: Guide }) {
  if (!guide.series) {
    return null
  }

  const { phaseTitle, part, totalParts, hubHref } = guide.series

  return (
    <aside
      className="guide-series-banner"
      aria-label="Navigacija serijala Bitcoin Core samostalna pohrana"
    >
      <div className="guide-series-banner__meta">
        <span className="guide-series-banner__eyebrow">
          <Compass className="size-3.5" aria-hidden="true" />
          Serijal · Bitcoin Core samostalna pohrana
        </span>
        <p className="guide-series-banner__title">
          {phaseTitle} · Dio {String(part).padStart(2, "0")} od{" "}
          {String(totalParts).padStart(2, "0")}
        </p>
      </div>
      <a
        href={hubHref}
        className="guide-series-banner__link"
        data-link="guide-series-hub"
      >
        Mapa cijelog serijala
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </aside>
  )
}

function GuideSectionVisualSlot({
  section,
}: {
  section: GuideSection
}) {
  if (!section.visual) {
    return null
  }

  return <GuideSectionVisual visual={section.visual} />
}

export function GuidePage({ guide }: { guide: Guide }) {
  const [readingProgress, setReadingProgress] = useState(0)
  const [readingModeSlug, setReadingModeSlug] = useState<string | null>(null)
  const readingMode = readingModeSlug === guide.slug
  const guideTheme = resolveGuideTheme(guide)
  const takeaways = getGuideTakeaways(guide)
  const guideHasSectionVisual = guide.sections.some((item) => item.visual)
  const midBreak = !guideHasSectionVisual ? getGuideMidBreak(guide) : undefined
  const midBreakSectionIndex =
    guide.sections.length >= 2 ? Math.min(1, guide.sections.length - 1) : -1
  const relatedGuides = guide.relatedSlugs
    .map((slug) => findGuide(slug))
    .filter((item): item is Guide => Boolean(item))
  const sectionLinks = [
    ...guide.sections
      .filter((section) => !section.hideFromToc)
      .map((section) => ({
        heading: section.heading,
        id: slugifyHeading(section.heading),
      })),
    ...(guide.tocExtraLinks ?? []),
  ]
  const { previousGuide, nextGuide } = resolveAdjacentGuides(guide)

  useEffect(() => {
    if (readingMode) {
      document.documentElement.dataset.readingMode = "focus"
    } else {
      delete document.documentElement.dataset.readingMode
    }

    return () => {
      delete document.documentElement.dataset.readingMode
    }
  }, [readingMode])

  useEffect(() => {
    function isEditableElement(target: EventTarget | null): boolean {
      if (!(target instanceof HTMLElement)) {
        return false
      }

      if (target.isContentEditable) {
        return true
      }

      const tag = target.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return true
      }

      return Boolean(
        target.closest('[contenteditable="true"], [contenteditable=""]')
      )
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (
        document.querySelector(
          'dialog[open], [role="dialog"][aria-modal="true"]'
        )
      ) {
        return
      }

      if (
        isEditableElement(event.target) ||
        isEditableElement(document.activeElement)
      ) {
        return
      }

      if (event.key === "Escape") {
        setReadingModeSlug(null)
        return
      }

      if (
        (event.key === "f" || event.key === "F") &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.shiftKey &&
        !event.repeat
      ) {
        event.preventDefault()
        setReadingModeSlug((prev) =>
          prev === guide.slug ? null : guide.slug
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [guide.slug])

  useEffect(() => {
    function updateProgress() {
      const article = document.querySelector<HTMLElement>(
        "[data-guide-article]"
      )

      if (!article) {
        setReadingProgress(0)
        return
      }

      const start = article.offsetTop
      const end = start + article.offsetHeight - window.innerHeight
      const distance = Math.max(end - start, 1)
      const current = Math.min(Math.max(window.scrollY - start, 0), distance)

      setReadingProgress(Math.round((current / distance) * 100))
    }

    window.addEventListener("scroll", updateProgress, { passive: true })
    window.addEventListener("resize", updateProgress)
    updateProgress()

    return () => {
      window.removeEventListener("scroll", updateProgress)
      window.removeEventListener("resize", updateProgress)
    }
  }, [])

  return (
    <GuideLightboxProvider>
      <article
        className="guide-editorial-page"
        data-guide-article
        data-guide-slug={guide.slug}
        data-guide-theme={guideTheme}
      >
      <div className="reading-progress" aria-hidden="true">
        <span style={{ width: `${readingProgress}%` }} />
      </div>
      <header className="guide-hero hero-section editorial-section">
        <div className="hero-shell guide-hero__shell">
          <div className="hero-copy guide-hero__copy">
            <p className="hero-eyebrow">{guide.eyebrow ?? guide.category}</p>
            <h1
              className={`hero-title ${guide.title.length >= 70 ? "hero-title--long" : ""}`}
            >
              {guide.slug === BIP110_GUIDE_SLUG
                ? renderNonBreakingTerm(guide.title, "BIP-110")
                : guide.title}
            </h1>
            <div className="guide-hero__meta-row">
              <p className="guide-hero__reading-time">
                Vrijeme čitanja: {estimateGuideReadingMinutes(guide)} min
              </p>
              <button
                type="button"
                className="guide-focus-toggle"
                aria-pressed={readingMode}
                onClick={() =>
                  setReadingModeSlug((prev) =>
                    prev === guide.slug ? null : guide.slug
                  )
                }
              >
                <BookOpen className="size-3.5" aria-hidden="true" />
                <span>
                  {readingMode
                    ? "Izađite iz načina čitanja (F)"
                    : "Način čitanja (F)"}
                </span>
              </button>
            </div>
            <GuideMetaBadges guide={guide} />
            <p className="hero-subtitle guide-hero__excerpt">{guide.excerpt}</p>
            {guide.heroPrimaryCta || guide.heroSecondaryCta ? (
              <div className="guide-hero__actions">
                {guide.heroPrimaryCta ? (
                  <Button
                    asChild
                    size="lg"
                    className="cta-primary home-primary-button"
                  >
                    <a
                      href={guide.heroPrimaryCta.href}
                      className="justify-center text-center"
                      data-cta={guide.heroPrimaryCta.dataCta}
                    >
                      <CalendarDays className="size-4" />
                      {guide.heroPrimaryCta.label}
                    </a>
                  </Button>
                ) : null}
                {guide.heroSecondaryCta ? (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="guide-hero__secondary-button"
                  >
                    <a
                      href={guide.heroSecondaryCta.href}
                      className="justify-center text-center"
                      data-cta={guide.heroSecondaryCta.dataCta}
                    >
                      {guide.heroSecondaryCta.label}
                    </a>
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
          <GuideCoverFigure guide={guide} className="hero-image-frame" />
        </div>
      </header>
      <div className="guide-content-shell">
        <nav aria-label="Breadcrumb" className="guide-breadcrumb">
          <ol>
            <li>
              <a href="/">Početna</a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/vodici/">Vodiči</a>
            </li>
            <li aria-hidden="true" className="guide-breadcrumb__optional">
              /
            </li>
            <li aria-current="page" className="guide-breadcrumb__optional">
              {guide.title}
            </li>
          </ol>
        </nav>
        <a href="/vodici/" className="guide-back-link">
          Natrag na vodiče
        </a>
        <GuideSeriesBanner guide={guide} />
        {guide.statusNotes?.length ? (
          <section className="guide-status-note">
            {guide.statusNotes.map((note, idx) => (
              <p key={`status-${idx}`}>{renderWithGlossary(note)}</p>
            ))}
          </section>
        ) : null}
        {guide.freshness === "često se mijenja" ? (
          <section className="guide-info-note">
            <p>
              Napomena: ovaj vodič govori o temi čiji se detalji mogu mijenjati.
              Prije odluke provjerite aktualne uvjete i izvore.
            </p>
          </section>
        ) : null}
        {guide.safetyNote ? (
          <section className="guide-safety-note">
            <p>{guide.safetyNote}</p>
          </section>
        ) : null}
        {guide.video ? <GuideVideoEmbed video={guide.video} /> : null}
        {guide.visual ? <GuideVisual visual={guide.visual} /> : null}
        {guide.intro ? (
          <section className="guide-content-section guide-intro-section">
            <div>
              {guide.intro.map((paragraph, idx) => (
                <p key={`intro-${idx}`}>{renderWithGlossary(paragraph)}</p>
              ))}
            </div>
          </section>
        ) : null}
        {guide.introVisual ? (
          <GuideSectionVisual visual={guide.introVisual} />
        ) : null}
        {takeaways.length > 0 ? (
          <section
            className="guide-takeaways"
            aria-labelledby="guide-summary-heading"
          >
            <div className="guide-takeaways__header">
              <span className="guide-takeaways__pill">
                <Sparkles className="size-3.5" aria-hidden="true" />
                U 60 sekundi
              </span>
              <h2 id="guide-summary-heading" className="sr-only">
                {guide.summary?.title ?? "U 60 sekundi"}
              </h2>
            </div>
            <div className="guide-takeaways__grid">
              {takeaways.map(({ eyebrow, text, icon: CardIcon }, idx) => (
                <article
                  key={`takeaway-${idx}`}
                  className="guide-takeaways__card"
                >
                  <div className="guide-takeaways__card-top">
                    <span className="guide-takeaways__icon" aria-hidden="true">
                      <CardIcon className="size-4" strokeWidth={2.1} />
                    </span>
                    <p className="guide-takeaways__eyebrow">{eyebrow}</p>
                  </div>
                  <p className="guide-takeaways__text">
                    {renderWithGlossary(text)}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}
        <GuideSecurityAlert guide={guide} />
        <GuideTocMobile sections={sectionLinks} />
        <div id="guide-toc-heading" className="guide-layout">
          <div className="min-w-0">
            <div className="guide-sections-stack space-y-12">
              {guide.slug === BIP110_GUIDE_SLUG ? (
                <Bip110GuideArticle />
              ) : (
                guide.sections.map((section, sectionIndex) => {
                  const sectionId = slugifyHeading(section.heading)
                  const SectionIcon = resolveSectionIcon(
                    section.heading,
                    guide.category,
                    sectionIndex
                  )

                  return (
                    <section
                      key={`${sectionId}-${sectionIndex}`}
                      id={sectionId}
                      className="guide-content-section scroll-mt-24"
                    >
                        <h2 className="guide-heading-with-icon guide-heading-with-anchor">
                          <span className="guide-heading-with-anchor__main">
                            <GuidePictogram icon={SectionIcon} />
                            <span>{section.heading}</span>
                          </span>
                          <GuideHeadingLink
                            id={sectionId}
                            heading={section.heading}
                          />
                        </h2>
                        <div>
                          {section.visualPosition === "top" ? (
                            <GuideSectionVisualSlot section={section} />
                          ) : null}
                          {section.showSecurityReviewDate &&
                          guide.securityReviewDate ? (
                            <p className="guide-security-review-date">
                              Posljednja sigurnosna provjera preporuka:{" "}
                              {guide.securityReviewDate}
                            </p>
                          ) : null}
                          {section.body.map(renderGuideParagraph)}
                          {section.callout && !section.calloutAfterItems ? (
                            <blockquote className="guide-callout">
                              {section.calloutTitle ? (
                                <strong className="guide-callout__title">
                                  <GuidePictogram
                                    icon={CheckCircle2}
                                    className="guide-pictogram--inline"
                                  />
                                  <span>{section.calloutTitle}</span>
                                </strong>
                              ) : null}
                              <p>{renderWithGlossary(section.callout)}</p>
                            </blockquote>
                          ) : null}
                          {section.dataCards ? (
                            <div className="guide-data-grid">
                              {section.dataCards.map((item, idx) => (
                                <article
                                  className="guide-data-card"
                                  key={`${item.value}-${idx}`}
                                >
                                  <strong>{item.value}</strong>
                                  <span>{renderWithGlossary(item.label)}</span>
                                </article>
                              ))}
                            </div>
                          ) : null}
                          {section.table ? (
                            <GuideTableScrollArea>
                              <table className="guide-table">
                                <thead>
                                  <tr>
                                    {section.table.columns.map((column, idx) => (
                                      <th key={`${column}-${idx}`} scope="col">
                                        {column}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {section.table.rows.map((row, rowIndex) => (
                                    <tr key={`row-${rowIndex}`}>
                                      {row.map((cell, cellIndex) => (
                                        <td key={`${rowIndex}-${cellIndex}`}>
                                          {renderWithGlossary(cell)}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </GuideTableScrollArea>
                          ) : null}
                          {section.cards ? (
                            <div className="guide-card-grid">
                              {section.cards.map((card, idx) => (
                                <article
                                  className="guide-section-card"
                                  key={`${card.title}-${idx}`}
                                >
                                  <h3>{card.title}</h3>
                                  {card.text ? (
                                    <p>{renderWithGlossary(card.text)}</p>
                                  ) : null}
                                </article>
                              ))}
                            </div>
                          ) : null}
                          {section.items ? (
                            <ul className="grid gap-2 pl-5">
                              {section.items.map((item, idx) => (
                                <li
                                  key={`item-${idx}`}
                                  className={guideListItemClass(item)}
                                >
                                  {renderWithGlossary(item)}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {section.orderedItems ? (
                            <ol className="guide-ordered-steps">
                              {section.orderedItems.map((item, idx) => (
                                <li key={`ordered-${idx}`}>
                                  {renderWithGlossary(item)}
                                </li>
                              ))}
                            </ol>
                          ) : null}
                          <GuideCodeBlocks blocks={section.codeBlocks} />
                          {section.callout && section.calloutAfterItems ? (
                            <blockquote className="guide-callout">
                              {section.calloutTitle ? (
                                <strong className="guide-callout__title">
                                  <GuidePictogram
                                    icon={CheckCircle2}
                                    className="guide-pictogram--inline"
                                  />
                                  <span>{section.calloutTitle}</span>
                                </strong>
                              ) : null}
                              <p>{renderWithGlossary(section.callout)}</p>
                            </blockquote>
                          ) : null}
                          {section.link ? (
                            <p>
                              {section.link.before}{" "}
                              <a
                                href={section.link.href}
                                className="font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary"
                                {...linkSecurityProps(section.link.href)}
                              >
                                {section.link.label}
                              </a>
                              {renderLinkAfter(section.link.after)}
                            </p>
                          ) : null}
                          {section.links ? (
                            <ul className="guide-source-list">
                              {section.links.map((item, idx) => (
                                <li key={`${item.href}-${idx}`}>
                                  <a
                                    href={item.href}
                                    {...linkSecurityProps(item.href)}
                                  >
                                    {item.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {section.subsections ? (
                            <div className="guide-subsection-list">
                              {section.subsections.map((subsection, subIdx) => (
                                <section
                                  key={`${subsection.heading}-${subIdx}`}
                                  className="guide-subsection"
                                >
                                  <h3>{subsection.heading}</h3>
                                  {subsection.body.map(renderGuideParagraph)}
                                  {subsection.callout ? (
                                    <blockquote className="guide-callout">
                                      {subsection.calloutTitle ? (
                                        <strong className="guide-callout__title">
                                          <GuidePictogram
                                            icon={CheckCircle2}
                                            className="guide-pictogram--inline"
                                          />
                                          <span>{subsection.calloutTitle}</span>
                                        </strong>
                                      ) : null}
                                      <p>
                                        {renderWithGlossary(subsection.callout)}
                                      </p>
                                    </blockquote>
                                  ) : null}
                                  {subsection.table ? (
                                    <GuideTableScrollArea>
                                      <table className="guide-table">
                                        <thead>
                                          <tr>
                                            {subsection.table.columns.map(
                                              (column, idx) => (
                                                <th
                                                  key={`${column}-${idx}`}
                                                  scope="col"
                                                >
                                                  {column}
                                                </th>
                                              )
                                            )}
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {subsection.table.rows.map(
                                            (row, rowIndex) => (
                                              <tr key={`subrow-${rowIndex}`}>
                                                {row.map((cell, cellIndex) => (
                                                  <td
                                                    key={`${rowIndex}-${cellIndex}`}
                                                  >
                                                    {renderWithGlossary(cell)}
                                                  </td>
                                                ))}
                                              </tr>
                                            )
                                          )}
                                        </tbody>
                                      </table>
                                    </GuideTableScrollArea>
                                  ) : null}
                                  {subsection.cards ? (
                                    <div className="guide-card-grid">
                                      {subsection.cards.map((card, idx) => (
                                        <article
                                          className="guide-section-card"
                                          key={`${card.title}-${idx}`}
                                        >
                                          <h4>{card.title}</h4>
                                          {card.text ? (
                                            <p>
                                              {renderWithGlossary(card.text)}
                                            </p>
                                          ) : null}
                                        </article>
                                      ))}
                                    </div>
                                  ) : null}
                                  {subsection.items ? (
                                    <ul className="grid gap-2 pl-5">
                                      {subsection.items.map((item, idx) => (
                                        <li
                                          key={`subitem-${idx}`}
                                          className={guideListItemClass(item)}
                                        >
                                          {renderWithGlossary(item)}
                                        </li>
                                      ))}
                                    </ul>
                                  ) : null}
                                  {subsection.orderedItems ? (
                                    <ol className="guide-ordered-steps">
                                      {subsection.orderedItems.map(
                                        (item, idx) => (
                                          <li key={`subordered-${idx}`}>
                                            {renderWithGlossary(item)}
                                          </li>
                                        )
                                      )}
                                    </ol>
                                  ) : null}
                                  <GuideCodeBlocks
                                    blocks={subsection.codeBlocks}
                                  />
                                  {subsection.link ? (
                                    <p>
                                      {subsection.link.before}{" "}
                                      <a
                                        href={subsection.link.href}
                                        className="font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary"
                                        {...linkSecurityProps(
                                          subsection.link.href
                                        )}
                                      >
                                        {subsection.link.label}
                                      </a>
                                      {renderLinkAfter(subsection.link.after)}
                                    </p>
                                  ) : null}
                                  {subsection.links ? (
                                    <ul className="guide-source-list">
                                      {subsection.links.map((item, idx) => (
                                        <li key={`${item.href}-${idx}`}>
                                          <a
                                            href={item.href}
                                            {...linkSecurityProps(item.href)}
                                          >
                                            {item.label}
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  ) : null}
                                </section>
                              ))}
                            </div>
                          ) : null}
                          {section.visualPosition !== "top" ? (
                            <GuideSectionVisualSlot section={section} />
                          ) : null}
                          {midBreak && sectionIndex === midBreakSectionIndex ? (
                            <GuideMidBreakCard midBreak={midBreak} />
                          ) : null}
                        </div>
                      </section>
                  )
                })
              )}
            </div>
            <hr className="guide-divider" />
            {guide.checklist ? (
              <section
                id="provjera-prije-nastavka"
                className="guide-checklist-card scroll-mt-24"
                aria-labelledby="guide-checklist-heading"
              >
                <h2 id="guide-checklist-heading" className="guide-heading-with-icon">
                  <GuidePictogram icon={ListChecks} />
                  <span>{guide.checklist.title}</span>
                </h2>
                {guide.checklist.intro ? (
                  <p className="guide-checklist-card__intro">
                    {renderWithGlossary(guide.checklist.intro)}
                  </p>
                ) : null}
                <ul className="guide-checklist-card__items">
                  {guide.checklist.items.map((item, idx) => (
                    <li key={`chk-${idx}`}>
                      <Check className="size-4 shrink-0" aria-hidden="true" />
                      <span>{renderWithGlossary(item)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {guide.practicalQuestion ? (
              <section id="prakticno-pitanje" className="guide-question-card">
                <h2>Praktično pitanje</h2>
                <p>{guide.practicalQuestion}</p>
              </section>
            ) : null}
            {previousGuide || nextGuide ? (
              <nav
                className="guide-sequence-nav"
                aria-label="Prethodni i sljedeći vodič"
              >
                {previousGuide ? (
                  <section className="guide-next-card guide-previous-card">
                    <p>
                      {guide.series
                        ? "Prethodni dio serijala"
                        : "Prethodni vodič u redoslijedu"}
                    </p>
                    <h2>
                      <ArrowLeft
                        className="mt-1 size-5 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <a
                        href={guideHref(previousGuide.slug)}
                        data-link="previous-guide"
                      >
                        {previousGuide.title}
                      </a>
                    </h2>
                    <p>{previousGuide.excerpt}</p>
                  </section>
                ) : null}
                {nextGuide ? (
                  <section className="guide-next-card">
                    <p>
                      {guide.series
                        ? "Sljedeći dio serijala"
                        : "Sljedeći vodič u redoslijedu"}
                    </p>
                    <h2>
                      <a
                        href={guideHref(nextGuide.slug)}
                        data-link="next-guide"
                      >
                        {nextGuide.title}
                      </a>
                      <ArrowRight
                        className="mt-1 size-5 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </h2>
                    <p>{nextGuide.excerpt}</p>
                  </section>
                ) : null}
              </nav>
            ) : null}
            <GuideSeriesBanner guide={guide} />
            {relatedGuides.length > 0 ? (
              <section className="guide-related-section">
                <h2>Povezani vodiči</h2>
                <p>
                  Ako želite nastaviti istim smjerom, krenite od ovih tekstova.
                </p>
                <ul>
                  {relatedGuides.map((relatedGuide) => (
                    <li key={relatedGuide.slug}>
                      <article className="guide-related-card">
                        <h3>
                          <a
                            href={guideHref(relatedGuide.slug)}
                            data-link="related-guide"
                          >
                            {relatedGuide.title}
                          </a>
                        </h3>
                        <p>{relatedGuide.excerpt}</p>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {guide.faq?.length ? (
              <section id="faq" className="guide-faq-section scroll-mt-24">
                <h2>FAQ</h2>
                <div className="guide-faq-list">
                  {guide.faq.map((item, idx) => (
                    <details className="guide-faq-item" key={`faq-${idx}`}>
                      <summary>{item.question}</summary>
                      <p>{renderWithGlossary(item.answer)}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
            {guide.disclaimer ? (
              <section className="guide-disclaimer-note">
                <p>{renderWithGlossary(guide.disclaimer)}</p>
              </section>
            ) : null}
            {guide.extraCta ? (
              <div
                id={guide.extraCta.id}
                className="guide-extra-cta-card scroll-mt-24"
              >
                <h2>{guide.extraCta.title}</h2>
                <p>{guide.extraCta.text}</p>
                {guide.extraCta.items ? (
                  <ul>
                    {guide.extraCta.items.map((item, idx) => (
                      <li key={`extra-${idx}`}>{renderWithGlossary(item)}</li>
                    ))}
                  </ul>
                ) : null}
                {guide.extraCta.finalText ? (
                  <p>{renderWithGlossary(guide.extraCta.finalText)}</p>
                ) : null}
                <a href={guide.extraCta.href} data-cta={guide.extraCta.dataCta}>
                  {guide.extraCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            ) : null}
            {guide.hideDefaultFinalCta ? null : (
              <div
                className="guide-final-cta-card"
                data-v4v-bottom-sentinel="true"
              >
                <h2>
                  {guide.finalCtaTitle ??
                    "Želite ovo primijeniti na svoju situaciju?"}
                </h2>
                <p>
                  {guide.finalCtaPromptStandalone && guide.finalCtaPrompt
                    ? guide.finalCtaPrompt
                    : `${guide.finalCtaPrompt ? `${guide.finalCtaPrompt} ` : ""}Vodič objašnjava okvir. Individualni razgovor pomaže ga primijeniti na vašu situaciju.`}
                </p>
                {guide.finalCtaNote ? (
                  <p className="guide-final-cta-card__note">
                    {guide.finalCtaNote}
                  </p>
                ) : null}
                <p className="guide-final-cta-card__support-copy">
                  Ako vam je ovaj vodič već pružio vrijednost, možete podržati
                  nastanak novih otvorenih materijala.
                </p>
                <div className="guide-final-cta-card__actions">
                  <Button
                    asChild
                    className="cta-primary w-full rounded-full sm:w-auto"
                  >
                    <a
                      href={guideConversationHref(guide)}
                      className="justify-center text-center"
                      data-cta="guide-final-intro-call"
                    >
                      <CalendarDays className="size-4" />
                      Rezervirajte razgovor
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="guide-final-cta-card__secondary w-full rounded-full sm:w-auto"
                  >
                    <a
                      href={SUPPORT_WORK_PATH}
                      className="justify-center text-center"
                      data-cta="guide-final-support-work"
                    >
                      Podržite rad
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </div>
          <div className="guide-sidebar">
            <GuideTocSidebar sections={sectionLinks} />
            <GuideStickyCta
              readingProgress={readingProgress}
              conversationHref={guideConversationHref(guide)}
            />
          </div>
        </div>
      </div>
      {readingMode ? (
        <button
          type="button"
          className="guide-focus-exit"
          onClick={() => setReadingModeSlug(null)}
          aria-label="Izađite iz načina čitanja"
        >
          <X className="size-3.5" aria-hidden="true" />
          <span>Izađite iz načina čitanja (F)</span>
        </button>
      ) : null}
      </article>
    </GuideLightboxProvider>
  )
}
