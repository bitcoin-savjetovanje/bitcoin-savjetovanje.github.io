import {
  BITCOIN_GOLD_PATH,
  BITCOIN_MONEY_PATH,
  BITCOIN_STANDARD_CHECK_PATH,
  BITCOIN_TODAY_PATH,
  BUDGET_PATH,
  BUDGET_ZERO_PATH,
  BUSINESS_AUDIENCE_PATH,
  BUSINESS_BITCOIN_PATH,
  CANON_PATH,
  CUSTODY_SECURITY_PATH,
  DEBT_PATH,
  FAMILY_AUDIENCE_PATH,
  GIVING_PATH,
  HOME_PATH,
  HOW_BITCOIN_WORKS_PATH,
  LONG_TERM_TREND_GUIDE_PATH,
  LONG_TERM_TREND_PATH,
  MISSED_BITCOIN_PATH,
  NET_WORTH_PATH,
  PAVAO_PAHLJINA_PATH,
  PERSONAL_AUDIENCE_PATH,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  SELF_CUSTODY_SERIES_PATH,
  SUPPORT_WORK_PATH,
  TIME_VOLATILITY_PATH,
} from "./site"

export type NavItem = {
  label: string
  href: string
  description?: string
}

export type NavGroup = {
  id: "savjetovanje" | "knjiga" | "vodici" | "alati"
  label: string
  mobileLabel?: string
  showDescriptions?: boolean
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    id: "savjetovanje",
    label: "Savjetovanje",
    showDescriptions: true,
    items: [
      {
        label: "Individualno savjetovanje",
        href: HOME_PATH,
        description: "Value for Value pristup bez unaprijed određene cijene",
      },
      {
        label: "Za pojedince",
        href: PERSONAL_AUDIENCE_PATH,
        description: "Osobni novčani tok, dug i stupnjevit prijelaz",
      },
      {
        label: "Za obitelji",
        href: FAMILY_AUDIENCE_PATH,
        description: "Zajednički jezik, uloge i plan oporavka",
      },
      {
        label: "Za poduzetnike",
        href: BUSINESS_AUDIENCE_PATH,
        description: "Odvajanje poslovnog i privatnog Bitcoina",
      },
      {
        label: "Briefing za uprave",
        href: BUSINESS_BITCOIN_PATH,
        description: "Zatvoreni radni sastanak za tvrtke",
      },
      {
        label: "Ogledni Bitcoin standard",
        href: SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
        description: "19 PDF stranica bez e-adrese",
      },
      {
        label: "Protokol sigurnosti",
        href: "/sigurnost/",
        description: "Crvena linija i što nikada ne dijelite",
      },
      {
        label: "Inženjerski kanon",
        href: CANON_PATH,
        description: "Provjereni stog, načela i dnevnik promjena mišljenja",
      },
    ],
  },
  {
    id: "knjiga",
    label: "Knjiga",
    mobileLabel: "Knjiga (7 dijelova)",
    items: [
      {
        label: "Krovni pregled (7 dijelova)",
        href: BITCOIN_MONEY_PATH,
      },
      {
        label: "I. Proračun",
        href: BUDGET_PATH,
      },
      {
        label: "II. Dug",
        href: DEBT_PATH,
      },
      {
        label: "III. Davanje",
        href: GIVING_PATH,
      },
      {
        label: "IV. Bitcoin kao primarni novac",
        href: `${BITCOIN_MONEY_PATH}#primarni-novac`,
      },
      {
        label: "V. Neto imovina",
        href: NET_WORTH_PATH,
      },
      {
        label: "VI. Vrijeme i volatilnost",
        href: TIME_VOLATILITY_PATH,
      },
      {
        label: "VII. Skrbništvo i sigurnost",
        href: CUSTODY_SECURITY_PATH,
      },
    ],
  },
  {
    id: "vodici",
    label: "Vodiči",
    items: [
      {
        label: "Svi vodiči",
        href: "/vodici/",
      },
      {
        label: "Počnite ovdje (3 temelja)",
        href: "/vodici/#pocetak",
      },
      {
        label: "Bitcoin Core serijal (12 dijelova)",
        href: SELF_CUSTODY_SERIES_PATH,
      },
      {
        label: "Bitcoin Core Standard",
        href: "/vodici/bitcoin-core-standard/",
      },
      {
        label: "Jesam li zakasnio u Bitcoin?",
        href: MISSED_BITCOIN_PATH,
      },
    ],
  },
  {
    id: "alati",
    label: "Alati",
    showDescriptions: true,
    items: [
      {
        label: "Provjera Bitcoin standarda",
        href: BITCOIN_STANDARD_CHECK_PATH,
        description: "10 pitanja · oko 3 minute",
      },
      {
        label: "Proračun nulte razine",
        href: BUDGET_ZERO_PATH,
        description: "Lokalni radni prostor bez servera",
      },
      {
        label: "Kako Bitcoin radi",
        href: HOW_BITCOIN_WORKS_PATH,
        description: "9 interaktivnih laboratorija i 3D lanac",
      },
      {
        label: "Dugoročni trend",
        href: LONG_TERM_TREND_PATH,
        description: "Power-law graf i halving ciklusi",
      },
      {
        label: "Vodič za dugoročni trend",
        href: LONG_TERM_TREND_GUIDE_PATH,
        description: "11 interaktivnih stanica",
      },
      {
        label: "Bitcoin vs. Zlato",
        href: BITCOIN_GOLD_PATH,
        description: "Dugoročni trend u gramima zlata",
      },
      {
        label: "Bitcoin danas",
        href: BITCOIN_TODAY_PATH,
        description: "Cijena, blokovi, naknade i energija mreže",
      },
    ],
  },
]

export const directNavLinks: NavItem[] = [
  { label: "O meni", href: PAVAO_PAHLJINA_PATH },
  { label: "Podržite rad", href: SUPPORT_WORK_PATH },
]

export const navLinks: NavItem[] = [
  { label: "Bitcoin kao novac", href: BITCOIN_MONEY_PATH },
  { label: "Vodiči", href: "/vodici/" },
  { label: "Podržite rad", href: SUPPORT_WORK_PATH },
  { label: "O meni", href: PAVAO_PAHLJINA_PATH },
]
