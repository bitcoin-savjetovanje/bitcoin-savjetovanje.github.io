import {
  findGuide,
  guideHref,
  guidesIndexOrderedSlugs,
  guidesIndexPrimaryItems,
  type Guide,
} from "./guides"
import { audienceCanonical, type AudiencePage } from "./audiences"
import {
  selfCustodySeriesManifest,
} from "./self-custody/meta"
import {
  EMAIL,
  OG_IMAGE_URL,
  PAVAO_PAHLJINA_GITHUB_URL,
  PAVAO_PAHLJINA_IMAGE_URL,
  PAVAO_PAHLJINA_LINKEDIN_URL,
  PAVAO_PAHLJINA_PROFILE_URL,
  PAVAO_PAHLJINA_X_URL,
  SITE_URL,
  bitcoinStandardCheckSeo,
  businessBitcoinSeo,
  businessBitcoinOnePagerSeo,
  conversationSeo,
  guidesIndexSeo,
  missedBitcoinSeo,
  pavaoPahljinaSeo,
  privacySeo,
  samplePersonalBitcoinStandardSeo,
  securitySeo,
  selfCustodySeriesSeo,
  supportWorkSeo,
} from "./site"
import { businessBitcoinFaqs } from "./business"
import { missedBitcoinFaqs } from "./missedBitcoin"

type BreadcrumbItem = {
  name: string
  item: string
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  }
}

export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Bitcoin Savjetovanje",
        url: `${SITE_URL}/`,
        inLanguage: "hr-HR",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#pavao-pahljina`,
        name: "Pavao Pahljina",
        jobTitle: "Bitcoin savjetnik i autor",
        url: PAVAO_PAHLJINA_PROFILE_URL,
        image: PAVAO_PAHLJINA_IMAGE_URL,
        description: pavaoPahljinaSeo.description,
        email: EMAIL,
        sameAs: [
          PAVAO_PAHLJINA_LINKEDIN_URL,
          PAVAO_PAHLJINA_X_URL,
          PAVAO_PAHLJINA_GITHUB_URL,
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Bitcoin Savjetovanje",
        url: `${SITE_URL}/`,
        email: EMAIL,
        areaServed: ["Hrvatska", "Online"],
        founder: { "@id": `${SITE_URL}/#pavao-pahljina` },
        serviceType:
          "Individualno Bitcoin savjetovanje po Value for Value principu",
        description:
          "Individualno savjetovanje za Bitcoin strategiju, samostalno skrbništvo, sigurnost, Bitcoin Core, proračun i kontinuitet, bez unaprijed određene cijene. Nije financijsko, porezno, pravno ili računovodstveno savjetovanje, upravljanje imovinom ili skrbništvo nad Bitcoinom.",
        audience: [
          { "@type": "Audience", audienceType: "individuals" },
          { "@type": "Audience", audienceType: "families" },
          { "@type": "Audience", audienceType: "entrepreneurs" },
          { "@type": "Audience", audienceType: "business owners" },
        ],
      },
    ],
  }
}

export function supportWorkPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: supportWorkSeo.title,
        description: supportWorkSeo.description,
        url: supportWorkSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: [
          "Value for Value",
          "otvoreni Bitcoin vodiči",
          "javni edukativni rad",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Podržite rad", item: supportWorkSeo.canonical },
      ]),
    ],
  }
}

export function pavaoPahljinaProfileSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${PAVAO_PAHLJINA_PROFILE_URL}#profile-page`,
        name: pavaoPahljinaSeo.title,
        description: pavaoPahljinaSeo.description,
        url: PAVAO_PAHLJINA_PROFILE_URL,
        inLanguage: "hr-HR",
        dateModified: "2026-07-24",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#pavao-pahljina` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#pavao-pahljina`,
        name: "Pavao Pahljina",
        givenName: "Pavao",
        familyName: "Pahljina",
        jobTitle: "Bitcoin savjetnik i autor",
        description: pavaoPahljinaSeo.description,
        url: PAVAO_PAHLJINA_PROFILE_URL,
        image: PAVAO_PAHLJINA_IMAGE_URL,
        email: EMAIL,
        sameAs: [
          PAVAO_PAHLJINA_LINKEDIN_URL,
          PAVAO_PAHLJINA_X_URL,
          PAVAO_PAHLJINA_GITHUB_URL,
        ],
        knowsAbout: [
          "Bitcoin",
          "Bitcoin kao novac",
          "osobni Bitcoin standard",
          "Bitcoin sigurnost",
          "Bitcoin za tvrtke",
          "monetarna ekonomija",
        ],
        worksFor: { "@id": `${SITE_URL}/#service` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Bitcoin Savjetovanje",
        url: `${SITE_URL}/`,
        email: EMAIL,
        areaServed: ["Hrvatska", "Online"],
        founder: { "@id": `${SITE_URL}/#pavao-pahljina` },
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Pavao Pahljina", item: PAVAO_PAHLJINA_PROFILE_URL },
      ]),
    ],
  }
}

export function missedBitcoinPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Mogao sam kupiti Bitcoin ranije. Što sada?",
        description: missedBitcoinSeo.description,
        url: missedBitcoinSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "jesam li zakasnio u Bitcoin",
          "kada kupiti Bitcoin",
          "propustio sam Bitcoin",
          "kako početi s Bitcoinom",
          "osobni Bitcoin standard",
          "Bitcoin sigurnost",
        ],
        provider: { "@id": `${SITE_URL}/#service` },
      },
      {
        "@type": "FAQPage",
        mainEntity: missedBitcoinFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        {
          name: "Mogao sam kupiti Bitcoin ranije. Što sada?",
          item: missedBitcoinSeo.canonical,
        },
      ]),
    ],
  }
}

export function businessBitcoinPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin briefing za upravu i tvrtke",
        description: businessBitcoinSeo.description,
        url: businessBitcoinSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin briefing za upravu",
          "mapa poslovnih odluka",
          "podjela odgovornosti",
          "Bitcoin plaćanja",
          "poslovni novac",
          "pisani sažetak za upravu",
        ],
      },
      {
        "@type": "Service",
        name: "Bitcoin briefing za upravu",
        serviceType: "Zatvoreni i pripremljeni Bitcoin briefing za upravu",
        description:
          "Radni sastanak za vlasnika, upravu i financijski tim koji razdvaja poslovna pitanja, odgovornosti i potrebna stručna mišljenja te završava pisanim sažetkom. Ne uključuje upravljanje imovinom, skrbništvo, izvršavanje transakcija ni pravno, porezno, računovodstveno ili regulirano savjetovanje o kriptoimovini.",
        provider: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#service`,
          name: "Bitcoin Savjetovanje",
        },
        areaServed: ["Hrvatska", "Online"],
        audience: [
          { "@type": "BusinessAudience", audienceType: "uprave" },
          { "@type": "BusinessAudience", audienceType: "vlasnici i direktori" },
          { "@type": "BusinessAudience", audienceType: "financijski timovi" },
          { "@type": "BusinessAudience", audienceType: "hrvatske tvrtke" },
        ],
        url: businessBitcoinSeo.canonical,
      },
      {
        "@type": "FAQPage",
        mainEntity: businessBitcoinFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Bitcoin za tvrtke", item: businessBitcoinSeo.canonical },
      ]),
    ],
  }
}

export function businessBitcoinOnePagerPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Sažetak Bitcoin briefinga za upravu",
        description: businessBitcoinOnePagerSeo.description,
        url: businessBitcoinOnePagerSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin briefing za upravu",
          "poslovni povodi",
          "dnevni red briefinga",
          "pisani sažetak za upravu",
          "podjela odgovornosti",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Bitcoin za tvrtke", item: businessBitcoinSeo.canonical },
        {
          name: "Sažetak Bitcoin briefinga za upravu",
          item: businessBitcoinOnePagerSeo.canonical,
        },
      ]),
    ],
  }
}

export function conversationPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Individualni uvodni Bitcoin razgovor",
        description: conversationSeo.description,
        url: conversationSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Razgovor", item: conversationSeo.canonical },
      ]),
    ],
  }
}

export function samplePersonalBitcoinStandardPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Primjer osobnog Bitcoin standarda",
        description: samplePersonalBitcoinStandardSeo.description,
        url: samplePersonalBitcoinStandardSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        mainEntity: {
          "@type": "DigitalDocument",
          name: "Izmišljeni ogledni primjer osobnog Bitcoin standarda",
          description:
            "Ogledni pisani dokument s 18 stranica sadržaja i naslovnicom.",
          url: `${SITE_URL}/downloads/sample-osobni-bitcoin-standard.pdf`,
          encodingFormat: "application/pdf",
          numberOfPages: 19,
          inLanguage: "hr-HR",
          isAccessibleForFree: true,
        },
        about: [
          "osobni Bitcoin standard",
          "rezultat savjetodavnog procesa",
          "osobna pravila odluke",
          "Bitcoin kao novac",
          "proračun",
          "dug",
          "davanje",
          "neto imovina",
          "volatilnost",
          "Bitcoin sigurnost",
          "obiteljski pristup Bitcoinu",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        {
          name: "Primjer osobnog Bitcoin standarda",
          item: samplePersonalBitcoinStandardSeo.canonical,
        },
      ]),
    ],
  }
}

export function bitcoinStandardCheckPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Provjera osobnog Bitcoin standarda",
        description: bitcoinStandardCheckSeo.description,
        url: bitcoinStandardCheckSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "osobni Bitcoin standard",
          "interaktivna samoprocjena",
          "razumijevanje Bitcoina",
          "osobne financije",
          "život s Bitcoinom",
          "sigurnost i kontinuitet",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        {
          name: "Provjera osobnog Bitcoin standarda",
          item: bitcoinStandardCheckSeo.canonical,
        },
      ]),
    ],
  }
}

export function audiencePageSchema(page: AudiencePage) {
  const canonical = audienceCanonical(page)
  const serviceSchema =
    page.slug === "osobno"
      ? []
      : [
          {
            "@type": "Service",
            name: page.eyebrow,
            serviceType:
              "Bitcoin savjetovanje za osobni, obiteljski ili poslovni okvir odluka",
            description: page.seo.description,
            provider: {
              "@type": "ProfessionalService",
              "@id": `${SITE_URL}/#service`,
              name: "Bitcoin Savjetovanje",
            },
            areaServed: ["Hrvatska", "Online"],
            url: canonical,
          },
        ]

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: page.title,
        description: page.seo.description,
        url: canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin savjetovanje",
          "osobni Bitcoin standard",
          "sustav odluka",
          "Bitcoin kao novac",
          page.eyebrow,
        ],
      },
      ...serviceSchema,
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: page.eyebrow, item: canonical },
      ]),
    ],
  }
}

function resolveGuideTopics(guide: Guide): string[] {
  switch (guide.slug) {
    case "zasto-ne-podrzavam-bip-110-prostor-u-bloku-i-buducnost-bitcoina-kao-novca":
    case "bip-110-vodic":
      return [
        "Bitcoin",
        "BIP-110",
        "prostor u bloku",
        "Bitcoin protokol",
        "OP_RETURN",
        "Lightning Network",
        "samostalno skrbništvo",
      ]
    case "nadogradnja-bitcoin-kriptografije":
      return [
        "Bitcoin",
        "Bitcoin kriptografija",
        "kvantna otpornost",
        "sigurnost protokola",
        "Taproot",
        "Bitcoin kao novac",
      ]
    case "zaba-bitcoin-etf-certifikat":
      return [
        "Bitcoin ETF",
        "UniCredit certifikat",
        "Zagrebačka banka",
        "strukturirani certifikat",
        "zaštita glavnice",
        "rizik izdavatelja",
        "samostalno skrbništvo",
      ]
    case "bitcoin-core-standard":
      return [
        "Bitcoin Core Standard",
        "Bitcoin Core",
        "offline potpisivanje",
        "watch-only wallet",
        "PSBT",
        "Bitcoin Core wallet backup",
        "obiteljski Bitcoin trezor",
      ]
  }

  if (guide.series?.id === "bitcoin-core-self-custody") {
    return [
      "Bitcoin Core",
      "samostalna pohrana",
      "Debian Linux",
      "GPG backup",
      "offline potpisivanje",
      "PSBT",
      "model prijetnji",
      "vlastiti čvor",
    ]
  }

  switch (guide.category) {
    case "Osobni proračun nulte osnove":
      return [
        "osobni proračun nulte osnove",
        "proračun",
        "stvarni višak",
        "upravljanje novcem",
        "osobni Bitcoin standard",
      ]
    case "Život bez duga":
      return [
        "život bez duga",
        "razduživanje",
        "osobni dug",
        "stvarni višak",
        "osobni Bitcoin standard",
      ]
    case "Davanje":
      return [
        "davanje",
        "zahvalnost",
        "osobni proračun nulte osnove",
        "osobni Bitcoin standard",
      ]
    case "Bitcoin kao novac":
      return [
        "Bitcoin",
        "Bitcoin kao novac",
        "kupovna moć",
        "monetarna ekonomija",
        "osobni Bitcoin standard",
      ]
    case "Neto imovina":
      return [
        "neto imovina",
        "Bitcoin u neto imovini",
        "Pravilo trećina",
        "likvidnost",
        "alokacija imovine",
        "osobni Bitcoin standard",
      ]
    case "Vrijeme i volatilnost":
      return [
        "Bitcoin volatilnost",
        "dugoročni trend",
        "ciklusi",
        "kupovna moć",
        "osobni Bitcoin standard",
      ]
    case "Sigurnost i obitelj":
      return [
        "Bitcoin sigurnost",
        "samostalno skrbništvo",
        "obiteljski kontinuitet",
        "plan oporavka",
        "Bitcoin Core",
      ]
    case "Poslovanje":
      return [
        "Bitcoin u poslovanju",
        "poslovna riznica",
        "Bitcoin plaćanja",
        "novčani tok",
        "upravljanje poslovnim rizicima",
      ]
    default:
      return ["Bitcoin", "osobni Bitcoin standard", "Bitcoin Savjetovanje"]
  }
}

export function guideSchema(guide: Guide) {
  const guideUrl = `${SITE_URL}${guideHref(guide.slug)}`
  const guideImageUrl = guide.cover?.src
    ? `${SITE_URL}${guide.cover.src}`
    : OG_IMAGE_URL
  const faqSchema = guide.faq?.length
    ? [
        {
          "@type": "FAQPage",
          mainEntity: guide.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        },
      ]
    : []
  const guideTopics = resolveGuideTopics(guide)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        url: guideUrl,
        mainEntityOfPage: guideUrl,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        inLanguage: "hr-HR",
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#pavao-pahljina`,
          name: "Pavao Pahljina",
        },
        publisher: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#service`,
          name: "Bitcoin Savjetovanje",
        },
        image: guideImageUrl,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: guideTopics,
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Vodiči", item: guidesIndexSeo.canonical },
        { name: guide.title, item: guideUrl },
      ]),
      ...faqSchema,
    ],
  }
}

export function guidesIndexSchema() {
  const primaryGuideNames = new Map(
    guidesIndexPrimaryItems.map((guide) => [guide.slug, guide.title])
  )

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Bitcoin vodiči i istraživačke bilješke",
        description: guidesIndexSeo.description,
        url: guidesIndexSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: guidesIndexOrderedSlugs.flatMap((slug, index) => {
            const guide = findGuide(slug)

            if (!guide) {
              return []
            }

            return [
              {
                "@type": "ListItem",
                position: index + 1,
                name: primaryGuideNames.get(slug) ?? guide.title,
                url: `${SITE_URL}${guideHref(guide.slug)}`,
              },
            ]
          }),
        },
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Vodiči", item: guidesIndexSeo.canonical },
      ]),
    ],
  }
}

export function securityPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin sigurnost i skrbništvo",
        description: securitySeo.description,
        url: securitySeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        {
          name: "Bitcoin sigurnost i skrbništvo",
          item: securitySeo.canonical,
        },
      ]),
    ],
  }
}

export function privacyPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Privatnost i podaci",
        description: privacySeo.description,
        url: privacySeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Privatnost i podaci", item: privacySeo.canonical },
      ]),
    ],
  }
}

export function selfCustodySeriesPageSchema() {
  const publishedItems = selfCustodySeriesManifest.flatMap((item, index) => {
    const guide = findGuide(item.slug)

    if (!guide) {
      return []
    }

    return [
      {
        "@type": "ListItem",
        position: index + 1,
        name: guide.title,
        url: `${SITE_URL}${guideHref(guide.slug)}`,
      },
    ]
  })

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Potpuni vodič za Bitcoin Core samostalnu pohranu",
        description: selfCustodySeriesSeo.description,
        url: selfCustodySeriesSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: publishedItems,
        },
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Vodiči", item: guidesIndexSeo.canonical },
        {
          name: "Bitcoin Core samostalna pohrana",
          item: selfCustodySeriesSeo.canonical,
        },
      ]),
    ],
  }
}
