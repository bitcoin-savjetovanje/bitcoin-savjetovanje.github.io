import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  FileCheck2,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react"
import type { SyntheticEvent } from "react"

import { renderSaifedeanAmmousReference } from "@/components/SaifedeanAmmousReference"
import { Seo } from "@/components/Seo"
import { Button } from "@/components/ui/button"
import { audiencePagesBySlug } from "@/content/audiences"
import {
  bitcoinMoneyTransition,
  fictionalPersonalExample,
  monthlyMoneyFlow,
  personalAreaGroups,
  personalBoundaries,
  personalFounderFacts,
  personalHeroFacts,
  personalHeroFlow,
  personalLinks,
  personalPhases,
  personalServicePaths,
  personalStates,
  personalStressScenarios,
  personalTools,
  personalValuePeace,
  personalVignettes,
  writtenStandardPages,
} from "@/content/personal"
import { SITE_URL, SUPPORT_WORK_PATH } from "@/content/site"
import { socialImages } from "@/content/socialImages"
import { trackFirstPartyInteraction } from "@/lib/ctaEvents"

function trackDisclosure(
  event: SyntheticEvent<HTMLDetailsElement>,
  id: string,
  key: string,
  value: string
) {
  if (!event.currentTarget.open) {
    return
  }

  trackFirstPartyInteraction(id, { [key]: value })
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  id,
}: {
  eyebrow: string
  title: string
  copy?: string
  id: string
}) {
  return (
    <div className="personal-v2-heading">
      <p className="personal-v2-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  )
}

function PersonalHero() {
  return (
    <header className="personal-v2-hero">
      <div className="personal-v2-hero-stage">
        <div className="personal-v2-shell personal-v2-hero__layout">
        <div className="personal-v2-hero__copy">
          <p className="personal-v2-eyebrow">
            ZA POJEDINCE KOJI VEĆ IMAJU BITCOIN
          </p>
          <h1>Bitcoin imate. Sada uredite kako iz njega živite.</h1>
          <p className="personal-v2-hero__lead">
            Pomažem vam prijeći s povremenog kupovanja i držanja Bitcoina na
            sustav u kojem su prihod, proračun, dug, davanje, trošenje, imovina
            i sigurnost uređeni iz vaše stvarne pozicije.
          </p>

          <ul
            className="personal-v2-hero__facts"
            aria-label="Područja osobnog Bitcoin standarda"
          >
            {personalHeroFacts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>

          <div className="personal-v2-hero__actions">
            <Button asChild size="lg" className="personal-v2-primary-button">
              <a
                href={personalLinks.conversation}
                data-cta="personal-hero-conversation"
              >
                Rezervirajte razgovor
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <a
              href={SUPPORT_WORK_PATH}
              className="personal-v2-text-link"
              data-link="personal-hero-support"
            >
              Podržite rad
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <p className="personal-v2-trust-note">
            <ShieldCheck aria-hidden="true" />
            Radimo isključivo na odlukama, pravilima i odgovornostima — bez
            pristupa vašem novčaniku.
          </p>
        </div>

        <figure className="personal-v2-hero__visual">
          <img
            src="/images/osobno-standard-hero-20261210.webp"
            alt="Otvorena bilježnica, mjedena olovka, tri odvojena kamena pladnja s oznakom Bitcoina, omotnicama i ključevima te šalica na kamenoj terasi uz more."
            width="1536"
            height="1024"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <figcaption>
            Osobni sustav povezuje prihod, proračun, dug, davanje i sigurnost.
          </figcaption>
        </figure>
        </div>
      </div>

      <div className="personal-v2-shell">
        <figure className="personal-v2-hero-flow personal-v2-hero-flow--strip">
          <figcaption>
            <span>Mjesečni sustav</span>
            <strong>Od prihoda do stvarnog života</strong>
          </figcaption>
          <ol>
            {personalHeroFlow.map((step, index) => (
              <li key={step.id}>
                <span className="personal-v2-hero-flow__number">
                  {step.eyebrow}
                </span>
                <div>
                  <strong>{step.title}</strong>
                  <small>{step.copy}</small>
                </div>
                {index < personalHeroFlow.length - 1 ? (
                  <ArrowRight
                    className="personal-v2-hero-flow__arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
          <div className="personal-v2-hero-flow__roles">
            <span>novac</span>
            <span>potrošnja</span>
            <span>kapital</span>
          </div>
        </figure>

        <blockquote className="personal-v2-positioning">
          Puni Bitcoin standard jasan je dugoročni smjer, ali ne kreću svi od
          prvog dana sa stopostotnim prelaskom. Polazimo od vaše stvarne
          bilance, duga, prihoda i obveza — i gradimo red korak po korak.
        </blockquote>
      </div>
    </header>
  )
}

function PersonalPhases() {
  return (
    <section
      className="personal-v2-section personal-v2-phases"
      aria-labelledby="personal-phases-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="STUPNJEVITI PRIJELAZ"
          title="Tri faze — ne kreću svi od 100 %"
          copy="Svaka faza ima jasan cilj i pisana pravila. Ne morate preskočiti na kraj da biste već danas uveli mir i red u svoj novac."
          id="personal-phases-title"
        />

        <div className="personal-v2-phases__grid">
          {personalPhases.map((phase) => (
            <article key={phase.id} className="personal-v2-phase-card">
              <p className="personal-v2-comparison-label">{phase.phase}</p>
              <h3>{phase.title}</h3>
              <p className="personal-v2-phase-card__summary">{phase.summary}</p>
              <ul>
                {phase.points.map((point) => (
                  <li key={point}>
                    <Check aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PersonalStates() {
  return (
    <section
      className="personal-v2-section personal-v2-states"
      aria-labelledby="personal-states-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="PREPOZNAVANJE"
          title="Sva tri stanja mogu izgledati kao „imam Bitcoin”"
          id="personal-states-title"
        />

        <div className="personal-v2-states__grid">
          {personalStates.map((state) => (
            <article key={state.id} className="personal-v2-state-card">
              <header className="personal-v2-state-card__header">
                <span>{state.number}</span>
                <h3>{state.title}</h3>
                <p>{state.intro}</p>
              </header>
              <ul>
                {state.items.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <blockquote className="personal-v2-pullquote">
          Razlika nije samo u količini Bitcoina. Razlika je u tome postoji li
          sustav odluka.
        </blockquote>
      </div>
    </section>
  )
}

function BitcoinMoneyTransition() {
  return (
    <section
      className="personal-v2-section personal-v2-transition"
      aria-labelledby="personal-transition-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="PRIJELAZ"
          title="Držati Bitcoin i živjeti iz Bitcoin pozicije nisu ista stvar"
          id="personal-transition-title"
        />

        <div className="personal-v2-transition__comparison">
          <article>
            <p className="personal-v2-comparison-label">Izdvojena pozicija</p>
            <h3>{bitcoinMoneyTransition.asset.title}</h3>
            <ul>
              {bitcoinMoneyTransition.asset.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <ArrowRight
            className="personal-v2-transition__arrow"
            aria-hidden="true"
          />
          <article className="personal-v2-transition__money">
            <p className="personal-v2-comparison-label">Povezan sustav</p>
            <h3>{bitcoinMoneyTransition.money.title}</h3>
            <ul>
              {bitcoinMoneyTransition.money.items.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <blockquote className="personal-v2-pullquote personal-v2-pullquote--accent">
          Trošenje Bitcoina nije izlazak iz Bitcoin standarda. To je normalna
          uporaba primarnog novca.
        </blockquote>
      </div>
    </section>
  )
}

function PersonalStandardAreas() {
  return (
    <section
      className="personal-v2-section personal-v2-areas"
      aria-labelledby="personal-areas-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="CIJELI SUSTAV"
          title="Sedam područja koja moraju raditi zajedno"
          copy="Svako područje obrađujemo prema vašoj stvarnoj situaciji. Ako želite najprije provjeriti gdje ste danas, besplatna provjera sažima svih sedam područja u 10 pitanja."
          id="personal-areas-title"
        />

        <div className="personal-v2-area-groups">
          {personalAreaGroups.map((group) => (
            <div key={group.id} className="personal-v2-area-group">
              <div className="personal-v2-area-group__heading">
                <h3>{group.title}</h3>
                <p>{group.copy}</p>
              </div>
              <div className="personal-v2-area-group__list">
                {group.areas.map((area) => (
                  <article key={area.id} className="personal-v2-area-card">
                    <div className="personal-v2-area-card__top">
                      <span>{area.number}</span>
                      <div>
                        <p className="personal-v2-area-card__group">
                          U provjeri: {area.assessmentGroup}
                        </p>
                        <h4>{area.title}</h4>
                      </div>
                    </div>
                    <p className="personal-v2-area-card__summary">
                      {area.summary}
                    </p>
                    <ul>
                      {area.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a
                      href={area.href}
                      data-link="personal-area-guide"
                      className="personal-v2-text-link"
                    >
                      {area.linkLabel}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MonthlyMoneyFlow() {
  return (
    <section
      className="personal-v2-section personal-v2-monthly-flow"
      aria-labelledby="personal-monthly-flow-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="U PRAKSI"
          title="Kako novac prolazi kroz osobni Bitcoin standard?"
          copy="Svaki korak ima unaprijed zapisano pravilo kako ne biste svaku odluku donosili pod dojmom tržišta."
          id="personal-monthly-flow-title"
        />

        <ol className="personal-v2-monthly-flow__list">
          {monthlyMoneyFlow.map((step) => (
            <li key={step.id}>
              <article className="personal-v2-flow-card">
                <span className="personal-v2-flow-card__number">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.summary}</p>
                <ul>
                  {step.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <blockquote className="personal-v2-pullquote">
          Bitcoin standard nije jednokratna kupnja. To je ponavljajući tok
          prihoda, namjene, potrošnje i provjere.
        </blockquote>
      </div>
    </section>
  )
}

function PersonalVignettes() {
  return (
    <section
      className="personal-v2-section personal-v2-vignettes"
      aria-labelledby="personal-vignettes-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="KAKO RADIMO"
          title="Kako u praksi izgleda naših prvih 60 minuta"
          copy="Tri izmišljene, ali tipične situacije koje pokazuju o čemu konkretno razgovaramo kada otvorimo vaše pitanje. Ne prikazuju stvarne klijente ni njihove podatke."
          id="personal-vignettes-title"
        />

        <div className="personal-v2-vignettes__grid">
          {personalVignettes.map((vignette) => (
            <article key={vignette.id} className="personal-v2-vignette-card">
              <span className="personal-v2-vignette-card__number">
                {vignette.number}
              </span>
              <h3>{vignette.title}</h3>
              <div className="personal-v2-vignette-card__block">
                <p className="personal-v2-comparison-label">Polazište</p>
                <p>{vignette.situation}</p>
              </div>
              <div className="personal-v2-vignette-card__block personal-v2-vignette-card__block--focus">
                <p className="personal-v2-comparison-label">
                  Što rješavamo u 60 minuta
                </p>
                <p>{vignette.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PersonalExample() {
  return (
    <section
      className="personal-v2-section personal-v2-example"
      aria-labelledby="personal-example-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="KONKRETAN PRIMJER"
          title="Ima Bitcoin, ali njezine odluke još vodi euro"
          copy="Ovaj primjer nije stvarni klijent i ne koristi stvarne osjetljive podatke."
          id="personal-example-title"
        />

        <details
          className="personal-v2-example__disclosure"
          onToggle={(event) =>
            trackDisclosure(event, "personal-example-open", "example", "ana")
          }
        >
          <summary>
            <span>{fictionalPersonalExample.label}</span>
            <div>
              <h3>{fictionalPersonalExample.name}</h3>
              <p>{fictionalPersonalExample.situation}</p>
            </div>
            <strong>
              Otvorite usporedbu
              <ChevronDown aria-hidden="true" />
            </strong>
          </summary>

          <div className="personal-v2-example__comparison">
            <article>
              <p className="personal-v2-comparison-label">Početna situacija</p>
              <h3>Nepovezane odluke</h3>
              <ul>
                {fictionalPersonalExample.before.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <p className="personal-v2-comparison-label">
                Nakon uređivanja sustava
              </p>
              <h3>Povezana pravila</h3>
              <ul>
                {fictionalPersonalExample.after.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </details>

        <blockquote className="personal-v2-pullquote personal-v2-pullquote--accent">
          Problem nije bio nedostatak Bitcoina. Problem je bio nedostatak
          sustava koji povezuje novac sa stvarnim životom.
        </blockquote>
      </div>
    </section>
  )
}

function WrittenStandardPreview() {
  return (
    <section
      className="personal-v2-section personal-v2-written"
      aria-labelledby="personal-written-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="PISANI STANDARD"
          title="Odluke postaju pravila koja se mogu otvoriti i ponovno provjeriti"
          copy="Tri prikaza dolaze iz oglednog pisanog dokumenta. Svaki se može otvoriti izravno na odgovarajućoj stranici PDF-a."
          id="personal-written-title"
        />

        <div className="personal-v2-written__grid">
          {writtenStandardPages.map((page) => (
            <article key={page.id}>
              <a
                href={`${personalLinks.samplePdf}#page=${page.pdfPage}`}
                target="_blank"
                rel="noreferrer"
                className="personal-v2-written__image-link"
                data-link={`personal-document-${page.id}`}
                aria-label={`Otvorite ogledni PDF na stranici ${page.documentPage}: ${page.title}`}
              >
                <img
                  src={page.image}
                  width="1191"
                  height="1684"
                  alt={page.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span>
                  Stranica {page.documentPage}
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
              <h3>{page.title}</h3>
              <p>{page.copy}</p>
            </article>
          ))}
        </div>

        <div className="personal-v2-written__footer">
          <a
            href={personalLinks.sample}
            className="personal-v2-text-link"
            data-link="personal-sample-document"
          >
            Pogledajte izmišljeni ogledni osobni Bitcoin standard
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p>
            Ogledni dokument pokazuje oblik rezultata. Vaša verzija nastaje iz
            stvarne situacije i ne kopira zaključke iz primjera.
          </p>
        </div>
      </div>
    </section>
  )
}

function PersonalStressTest() {
  return (
    <section
      className="personal-v2-section personal-v2-stress"
      aria-labelledby="personal-stress-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="PROVJERA PRAVILA"
          title="Vrijede li pravila samo dok je sve mirno?"
          id="personal-stress-title"
        />

        <div className="personal-v2-stress__grid">
          {personalStressScenarios.map((scenario, index) => (
            <details
              key={scenario.id}
              className="personal-v2-disclosure personal-v2-stress-card"
              onToggle={(event) =>
                trackDisclosure(
                  event,
                  "personal-stress-open",
                  "scenario",
                  scenario.id
                )
              }
            >
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{scenario.title}</h3>
                <ChevronDown aria-hidden="true" />
              </summary>
              <ul>
                {scenario.items.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <blockquote className="personal-v2-pullquote">
          Stres-test ne predviđa cijenu. On provjerava ponašanje sustava kada se
          promijene okolnosti.
        </blockquote>
      </div>
    </section>
  )
}

function PersonalSelfTools() {
  return (
    <section
      className="personal-v2-section personal-v2-tools"
      aria-labelledby="personal-tools-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow={personalTools.eyebrow}
          title={personalTools.title}
          copy={personalTools.copy}
          id="personal-tools-title"
        />

        <div className="personal-v2-tools__grid">
          {personalTools.items.map((tool) => (
            <article key={tool.id} className="personal-v2-tool-card">
              <Compass
                className="personal-v2-tool-card__icon"
                aria-hidden="true"
              />
              <h3>{tool.title}</h3>
              <p>{tool.copy}</p>
              <a
                href={tool.href}
                className="personal-v2-text-link"
                data-link={`personal-tool-${tool.id}`}
              >
                {tool.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PersonalServicePaths() {
  return (
    <section
      className="personal-v2-section personal-v2-services"
      aria-labelledby="personal-services-title"
    >
      <div className="personal-v2-shell">
        <SectionHeading
          eyebrow="SLJEDEĆI KORAK"
          title="Ne treba svakome isti oblik rada"
          id="personal-services-title"
        />

        <div className="personal-v2-services__list">
          {personalServicePaths.map((service, index) => (
            <article
              key={service.id}
              className={
                service.kind === "primary"
                  ? "personal-v2-service personal-v2-service--primary"
                  : "personal-v2-service"
              }
            >
              <span className="personal-v2-service__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="personal-v2-comparison-label">
                  {service.eyebrow}
                </p>
                <h3>{service.title}</h3>
                <ul aria-label={`Sažetak: ${service.title}`}>
                  {service.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
                <p>{service.copy}</p>
              </div>
              {service.kind === "primary" ? (
                <Button asChild className="personal-v2-primary-button">
                  <a
                    href={service.href}
                    data-cta="personal-service-conversation"
                  >
                    {service.label}
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <a
                  href={service.href}
                  className="personal-v2-text-link"
                  data-link="personal-service-system"
                >
                  {service.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>

        <p className="personal-v2-services__note">
          Ne morate unaprijed znati koji vam opseg rada treba. Dovoljno je
          rezervirati razgovor i opisati mi svoju stvarnu situaciju.
        </p>

        <aside
          className="personal-v2-peace-box"
          aria-labelledby="personal-peace-title"
        >
          <div className="personal-v2-peace-box__icon" aria-hidden="true">
            <HeartHandshake />
          </div>
          <div>
            <p className="personal-v2-eyebrow">{personalValuePeace.eyebrow}</p>
            <h3 id="personal-peace-title">{personalValuePeace.title}</h3>
            {personalValuePeace.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a
              href={personalValuePeace.linkHref}
              className="personal-v2-text-link"
              data-link="personal-peace-value-for-value"
            >
              {personalValuePeace.linkLabel}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}

function PersonalFounder() {
  return (
    <section
      className="personal-v2-section personal-v2-founder"
      aria-labelledby="personal-founder-title"
    >
      <div className="personal-v2-shell personal-v2-founder__layout">
        <figure>
          <picture>
            <source
              type="image/webp"
              srcSet="/pavao-pahljina-480.webp 480w, /pavao-pahljina.webp 800w"
              sizes="(max-width: 767px) calc(100vw - 2rem), 420px"
            />
            <img
              src="/pavao-pahljina.jpg"
              alt="Pavao Pahljina u mediteranskom okruženju, Bitcoin savjetnik i autor."
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <figcaption>Bitcoin od 07.2014.</figcaption>
        </figure>

        <div>
          <p className="personal-v2-eyebrow">TKO RADI S VAMA</p>
          <h2 id="personal-founder-title">Pavao Pahljina</h2>
          <p className="personal-v2-founder__lead">
            Bitcoin sam prvi put kupio 07.2014., a na puni Bitcoin standard
            prešao 10.2020. Više od 10.000 sati posvetio sam proučavanju
            Bitcoina, novca i njihove primjene u osobnom, obiteljskom i
            poslovnom životu.
          </p>
          <ul>
            {personalFounderFacts.map((fact) => (
              <li key={fact}>
                <Check aria-hidden="true" />
                <span>{renderSaifedeanAmmousReference(fact)}</span>
              </li>
            ))}
          </ul>
          <blockquote>
            Okvir koji vam pomažem izgraditi nije zamišljen samo kao teorija.
            Sam ga primjenjujem na vlastiti prihod, proračun, potrošnju,
            sigurnost i imovinu.
          </blockquote>
          <a
            href={personalLinks.founder}
            className="personal-v2-text-link"
            data-link="personal-founder"
          >
            Više o meni
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function PersonalBoundaries() {
  return (
    <section
      className="personal-v2-section personal-v2-boundaries"
      aria-labelledby="personal-boundaries-title"
    >
      <div className="personal-v2-shell personal-v2-boundaries__panel">
        <div>
          <ShieldCheck aria-hidden="true" />
          <p className="personal-v2-eyebrow">OKVIR SUVERENOSTI</p>
          <h2 id="personal-boundaries-title">
            Vaša imovina, ključevi i odluke ostaju samo vaši
          </h2>
          <p>
            Pomažem vam urediti razumijevanje, pitanja, pravila, odgovornosti i
            postupak. Ne upravljam vašim novcem, ne preuzimam skrbništvo i
            nikada ne tražim pristup vašim uređajima ili ključevima.
          </p>
        </div>
        <ul>
          {personalBoundaries.map((boundary) => (
            <li key={boundary}>
              <Check aria-hidden="true" />
              <span>{boundary}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function PersonalFinalCta() {
  return (
    <section
      className="personal-v2-section personal-v2-final"
      aria-labelledby="personal-final-title"
    >
      <div className="personal-v2-shell personal-v2-final__panel">
        <p className="personal-v2-eyebrow">PRVI KORAK</p>
        <h2 id="personal-final-title">
          Ne morate odmah graditi cijeli standard. Krenite od pitanja koje je
          danas stvarno.
        </h2>
        <p>
          Razgovor može završiti jednim jasnim odgovorom ili pokazati da
          povezana pitanja traže širi zajednički rad. Nastavak dogovaramo samo
          ako vama ima smisla.
        </p>
        <div className="personal-v2-final__actions">
          <Button asChild size="lg" className="personal-v2-final__button">
            <a
              href={personalLinks.conversation}
              data-cta="personal-final-conversation"
            >
              <FileCheck2 aria-hidden="true" />
              Rezervirajte razgovor
            </a>
          </Button>
          <a
            href={SUPPORT_WORK_PATH}
            className="personal-v2-final__link"
            data-link="personal-final-support"
          >
            <HeartHandshake aria-hidden="true" />
            Podržite rad
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function PersonalPage() {
  const page = audiencePagesBySlug.osobno
  const socialImage = socialImages.audiences.osobno

  return (
    <>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        canonical={`${SITE_URL}${page.path}`}
        ogImage={socialImage.ogImage}
        ogImageWidth={socialImage.ogImageWidth}
        ogImageHeight={socialImage.ogImageHeight}
      />
      <article className="personal-v2-page">
        <PersonalHero />
        <PersonalPhases />
        <PersonalStates />
        <BitcoinMoneyTransition />
        <PersonalStandardAreas />
        <MonthlyMoneyFlow />
        <PersonalVignettes />
        <PersonalExample />
        <WrittenStandardPreview />
        <PersonalStressTest />
        <PersonalSelfTools />
        <PersonalServicePaths />
        <PersonalFounder />
        <PersonalBoundaries />
        <PersonalFinalCta />
      </article>
    </>
  )
}
