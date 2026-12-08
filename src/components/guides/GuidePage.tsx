import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileText,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useState } from "react"

import { Bip110GuideArticle } from "@/components/guides/Bip110GuideArticle"
import { GuideCoverFigure } from "@/components/guides/GuideCoverFigure"
import { GuideVisual } from "@/components/guides/GuideVisual"
import { GuideMetaBadges } from "@/components/guides/GuideMetaBadges"
import { GuideSectionVisual } from "@/components/guides/GuideSectionVisual"
import { GuideStickyCta } from "@/components/guides/GuideStickyCta"
import { GuideTableScrollArea } from "@/components/guides/GuideTableScrollArea"
import { GuideVideoEmbed } from "@/components/guides/GuideVideoEmbed"
import { Button } from "@/components/ui/button"
import { BIP110_GUIDE_SLUG } from "@/content/bip110Guide"
import { resolveGuideCover, resolveGuideTheme } from "@/content/guideVisuals"
import {
  findGuide,
  guideHref,
  guides,
  type Guide,
  type GuideCodeBlock,
  type GuideSection,
  type GuideSectionVisual as GuideSectionVisualContent,
} from "@/content/guides"
import { CONVERSATION_PATH, SUPPORT_WORK_PATH } from "@/content/site"
import {
  estimateGuideReadingMinutes,
  slugifyHeading,
} from "@/utils/readingTime"
import { renderWithGlossary } from "@/utils/glossary"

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

function isStandaloneKeySentence(text: string) {
  const trimmed = text.trim()

  if (isStandaloneFormula(trimmed) || trimmed.length > 145) {
    return false
  }

  return (
    /[.!?]$/.test(trimmed) &&
    /\b(Bitcoin|Dug|Davanje|Cilj|Pravilo|Najvažnije|Dobar|Loše|Stvarni|Ne\s|Nije|Zato|Ako)\b/i.test(
      trimmed
    )
  )
}

function renderGuideParagraph(paragraph: string) {
  return (
    <p
      key={paragraph}
      className={[
        isStandaloneFormula(paragraph) ? "guide-formula-line" : null,
        isStandaloneKeySentence(paragraph) ? "guide-key-sentence" : null,
      ]
        .filter(Boolean)
        .join(" ")}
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

const guideSectionIcons: LucideIcon[] = [
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Users,
  ListChecks,
  FileText,
]

const categorySummaryIntro: Record<Guide["category"], string> = {
  "Osobni proračun nulte osnove":
    "Prvo se vidi što novac mora napraviti prije Bitcoin odluke.",
  "Život bez duga":
    "Prvo se vidi kako dug mijenja mir, vrijeme i sposobnost čekanja.",
  Davanje: "Prvo se vidi kada davanje dolazi iz reda, a kada iz pritiska.",
  "Bitcoin kao novac":
    "Prvo se razdvaja Bitcoin kao novac od špekulacije, kapitala i navike.",
  "Neto imovina":
    "Prvo se razdvaja novac, potrošnja, kapital i stvarna uloga Bitcoina.",
  "Vrijeme i volatilnost":
    "Prvo se razdvaja tržišni signal od osobnih pravila odlučivanja.",
  "Sigurnost i obitelj":
    "Prvo se razdvaja kontrola, oporavak i ono što obitelj stvarno može provesti.",
  Poslovanje:
    "Prvo se razdvaja likvidnost, evidencija, odgovornost i sigurnost.",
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
        {guide.securityAlert.body.map((paragraph) => (
          <p key={paragraph}>{renderWithGlossary(paragraph)}</p>
        ))}
        <ul>
          {guide.securityAlert.items.map((item) => (
            <li key={item}>{renderWithGlossary(item)}</li>
          ))}
        </ul>
        {guide.securityAlert.afterItems?.map((paragraph) => (
          <p key={paragraph}>{renderWithGlossary(paragraph)}</p>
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

function buildGuideSummary(guide: Guide) {
  if (guide.summary || guide.sections.length === 0) {
    return guide.summary
  }

  return {
    title: "Brza orijentacija",
    items: [
      categorySummaryIntro[guide.category],
      guide.practicalQuestion
        ? `Praktično pitanje: ${guide.practicalQuestion}`
        : `Tema vodiča: ${guide.category}.`,
      "Okvir prvo razdvaja uloge, rizike i sljedeći razuman korak.",
    ],
  }
}

function resolveInlineSectionVisual(
  guide: Guide,
  section: GuideSection,
  sectionIndex: number
): GuideSectionVisualContent | undefined {
  if (section.visual) {
    return section.visual
  }

  const guideHasSectionVisual = guide.sections.some((item) => item.visual)

  const visualSectionIndex = Math.min(1, guide.sections.length - 1)

  if (guideHasSectionVisual || sectionIndex !== visualSectionIndex) {
    return undefined
  }

  const cover = resolveGuideCover(guide)

  return {
    type: "image-card",
    variant: "full-width",
    title: section.heading,
    caption:
      cover.caption ??
      "Vizualna pauza koja povezuje temu vodiča s konkretnim čitateljskim okvirom.",
    src: cover.webpSrc ?? cover.src,
    alt: cover.alt,
  }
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
          aria-label={`Kopiraj: ${block.title ?? "naredba"}`}
        >
          {copied ? (
            <>
              <Check className="size-3.5" aria-hidden="true" />
              <span>Kopirano</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>Kopiraj</span>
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
  guide,
  section,
  sectionIndex,
}: {
  guide: Guide
  section: GuideSection
  sectionIndex: number
}) {
  const visual = resolveInlineSectionVisual(guide, section, sectionIndex)

  if (!visual) {
    return null
  }

  return <GuideSectionVisual visual={visual} />
}

export function GuidePage({ guide }: { guide: Guide }) {
  const [readingProgress, setReadingProgress] = useState(0)
  const guideTheme = resolveGuideTheme(guide)
  const guideSummary = buildGuideSummary(guide)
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
  const currentGuideIndex = guides.findIndex((item) => item.slug === guide.slug)
  const previousGuide = guide.series
    ? guide.series.prevSlug
      ? findGuide(guide.series.prevSlug)
      : undefined
    : currentGuideIndex > 0
      ? guides[currentGuideIndex - 1]
      : undefined
  const nextGuide = guide.series
    ? guide.series.nextSlug
      ? findGuide(guide.series.nextSlug)
      : undefined
    : currentGuideIndex >= 0 && currentGuideIndex < guides.length - 1
      ? guides[currentGuideIndex + 1]
      : undefined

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
            <p className="guide-hero__reading-time">
              Vrijeme čitanja: {estimateGuideReadingMinutes(guide)} min
            </p>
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
            {guide.statusNotes.map((note) => (
              <p key={note}>{renderWithGlossary(note)}</p>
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
              {guide.intro.map((paragraph) => (
                <p key={paragraph}>{renderWithGlossary(paragraph)}</p>
              ))}
            </div>
          </section>
        ) : null}
        {guide.introVisual ? (
          <GuideSectionVisual visual={guide.introVisual} />
        ) : null}
        {guideSummary ? (
          <section
            className="guide-summary-callout"
            aria-labelledby="guide-summary-heading"
          >
            <h2 id="guide-summary-heading" className="guide-heading-with-icon">
              <GuidePictogram icon={CheckCircle2} />
              <span>{guideSummary.title}</span>
            </h2>
            <ul>
              {guideSummary.items.map((item) => (
                <li key={item}>{renderWithGlossary(item)}</li>
              ))}
            </ul>
          </section>
        ) : null}
        <GuideSecurityAlert guide={guide} />
        {sectionLinks.length > 0 ? (
          <nav aria-labelledby="guide-toc-heading" className="guide-toc-card">
            <h2 id="guide-toc-heading" className="guide-heading-with-icon">
              <GuidePictogram icon={ListChecks} />
              <span>U ovom vodiču</span>
            </h2>
            <ol>
              {sectionLinks.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className="guide-layout">
          <div className="min-w-0">
            <div className="space-y-12">
              {guide.slug === BIP110_GUIDE_SLUG ? (
                <Bip110GuideArticle />
              ) : (
                guide.sections.map((section, sectionIndex) => (
                  <section
                    key={section.heading}
                    id={slugifyHeading(section.heading)}
                    className="guide-content-section scroll-mt-24"
                  >
                    <h2 className="guide-heading-with-icon">
                      <GuidePictogram
                        icon={
                          guideSectionIcons[
                            sectionIndex % guideSectionIcons.length
                          ]
                        }
                      />
                      <span>{section.heading}</span>
                    </h2>
                    <div>
                      {section.visualPosition === "top" ? (
                        <GuideSectionVisualSlot
                          guide={guide}
                          section={section}
                          sectionIndex={sectionIndex}
                        />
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
                          {section.dataCards.map((item) => (
                            <article
                              className="guide-data-card"
                              key={item.value}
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
                                {section.table.columns.map((column) => (
                                  <th key={column} scope="col">
                                    {column}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, rowIndex) => (
                                <tr key={row.join("-")}>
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
                          {section.cards.map((card) => (
                            <article
                              className="guide-section-card"
                              key={card.title}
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
                          {section.items.map((item) => (
                            <li key={item} className={guideListItemClass(item)}>
                              {renderWithGlossary(item)}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {section.orderedItems ? (
                        <ol className="guide-ordered-steps">
                          {section.orderedItems.map((item) => (
                            <li key={item}>{renderWithGlossary(item)}</li>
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
                          {section.links.map((item) => (
                            <li key={`${item.href}-${item.label}`}>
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
                          {section.subsections.map((subsection) => (
                            <section
                              key={subsection.heading}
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
                                          (column) => (
                                            <th key={column} scope="col">
                                              {column}
                                            </th>
                                          )
                                        )}
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {subsection.table.rows.map(
                                        (row, rowIndex) => (
                                          <tr key={row.join("-")}>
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
                                  {subsection.cards.map((card) => (
                                    <article
                                      className="guide-section-card"
                                      key={card.title}
                                    >
                                      <h4>{card.title}</h4>
                                      {card.text ? (
                                        <p>{renderWithGlossary(card.text)}</p>
                                      ) : null}
                                    </article>
                                  ))}
                                </div>
                              ) : null}
                              {subsection.items ? (
                                <ul className="grid gap-2 pl-5">
                                  {subsection.items.map((item) => (
                                    <li
                                      key={item}
                                      className={guideListItemClass(item)}
                                    >
                                      {renderWithGlossary(item)}
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                              {subsection.orderedItems ? (
                                <ol className="guide-ordered-steps">
                                  {subsection.orderedItems.map((item) => (
                                    <li key={item}>
                                      {renderWithGlossary(item)}
                                    </li>
                                  ))}
                                </ol>
                              ) : null}
                              <GuideCodeBlocks blocks={subsection.codeBlocks} />
                              {subsection.link ? (
                                <p>
                                  {subsection.link.before}{" "}
                                  <a
                                    href={subsection.link.href}
                                    className="font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary"
                                    {...linkSecurityProps(subsection.link.href)}
                                  >
                                    {subsection.link.label}
                                  </a>
                                  {renderLinkAfter(subsection.link.after)}
                                </p>
                              ) : null}
                              {subsection.links ? (
                                <ul className="guide-source-list">
                                  {subsection.links.map((item) => (
                                    <li key={`${item.href}-${item.label}`}>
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
                        <GuideSectionVisualSlot
                          guide={guide}
                          section={section}
                          sectionIndex={sectionIndex}
                        />
                      ) : null}
                    </div>
                  </section>
                ))
              )}
            </div>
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
                  {guide.checklist.items.map((item) => (
                    <li key={item}>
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
                  {guide.faq.map((item) => (
                    <details className="guide-faq-item" key={item.question}>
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
                    {guide.extraCta.items.map((item) => (
                      <li key={item}>{renderWithGlossary(item)}</li>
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
              <div className="guide-final-cta-card">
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
                      href={CONVERSATION_PATH}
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
          <GuideStickyCta readingProgress={readingProgress} />
        </div>
      </div>
    </article>
  )
}
