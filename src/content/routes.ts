import {
  audienceCanonical,
  audiencePages,
  type AudienceSlug,
} from "./audiences"
import { guideHref, guides } from "./guides"
import { resolveGuideCover } from "./guideVisuals"
import {
  audiencePageSchema,
  breadcrumbSchema,
  businessBitcoinOnePagerPageSchema,
  businessBitcoinPageSchema,
  bitcoinStandardCheckPageSchema,
  conversationPageSchema,
  guideSchema,
  guidesIndexSchema,
  homeSchema,
  missedBitcoinPageSchema,
  pavaoPahljinaProfileSchema,
  privacyPageSchema,
  samplePersonalBitcoinStandardPageSchema,
  securityPageSchema,
  selfCustodySeriesPageSchema,
  supportWorkPageSchema,
} from "./schema"
import {
  SITE_UPDATED_AT,
  SITE_URL,
  BITCOIN_GOLD_PATH,
  BITCOIN_TODAY_PATH,
  BUDGET_ZERO_PATH,
  CANON_PATH,
  SELF_CUSTODY_SERIES_PATH,
  bitcoinGoldSeo,
  budgetSeo,
  budgetZeroSeo,
  bitcoinMoneySeo,
  bitcoinStandardCheckSeo,
  bitcoinTodaySeo,
  businessBitcoinSeo,
  businessBitcoinOnePagerSeo,
  canonSiteSeo,
  conversationSeo,
  custodySecuritySeo,
  debtSeo,
  givingSeo,
  guidesIndexSeo,
  homeSeo,
  netWorthSeo,
  MISSED_BITCOIN_PATH,
  missedBitcoinSeo,
  PAVAO_PAHLJINA_PATH,
  pavaoPahljinaSeo,
  privacySeo,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  samplePersonalBitcoinStandardSeo,
  securitySeo,
  selfCustodySeriesSeo,
  SUPPORT_WORK_PATH,
  supportWorkSeo,
  timeVolatilitySeo,
  longTermTrendSeo,
  longTermTrendGuideSeo,
  howBitcoinWorksSeo,
} from "./site"
import { guideCoverSocialImage, socialImages } from "./socialImages"
import {
  HOW_BITCOIN_CURRICULUM,
  HOW_BITCOIN_POTVRDA_PATH,
} from "./howBitcoinWorksCurriculum"

export type RouteType =
  | "home"
  | "pavao-pahljina"
  | "budget"
  | "budget-zero"
  | "debt"
  | "giving"
  | "bitcoin-money"
  | "net-worth"
  | "time-volatility"
  | "long-term-trend"
  | "long-term-trend-guide"
  | "bitcoin-gold"
  | "canon"
  | "how-bitcoin-works"
  | "bitcoin-today"
  | "custody-security"
  | "missed-bitcoin"
  | "business-bitcoin"
  | "business-bitcoin-one-pager"
  | "conversation"
  | "support-work"
  | "sample-personal-bitcoin-standard"
  | "bitcoin-standard-check"
  | "audience"
  | "guides-index"
  | "self-custody-series"
  | "guide"
  | "security"
  | "privacy"
  | "not-found"
export type RouteOgType = "website" | "article"

export type RouteMeta = {
  path: string
  title: string
  description: string
  canonical: string
  ogTitle?: string
  ogDescription?: string
  schema: unknown
  type: RouteType
  lastmod: string
  ogType: RouteOgType
  ogImage: string
  ogImageWidth: number
  ogImageHeight: number
  ogImageAlt?: string
  publishedAt?: string
  modifiedAt?: string
  articleSection?: string
  includeInSitemap?: boolean
}

export const homeRoute: RouteMeta = {
  path: "/",
  title: homeSeo.title,
  description: homeSeo.description,
  canonical: `${SITE_URL}/`,
  schema: homeSchema(),
  type: "home",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.home,
}

export const pavaoPahljinaRoute: RouteMeta = {
  path: PAVAO_PAHLJINA_PATH,
  title: pavaoPahljinaSeo.title,
  description: pavaoPahljinaSeo.description,
  canonical: pavaoPahljinaSeo.canonical,
  schema: pavaoPahljinaProfileSchema(),
  type: "pavao-pahljina",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.pavaoPahljina,
}

export const guidesIndexRoute: RouteMeta = {
  path: "/vodici/",
  title: guidesIndexSeo.title,
  description: guidesIndexSeo.description,
  canonical: guidesIndexSeo.canonical,
  schema: guidesIndexSchema(),
  type: "guides-index",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.guidesIndex,
}

export const budgetRoute: RouteMeta = {
  path: "/proracun/",
  title: budgetSeo.title,
  description: budgetSeo.description,
  canonical: budgetSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Proračun",
        description: budgetSeo.description,
        url: budgetSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "proračun",
          "osobni Bitcoin standard",
          "stvarni višak",
          "upravljanje novcem",
          "Bitcoin kao novac",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Proračun", item: budgetSeo.canonical },
      ]),
    ],
  },
  type: "budget",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.budget,
}

export const budgetZeroRoute: RouteMeta = {
  path: BUDGET_ZERO_PATH,
  title: budgetZeroSeo.title,
  description: budgetZeroSeo.description,
  canonical: budgetZeroSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Proračun nulte razine",
        description: budgetZeroSeo.description,
        url: budgetZeroSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "proračun nulte razine",
          "raspodjela novca",
          "osobni proračun",
          "računi i stanja",
          "stvarni višak",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Proračun", item: budgetSeo.canonical },
        {
          name: "Proračun nulte razine",
          item: budgetZeroSeo.canonical,
        },
      ]),
    ],
  },
  type: "budget-zero",
  lastmod: "2026-07-17",
  ogType: "website",
  ...socialImages.budget,
}

export const debtRoute: RouteMeta = {
  path: "/dug/",
  title: debtSeo.title,
  description: debtSeo.description,
  canonical: debtSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Dug",
        description: debtSeo.description,
        url: debtSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "dug",
          "razduživanje",
          "osobni Bitcoin standard",
          "stvarni višak",
          "Bitcoin kao novac",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Dug", item: debtSeo.canonical },
      ]),
    ],
  },
  type: "debt",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.debt,
}

export const givingRoute: RouteMeta = {
  path: "/davanje/",
  title: givingSeo.title,
  description: givingSeo.description,
  canonical: givingSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Davanje",
        description: givingSeo.description,
        url: givingSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "davanje",
          "zahvalnost",
          "osobni Bitcoin standard",
          "proračun",
          "Bitcoin kao novac",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Davanje", item: givingSeo.canonical },
      ]),
    ],
  },
  type: "giving",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.giving,
}

export const bitcoinMoneyRoute: RouteMeta = {
  path: "/bitcoin-kao-novac/",
  title: bitcoinMoneySeo.title,
  description: bitcoinMoneySeo.description,
  canonical: bitcoinMoneySeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin kao primarni novac",
        description: bitcoinMoneySeo.description,
        url: bitcoinMoneySeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin kao primarni novac",
          "osobni Bitcoin standard",
          "operativni saldo u eurima",
          "proračun nulte osnove",
          "potrošnja",
          "dug",
          "neto imovina",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Bitcoin kao novac", item: bitcoinMoneySeo.canonical },
      ]),
    ],
  },
  type: "bitcoin-money",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.bitcoinMoney,
}

export const netWorthRoute: RouteMeta = {
  path: "/bitcoin-i-neto-imovina/",
  title: netWorthSeo.title,
  description: netWorthSeo.description,
  canonical: netWorthSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin i neto imovina",
        description: netWorthSeo.description,
        url: netWorthSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin i neto imovina",
          "neto imovina",
          "Pravilo trećina",
          "likvidnost",
          "osobni Bitcoin standard",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Bitcoin i neto imovina", item: netWorthSeo.canonical },
      ]),
    ],
  },
  type: "net-worth",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.netWorth,
}

export const timeVolatilityRoute: RouteMeta = {
  path: "/bitcoin-vrijeme-i-volatilnost/",
  title: timeVolatilitySeo.title,
  description: timeVolatilitySeo.description,
  canonical: timeVolatilitySeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin, vrijeme i volatilnost",
        description: timeVolatilitySeo.description,
        url: timeVolatilitySeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin, vrijeme i volatilnost",
          "dugoročni trend",
          "volatilnost",
          "ciklusi",
          "osobni Bitcoin standard",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        {
          name: "Bitcoin, vrijeme i volatilnost",
          item: timeVolatilitySeo.canonical,
        },
      ]),
    ],
  },
  type: "time-volatility",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.timeVolatility,
}

export const longTermTrendRoute: RouteMeta = {
  path: "/dugorocni-trend/",
  title: longTermTrendSeo.title,
  description: longTermTrendSeo.description,
  canonical: longTermTrendSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Dugoročni trend Bitcoina",
        description: longTermTrendSeo.description,
        url: longTermTrendSeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "dugoročni trend Bitcoina",
          "power-law model",
          "halving ciklusi",
          "korijenska skala",
          "povijesna cijena Bitcoina",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Dugoročni trend Bitcoina", item: longTermTrendSeo.canonical },
      ]),
    ],
  },
  type: "long-term-trend",
  lastmod: "2026-07-17",
  ogType: "website",
  ...socialImages.timeVolatility,
}

export const longTermTrendGuideRoute: RouteMeta = {
  path: "/dugorocni-trend/vodic/",
  title: longTermTrendGuideSeo.title,
  description: longTermTrendGuideSeo.description,
  canonical: longTermTrendGuideSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: "Od zbrajanja do dugoročnog trenda — Interaktivni vodič",
        description: longTermTrendGuideSeo.description,
        url: longTermTrendGuideSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        learningResourceType: "Interaktivni vodič",
        educationalLevel: "Početna razina",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "power-law model Bitcoina",
          "potencije i korjenovanje",
          "logaritamska skala",
          "trigonometrija i val W0",
          "koeficijent R2 i CAGR",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Dugoročni trend Bitcoina", item: longTermTrendSeo.canonical },
        { name: "Interaktivni vodič", item: longTermTrendGuideSeo.canonical },
      ]),
    ],
  },
  type: "long-term-trend-guide",
  lastmod: "2026-12-09",
  ogType: "website",
  ...socialImages.longTermTrendGuide,
}

export const howBitcoinWorksRoute: RouteMeta = {
  path: "/kako-bitcoin-radi/",
  title: howBitcoinWorksSeo.title,
  description: howBitcoinWorksSeo.description,
  canonical: howBitcoinWorksSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: "Kako Bitcoin radi — interaktivni vodič",
        description: howBitcoinWorksSeo.description,
        url: howBitcoinWorksSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        educationalLevel: "Beginner to Intermediate",
        learningResourceType: "Interactive Simulation",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "kako Bitcoin radi",
          "SHA-256",
          "digitalni potpisi",
          "UTXO",
          "mempool",
          "Proof of Work rudarenje",
          "prilagodba težine",
          "halving",
          "puni čvorovi",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Kako Bitcoin radi", item: howBitcoinWorksSeo.canonical },
      ]),
    ],
  },
  type: "how-bitcoin-works",
  lastmod: "2026-12-09",
  ogType: "website",
  ...socialImages.howBitcoinWorks,
}

export const howBitcoinWorksLessonRouteMetas: RouteMeta[] = [
  ...HOW_BITCOIN_CURRICULUM.map(
    (step): RouteMeta => ({
      path: step.path,
      title: `${step.number}. ${step.title} | Kako Bitcoin radi`,
      description: step.lead,
      canonical: `${SITE_URL}${step.path}`,
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LearningResource",
            name: `${step.number}. ${step.title}`,
            description: step.lead,
            url: `${SITE_URL}${step.path}`,
            inLanguage: "hr-HR",
            isAccessibleForFree: true,
            learningResourceType: "Interactive 3D Simulation",
            isPartOf: {
              "@type": "LearningResource",
              name: "Kako Bitcoin radi — interaktivni vodič",
              url: howBitcoinWorksSeo.canonical,
            },
          },
          breadcrumbSchema([
            { name: "Početna", item: `${SITE_URL}/` },
            { name: "Kako Bitcoin radi", item: howBitcoinWorksSeo.canonical },
            { name: `${step.number}. ${step.title}`, item: `${SITE_URL}${step.path}` },
          ]),
        ],
      },
      type: "how-bitcoin-works",
      lastmod: "2026-12-11",
      ogType: "website",
      ...socialImages.howBitcoinWorks,
    })
  ),
  {
    path: HOW_BITCOIN_POTVRDA_PATH,
    title: "Potvrda razumijevanja | Kako Bitcoin radi",
    description:
      "Završni sažetak svih devet koraka Bitcoin protokola, pregled otključanih pečata i preuzimanje potvrde.",
    canonical: `${SITE_URL}${HOW_BITCOIN_POTVRDA_PATH}`,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LearningResource",
          name: "Potvrda razumijevanja Bitcoin protokola",
          description:
            "Završni sažetak svih devet koraka Bitcoin protokola i pregled otključanih pečata.",
          url: `${SITE_URL}${HOW_BITCOIN_POTVRDA_PATH}`,
          inLanguage: "hr-HR",
          isAccessibleForFree: true,
        },
        breadcrumbSchema([
          { name: "Početna", item: `${SITE_URL}/` },
          { name: "Kako Bitcoin radi", item: howBitcoinWorksSeo.canonical },
          {
            name: "Potvrda razumijevanja",
            item: `${SITE_URL}${HOW_BITCOIN_POTVRDA_PATH}`,
          },
        ]),
      ],
    },
    type: "how-bitcoin-works",
    lastmod: "2026-12-11",
    ogType: "website",
    ...socialImages.howBitcoinWorks,
  },
]

export const bitcoinTodayRoute: RouteMeta = {
  path: BITCOIN_TODAY_PATH,
  title: bitcoinTodaySeo.title,
  description: bitcoinTodaySeo.description,
  canonical: bitcoinTodaySeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin danas",
        description: bitcoinTodaySeo.description,
        url: bitcoinTodaySeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "cijena Bitcoina",
          "Bitcoin blokovi",
          "Bitcoin naknade",
          "Bitcoin mempool",
          "Bitcoin hash rate",
          "Bitcoin težina mreže",
          "Bitcoin halving",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Bitcoin danas", item: bitcoinTodaySeo.canonical },
      ]),
    ],
  },
  type: "bitcoin-today",
  lastmod: "2026-07-20",
  ogType: "website",
  ...socialImages.timeVolatility,
}

export const custodySecurityRoute: RouteMeta = {
  path: "/skrbnistvo-i-sigurnost/",
  title: custodySecuritySeo.title,
  description: custodySecuritySeo.description,
  canonical: custodySecuritySeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin skrbništvo i oporavak",
        description: custodySecuritySeo.description,
        url: custodySecuritySeo.canonical,
        inLanguage: "hr-HR",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin skrbništvo i oporavak",
          "modeli skrbništva",
          "samostalno skrbništvo",
          "slojeviti model",
          "suradnički model",
          "privatni ključevi",
          "sigurnosna kopija",
          "plan oporavka",
          "sigurnosni kontinuitet",
          "pravno nasljeđivanje",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        {
          name: "Bitcoin skrbništvo i oporavak",
          item: custodySecuritySeo.canonical,
        },
      ]),
    ],
  },
  type: "custody-security",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.custodySecurity,
}

export const missedBitcoinRoute: RouteMeta = {
  path: MISSED_BITCOIN_PATH,
  title: missedBitcoinSeo.title,
  description: missedBitcoinSeo.description,
  canonical: missedBitcoinSeo.canonical,
  schema: missedBitcoinPageSchema(),
  type: "missed-bitcoin",
  lastmod: "2026-07-22",
  ogType: "website",
  ...socialImages.missedBitcoin,
}

export const businessBitcoinRoute: RouteMeta = {
  path: "/za-tvrtke/",
  title: businessBitcoinSeo.title,
  description: businessBitcoinSeo.description,
  canonical: businessBitcoinSeo.canonical,
  schema: businessBitcoinPageSchema(),
  type: "business-bitcoin",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.businessBitcoin,
}

export const businessBitcoinOnePagerRoute: RouteMeta = {
  path: "/za-tvrtke/one-pager/",
  title: businessBitcoinOnePagerSeo.title,
  description: businessBitcoinOnePagerSeo.description,
  canonical: businessBitcoinOnePagerSeo.canonical,
  schema: businessBitcoinOnePagerPageSchema(),
  type: "business-bitcoin-one-pager",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.businessBitcoin,
}

export const conversationRoute: RouteMeta = {
  path: "/razgovor/",
  title: conversationSeo.title,
  description: conversationSeo.description,
  canonical: conversationSeo.canonical,
  schema: conversationPageSchema(),
  type: "conversation",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.conversation,
}

export const supportWorkRoute: RouteMeta = {
  path: SUPPORT_WORK_PATH,
  title: supportWorkSeo.title,
  description: supportWorkSeo.description,
  canonical: supportWorkSeo.canonical,
  schema: supportWorkPageSchema(),
  type: "support-work",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.guidesIndex,
}

export const samplePersonalBitcoinStandardRoute: RouteMeta = {
  path: SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  title: samplePersonalBitcoinStandardSeo.title,
  description: samplePersonalBitcoinStandardSeo.description,
  canonical: samplePersonalBitcoinStandardSeo.canonical,
  schema: samplePersonalBitcoinStandardPageSchema(),
  type: "sample-personal-bitcoin-standard",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.samplePersonalBitcoinStandard,
}

export const bitcoinStandardCheckRoute: RouteMeta = {
  path: "/provjera-bitcoin-standarda/",
  title: bitcoinStandardCheckSeo.title,
  description: bitcoinStandardCheckSeo.description,
  canonical: bitcoinStandardCheckSeo.canonical,
  schema: bitcoinStandardCheckPageSchema(),
  type: "bitcoin-standard-check",
  lastmod: "2026-07-22",
  ogType: "website",
  ...socialImages.bitcoinStandardCheck,
}

export const audienceRouteMetas: RouteMeta[] = audiencePages.map((page) => ({
  path: page.path,
  title: page.seo.title,
  description: page.seo.description,
  canonical: audienceCanonical(page),
  schema: audiencePageSchema(page),
  type: "audience",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.audiences[page.slug],
}))

export const guideRouteMetas: RouteMeta[] = guides.map((guide) => {
  const cover = resolveGuideCover(guide)
  return {
    path: `/vodici/${guide.slug}`,
    title: `${guide.seoTitle ?? guide.title} | Bitcoin Savjetovanje`,
    description: guide.metaDescription,
    canonical: `${SITE_URL}${guideHref(guide.slug)}`,
    ogTitle: guide.ogTitle ?? guide.title,
    ogDescription: guide.ogDescription ?? guide.metaDescription,
    ogImageAlt: cover.alt || guide.title,
    publishedAt: guide.publishedAt,
    modifiedAt: guide.updatedAt || guide.publishedAt,
    articleSection: guide.category,
    schema: guideSchema(guide),
    type: "guide",
    lastmod:
      guide.updatedAt > SITE_UPDATED_AT ? guide.updatedAt : SITE_UPDATED_AT,
    ogType: "article",
    ...guideCoverSocialImage(cover.src),
  }
})

export const guideAliasRouteMetas: RouteMeta[] = guides.flatMap((guide) => {
  const cover = resolveGuideCover(guide)
  const coverSocialImage = guideCoverSocialImage(cover.src)
  return (guide.previousSlugs ?? []).map((previousSlug) => ({
    path: `/vodici/${previousSlug}`,
    title: `${guide.seoTitle ?? guide.title} | Bitcoin Savjetovanje`,
    description: guide.metaDescription,
    canonical: `${SITE_URL}${guideHref(guide.slug)}`,
    ogTitle: guide.ogTitle ?? guide.title,
    ogDescription: guide.ogDescription ?? guide.metaDescription,
    ogImageAlt: cover.alt || guide.title,
    publishedAt: guide.publishedAt,
    modifiedAt: guide.updatedAt || guide.publishedAt,
    articleSection: guide.category,
    schema: guideSchema(guide),
    type: "guide" as const,
    lastmod: guide.updatedAt,
    ogType: "article" as const,
    ...coverSocialImage,
    includeInSitemap: false,
  }))
})

export const selfCustodySeriesRoute: RouteMeta = {
  path: SELF_CUSTODY_SERIES_PATH,
  title: selfCustodySeriesSeo.title,
  description: selfCustodySeriesSeo.description,
  canonical: selfCustodySeriesSeo.canonical,
  schema: selfCustodySeriesPageSchema(),
  type: "self-custody-series",
  lastmod: "2026-12-08",
  ogType: "website",
  ...socialImages.custodySecurity,
}

export const securityRoute: RouteMeta = {
  path: "/sigurnost/",
  title: securitySeo.title,
  description: securitySeo.description,
  canonical: securitySeo.canonical,
  schema: securityPageSchema(),
  type: "security",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.security,
}

export const privacyRoute: RouteMeta = {
  path: "/privatnost/",
  title: privacySeo.title,
  description: privacySeo.description,
  canonical: privacySeo.canonical,
  schema: privacyPageSchema(),
  type: "privacy",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.privacy,
}

export const bitcoinGoldRoute: RouteMeta = {
  path: BITCOIN_GOLD_PATH,
  title: bitcoinGoldSeo.title,
  description: bitcoinGoldSeo.description,
  canonical: bitcoinGoldSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bitcoin i zlato: dugoročni trend demonetizacije",
        description: bitcoinGoldSeo.description,
        url: bitcoinGoldSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin i zlato",
          "grami zlata po Bitcoinu",
          "demonetizacija zlata",
          "zakon potencije",
          "power-law model",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Dugoročni trend Bitcoina", item: longTermTrendSeo.canonical },
        { name: "Bitcoin i zlato", item: bitcoinGoldSeo.canonical },
      ]),
    ],
  },
  type: "bitcoin-gold",
  lastmod: "2026-12-10",
  ogType: "website",
  ...socialImages.timeVolatility,
}

export const canonRoute: RouteMeta = {
  path: CANON_PATH,
  title: canonSiteSeo.title,
  description: canonSiteSeo.description,
  canonical: canonSiteSeo.canonical,
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Javni dnevnik provjere i inženjerski kanon",
        description: canonSiteSeo.description,
        url: canonSiteSeo.canonical,
        inLanguage: "hr-HR",
        isAccessibleForFree: true,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Bitcoin Savjetovanje",
        },
        about: [
          "Bitcoin Core v32.1",
          "Debian 13 Stable",
          "GnuPG AES-256",
          "offline PSBT",
          "dnevnik provjere",
          "Value for Value",
        ],
      },
      breadcrumbSchema([
        { name: "Početna", item: `${SITE_URL}/` },
        { name: "Inženjerski kanon", item: canonSiteSeo.canonical },
      ]),
    ],
  },
  type: "canon",
  lastmod: "2026-12-10",
  ogType: "website",
  ...socialImages.custodySecurity,
}

export const notFoundRoute: RouteMeta = {
  path: "/404",
  title: "Stranica nije pronađena | Bitcoin Savjetovanje",
  description: "Stranica koju tražite ne postoji.",
  canonical: `${SITE_URL}/404`,
  schema: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Stranica nije pronađena",
    url: `${SITE_URL}/404`,
    inLanguage: "hr-HR",
  },
  type: "not-found",
  lastmod: SITE_UPDATED_AT,
  ogType: "website",
  ...socialImages.default,
}

export const prerenderRoutes: RouteMeta[] = [
  homeRoute,
  pavaoPahljinaRoute,
  budgetRoute,
  budgetZeroRoute,
  debtRoute,
  givingRoute,
  bitcoinMoneyRoute,
  netWorthRoute,
  timeVolatilityRoute,
  longTermTrendRoute,
  longTermTrendGuideRoute,
  bitcoinGoldRoute,
  howBitcoinWorksRoute,
  ...howBitcoinWorksLessonRouteMetas,
  bitcoinTodayRoute,
  custodySecurityRoute,
  missedBitcoinRoute,
  businessBitcoinRoute,
  businessBitcoinOnePagerRoute,
  conversationRoute,
  supportWorkRoute,
  samplePersonalBitcoinStandardRoute,
  bitcoinStandardCheckRoute,
  ...audienceRouteMetas,
  guidesIndexRoute,
  selfCustodySeriesRoute,
  ...guideRouteMetas,
  ...guideAliasRouteMetas,
  canonRoute,
  securityRoute,
  privacyRoute,
]

export function findGuideRouteMeta(slug: string | undefined) {
  return [...guideRouteMetas, ...guideAliasRouteMetas].find(
    (route) => route.path === `/vodici/${slug}`
  )
}

export function findAudienceRouteMeta(slug: AudienceSlug) {
  const route = audienceRouteMetas.find(
    (routeMeta) =>
      routeMeta.path === audiencePages.find((page) => page.slug === slug)?.path
  )

  if (!route) {
    throw new Error(`Audience route metadata not found for ${slug}`)
  }

  return route
}
