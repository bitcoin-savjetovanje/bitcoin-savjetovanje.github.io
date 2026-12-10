import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Compass,
  LineChart,
  User,
  Users,
} from "lucide-react"

import { Seo } from "@/components/Seo"
import { GuideCardCover } from "@/components/guides/GuideCardCover"
import { StoneSymbol } from "@/components/home/StoneSymbol"
import { BookChapterNav } from "@/components/topic/BookChapterNav"
import { StandardCheckCta } from "@/components/topic/StandardCheckCta"
import { TopicHero } from "@/components/topic/TopicHero"
import { Button } from "@/components/ui/button"
import { timeVolatilityRoute } from "@/content/clientRoutes"
import { findGuide, guideHref } from "@/content/guides"
import {
  CONVERSATION_PATH,
  LONG_TERM_TREND_GUIDE_PATH,
  LONG_TERM_TREND_PATH,
  PRACTICAL_BITCOIN_STANDARD_URL,
} from "@/content/site"

type TimeVolatilityOutcome = {
  iconSrc: string
  title: string
}

const timeVolatilityOutcomes: TimeVolatilityOutcome[] = [
  {
    iconSrc: "/images/stone-symbols/razumjeti-dugorocni-trend.webp",
    title: "Razumjeti dugoročni trend",
  },
  {
    iconSrc: "/images/stone-symbols/odvojiti-trend-od-buke.webp",
    title: "Odvojiti trend od buke",
  },
  {
    iconSrc: "/images/stone-symbols/smanjiti-strah-i-euforiju.webp",
    title: "Smanjiti strah i euforiju",
  },
  {
    iconSrc: "/images/stone-symbols/uskladiti-odluke-kroz-cikluse.webp",
    title: "Uskladiti odluke kroz cikluse",
  },
  {
    iconSrc: "/images/stone-symbols/planirati-s-vremenskim-horizontom.webp",
    title: "Planirati s vremenskim horizontom",
  },
  {
    iconSrc: "/images/stone-symbols/koristiti-volatilnost-kao-okvir.webp",
    title: "Koristiti volatilnost kao okvir",
  },
]

const volatilityItems = [
  "Kratkoročna kretanja nisu isto što i dugoročni trend.",
  "Power Law nije obećanje, nego okvir za očekivanja.",
  "Pravila smanjuju impulzivne odluke i vraćaju mir.",
  "Vrijeme pretvara volatilnost u saveznika discipline.",
]

const audienceItems = [
  {
    Icon: User,
    text: "Pojedincima koji žele manje panike i više reda u odlukama.",
  },
  {
    Icon: Users,
    text: "Obiteljima koje dugoročno planiraju štednju i sigurnost.",
  },
  {
    Icon: Briefcase,
    text: "Poduzetnicima koji moraju uskladiti pričuvu, rizik i vrijeme.",
  },
  {
    Icon: Users,
    text: "Onima koji već imaju Bitcoin, ali još nemaju pravila kroz cikluse.",
  },
]

const guideCards = [
  {
    slug: "uskladivanje-kupovne-moci-bitcoina",
    copy: "Kako uskladiti osobni proračun nulte osnove s promjenama kupovne moći, bez pogađanja cijene.",
  },
  {
    slug: "cijena-kao-mjera-vremena",
    copy: "Kako dugoročni trend koristiti kao signal za provjeru proračuna, a ne kao obećanje cijene.",
  },
  {
    slug: "saylor-bitcoin-ciklus-ponuda-potraznja",
    copy: "Zašto stari četverogodišnji obrazac nije dovoljan kada kapitalni tokovi postanu važniji.",
  },
  {
    slug: "dca-nije-dovoljan",
    copy: "Zašto redovita kupnja ne zamjenjuje osobni proračun nulte osnove, stvarni višak i pisana pravila.",
  },
]

const timeVolatilityPrinciples = [
  "Dugoročni trend daje okvir.",
  "Pravila smiruju odluke.",
  "Ciklusi traže disciplinu.",
  "Vrijeme pojačava jasnoću.",
]

export function TimeVolatility() {
  return (
    <>
      <Seo {...timeVolatilityRoute} />

      <div className="topic-page time-volatility-page">
        <TopicHero
          className="time-volatility-hero-v2"
          theme="time"
          eyebrow="DIO VI · BITCOIN VRIJEME I VOLATILNOST"
          title="Bitcoin, vrijeme i volatilnost"
          lead="Dugoročni trend daje okvir. Volatilnost traži pravila."
          body="Kada razumijete vrijeme, cikluse i volatilnost, Bitcoin prestaje biti izvor stalne napetosti. Dobivate mirniji okvir za odluke, realnija očekivanja i jasnija pravila za ponašanje kroz rastove i padove."
          image={{
            webpSrc: "/images/vrijeme-volatilnost-hero-20260521.webp",
            src: "/images/vrijeme-volatilnost-hero-20260521.jpg",
            alt: "Mediteranska radna scena s pravilima kroz cikluse, pješčanim satom i pogledom na more",
            width: 1672,
            height: 941,
            objectPosition: "52% 52%",
          }}
          actions={[
            {
              label: "Rezervirajte razgovor",
              href: CONVERSATION_PATH,
              dataCta: "time-volatility-intro-call",
              icon: <CalendarDays className="size-4" aria-hidden="true" />,
            },
            {
              label: "Pregledajte vodiče",
              href: PRACTICAL_BITCOIN_STANDARD_URL,
              dataLink: "time-volatility-guides",
              icon: <BookOpen className="size-4" aria-hidden="true" />,
              variant: "secondary",
            },
          ]}
        />

        <BookChapterNav currentPart={6} variant="top" />

        <section className="topic-section budget-outcomes-section">
          <h2>Što uređujete kroz vrijeme i volatilnost</h2>
          <div className="budget-outcomes-grid">
            {timeVolatilityOutcomes.map(({ iconSrc, title }) => (
              <article className="budget-outcome-card" key={title}>
                <StoneSymbol
                  imageSrc={iconSrc}
                  className="stone-symbol--small topic-outcome-stone-symbol"
                />
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section
          className="topic-section time-tools-bridge"
          aria-labelledby="time-tools-bridge-title"
        >
          <div className="time-tools-bridge__header">
            <p className="topic-eyebrow">INTERAKTIVNI ALATI</p>
            <h2 id="time-tools-bridge-title">
              Istražite dugoročni trend kroz graf i interaktivni vodič
            </h2>
            <p>
              Model ne predviđa cijenu sutra, ali daje smiren vremenski okvir
              kada ga povežete s vlastitim proračunom.
            </p>
          </div>
          <div className="time-tools-bridge__grid">
            <a
              href={LONG_TERM_TREND_PATH}
              className="time-tools-bridge__card"
              data-link="time-tools-long-term-trend"
            >
              <span className="time-tools-bridge__icon" aria-hidden="true">
                <LineChart />
              </span>
              <span className="time-tools-bridge__eyebrow">
                Interaktivni graf
              </span>
              <h3>Interaktivni graf dugoročnog trenda i halving ciklusa</h3>
              <p>
                Usporedite povijesno kretanje, dugoročni trend i četverogodišnje
                cikluse u jednom mirnom pregledu.
              </p>
              <span className="time-tools-bridge__action">
                Otvorite interaktivni graf
                <ArrowRight aria-hidden="true" />
              </span>
            </a>
            <a
              href={LONG_TERM_TREND_GUIDE_PATH}
              className="time-tools-bridge__card time-tools-bridge__card--accent"
              data-link="time-tools-long-term-guide"
            >
              <span className="time-tools-bridge__icon" aria-hidden="true">
                <Compass />
              </span>
              <span className="time-tools-bridge__eyebrow">
                11 stanica · Korak po korak
              </span>
              <h3>
                Interaktivni vodič od zbrajanja do dugoročnog trenda — 11
                stanica
              </h3>
              <p>
                Postupno prođite kako nastaje potencijalni trend, što znači
                odstupanje i kako ga koristiti bez pogađanja tržišta.
              </p>
              <span className="time-tools-bridge__action">
                Krenite kroz 11 stanica
                <ArrowRight aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>

        <section className="topic-section budget-split-section">
          <article>
            <h2>
              Volatilnost nije greška,
              <br />{" "}
              nego cijena rasta
            </h2>
            <ul className="budget-check-list">
              {volatilityItems.map((item) => (
                <li key={item}>
                  <CheckCircle2 aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article>
            <h2>Kome je ovo korisno</h2>
            <ul className="budget-audience-list">
              {audienceItems.map(({ Icon, text }) => (
                <li key={text}>
                  <Icon aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="topic-section budget-guides-section">
          <h2>Vodiči iz ovog dijela</h2>
          <div className="budget-guides-grid time-volatility-guides-grid">
            {guideCards.map((card) => {
              const guide = findGuide(card.slug)

              if (!guide) {
                return null
              }

              return (
                <article className="budget-guide-card" key={guide.slug}>
                  <GuideCardCover guide={guide} />
                  <div>
                    <h3>{guide.title}</h3>
                    <p>{card.copy}</p>
                    <Button
                      asChild
                      variant="outline"
                      className="home-outline-button"
                    >
                      <a
                        href={guideHref(guide.slug)}
                        data-link="time-volatility-guide-card"
                      >
                        Pročitajte vodič
                      </a>
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="budget-principle-strip time-volatility-principle-strip">
          <div className="budget-principle-strip__mark">
            <img
              src="/bitcoin-logo.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="budget-principle-strip__copy">
            <h2>Vrijeme je saveznik. Volatilnost je učitelj.</h2>
            <p>Bitcoin ne uklanja neizvjesnost — daje vam pravila za nju.</p>
          </div>
          <ul>
            {timeVolatilityPrinciples.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ul>
        </section>

        <section className="budget-book-panel">
          <picture>
            <source
              srcSet="/images/bitcoin-kao-novac-cover.webp"
              type="image/webp"
            />
            <img
              src="/images/bitcoin-kao-novac-cover.jpg"
              alt="Naslovnica knjige Bitcoin kao novac"
              width="1024"
              height="1535"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div>
            <p className="topic-eyebrow">KNJIGA U NASTAJANJU</p>
            <h2>Bitcoin kao novac — knjiga u nastajanju</h2>
            <p>
              Ovi vodiči dio su sustava iz knjige “Bitcoin kao novac”. Knjiga
              povezuje bezvremenske principe novca s praktičnim koracima za
              svakodnevni život.
            </p>
            <div className="budget-book-panel__actions">
              <Button asChild className="cta-primary home-primary-button">
                <a
                  href={PRACTICAL_BITCOIN_STANDARD_URL}
                  data-link="time-volatility-book-section"
                >
                  Pogledajte sve vodiče
                </a>
              </Button>
              <Button asChild variant="outline" className="home-outline-button">
                <a
                  href={CONVERSATION_PATH}
                  data-cta="time-volatility-book-call"
                >
                  Dogovorite razgovor
                </a>
              </Button>
            </div>
          </div>
        </section>
        <BookChapterNav currentPart={6} variant="bottom" />
        <StandardCheckCta dataCta="time-volatility-standard-check" />
      </div>
    </>
  )
}
