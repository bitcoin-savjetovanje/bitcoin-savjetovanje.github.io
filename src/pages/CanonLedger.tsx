import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileCheck2,
  GitCommitHorizontal,
  KeyRound,
  Layers,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Seo } from "@/components/Seo"
import { Button } from "@/components/ui/button"
import {
  canonChangelogSection,
  canonHero,
  canonPgpSection,
  canonProofSection,
  canonSeo,
  canonStackSection,
} from "@/content/canon"
import { v4vConfig } from "@/content/v4vConfig"

export function CanonLedger() {
  const [pgpCopied, setPgpCopied] = useState(false)
  const [pgpCopyStatus, setPgpCopyStatus] = useState("")
  const copyTimerRef = useRef<number | null>(null)
  const pgpFingerprint = v4vConfig.pgpFingerprint

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  async function handleCopyFingerprint() {
    if (!pgpFingerprint) {
      return
    }

    try {
      await navigator.clipboard.writeText(pgpFingerprint)
      setPgpCopied(true)
      setPgpCopyStatus("PGP otisak kopiran u međuspremnik.")
    } catch {
      setPgpCopied(false)
      setPgpCopyStatus(
        "Automatsko kopiranje nije dostupno — označite i kopirajte otisak ručno."
      )
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setPgpCopied(false)
      setPgpCopyStatus("")
    }, 2400)
  }

  return (
    <>
      <Seo {...canonSeo} />
      <article className="canon-page">
        <header className="canon-hero">
          <div className="canon-shell canon-hero__grid">
            <div className="canon-hero__copy">
              <p className="canon-eyebrow">{canonHero.eyebrow}</p>
              <h1>{canonHero.title}</h1>
              <p className="canon-hero__lead">{canonHero.lead}</p>
              <ul
                className="canon-hero__facts"
                aria-label="Ključna pravila inženjerskog kanona"
              >
                {canonHero.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <nav className="canon-anchor-nav" aria-label="Poglavlja kanona">
                <a href={`#${canonStackSection.id}`}>01 · Provjereni stog</a>
                <a href={`#${canonProofSection.id}`}>02 · Dokazni vodiči</a>
                <a href={`#${canonChangelogSection.id}`}>
                  03 · Promjene mišljenja
                </a>
                <a href={`#${canonPgpSection.id}`}>04 · PGP disciplina</a>
              </nav>
            </div>

            <figure className="canon-hero__visual">
              <img
                src="/images/kanon-hero-20261210.webp"
                alt="Otvorena bilježnica, zatvoreno prijenosno računalo, voštani pečat s mjednim žigom i mjedeno pomično mjerilo na kamenom stolu uz Jadransko more."
                width="1536"
                height="1024"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>
                Svaka preporuka ima razlog, dokaz i javnu povijest promjene.
              </figcaption>
            </figure>
          </div>
        </header>

        <div className="canon-shell canon-flow">
          <section
            id={canonStackSection.id}
            className="canon-section"
            aria-labelledby="canon-stack-title"
          >
            <div className="canon-section__head">
              <p className="canon-eyebrow">{canonStackSection.eyebrow}</p>
              <h2 id="canon-stack-title">{canonStackSection.heading}</h2>
              <p>{canonStackSection.intro}</p>
            </div>

            <aside className="canon-policy-banner">
              <ShieldCheck aria-hidden="true" />
              <div>
                <h3>{canonStackSection.noSponsorsRule.title}</h3>
                <p>{canonStackSection.noSponsorsRule.copy}</p>
              </div>
            </aside>

            <div className="canon-stack-grid">
              {canonStackSection.entries.map((entry, index) => (
                <article key={entry.id} className="canon-stack-card">
                  <div className="canon-stack-card__top">
                    <span className="canon-stack-card__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="canon-stack-card__role">{entry.role}</span>
                  </div>
                  <h3>{entry.tool}</h3>
                  <dl className="canon-stack-card__details">
                    <div>
                      <dt>Pravilo provjere</dt>
                      <dd>{entry.verificationRule}</dd>
                    </div>
                    <div>
                      <dt>Granica uloge</dt>
                      <dd>{entry.boundary}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <section
            id={canonProofSection.id}
            className="canon-section"
            aria-labelledby="canon-proof-title"
          >
            <div className="canon-section__head">
              <p className="canon-eyebrow">{canonProofSection.eyebrow}</p>
              <h2 id="canon-proof-title">{canonProofSection.heading}</h2>
              <p>{canonProofSection.intro}</p>
            </div>

            <div className="canon-proof-grid">
              {canonProofSection.guides.map((guide) => (
                <article key={guide.href} className="canon-proof-card">
                  <div className="canon-proof-card__meta">
                    <Layers aria-hidden="true" />
                    <span>{guide.code}</span>
                  </div>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                  <a href={guide.href} className="canon-text-link">
                    <span>{guide.ctaLabel}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section
            id={canonChangelogSection.id}
            className="canon-section"
            aria-labelledby="canon-changelog-title"
          >
            <div className="canon-section__head">
              <p className="canon-eyebrow">{canonChangelogSection.eyebrow}</p>
              <h2 id="canon-changelog-title">{canonChangelogSection.heading}</h2>
              <p>{canonChangelogSection.intro}</p>
            </div>

            <ol className="canon-changelog-list">
              {canonChangelogSection.entries.map((entry) => (
                <li key={entry.id} className="canon-changelog-entry">
                  <div className="canon-changelog-entry__header">
                    <span className="canon-changelog-entry__period">
                      <GitCommitHorizontal aria-hidden="true" />
                      {entry.period}
                    </span>
                    <h3>{entry.title}</h3>
                  </div>

                  <div className="canon-changelog-entry__comparison">
                    <div className="canon-changelog-entry__column is-previous">
                      <h4>Raniji polazni stav</h4>
                      <p>{entry.previousView}</p>
                    </div>
                    <div className="canon-changelog-entry__column is-current">
                      <h4>Sadašnji provjereni stav</h4>
                      <p>{entry.currentView}</p>
                    </div>
                  </div>

                  <p className="canon-changelog-entry__reason">
                    <strong>Zašto sam promijenio mišljenje:</strong>{" "}
                    {entry.reason}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section
            id={canonPgpSection.id}
            className="canon-section canon-pgp"
            aria-labelledby="canon-pgp-title"
          >
            <div className="canon-pgp__panel">
              <div className="canon-pgp__copy">
                <p className="canon-eyebrow">{canonPgpSection.eyebrow}</p>
                <h2 id="canon-pgp-title">{canonPgpSection.heading}</h2>
                {canonPgpSection.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="canon-pgp__status-box">
                <div className="canon-pgp__status-head">
                  {pgpFingerprint ? (
                    <FileCheck2 aria-hidden="true" />
                  ) : (
                    <KeyRound aria-hidden="true" />
                  )}
                  <h3>
                    {pgpFingerprint
                      ? canonPgpSection.publishedTitle
                      : canonPgpSection.unpublishedTitle}
                  </h3>
                </div>

                {pgpFingerprint ? (
                  <>
                    <code className="canon-pgp__fingerprint">
                      {pgpFingerprint}
                    </code>
                    <div className="canon-pgp__copy-row">
                      <button
                        type="button"
                        className="canon-copy-button"
                        onClick={() => void handleCopyFingerprint()}
                      >
                        {pgpCopied ? (
                          <Check aria-hidden="true" />
                        ) : (
                          <Copy aria-hidden="true" />
                        )}
                        <span>
                          {pgpCopied ? "Otisak kopiran" : "Kopirajte PGP otisak"}
                        </span>
                      </button>
                      <span className="canon-copy-status" role="status">
                        {pgpCopyStatus}
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="canon-pgp__pending-note">
                    {canonPgpSection.unpublishedBody}
                  </p>
                )}

                <a
                  href={canonPgpSection.contactHref}
                  className="canon-text-link"
                >
                  <Mail aria-hidden="true" />
                  <span>{canonPgpSection.contactLabel}</span>
                </a>
              </div>
            </div>

            <div className="canon-final-actions">
              <Button asChild size="lg" className="cta-primary">
                <a href={canonPgpSection.footerActions.primaryHref}>
                  <span>{canonPgpSection.footerActions.primaryLabel}</span>
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <a
                href={canonPgpSection.footerActions.secondaryHref}
                className="canon-text-link"
              >
                <span>{canonPgpSection.footerActions.secondaryLabel}</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </article>
    </>
  )
}

export default CanonLedger
