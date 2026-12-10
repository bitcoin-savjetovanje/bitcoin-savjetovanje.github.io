import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  Layers,
  ShieldCheck,
} from "lucide-react"

import { Seo } from "@/components/Seo"
import { GuideCardCover } from "@/components/guides/GuideCardCover"
import { GuideMetaBadges } from "@/components/guides/GuideMetaBadges"
import { Button } from "@/components/ui/button"
import { selfCustodySeriesRoute } from "@/content/clientRoutes"
import { findGuide, guideHref } from "@/content/guides"
import {
  selfCustodyPhases,
  selfCustodyReadingTracks,
  selfCustodySeriesManifest,
} from "@/content/self-custody/meta"
import { CONVERSATION_PATH, PRIMARY_CTA } from "@/content/site"

export function SelfCustodySeries() {
  const coreStandardGuide = findGuide("bitcoin-core-standard")
  const zeroStepGuide = findGuide("samostalna-pohrana-ili-skrbnik")
  const firstSeriesGuide = findGuide(selfCustodySeriesManifest[0].slug)
  const publishedCount = selfCustodySeriesManifest.filter((item) =>
    Boolean(findGuide(item.slug))
  ).length

  return (
    <>
      <Seo {...selfCustodySeriesRoute} />
      <article className="self-custody-hub">
        <header className="self-custody-hub__hero">
          <div className="self-custody-hub__hero-stage">
            <div className="self-custody-hub__shell self-custody-hub__hero-grid">
              <div className="self-custody-hub__hero-copy">
              <p className="self-custody-hub__eyebrow">
                Serijal · Bitcoin Core v32.1 samostalna pohrana
              </p>
              <h1>Potpuni vodič za Bitcoin Core samostalnu pohranu</h1>
              <p className="self-custody-hub__lead">
                Dvanaest samostalnih članaka u četiri faze: od prvih principa i
                ekonomije sigurnosti do čistog Debian Linuxa, GPG sigurnosnih
                kopija, offline PSBT potpisivanja, Vault i Node sustava te
                dokazanog oporavka.
              </p>
              <div className="self-custody-hub__facts">
                <span>Bitcoin Core v32.1</span>
                <span>{publishedCount} od 12 dijelova objavljeno</span>
                <span>4 faze čitanja</span>
                <span>Bez plaćanja unaprijed</span>
              </div>
              <div className="self-custody-hub__actions">
                <Button asChild size="lg" className="cta-primary">
                  <a
                    href={
                      firstSeriesGuide
                        ? guideHref(firstSeriesGuide.slug)
                        : "#faze-serijala"
                    }
                    data-cta="self-custody-hub-start"
                  >
                    {firstSeriesGuide
                      ? "Krenite od 1. dijela"
                      : "Pogledajte strukturu serijala"}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <a
                  href={
                    coreStandardGuide
                      ? guideHref(coreStandardGuide.slug)
                      : "/vodici/bitcoin-core-standard/"
                  }
                  className="self-custody-hub__secondary-link"
                  data-link="self-custody-hub-core-standard"
                >
                  Pročitajte krovni Bitcoin Core Standard
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <figure className="self-custody-hub__hero-visual">
              <img
                src="/images/bitcoin-core-serijal-hero-20261210.webp"
                alt="Zatvoreno prijenosno računalo, tamna metalna kocka čvora, mjedena kutija, čelične pločice i terenski priručnik na kamenom stolu uz more."
                width="1536"
                height="1024"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>
                Dvanaest koraka od čistog Linuxa do testiranog oporavka.
              </figcaption>
            </figure>
            </div>
          </div>

          <div className="self-custody-hub__shell self-custody-hub__foundation-wrap">
            <aside
              className="self-custody-hub__foundation-box"
              aria-label="Polazište i krovni okvir"
            >
              <div className="self-custody-hub__foundation-copy">
                <p className="self-custody-hub__box-kicker">
                  Prije nego krenete u tehniku
                </p>
                <h2>Samostalna pohrana počinje redom, ne uređajem.</h2>
                <p>
                  Ako tek provjeravate trebate li uopće odmah preuzeti punu
                  odgovornost za ključeve, krenite od nultog koraka. Ako želite
                  sažeti pregled cijele arhitekture u jednom tekstu, otvorite
                  krovni manifest.
                </p>
              </div>
              <div className="self-custody-hub__anchor-cards">
                {zeroStepGuide ? (
                  <a
                    href={guideHref(zeroStepGuide.slug)}
                    className="self-custody-hub__anchor-card"
                    data-link="self-custody-hub-zero-step"
                  >
                    <span>Nulti korak</span>
                    <strong>{zeroStepGuide.title}</strong>
                  </a>
                ) : null}
                {coreStandardGuide ? (
                  <a
                    href={guideHref(coreStandardGuide.slug)}
                    className="self-custody-hub__anchor-card"
                    data-link="self-custody-hub-standard-anchor"
                  >
                    <span>Krovni manifest</span>
                    <strong>{coreStandardGuide.title}</strong>
                  </a>
                ) : null}
              </div>
            </aside>
          </div>
        </header>

        <section
          className="self-custody-hub__section"
          aria-labelledby="tracks-heading"
        >
          <div className="self-custody-hub__shell">
            <div className="self-custody-hub__section-head">
              <p className="self-custody-hub__eyebrow">
                <Compass className="size-3.5" aria-hidden="true" />
                Preporučeni putevi čitanja
              </p>
              <h2 id="tracks-heading">Tri staze prema vašoj trenutnoj točki</h2>
              <p>
                Ne morate odmah pročitati svih dvanaest dijelova. Odaberite
                stazu koja odgovara onome što danas imate pred sobom.
              </p>
            </div>

            <div className="self-custody-hub__tracks">
              {selfCustodyReadingTracks.map((track) => (
                <article key={track.id} className="self-custody-hub__track-card">
                  <span className="self-custody-hub__badge">{track.badge}</span>
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                  <ol className="self-custody-hub__track-links">
                    {track.slugs.map((slug) => {
                      const guide = findGuide(slug)
                      const manifest = selfCustodySeriesManifest.find(
                        (item) => item.slug === slug
                      )
                      const label =
                        guide?.title ??
                        manifest?.title ??
                        slug

                      return (
                        <li key={slug}>
                          {guide ? (
                            <a
                              href={guideHref(guide.slug)}
                              data-link={`track-${track.id}-${slug}`}
                            >
                              {manifest
                                ? `${String(manifest.part).padStart(2, "0")}. ${label}`
                                : `00. ${label}`}
                            </a>
                          ) : (
                            <span className="self-custody-hub__pending-link">
                              {manifest
                                ? `${String(manifest.part).padStart(2, "0")}. ${label}`
                                : label}{" "}
                              (u pripremi)
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="faze-serijala"
          className="self-custody-hub__section self-custody-hub__section--phases"
          aria-labelledby="phases-heading"
        >
          <div className="self-custody-hub__shell">
            <div className="self-custody-hub__section-head">
              <p className="self-custody-hub__eyebrow">
                <Layers className="size-3.5" aria-hidden="true" />
                Cijela mapa serijala
              </p>
              <h2 id="phases-heading">Četiri faze od prvih principa do oporavka</h2>
              <p>
                Svaki članak stoji samostalno i može se čitati odvojeno, a
                zajedno čine potpun priručnik za dugoročnu Bitcoin štednju s
                Bitcoin Coreom v32.1.
              </p>
            </div>

            <div className="self-custody-hub__phases">
              {selfCustodyPhases.map((phase) => {
                const phaseItems = selfCustodySeriesManifest.filter(
                  (item) => item.phase === phase.phase
                )

                return (
                  <section
                    key={phase.phase}
                    id={`faza-${phase.phase}`}
                    className="self-custody-hub__phase-block"
                  >
                    <header className="self-custody-hub__phase-header">
                      <span className="self-custody-hub__phase-roman">
                        Faza {phase.roman}
                      </span>
                      <div>
                        <p className="self-custody-hub__phase-eyebrow">
                          {phase.eyebrow}
                        </p>
                        <h3>{phase.title}</h3>
                        <p>{phase.summary}</p>
                      </div>
                    </header>

                    <div className="self-custody-hub__cards">
                      {phaseItems.map((item) => {
                        const guide = findGuide(item.slug)
                        const partLabel = `Dio ${String(item.part).padStart(2, "0")}`

                        if (!guide) {
                          return (
                            <article
                              key={item.slug}
                              className="self-custody-hub__card self-custody-hub__card--pending"
                            >
                              <div className="self-custody-hub__card-body">
                                <span className="self-custody-hub__badge">
                                  {partLabel} · U izradi
                                </span>
                                <h4>{item.title}</h4>
                                <p>{item.summary}</p>
                              </div>
                            </article>
                          )
                        }

                        return (
                          <article
                            key={item.slug}
                            className="self-custody-hub__card"
                          >
                            <a
                              href={guideHref(guide.slug)}
                              className="self-custody-hub__card-cover"
                              tabIndex={-1}
                              aria-hidden="true"
                            >
                              <GuideCardCover
                                guide={guide}
                                className="self-custody-hub__cover-picture"
                              />
                            </a>
                            <div className="self-custody-hub__card-body">
                              <span className="self-custody-hub__badge">
                                {partLabel}
                              </span>
                              <h4>
                                <a
                                  href={guideHref(guide.slug)}
                                  data-link={`series-hub-card-${item.slug}`}
                                >
                                  {guide.title}
                                </a>
                              </h4>
                              <p>{guide.excerpt}</p>
                              <GuideMetaBadges guide={guide} />
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </section>
                )
              })}
            </div>
          </div>
        </section>

        <section className="self-custody-hub__section self-custody-hub__cta-band">
          <div className="self-custody-hub__shell">
            <div className="self-custody-hub__cta-panel">
              <div>
                <p className="self-custody-hub__eyebrow">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  Savjetovanje bez predaje kontrole
                </p>
                <h2>
                  Želite provjeriti svoj sustav prije nego premjestite ušteđevinu?
                </h2>
                <p>
                  U individualnom razgovoru prolazimo arhitekturu, prijetnje,
                  backup strategiju i obiteljski prvi korak — bez traženja
                  privatnih ključeva, wallet backup datoteka ili lozinki.
                </p>
              </div>
              <div className="self-custody-hub__cta-buttons">
                <Button asChild size="lg" className="cta-primary">
                  <a
                    href={`${CONVERSATION_PATH}?tema=skrbnistvo`}
                    data-cta="self-custody-hub-conversation"
                  >
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {PRIMARY_CTA}
                  </a>
                </Button>
                <a
                  href="/vodici/"
                  className="self-custody-hub__secondary-link"
                  data-link="self-custody-hub-all-guides"
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  Svi vodiči
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}
