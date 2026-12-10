import {
  BITCOIN_MONEY_PATH,
  BITCOIN_STANDARD_CHECK_PATH,
  BUDGET_PATH,
  BUDGET_ZERO_PATH,
  CONVERSATION_PATH,
  CUSTODY_SECURITY_PATH,
  DEBT_PATH,
  GIVING_PATH,
  LONG_TERM_TREND_PATH,
  NET_WORTH_PATH,
  PAVAO_PAHLJINA_PATH,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  SUPPORT_WORK_PATH,
  TIME_VOLATILITY_PATH,
} from "./site"

export const personalHeroFacts = [
  "prihod",
  "dug",
  "trošenje",
  "imovina",
  "vrijeme",
  "sigurnost",
] as const

export const personalHeroFlow = [
  {
    id: "income",
    eyebrow: "01",
    title: "Prihod",
    copy: "ulazi u sustav",
  },
  {
    id: "bitcoin",
    eyebrow: "02",
    title: "Bitcoin saldo",
    copy: "primarni novac",
  },
  {
    id: "purpose",
    eyebrow: "03",
    title: "Namjene",
    copy: "proračun nulte osnove",
  },
  {
    id: "euros",
    eyebrow: "04",
    title: "Operativni euri",
    copy: "za bliska plaćanja",
  },
  {
    id: "life",
    eyebrow: "05",
    title: "Stvarni život",
    copy: "trošenje i obveze",
  },
] as const

export const personalPhases = [
  {
    id: "phase-1",
    phase: "Faza 1",
    title: "Red u postojećem Bitcoinu",
    summary:
      "Polazimo od onoga što već imate, bez pritiska da odmah mijenjate način na koji zarađujete.",
    points: [
      "Uređujete proračun nulte osnove i jasno vidite mjesečne obveze dok prihod i dalje stiže u eurima.",
      "Određujete operativnu fiat pričuvu tako da vas svakodnevni računi ne tjeraju na prodaju u lošem trenutku.",
      "Provjeravate skrbništvo, sigurnosne kopije i zapisujete konkretan plan kako izdržati pad cijene od 50 % bez panike.",
    ],
  },
  {
    id: "phase-2",
    phase: "Faza 2",
    title: "Pravilo stvarnog viška i izlaz iz duga",
    summary:
      "Uvodite jasna pravila za svaki novi euro, svaku ratu duga i svaku veću imovinsku odluku.",
    points: [
      "Razdvajate stvarni mjesečni višak od prividnog novca koji već ima buduću obvezu.",
      "Postavljate redoslijed razduživanja kako kredit ili minus ne bi upravljali vašim odlukama.",
      "Određujete točnu ulogu Bitcoina u ukupnoj neto imovini uz nekretnine, posao i ostale stavke.",
    ],
  },
  {
    id: "phase-3",
    phase: "Faza 3",
    title: "Puni Bitcoin standard",
    summary:
      "Bitcoin postaje vaš primarni novčani saldo iz kojeg smireno financirate stvarni život.",
    points: [
      "Prihod se prema unaprijed zapisanom pravilu pretvara u Bitcoin, a u eurima držite samo operativni iznos za bliska plaćanja.",
      "Redovita i veća potrošnja te davanje prate proračun i životne potrebe, a ne kratkoročnu cijenu.",
      "Imate pisanu stranicu pravila, plan kontinuiteta za bliske osobe i određen datum godišnje revizije.",
    ],
  },
] as const

export const personalStates = [
  {
    id: "asset",
    number: "01",
    title: "Bitcoin je još uvijek imovina sa strane",
    intro:
      "Bitcoin postoji u vašoj bilanci, ali euro i dalje vodi gotovo sve svakodnevne odluke.",
    items: [
      "Prihod ostaje u eurima i iz njih se financiraju svi redoviti troškovi.",
      "Bitcoin se kupuje povremeno ili samo iz onoga što slučajno ostane na kraju mjeseca.",
      "Svaku prodaju ili trošenje Bitcoina doživljavate kao osobni neuspjeh.",
      "Kada cijena padne ili naraste, iznova se pitate što učiniti jer nema zapisanog pravila.",
    ],
  },
  {
    id: "balance-without-system",
    number: "02",
    title: "Veći dio novca držite u Bitcoinu, ali nemate sustav",
    intro:
      "Bitcoin vam je postao važan, ali svaka veća obveza ili promjena cijene ponovno otvara iste dvojbe.",
    items: [
      "Često pretvarate eure u Bitcoin i povremeno trošite iz njega, ali bez jasnog operativnog salda u eurima.",
      "Dug, davanje i veći budući troškovi nemaju zajednička pravila ni redoslijed.",
      "Svaka veća promjena cijene iznova otvara ista pitanja o prodaji, zadržavanju i likvidnosti.",
    ],
  },
  {
    id: "responsibility",
    number: "03",
    title: "Bitcoin je postao značajan dio vaše imovine i odgovornosti",
    intro:
      "Sustav više ne utječe samo na vas i mora ostati razumljiv i siguran kada se okolnosti promijene.",
    items: [
      "Vaše odluke izravno utječu na partnera, obitelj ili ljude koji ovise o vama.",
      "Sigurnost i pristup još uvijek ovise o jednoj osobi, a nekretnine, posao ili dug dodatno kompliciraju sliku.",
      "Nemate pisani dokument koji druga osoba može mirno razumjeti, pa su potrebni stres-test i jasan plan kontinuiteta.",
    ],
  },
] as const

export const bitcoinMoneyTransition = {
  asset: {
    title: "Bitcoin kao izdvojena imovina",
    items: [
      "Prihod dolazi i ostaje u eurima, dok se Bitcoin kupuje povremeno iz ostatka.",
      "Troškovi se ne promatraju iz Bitcoin bilance, a sam Bitcoin pokušavate nikada ne dirati.",
      "Osjećaj sigurnosti prati kretanje cijene, pa osobna bilanca ostaje eurska s dodanom pozicijom.",
    ],
  },
  money: {
    title: "Bitcoin kao primarni novac",
    items: [
      "Prihod se prema unaprijed zapisanom pravilu pretvara u Bitcoin, dok u eurima ostaje samo operativni iznos.",
      "Proračun određuje namjenu novca, pa se Bitcoin redovito koristi za stvarne troškove.",
      "Dug, davanje i imovina uređuju se iz iste novčane pozicije, a pravila vrijede i kada cijena raste i kada pada.",
    ],
  },
} as const

export const personalAreaGroups = [
  {
    id: "timeless",
    title: "Bezvremenski red u novcu",
    copy: "Temelj koji vam treba raditi mirno i neovisno o cijeni Bitcoina.",
    areas: [
      {
        id: "budget",
        number: "01",
        title: "Proračun nulte osnove",
        summary:
          "Svaki dio novca dobiva jasnu namjenu prije nego što bude potrošen.",
        items: [
          "Usklađujemo prihod i obveze kako biste vidjeli stvarni mjesečni prostor.",
          "Unaprijed raspoređujemo redovite i veće buduće troškove, dug, davanje i kapitalne odluke.",
        ],
        href: BUDGET_PATH,
        linkLabel: "Otvorite područje proračuna",
        assessmentGroup: "Osobne financije",
      },
      {
        id: "debt",
        number: "02",
        title: "Dug",
        summary:
          "Dug je negativni dio bilance i izravan zahtjev na vaš budući prihod.",
        items: [
          "Popisujemo sve obveze i određujemo smislen redoslijed njihova uklanjanja.",
          "Promatramo odnos duga i druge imovine kako biste postupno prešli prema bilanci bez duga.",
        ],
        href: DEBT_PATH,
        linkLabel: "Otvorite područje duga",
        assessmentGroup: "Osobne financije",
      },
      {
        id: "giving",
        number: "03",
        title: "Davanje",
        summary:
          "Davanje je sastavni dio uređenog novčanog sustava, a ne ono što eventualno ostane.",
        items: [
          "Postavljamo odabrano pravilo davanja i jasan prijelaz prema ciljanom udjelu.",
          "Određujemo način provedbe i odnos davanja prema vašem ukupnom novcu.",
        ],
        href: GIVING_PATH,
        linkLabel: "Otvorite područje davanja",
        assessmentGroup: "Osobne financije",
      },
    ],
  },
  {
    id: "bitcoin-practice",
    title: "Bitcoin standard u praksi",
    copy: "Pravila koja povezuju primarni novac, bilancu, vrijeme i ljude koji ovise o vama.",
    areas: [
      {
        id: "bitcoin-money",
        number: "04",
        title: "Bitcoin kao primarni novac",
        summary:
          "Prihod se prema jasnim pravilima pretvara u Bitcoin, euri se drže za bliska plaćanja, a stvarni život financira se iz Bitcoin salda.",
        items: [
          "Definiramo pravilo pretvaranja prihoda, visinu operativnog salda u eurima i ritam redovite potrošnje.",
          "Planiramo konkretan prijelaz s postojećeg sustava bez naglih i nepromišljenih rezova.",
        ],
        href: BITCOIN_MONEY_PATH,
        linkLabel: "Otvorite područje Bitcoina kao novca",
        assessmentGroup: "Život s Bitcoinom",
      },
      {
        id: "net-worth",
        number: "05",
        title: "Neto imovina",
        summary:
          "Bitcoin, nekretnine, posao, druga imovina i dug promatraju se u jednoj bilanci.",
        items: [
          "Razdvajamo novac, potrošnju i kapital kako svaka stavka imala svoju jasnu ulogu.",
          "Donosite odluke o imovini bez potrebe za automatskom prodajom u nepovoljnom trenutku.",
        ],
        href: NET_WORTH_PATH,
        linkLabel: "Otvorite područje neto imovine",
        assessmentGroup: "Osobne financije",
      },
      {
        id: "time",
        number: "06",
        title: "Vrijeme i volatilnost",
        summary: "Dugoročni trend daje kontekst, ali ne izdaje naloge.",
        items: [
          "Pravila zapisujemo prije euforije i straha kako biste znali kako financirati veće troškove u svakoj fazi tržišta.",
          "Unaprijed određujemo datum revizije i situacije u kojima se pravilo smije mijenjati.",
        ],
        href: TIME_VOLATILITY_PATH,
        linkLabel: "Otvorite područje vremena i volatilnosti",
        assessmentGroup: "Razumijevanje i odnos prema cijeni",
      },
      {
        id: "security",
        number: "07",
        title: "Sigurnost i kontinuitet",
        summary:
          "Sigurnost mora odgovarati stvarnim rizicima i uključivati ljude koji ovise o vama.",
        items: [
          "Usklađujemo model skrbništva, sigurnosne kopije, osobu od povjerenja i prvi korak oporavka.",
          "Pripremamo dokumentaciju bez tajni i godišnju provjeru za slučaj vaše nedostupnosti.",
        ],
        href: CUSTODY_SECURITY_PATH,
        linkLabel: "Otvorite područje sigurnosti",
        assessmentGroup: "Sigurnost i kontinuitet",
      },
    ],
  },
] as const

export const monthlyMoneyFlow = [
  {
    id: "income-arrives",
    number: "01",
    title: "Prihod stigne",
    summary: "Plaća, poslovni prihod ili drugi priljev ulazi u sustav.",
    details: [
      "Priljev postaje odmah vidljiv i ne troši se prije jasne raspodjele.",
    ],
  },
  {
    id: "income-to-bitcoin",
    number: "02",
    title: "Prihod se prema pravilu pretvara u Bitcoin",
    summary:
      "Odmah ili kroz jasno definiran prijelazni plan koji ima rok i razlog.",
    details: [
      "Pravilo je unaprijed zapisano, a postupni prijelaz ima jasan završetak.",
    ],
  },
  {
    id: "budget-assigns",
    number: "03",
    title: "Proračun određuje namjenu",
    summary:
      "Bliske obveze, redovita potrošnja, dug, davanje, veći troškovi i dugoročne odluke dobivaju mjesto.",
    details: [
      "Svaki dio novca dobiva konkretnu namjenu pa odluke vidite kao jednu cjelinu.",
    ],
  },
  {
    id: "operating-euros",
    number: "04",
    title: "Euri ostaju samo operativno",
    summary:
      "Držite iznos potreban za najbliža plaćanja u eurima, a ne zaseban dugoročni eurski novčani saldo.",
    details: [
      "Operativni saldo ima jasnu svrhu i prati isključivo bliska plaćanja.",
    ],
  },
  {
    id: "real-life",
    number: "05",
    title: "Stvarni život financira se iz Bitcoin salda",
    summary: "Bitcoin se prema potrebi izravno troši ili razmjenjuje u eure.",
    details: [
      "Trošenje nije neuspjeh standarda jer trošak prati proračun, a ne cijenu.",
    ],
  },
  {
    id: "review",
    number: "06",
    title: "Sustav se ponovno provjerava",
    summary:
      "Pri promjeni prihoda, duga, obitelji, imovine, većih troškova ili sigurnosnih okolnosti.",
    details: [
      "Pravila imaju datum revizije, pa svaka promjena ima stvaran životni razlog.",
    ],
  },
] as const

export const personalVignettes = [
  {
    id: "mortgage-and-bitcoin",
    number: "01",
    title: "Stambeni kredit i postojeći Bitcoin bez redoslijeda",
    situation:
      "Imate stambeni kredit, redovitu plaću u eurima i Bitcoin koji kupujete kad god ostane viška, ali svaki put iznova dvojite trebate li najprije prijevremeno otplaćivati dug ili povećavati saldo.",
    focus:
      "U prvih 60 minuta razdvajamo obveznu ratu od stvarnog mjesečnog viška, određujemo kolika vam fiat pričuva daje mir i postavljamo pisano pravilo za odnos razduživanja i štednje.",
  },
  {
    id: "exchange-and-old-devices",
    number: "02",
    title: "Značajan iznos na mjenjačnici i starim uređajima bez obiteljskog plana",
    situation:
      "Vrijednost Bitcoina vam je kroz godine narasla, dio je još na mjenjačnici, dio na starijem uređaju, a nitko u obitelji ne zna što postoji niti koji bi bio prvi siguran korak ako vi budete nedostupni.",
    focus:
      "Na samom pozivu ne diramo uređaje ni tajne podatke. Prolazimo model prijetnji, razdvajamo uloge, planiramo čist prijelaz prema sigurnom skrbništvu i nacrt netajne upute za obitelj.",
  },
  {
    id: "rising-income-no-rules",
    number: "03",
    title: "Prihod raste, ali nedostaju pravila za velike troškove i rebalansiranje",
    situation:
      "Osobni ili poslovni prihod vam je porastao, imate nekretninu ili plan za veći obiteljski trošak, a ne želite da svaka promjena cijene Bitcoina otvara pitanje što prodati, a što zadržati.",
    focus:
      "Povezujemo sve stavke u jednu sliku neto imovine, određujemo kako se unaprijed pripremaju veliki troškovi i postavljamo jasne kriterije kada se pravilo mijenja, a kada ostaje mirno.",
  },
] as const

export const fictionalPersonalExample = {
  label: "IZMIŠLJENI OGLEDNI PRIMJER",
  name: "Ana",
  situation:
    "Ana prima plaću u eurima, povremeno kupuje Bitcoin iz ostatka i želi ga idealno nikada ne dirati. Ima stambeni dug, osnovnu sigurnosnu kopiju i nekoliko važnih odluka koje svaki put ponovno rješava.",
  before: [
    "Prihod ostaje u eurima, a Bitcoin je izdvojena pozicija.",
    "Dug zauzima dio budućeg prihoda bez jasnog redoslijeda izlaska.",
    "Operativni saldo i veliki troškovi nisu unaprijed određeni.",
    "Davanje nema vlastito pravilo.",
    "Neto imovina ne promatra se kao jedna cjelina.",
    "Odluke se mijenjaju s cijenom.",
    "Sigurnost i kontinuitet ovise samo o Ani.",
    "Datum revizije ne postoji.",
  ],
  after: [
    "Definirano je pravilo pretvaranja prihoda u Bitcoin.",
    "Uspostavljen je proračun nulte osnove.",
    "Određen je operativni saldo u eurima.",
    "Postavljen je redoslijed uklanjanja duga.",
    "Davanje ima jasno mjesto u sustavu.",
    "Zapisana su pravila redovite i velike potrošnje.",
    "Složena je jedinstvena slika neto imovine.",
    "Uređena su pravila za različita tržišna razdoblja.",
    "Definirani su sigurnosni smjer i prvi korak za osobu od povjerenja.",
    "Određen je datum sljedeće revizije.",
  ],
} as const

export const writtenStandardPages = [
  {
    id: "main-rules",
    title: "Jedna stranica glavnih pravila",
    copy: "Primarni novac, operativni euri, dug, davanje, trošenje, sigurnost i datum revizije ostaju na jednoj operativnoj stranici.",
    image: "/images/sample-standard/ogledni-standard-v1.webp",
    alt: "Petnaesta stranica izmišljenog oglednog standarda s glavnim pravilima za novac, proračun, dug, davanje, prihod, trošenje, imovinu, vrijeme, sigurnost i pregled.",
    pdfPage: 16,
    documentPage: "15",
  },
  {
    id: "ninety-days",
    title: "Plan prvih 90 dana",
    copy: "Prvi korak, redoslijed, odgovornost, rok i dokaz provedbe raspoređeni su kroz prvih 30, 60 i 90 dana.",
    image: "/images/sample-standard/ogledni-standard-plan-90-dana.webp",
    alt: "Četrnaesta stranica izmišljenog oglednog standarda s planom provedbe za prvih 30, 60 i 90 dana te dokazima provedbe.",
    pdfPage: 15,
    documentPage: "14",
  },
  {
    id: "stress-review",
    title: "Stres-test i revizija",
    copy: "Pad cijene, promjena prihoda, veliki trošak i nedostupnost glavne osobe dobivaju unaprijed provjerene odgovore sustava.",
    image: "/images/sample-standard/ogledni-standard-stres-test.webp",
    alt: "Trinaesta stranica izmišljenog oglednog standarda sa stres-testovima pada cijene, gubitka prihoda, velikog troška, nedostupnosti i naglog rasta.",
    pdfPage: 14,
    documentPage: "13",
  },
] as const

export const personalStressScenarios = [
  {
    id: "price-drop",
    title: "Velik pad cijene",
    items: [
      "Nastaju li panične odluke kada cijena padne za 50 % ili više?",
      "Postoji li jasan način financiranja redovitih troškova bez prisilne prodaje?",
      "Mijenjaju li se pravila bez stvarne promjene životnih okolnosti?",
    ],
  },
  {
    id: "price-rise",
    title: "Nagli rast cijene",
    items: [
      "Nastaje li euforija koja gura potrošnju izvan plana?",
      "Treba li unaprijed financirati neki planirani veliki trošak?",
      "Postoji li stvarni razlog za reviziju ili samo emocionalni pritisak?",
    ],
  },
  {
    id: "income-change",
    title: "Promjena prihoda",
    items: [
      "Kako se prilagođava proračun i koliko eura ostaje operativno?",
      "Kako se nastavlja plan izlaska iz duga i pravilo davanja?",
      "Koji se troškovi prvi mijenjaju ako prihod privremeno padne?",
    ],
  },
  {
    id: "cost-or-unavailability",
    title: "Veliki trošak ili nedostupnost",
    items: [
      "Kako se financira nekretnina, automobil, zdravlje ili drugi veliki trošak?",
      "Zna li osoba od povjerenja prvi siguran korak bez improvizacije?",
      "Može li se cijeli sustav razumjeti iz vaše pisane upute bez vašeg objašnjavanja?",
    ],
  },
] as const

export const personalServicePaths = [
  {
    id: "consultation",
    eyebrow: "Imate jedno konkretno pitanje",
    title: "Individualno Bitcoin savjetovanje",
    facts: [
      "Value for Value",
      "bez cijene unaprijed",
      "jedno konkretno pitanje",
    ],
    copy: "Kada imate jedno konkretno pitanje — operativni saldo u eurima, dug, Bitcoin u neto imovini, veliki trošak ili sigurnosni smjer — koje možemo ozbiljno obraditi u jednom pripremljenom razgovoru.",
    label: "Rezervirajte razgovor",
    href: `${CONVERSATION_PATH}?tema=osobno`,
    kind: "primary",
  },
  {
    id: "system",
    eyebrow: "Trebate povezati cijeli sustav",
    title: "Povezivanje cijelog sustava",
    facts: ["opseg prema situaciji", "Value for Value", "povezane odluke"],
    copy: "Kada trebate povezati cijeli sustav u kojem su prihod, proračun, dug, davanje, Bitcoin kao novac, neto imovina, vrijeme, sigurnost i obitelj međusobno isprepleteni.",
    label: "Razgovarajmo o vašoj situaciji",
    href: `${CONVERSATION_PATH}?tema=osobno`,
    kind: "secondary",
  },
] as const

export const personalValuePeace = {
  eyebrow: "VALUE FOR VALUE · POTPUNI MIR",
  title: "Na samom pozivu nikada ne pitam za novac, uplatu ni nastavak suradnje",
  paragraphs: [
    "Moj je jedini zadatak u razgovoru pomoći vam da jasno sagledate svoju bilancu, rizike i sljedeći razuman korak — bez prodajnog pritiska i bez skrivenog cjenika.",
    "Nakon poziva šaljem vam kratak pisani sažetak onoga što smo prošli. Tek tada, u vlastitom miru i bez ikakve obveze, sami procjenjujete koliku vam je vrijednost razgovor donio i želite li uzvratiti.",
  ],
  linkLabel: "Pročitajte kako funkcionira Value for Value",
  linkHref: SUPPORT_WORK_PATH,
} as const

export const personalTools = {
  eyebrow: "SAMOSTALNI ALATI",
  title: "Još istražujete prije razgovora?",
  copy: "Ako želite najprije sami provjeriti vlastitu situaciju, pripremio sam tri besplatna alata koji rade izravno u vašem pregledniku bez registracije i ostavljanja podataka.",
  items: [
    {
      id: "standard-check",
      title: "Provjera Bitcoin standarda",
      copy: "Deset kratkih pitanja za procjenu gdje vaš sustav stoji čvrsto, a gdje postoje pukotine u proračunu, pravilima ili sigurnosti.",
      href: BITCOIN_STANDARD_CHECK_PATH,
      label: "Pokrenite provjeru",
    },
    {
      id: "budget-zero",
      title: "Proračun nulte razine",
      copy: "Interaktivni alat za popis stvarnih računa i raspodjelu svakog raspoloživog eura prije nego što krene potrošnja.",
      href: BUDGET_ZERO_PATH,
      label: "Otvorite proračun",
    },
    {
      id: "long-term-trend",
      title: "Dugoročni trend Bitcoina",
      copy: "Povijesna putanja cijene i halving ciklusi na korijenskoj skali kako biste dugoročni okvir odvojili od svakodnevne buke.",
      href: LONG_TERM_TREND_PATH,
      label: "Pogledajte graf trenda",
    },
  ],
} as const

export const personalFounderFacts = [
  "Bitcoin od 07.2014.",
  "sustavno proučavanje od približno 2018.",
  "rad u Bitcoin industriji od 2020.",
  "puni Bitcoin standard od 10.2020.",
  "više od 10.000 sati rada i učenja",
  "suosnivač i bivši direktor STEMI-ja",
  "bliski rad sa Saifedeanom Ammousom",
  "DvadesetJedan od 2022.",
  "rad na knjizi Bitcoin kao novac",
] as const

export const personalBoundaries = [
  "Sva sredstva i skrbništvo ostaju u potpunosti pod vašom kontrolom.",
  "Privatne ključeve, sigurnosne kopije, lozinke i iznose nikada ne tražim niti dijelite sa mnom.",
  "Moj rad je edukativan i praktičan — bez investicijskih naloga i bez obećanja prinosa.",
  "Porezna, pravna i računovodstvena pitanja jasno odvajam za odgovarajuće ovlaštene stručnjake.",
  "Svaku konačnu financijsku i sigurnosnu odluku donosite isključivo vi.",
] as const

export const personalLinks = {
  assessment: BITCOIN_STANDARD_CHECK_PATH,
  consultation: `${CONVERSATION_PATH}?tema=osobno`,
  sample: SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  samplePdf: "/downloads/sample-osobni-bitcoin-standard.pdf",
  founder: PAVAO_PAHLJINA_PATH,
  conversation: `${CONVERSATION_PATH}?tema=osobno`,
} as const
