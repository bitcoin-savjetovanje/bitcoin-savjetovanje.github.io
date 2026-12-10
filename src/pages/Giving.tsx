import {
  BookOpen,
  Briefcase,
  CalendarDays,
  CheckCircle2,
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
import { givingRoute } from "@/content/clientRoutes"
import { findGuide, guideHref } from "@/content/guides"
import {
  CONVERSATION_PATH,
  PRACTICAL_BITCOIN_STANDARD_URL,
} from "@/content/site"

type GivingOutcome = {
  iconSrc: string
  title: string
}

const givingOutcomes: GivingOutcome[] = [
  {
    iconSrc: "/images/stone-symbols/davanje-uciniti-pravilom.webp",
    title: "Davanje učiniti pravilom",
  },
  {
    iconSrc: "/images/stone-symbols/jacati-zahvalnost-i-mir.webp",
    title: "Jačati zahvalnost i mir",
  },
  {
    iconSrc: "/images/stone-symbols/siriti-kapacitet-za-stvaranje.webp",
    title: "Širiti kapacitet za stvaranje",
  },
  {
    iconSrc: "/images/stone-symbols/vratiti-novcu-mjeru.webp",
    title: "Vratiti novcu mjeru",
  },
  {
    iconSrc: "/images/stone-symbols/uciniti-odnose-vidljivima.webp",
    title: "Učiniti odnose vidljivima",
  },
  {
    iconSrc: "/images/stone-symbols/davanje-za-pojedinca-obitelj-posao.webp",
    title: "Davanje za pojedinca, obitelj i posao",
  },
]

const ruleItems = [
  "Više zahvalnosti — redovito davanje vraća pažnju na ono što već imate.",
  "Više mira — novac prestaje biti samo obrana od straha.",
  "Više širine — otvorena ruka širi kapacitet za stvaranje vrijednosti.",
  "Zdraviji odnos prema novcu — tvrdi novac, meko srce.",
]

const audienceItems = [
  {
    Icon: User,
    text: "Pojedincima koji žele uvesti davanje u svoj sustav odluka.",
  },
  {
    Icon: Users,
    text: "Obiteljima koje žele zajedno odrediti pravilo davanja.",
  },
  {
    Icon: Briefcase,
    text: "Poduzetnicima koji žele spojiti vrijednosti i novac.",
  },
  {
    Icon: Users,
    text: "Onima koji već imaju Bitcoin, ali žele urediti i odnos prema novcu.",
  },
]

const guideCards = [
  {
    slug: "davanje-u-proracunu-nulte-osnove",
    title: "Davanje mijenja odnos prema novcu",
    copy: "Zašto tvrdi novac traži otvorenu ruku i kako davanje vraća mjeru novcu.",
  },
  {
    slug: "davanje-bez-duga",
    title: "Davanje bez duga",
    copy: "Zašto velikodušnost traži red u vlastitim obvezama i kako dati iz stvarnog viška bez stvaranja novog tereta.",
  },
  {
    slug: "novac-dolazi-od-ljudi",
    title: "Novac dolazi od ljudi",
    copy: "Kako davanje podsjeća da novac nije apstraktan broj, nego odnos odgovornosti i povjerenja među ljudima.",
  },
]

const givingPrinciples = [
  "Zahvalnost gradi mir.",
  "Otvorena ruka gradi odnose.",
  "Davanje vraća novcu mjeru.",
]

export function Giving() {
  return (
    <>
      <Seo {...givingRoute} />

      <div className="topic-page giving-page">
        <TopicHero
          className="giving-hero-v2"
          theme="giving"
          eyebrow="DIO III · OTVORENA RUKA U TVRDOM NOVCU"
          title="Davanje"
          lead="Davanje mijenja odnos prema novcu."
          body="Davanje nije višak nego pravilo. Redovito davanje vraća novcu mjeru, čovjeku mir, a odnosima širinu. Kada je davanje dio sustava, jačamo kapacitet za stvaranje vrijednosti. Tvrdi novac ne smije proizvesti tvrdo srce."
          image={{
            webpSrc: "/images/davanje-hero-20260521.webp",
            src: "/images/davanje-hero-20260521.jpg",
            alt: "Mediteranska radna scena s bilježnicom davanja, kamenim reljefom otvorene ruke i pogledom na more",
            width: 1672,
            height: 941,
            objectPosition: "54% 52%",
          }}
          actions={[
            {
              label: "Rezervirajte razgovor",
              href: CONVERSATION_PATH,
              dataCta: "giving-intro-call",
              icon: <CalendarDays className="size-4" aria-hidden="true" />,
            },
            {
              label: "Pregledajte vodiče",
              href: PRACTICAL_BITCOIN_STANDARD_URL,
              dataLink: "giving-guides",
              icon: <BookOpen className="size-4" aria-hidden="true" />,
              variant: "secondary",
            },
          ]}
        />

        <BookChapterNav currentPart={3} variant="top" />

        <section className="topic-section budget-outcomes-section">
          <h2>Što uređujete kroz davanje</h2>
          <div className="budget-outcomes-grid">
            {givingOutcomes.map(({ iconSrc, title }) => (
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

        <section className="topic-section budget-split-section">
          <article>
            <h2>
              Davanje nije višak,
              <br />{" "}
              nego pravilo
            </h2>
            <ul className="budget-check-list">
              {ruleItems.map((item) => (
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
          <div className="budget-guides-grid">
            {guideCards.map((card) => {
              const guide = findGuide(card.slug)

              if (!guide) {
                return null
              }

              return (
                <article className="budget-guide-card" key={card.title}>
                  <GuideCardCover guide={guide} />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.copy}</p>
                    <Button
                      asChild
                      variant="outline"
                      className="home-outline-button"
                    >
                      <a
                        href={guideHref(guide.slug)}
                        data-link="giving-guide-card"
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

        <section className="budget-principle-strip">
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
            <h2>Davanje je dio reda.</h2>
            <p>Bitcoin ne uklanja potrebu za davanjem — pojačava je.</p>
          </div>
          <ul>
            {givingPrinciples.map((principle) => (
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
                  data-link="giving-book-section"
                >
                  Pogledajte sve vodiče
                </a>
              </Button>
              <Button asChild variant="outline" className="home-outline-button">
                <a href={CONVERSATION_PATH} data-cta="giving-book-call">
                  Dogovorite razgovor
                </a>
              </Button>
            </div>
          </div>
        </section>
        <BookChapterNav currentPart={3} variant="bottom" />
        <StandardCheckCta dataCta="giving-standard-check" />
      </div>
    </>
  )
}
