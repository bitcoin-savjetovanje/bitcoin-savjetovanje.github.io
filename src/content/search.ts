import bip110RawSource from "./bip110-guide.txt?raw"
import { BIP110_GUIDE_SLUG } from "./bip110Guide"
import {
  businessMoneyLayers,
  businessSecurityQuestions,
  entrepreneurFitContexts,
  entrepreneurFounderFacts,
  entrepreneurGuides,
  entrepreneurResponsibilities,
  entrepreneurServicePaths,
  entrepreneurTriggers,
  fictionalEntrepreneur,
  securityRoles,
} from "./entrepreneurs"
import {
  familyContinuityScope,
  familyExample,
  familyFinalCta,
  familyFounder,
  familyHero,
  familyKnowledge,
  familyLegalScope,
  familyResponsibilityMap,
  familySeo,
  familyServicePaths,
  familySituations,
  familyStandardLayers,
  familyStressTests,
  familyUnderstandingLevels,
  familyWorkBoundaries,
} from "./family"
import { guideHref, guides, type Guide, type GuideSection } from "./guides"
import {
  bitcoinMoneyTransition,
  fictionalPersonalExample,
  monthlyMoneyFlow,
  personalAreaGroups,
  personalBoundaries,
  personalFounderFacts,
  personalHeroFacts,
  personalHeroFlow,
  personalServicePaths,
  personalStates,
  personalStressScenarios,
  writtenStandardPages,
} from "./personal"
import {
  BITCOIN_GOLD_PATH,
  BITCOIN_MONEY_PATH,
  BITCOIN_STANDARD_CHECK_PATH,
  BITCOIN_TODAY_PATH,
  BUDGET_PATH,
  BUDGET_ZERO_PATH,
  BUSINESS_AUDIENCE_PATH,
  BUSINESS_BITCOIN_PATH,
  BUSINESS_BITCOIN_ONE_PAGER_PATH,
  CANON_PATH,
  CONVERSATION_PATH,
  CUSTODY_SECURITY_PATH,
  DEBT_PATH,
  FAMILY_AUDIENCE_PATH,
  GIVING_PATH,
  MISSED_BITCOIN_PATH,
  NET_WORTH_PATH,
  PAVAO_PAHLJINA_PATH,
  PERSONAL_AUDIENCE_PATH,
  PRIVACY_PATH,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  SELF_CUSTODY_SERIES_PATH,
  SUPPORT_WORK_PATH,
  TIME_VOLATILITY_PATH,
  LONG_TERM_TREND_PATH,
  LONG_TERM_TREND_GUIDE_PATH,
  HOW_BITCOIN_WORKS_PATH,
  bitcoinGoldSeo,
  bitcoinMoneySeo,
  bitcoinStandardCheckSeo,
  bitcoinTodaySeo,
  budgetSeo,
  budgetZeroSeo,
  businessBitcoinSeo,
  businessBitcoinOnePagerSeo,
  canonSiteSeo,
  conversationSeo,
  custodySecuritySeo,
  debtSeo,
  givingSeo,
  guidesIndexSeo,
  homeSeo,
  missedBitcoinSeo,
  netWorthSeo,
  pavaoPahljinaSeo,
  privacySeo,
  samplePersonalBitcoinStandardSeo,
  securitySeo,
  selfCustodySeriesSeo,
  supportWorkSeo,
  timeVolatilitySeo,
  longTermTrendSeo,
  longTermTrendGuideSeo,
  howBitcoinWorksSeo,
} from "./site"

export type SearchEntryKind = "Stranica" | "Vodič" | "Publika"

export type SearchEntry = {
  title: string
  description: string
  href: string
  kind: SearchEntryKind
  category: string
  keywords: string
}

function plainTitle(title: string) {
  return title
    .replace(/\s+[|—]\s+Bitcoin Savjetovanje$/u, "")
    .replace(/\s+[|—]\s+Bitcoin kao novac$/u, "")
}

function compact(parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ")
}

function sectionText(section: GuideSection): string {
  return compact([
    section.heading,
    section.body.join(" "),
    section.calloutTitle,
    section.callout,
    section.items?.join(" "),
    section.cards?.map((card) => compact([card.title, card.text])).join(" "),
    section.dataCards
      ?.map((card) => compact([card.value, card.label]))
      .join(" "),
    section.table
      ? compact([
          section.table.columns.join(" "),
          section.table.rows.flat().join(" "),
        ])
      : undefined,
    section.codeBlocks
      ?.map((block) => compact([block.title, block.warning]))
      .join(" "),
    section.links?.map((link) => link.label).join(" "),
    section.link ? compact([section.link.before, section.link.label]) : "",
    section.visual
      ? compact([
          section.visual.title,
          "caption" in section.visual ? section.visual.caption : undefined,
          "items" in section.visual
            ? section.visual.items
                .map((item) => compact([item.name, item.description]))
                .join(" ")
            : undefined,
        ])
      : undefined,
    section.subsections
      ?.map((subsection) =>
        compact([
          subsection.heading,
          subsection.body.join(" "),
          subsection.calloutTitle,
          subsection.callout,
          subsection.items?.join(" "),
          subsection.cards
            ?.map((card) => compact([card.title, card.text]))
            .join(" "),
          subsection.table
            ? compact([
                subsection.table.columns.join(" "),
                subsection.table.rows.flat().join(" "),
              ])
            : undefined,
          subsection.links?.map((link) => link.label).join(" "),
          subsection.link
            ? compact([subsection.link.before, subsection.link.label])
            : "",
        ])
      )
      .join(" "),
  ])
}

function extractBip110SearchText(raw: string): string {
  return raw
    .trimEnd()
    .split(/\n\s*\n/)
    .filter((block) => !/^\[VIZUAL\s+\d+/i.test(block.trim()))
    .map((block) =>
      block
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line && !/^Prompt za ImageGen:/i.test(line))
        .join(" ")
    )
    .filter(Boolean)
    .join(" ")
}

const bip110SearchText = extractBip110SearchText(bip110RawSource)

function guideKeywords(guide: Guide) {
  return compact([
    guide.eyebrow,
    guide.seoTitle,
    guide.ogTitle,
    guide.ogDescription,
    guide.practicalQuestion,
    guide.difficulty,
    guide.freshness,
    guide.summary
      ? compact([guide.summary.title, guide.summary.items.join(" ")])
      : "",
    guide.intro?.join(" "),
    guide.statusNotes?.join(" "),
    guide.sections.map(sectionText).join(" "),
    guide.slug === BIP110_GUIDE_SLUG ? bip110SearchText : undefined,
    guide.faq?.map((item) => compact([item.question, item.answer])).join(" "),
    guide.disclaimer,
    guide.finalCtaTitle,
    guide.finalCtaPrompt,
    guide.finalCta,
  ])
}

const pageEntries: SearchEntry[] = [
  {
    title: "Početna",
    description: homeSeo.description,
    href: "/",
    kind: "Stranica",
    category: "Bitcoin Savjetovanje",
    keywords:
      "osobni bitcoin standard proračun dug davanje neto imovina volatilnost sigurnost obitelj poduzetnici",
  },
  {
    title: "Pavao Pahljina",
    description: pavaoPahljinaSeo.description,
    href: PAVAO_PAHLJINA_PATH,
    kind: "Stranica",
    category: "O meni",
    keywords:
      "Pavao Pahljina bitcoin savjetnik poduzetnik STEMI Saifedean Ammous bitcoin kao novac",
  },
  {
    title: plainTitle(budgetSeo.title),
    description: budgetSeo.description,
    href: BUDGET_PATH,
    kind: "Stranica",
    category: "Okvir",
    keywords: "proračun stvarni višak novac namjena nulta osnova",
  },
  {
    title: plainTitle(budgetZeroSeo.title),
    description: budgetZeroSeo.description,
    href: BUDGET_ZERO_PATH,
    kind: "Stranica",
    category: "Interaktivni alat",
    keywords:
      "proračun nulte razine računi stanja gotovina tekući račun namjene kategorije još za namijeniti",
  },
  {
    title: plainTitle(debtSeo.title),
    description: debtSeo.description,
    href: DEBT_PATH,
    kind: "Stranica",
    category: "Okvir",
    keywords: "dug kredit leasing kartica budući novac razduživanje",
  },
  {
    title: plainTitle(givingSeo.title),
    description: givingSeo.description,
    href: GIVING_PATH,
    kind: "Stranica",
    category: "Okvir",
    keywords: "davanje zahvalnost velikodušnost novac",
  },
  {
    title: plainTitle(bitcoinMoneySeo.title),
    description: bitcoinMoneySeo.description,
    href: BITCOIN_MONEY_PATH,
    kind: "Stranica",
    category: "Okvir",
    keywords: "bitcoin novac državni novac špekulacija saldo",
  },
  {
    title: plainTitle(netWorthSeo.title),
    description: netWorthSeo.description,
    href: NET_WORTH_PATH,
    kind: "Stranica",
    category: "Okvir",
    keywords: "neto imovina kapital potrošnja pravilo trećina likvidnost",
  },
  {
    title: plainTitle(timeVolatilitySeo.title),
    description: timeVolatilitySeo.description,
    href: TIME_VOLATILITY_PATH,
    kind: "Stranica",
    category: "Okvir",
    keywords: "vrijeme volatilnost ciklusi dugoročni trend cijena",
  },
  {
    title: plainTitle(longTermTrendSeo.title),
    description: longTermTrendSeo.description,
    href: LONG_TERM_TREND_PATH,
    kind: "Stranica",
    category: "Alati",
    keywords:
      "dugoročni trend bitcoin graf power law korijenska skala halving ciklusi cijena model",
  },
  {
    title: plainTitle(longTermTrendGuideSeo.title),
    description: longTermTrendGuideSeo.description,
    href: LONG_TERM_TREND_GUIDE_PATH,
    kind: "Vodič",
    category: "Dugoročni trend",
    keywords:
      "matematika potencije korjenovanje korijenska skala logaritam logaritamska skala sinus kosinus PL0 W0 R2 CAGR halving power law početnici interaktivni vodič",
  },
  {
    title: plainTitle(bitcoinGoldSeo.title),
    description: bitcoinGoldSeo.description,
    href: BITCOIN_GOLD_PATH,
    kind: "Stranica",
    category: "Alati",
    keywords:
      "bitcoin zlato gram zlata satoshi demonetizacija power law logaritamska skala H12",
  },
  {
    title: plainTitle(howBitcoinWorksSeo.title),
    description: howBitcoinWorksSeo.description,
    href: HOW_BITCOIN_WORKS_PATH,
    kind: "Stranica",
    category: "Edukacija",
    keywords:
      "kako bitcoin radi edukacija tutorijal sha256 hash digitalni potpis utxo mempool naknade rudarenje proof of work nonce blockchain halving puni čvor bitcoin core lightning",
  },
  {
    title: plainTitle(bitcoinTodaySeo.title),
    description: bitcoinTodaySeo.description,
    href: BITCOIN_TODAY_PATH,
    kind: "Stranica",
    category: "Bitcoin uživo",
    keywords:
      "bitcoin danas uživo cijena euro bit bitovi kalkulator pretvarač satoshi blok visina naknade mempool sentiment strah pohlepa izdana količina subvencija emisija halving countdown hash rate hashrate težina mreže rudarenje energija gigavat elektrane PL0 power law",
  },
  {
    title: plainTitle(custodySecuritySeo.title),
    description: custodySecuritySeo.description,
    href: CUSTODY_SECURITY_PATH,
    kind: "Stranica",
    category: "Okvir",
    keywords:
      "skrbništvo sigurnost privatni ključevi sigurnosna kopija oporavak kontinuitet pravno nasljeđivanje",
  },
  {
    title: plainTitle(missedBitcoinSeo.title),
    description: missedBitcoinSeo.description,
    href: MISSED_BITCOIN_PATH,
    kind: "Stranica",
    category: "Početak",
    keywords:
      "jesam li zakasnio bitcoin mogao sam kupiti bitcoin ranije kada kupiti bitcoin propustio sam bitcoin samoprocjena osobni bitcoin standard",
  },
  {
    title: plainTitle(businessBitcoinSeo.title),
    description: businessBitcoinSeo.description,
    href: BUSINESS_BITCOIN_PATH,
    kind: "Stranica",
    category: "Usluge",
    keywords:
      "bitcoin briefing za upravu tvrtke vlasnik direktor financije mapa odluka odgovornosti placanja sigurnost poslovni novac",
  },
  {
    title: plainTitle(businessBitcoinOnePagerSeo.title),
    description: businessBitcoinOnePagerSeo.description,
    href: BUSINESS_BITCOIN_ONE_PAGER_PATH,
    kind: "Stranica",
    category: "Usluge",
    keywords:
      "sazetak bitcoin briefinga uprava interno dijeljenje poslovni povodi dnevni red odgovornosti",
  },
  {
    title: plainTitle(conversationSeo.title),
    description: conversationSeo.description,
    href: CONVERSATION_PATH,
    kind: "Stranica",
    category: "Kontakt",
    keywords: "razgovor uvodni poziv konzultacija dogovoriti termin",
  },
  {
    title: plainTitle(supportWorkSeo.title),
    description: supportWorkSeo.description,
    href: SUPPORT_WORK_PATH,
    kind: "Stranica",
    category: "Podrška",
    keywords:
      "podržite rad value for value podrška bitcoin lightning satoshi otvoreni vodiči",
  },
  {
    title: plainTitle(samplePersonalBitcoinStandardSeo.title),
    description: samplePersonalBitcoinStandardSeo.description,
    href: SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
    kind: "Stranica",
    category: "Primjer rada",
    keywords:
      "primjer osobnog bitcoin standarda rezultat rada struktura odluke ogledni standard pdf primjer marko ivana dokument 19 stranica",
  },
  {
    title: plainTitle(bitcoinStandardCheckSeo.title),
    description: bitcoinStandardCheckSeo.description,
    href: BITCOIN_STANDARD_CHECK_PATH,
    kind: "Stranica",
    category: "Interaktivna provjera",
    keywords:
      "provjera bitcoin standarda rezultat upitnik prvi prioritet razumijevanje cijena osobne financije proračun dug život pravila sigurnost kontinuitet obitelj",
  },
  {
    title: plainTitle(guidesIndexSeo.title),
    description: guidesIndexSeo.description,
    href: "/vodici/",
    kind: "Stranica",
    category: "Vodiči",
    keywords: "vodiči knjiga bitcoin kao novac mapa",
  },
  {
    title: plainTitle(selfCustodySeriesSeo.title),
    description: selfCustodySeriesSeo.description,
    href: SELF_CUSTODY_SERIES_PATH,
    kind: "Stranica",
    category: "Sigurnost i obitelj",
    keywords:
      "bitcoin core v32.1 samostalna pohrana serijal vodiča debian gpg psbt vault node bip39 entropija multisig oporavak",
  },
  {
    title: plainTitle(securitySeo.title),
    description: securitySeo.description,
    href: "/sigurnost/",
    kind: "Stranica",
    category: "Sigurnost",
    keywords: "povjerljivost početne riječi privatni ključevi lozinke novčanik",
  },
  {
    title: plainTitle(privacySeo.title),
    description: privacySeo.description,
    href: PRIVACY_PATH,
    kind: "Stranica",
    category: "Privatnost",
    keywords: "podaci privatnost povjerljivost uvodni razgovor",
  },
  {
    title: plainTitle(canonSiteSeo.title),
    description: canonSiteSeo.description,
    href: CANON_PATH,
    kind: "Stranica",
    category: "Otvoreni rad",
    keywords:
      "kanon dnevnik provjere bitcoin core v32.1 debian 13 gnupg aes-256 psbt signet promjene mišljenja pgp",
  },
]

const audienceEntries: SearchEntry[] = [
  {
    title: "Bitcoin imate. Sada uredite kako iz njega živite.",
    description:
      "Za osobu koja želi prijeći s povremenog kupovanja i držanja Bitcoina na sustav u kojem su prihod, proračun, dug, davanje, trošenje, imovina i sigurnost uređeni iz Bitcoin pozicije.",
    href: PERSONAL_AUDIENCE_PATH,
    kind: "Publika",
    category: "ZA POJEDINCE KOJI VEĆ IMAJU BITCOIN",
    keywords: compact([
      "Bitcoin kao primarni novac za pojedinca osobni Bitcoin standard",
      personalHeroFacts.join(" "),
      personalHeroFlow
        .map((step) => compact([step.title, step.copy]))
        .join(" "),
      personalStates
        .map((state) =>
          compact([state.title, state.intro, state.items.join(" ")])
        )
        .join(" "),
      bitcoinMoneyTransition.asset.title,
      bitcoinMoneyTransition.asset.items.join(" "),
      bitcoinMoneyTransition.money.title,
      bitcoinMoneyTransition.money.items.join(" "),
      personalAreaGroups
        .map((group) =>
          compact([
            group.title,
            group.copy,
            group.areas
              .map((area) =>
                compact([area.title, area.summary, area.items.join(" ")])
              )
              .join(" "),
          ])
        )
        .join(" "),
      monthlyMoneyFlow
        .map((step) =>
          compact([step.title, step.summary, step.details.join(" ")])
        )
        .join(" "),
      fictionalPersonalExample.name,
      fictionalPersonalExample.situation,
      fictionalPersonalExample.before.join(" "),
      fictionalPersonalExample.after.join(" "),
      writtenStandardPages
        .map((page) => compact([page.title, page.copy]))
        .join(" "),
      personalStressScenarios
        .map((scenario) =>
          compact([scenario.title, scenario.items.join(" ")])
        )
        .join(" "),
      personalServicePaths
        .map((service) =>
          compact([
            service.eyebrow,
            service.title,
            service.facts.join(" "),
            service.copy,
          ])
        )
        .join(" "),
      personalFounderFacts.join(" "),
      personalBoundaries.join(" "),
    ]),
  },
  {
    title: familyHero.title,
    description: familySeo.description,
    href: FAMILY_AUDIENCE_PATH,
    kind: "Publika",
    category: familyHero.eyebrow,
    keywords: compact([
      familySeo.title,
      familySeo.description,
      familyHero.lead,
      familyHero.positioning,
      familyHero.signals.join(" "),
      familyHero.safetyNote,
      familySituations
        .map((item) => compact([item.title, item.copy]))
        .join(" "),
      familyUnderstandingLevels
        .map((item) => compact([item.title, item.copy]))
        .join(" "),
      familyStandardLayers
        .map((layer) =>
          compact([layer.title, layer.intro, layer.items.join(" ")])
        )
        .join(" "),
      familyExample.title,
      familyExample.profile.join(" "),
      familyExample.before.join(" "),
      familyExample.after.join(" "),
      familyExample.conclusion,
      familyKnowledge.needed.join(" "),
      familyKnowledge.notNeeded.join(" "),
      familyResponsibilityMap
        .map((item) => compact([item.title, item.items.join(" ")]))
        .join(" "),
      familyStressTests
        .map((item) => compact([item.title, item.items.join(" ")]))
        .join(" "),
      familyServicePaths
        .map((pathItem) =>
          compact([
            pathItem.eyebrow,
            pathItem.title,
            pathItem.copy,
            pathItem.items.join(" "),
          ])
        )
        .join(" "),
      familyContinuityScope.join(" "),
      familyLegalScope.join(" "),
      familyWorkBoundaries.join(" "),
      familyFounder.copy,
      familyFounder.facts.join(" "),
      familyFounder.quote,
      familyFinalCta.title,
      familyFinalCta.copy,
      familyFinalCta.participationNote,
    ]),
  },
  {
    title: "Najprije razdvojite novac posla od novca vlasnika.",
    description:
      "Za poduzetnike kod kojih se privatne i poslovne odluke susreću u istoj osobi, ali ne smiju završiti u istoj bilanci, novčaniku ili sigurnosnom postupku.",
    href: BUSINESS_AUDIENCE_PATH,
    kind: "Publika",
    category: "BITCOIN ZA PODUZETNIKE",
    keywords: compact([
      "Bitcoin za poduzetnike poslovne obveze dugoročni poslovni saldo privatni Bitcoin ovlasti sigurnost",
      entrepreneurFitContexts
        .map((context) =>
          compact([
            context.title,
            context.copy,
            "note" in context ? context.note : undefined,
            "points" in context ? context.points.join(" ") : undefined,
          ])
        )
        .join(" "),
      businessMoneyLayers
        .map((layer) =>
          compact([
            layer.label,
            layer.title,
            layer.copy,
            "prompt" in layer ? layer.prompt : undefined,
            layer.examples.join(" "),
            "conclusion" in layer ? layer.conclusion : undefined,
          ])
        )
        .join(" "),
      entrepreneurTriggers
        .map((trigger) => compact([trigger.title, trigger.copy]))
        .join(" "),
      fictionalEntrepreneur.name,
      fictionalEntrepreneur.companyFacts.join(" "),
      fictionalEntrepreneur.businessQuestions.join(" "),
      fictionalEntrepreneur.personalQuestions.join(" "),
      fictionalEntrepreneur.boundaryRules.join(" "),
      securityRoles
        .map((role) => compact([role.title, role.copy]))
        .join(" "),
      businessSecurityQuestions.join(" "),
      entrepreneurServicePaths
        .map((pathItem) =>
          compact([
            pathItem.context,
            pathItem.title,
            pathItem.copy,
            "examples" in pathItem ? pathItem.examples.join(" ") : undefined,
            "facts" in pathItem ? pathItem.facts : undefined,
          ])
        )
        .join(" "),
      entrepreneurGuides
        .map((guide) => compact([guide.title, guide.copy]))
        .join(" "),
      entrepreneurFounderFacts.join(" "),
      entrepreneurResponsibilities.advisory.join(" "),
      entrepreneurResponsibilities.external.join(" "),
    ]),
  },
]

const guideEntries: SearchEntry[] = guides.map((guide) => ({
  title: guide.title,
  description: guide.excerpt || guide.metaDescription,
  href: guideHref(guide.slug),
  kind: "Vodič",
  category: guide.category,
  keywords: guideKeywords(guide),
}))

export const searchEntries: SearchEntry[] = [
  ...pageEntries,
  ...audienceEntries,
  ...guideEntries,
]
