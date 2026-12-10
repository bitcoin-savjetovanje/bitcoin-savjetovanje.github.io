export const entrepreneurConversationPath = "/razgovor/?tema=poduzetnik"

export const entrepreneurFitContexts = [
  {
    number: "01",
    title: "Samostalno vodite posao",
    copy: "Vi donosite gotovo sve odluke, ali želite jasno razdvojiti novac poslovanja od osobnog Bitcoin standarda.",
    note: "Prirodan prvi korak može biti jedna Bitcoin konzultacija sa mnom.",
  },
  {
    number: "02",
    title: "Vlasnik ste manjeg društva",
    copy: "Posao ima računovođu, zaposlenike ili druge obveze, ali Bitcoin pitanje još uvijek uglavnom ovisi o vama.",
    points: [
      "poslovne obveze",
      "dugoročni poslovni saldo",
      "privatna imovina vlasnika",
      "ovlasti",
      "pitanja za vanjske stručnjake",
    ],
  },
  {
    number: "03",
    title: "Imate upravu, financijski tim ili više ovlaštenih osoba",
    copy: "Vaše pitanje više nije samo osobna odluka vlasnika. Potreban je zajednički jezik, podjela odgovornosti i pripremljeni sastanak uprave.",
    href: "/za-tvrtke/",
    linkLabel: "Pogledajte Bitcoin briefing za upravu",
  },
] as const

export const businessMoneyLayers = [
  {
    id: "operativni-novac",
    number: "01",
    label: "Bliske obveze",
    title: "Operativni novac poslovanja",
    copy: "Novac potreban za obveze i normalno poslovanje u bliskom vremenskom razdoblju.",
    examples: [
      "porezi",
      "plaće",
      "dobavljači",
      "najam",
      "zalihe",
      "oprema",
      "ugovorene obveze",
      "razumna operativna pričuva",
    ],
    conclusion:
      "Taj novac nije poslovni Bitcoin kapital samo zato što se trenutačno nalazi na računu.",
  },
  {
    id: "dugorocni-poslovni-saldo",
    number: "02",
    label: "Dugoročna svrha",
    title: "Dugoročni poslovni saldo",
    copy: "Poslovni novac koji nije potreban za bliske obveze i za koji je tvrtka jasno odredila svrhu, vremenski horizont, odgovorne osobe i način odobravanja.",
    prompt: "Prije bilo kakve Bitcoin odluke s vama prolazim i razjašnjavam:",
    examples: [
      "zašto taj saldo postoji",
      "koliko dugo nije potreban",
      "koje poslovne promjene mogu promijeniti odluku",
      "tko smije predložiti i odobriti potez",
      "kako se odluka evidentira",
      "koji vanjski stručnjaci trebaju biti uključeni",
      "kako izgleda sigurnosni model",
    ],
    conclusion:
      "Bitcoin može dobiti ulogu u ovom sloju tek nakon što su ta pitanja uređena.",
  },
  {
    id: "osobna-bilanca",
    number: "03",
    label: "Vlasnikova bilanca",
    title: "Osobni novac i Bitcoin vlasnika",
    copy: "Novac koji pripada vašoj osobnoj bilanci nakon što je njegov poslovni, vlasnički, pravni, računovodstveni i porezni status jasno uređen.",
    prompt: "Ovaj sloj pripada:",
    examples: [
      "osobnom proračunu",
      "osobnom dugu",
      "obiteljskoj imovini",
      "osobnom Bitcoin standardu",
      "privatnom skrbništvu",
      "obiteljskom kontinuitetu",
    ],
  },
] as const

export const croatianLegalFormsComparison = {
  eyebrow: "HRVATSKI PRAVNI OKVIR",
  title: "Obrt vs. d.o.o.: gdje počinje stvarna organizacijska granica",
  copy: "U Hrvatskoj način na koji odvajate poslovni i privatni novac izravno ovisi o pravnom obliku u kojem poslujete. U savjetovanju ne zamjenjujem vašeg knjigovođu, ali vam pomažem posložiti organizacijski okvir prije nego što s njim otvorite konkretna porezna pitanja.",
  forms: [
    {
      badge: "JEDAN OIB",
      title: "Obrt (paušalni ili dohodaš)",
      summary:
        "Kod obrta ne postoji pravna odvojenost između vas kao fizičke osobe i samog obrta — sve posluje pod jednim OIB-om.",
      points: [
        {
          label: "Pravna granica",
          text: "Imovina obrta i privatna imovina pravno dijele istog nositelja, pa obveze obrta terete i vašu osobnu bilancu.",
        },
        {
          label: "Operativno razdvajanje",
          text: "Iako je OIB isti, operativno i dalje morate strogo odvojiti novac za poreze, doprinose, eventualni PDV i obrtni kapital od osobnog Bitcoina i kućnog proračuna.",
        },
        {
          label: "Fokus rada sa mnom",
          text: "Redoslijed novčanog toka, rezerva za državne obveze, pravila za prihvat uplata i odvojeni novčanici za poslovne primitke od dugoročne obiteljske štednje.",
        },
      ],
    },
    {
      badge: "ZASEBNA PRAVNA OSOBA",
      title: "d.o.o. / j.d.o.o.",
      summary:
        "Trgovačko društvo je zasebna pravna osoba s vlastitom bilancom, poslovnim računom i zakonskom odgovornošću.",
      points: [
        {
          label: "Pravna granica",
          text: "Novac na računu društva nije vaš privatni novac. Svako prelijevanje između društva i privatnog novčanika ima računovodstvenu, pravnu i poreznu posljedicu.",
        },
        {
          label: "Ključne bilance i tokovi",
          text: "Ključna je razlika između zadržane dobiti u društvu, formalne isplate dobiti vlasniku i pozajmice vlasnika društvu (ili društva vlasniku).",
        },
        {
          label: "Fokus rada sa mnom",
          text: "Pisani trag odluka, ovlasti direktora i suvlasnika, watch-only evidencija za računovodstvo bez prava trošenja te priprema jasnih pitanja za knjigovođu.",
        },
      ],
    },
  ],
  taxNote:
    "Organizacijski i edukativni pregled: konkretan porezni, pravni i računovodstveni tretman za vaš obrt ili društvo uvijek potvrđuje vaš knjigovođa ili porezni savjetnik.",
} as const

export const entrepreneurPracticeVignettes = [
  {
    number: "01",
    context: "IZVOZ I USLUGE · VIŠAK LIKVIDNOSTI",
    title: "IT ili izvozna tvrtka s viškom eura na poslovnom računu",
    situation:
      "Tvrtka redovito naplaćuje inozemne klijente i na računu se nakupilo više eura nego što treba za tekući mjesec, pa vlasnik počinje razmišljati o Bitcoinu.",
    approach:
      "Najprije odvajamo 6–12 mjeseci operativnih troškova, plaća, ugovorenih obveza i poreza od dugoročnog poslovnog salda. Zatim zajedno pripremamo precizna pitanja za knjigovođu o tome ostaje li odluka unutar društva ili ide kroz isplatu dobiti na osobnu bilancu.",
  },
  {
    number: "02",
    numberLabel: "PRIHVAT PLAĆANJA",
    context: "MALOPRODAJA I GOSTOLJUBLJE · B2C",
    title:
      "Turizam, ugostiteljstvo ili e-trgovina koja želi primati Bitcoin/Lightning",
    situation:
      "Gosti ili kupci pitaju mogu li platiti Bitcoinom, a vlasnik želi iskoristiti novi kanal bez improvizacije na blagajni i bez kaosa u papirima.",
    approach:
      "Postavljamo jasan operativni postupak: eurska fiskalizacija računa ostaje uredna i usklađena s vašim računovodstvom, a unaprijed se definira pravilo konvertira li odabrani pružatelj uplatu odmah u eure ili se dio zadržava uz jasnu evidenciju.",
  },
  {
    number: "03",
    context: "PARTNERSTVO I KONTINUITET · VIŠE OVLAŠTENIH OSOBA",
    title: "Tvrtka s više suvlasnika ili direktora",
    situation:
      "Posao vode dva ili više partnera i nitko ne želi da poslovni Bitcoin ovisi o jednom privatnom mobitelu, jednom uređaju ili pamćenju jednog direktora.",
    approach:
      "Razdvajamo uloge predlaganja, odobravanja i potpisivanja bez jedne točke kvara te uvodimo watch-only deskriptor i evidenciju za računovodstvo — tako knjigovođa prati priljeve i stanja bez ikakve mogućnosti trošenja sredstava.",
  },
] as const

export const entrepreneurTriggers = [
  {
    title: "Klijent želi platiti Bitcoinom",
    copy: "Nije jasno tko tehnički prima plaćanje, ostaje li Bitcoin u poslovanju, koji pružatelj sudjeluje i koja pitanja pripadaju računovođi, pravniku ili poreznom stručnjaku.",
  },
  {
    title: "Na poslovnom računu postoji veći saldo",
    copy: "Vlasnik razmatra Bitcoin, ali još nije jasno koje obveze tek dolaze, koliko novca mora ostati operativno dostupno i pripada li odluka poslovanju ili vlasniku.",
  },
  {
    title: "Bitcoin je već kupljen preko poslovanja",
    copy: "Ne postoji jasan postupak odobravanja, evidentiranja, odvajanja od privatnog Bitcoina ili postupanja kada vlasnik nije dostupan.",
  },
  {
    title: "Privatni Bitcoin financira poslovanje ili obrnuto",
    copy: "Granica između osobne i poslovne bilance postaje nejasna, a odluke se donose bez pisanih pravila.",
  },
  {
    title: "Samo vlasnik razumije cijeli sustav",
    copy: "Posao ovisi o jednoj osobi, njezinu uređaju, pamćenju i dostupnosti.",
  },
] as const

export const fictionalEntrepreneur = {
  label: "IZMIŠLJENI OGLEDNI PRIMJER",
  name: "Ivan vodi malu uslužnu tvrtku",
  companyFacts: [
    "redovite mjesečne obveze",
    "novac potreban za poreze",
    "nekoliko dobavljača",
    "dvoje zaposlenika",
    "operativnu pričuvu",
    "plan kupnje nove opreme",
    "dodatni dugoročni poslovni saldo",
    "privatni Bitcoin vlasnika",
  ],
  businessQuestions: [
    "Koliko je novca potrebno za bliske obveze?",
    "Koji planovi ulaganja mogu promijeniti odluku?",
    "Tko treba pregledati računovodstvena i pravna pitanja?",
    "Tko smije odobriti poslovni Bitcoin korak?",
    "Kako se poslovni pristupi odvajaju od privatnih?",
    "Što se događa ako vlasnik nije dostupan?",
  ],
  personalQuestions: [
    "Kada je novac postao dio osobne bilance?",
    "Kako ulazi u osobni proračun i Bitcoin standard?",
    "Kako se privatno skrbništvo odvaja od poslovnog?",
    "Kako se uključuju partner, obitelj i osoba od povjerenja?",
  ],
  boundaryRules: [
    "Poslovni novčanik nije privatni novčanik.",
    "Privatni ključevi, wallet backup datoteke, wallet passphraseovi i početne riječi drugih walleta ne ulaze u poslovnu dokumentaciju.",
    "Osobno uvjerenje vlasnika nije automatski odluka društva.",
  ],
} as const

export const securityRoles = [
  {
    number: "01",
    title: "Predlaganje",
    copy: "Tko smije otvoriti prijedlog i koje obrazloženje mora pripremiti.",
  },
  {
    number: "02",
    title: "Odobravanje",
    copy: "Tko potvrđuje da je prijedlog u skladu sa svrhom novca i ovlastima.",
  },
  {
    number: "03",
    title: "Izvršenje",
    copy: "Tko tehnički može provesti odobrenu transakciju i prema kojem postupku.",
  },
  {
    number: "04",
    title: "Evidencija",
    copy: "Tko čuva poslovni trag odluke i watch-only podatke potrebne za računovodstvo.",
  },
  {
    number: "05",
    title: "Nadzor",
    copy: "Tko provjerava jesu li odobrenje, izvršenje i evidencija usklađeni.",
  },
] as const

export const businessSecurityQuestions = [
  "tko zna da Bitcoin postoji",
  "tko predlaže transakciju",
  "tko je odobrava",
  "tko je tehnički može provesti",
  "tko vodi evidenciju",
  "tko provjerava da su postupci ispoštovani",
  "što se događa ako vlasnik ili direktor nije dostupan",
  "koji dokument opisuje postupak",
  "koje informacije nikada ne ulaze u taj dokument",
] as const

export const entrepreneurServicePaths = [
  {
    context: "Jedno konkretno pitanje · 1-na-1",
    title: "Bitcoin konzultacija",
    copy: "Za unaprijed definirano pitanje koje zajedno razjašnjavamo u jednom razgovoru, uz pisani sažetak i popis pitanja za vanjske stručnjake.",
    examples: [
      "Kako odvojiti privatni i poslovni Bitcoin?",
      "Koji dio pitanja trebam odnijeti računovođi?",
      "Kako organizacijski pristupiti prihvatu Bitcoin plaćanja?",
      "Što treba biti zapisano ako poslovanje već drži Bitcoin?",
    ],
    facts: "Value for Value model · bez cijene unaprijed",
    href: "/razgovor/?tema=poduzetnik",
    linkLabel: "Rezervirajte razgovor",
    dataLink: "entrepreneurs-consultation",
  },
  {
    context: "Vlasnikov osobni sustav · 1-na-1",
    title: "Povezivanje osobnog sustava",
    copy: "Za pitanja koja zajedno uključuju vaš osobni prihod, dug, obiteljsku imovinu, trošenje, privatno skrbništvo, nasljeđivanje i odnos Bitcoina s drugom imovinom.",
    facts: "Value for Value model · bez cijene unaprijed, opseg prema situaciji",
    href: "/razgovor/?tema=poduzetnik",
    linkLabel: "Razgovarajmo o vašoj situaciji",
    dataLink: "entrepreneurs-personal-standard",
  },
  {
    context: "Organizacijski sustav tvrtke · B2B",
    title: "Bitcoin briefing za upravu",
    copy: "Za situacije s upravom, financijskim timom, više odgovornih osoba, formalnim ovlastima, zajedničkim poslovnim dokumentom i više vanjskih stručnjaka.",
    facts: "Pisana poslovna ponuda · nakon kratkog uvodnog razgovora",
    href: "/za-tvrtke/",
    linkLabel: "Pogledajte Bitcoin briefing za upravu",
    dataLink: "entrepreneurs-business-briefing",
  },
] as const

export const entrepreneurGuides = [
  {
    title: "Uplata na račun nije završena odluka o namjeni novca",
    copy: "Kako razmišljati o porezima, plaćama, dobavljačima, pričuvama i drugim obvezama prije dugoročne odluke o poslovnom novcu.",
    href: "/vodici/prihod-nije-slobodan-novac/",
    image: "/images/prihod-nije-slobodan-novac-cover-20260625.webp",
    imageAlt: "Urednički prikaz poslovnih primitaka i obveza na radnom stolu.",
    dataLink: "entrepreneurs-guide-revenue",
  },
  {
    title: "Poslovni Bitcoin nije privatni Bitcoin",
    copy: "Zašto poslovni Bitcoin traži evidenciju, ovlasti, postupak odobravanja i plan za nedostupnost ključne osobe.",
    href: "/vodici/poslovni-bitcoin-nije-privatni-bitcoin/",
    image: "/images/poslovni-bitcoin-nije-privatni-bitcoin-cover-20260625.webp",
    imageAlt:
      "Odvojeni poslovni i privatni sigurnosni postupci prikazani na uredničkom radnom stolu.",
    dataLink: "entrepreneurs-guide-separation",
  },
  {
    title: "Prihvaćanje Bitcoina u poslovanju",
    copy: "Kako tvrtka, obrt, trgovina, restoran ili hotel može prihvatiti Bitcoin/Lightning plaćanja, urediti fiskalizaciju i odlučiti što ostaje u eurima, a što u Bitcoinu.",
    href: "/vodici/prihvacanje-bitcoina-u-poslovanju/",
    image: "/images/prihvacanje-bitcoina-u-poslovanju-cover-20260625.webp",
    imageAlt:
      "Urednički prikaz prihvata Bitcoin plaćanja u poslovanju na mediteranskom radnom stolu.",
    dataLink: "entrepreneurs-guide-payments",
  },
] as const

export const entrepreneurFounderFacts = [
  "Suosnivač sam i bivši direktor STEMI-ja.",
  "Imam izravno iskustvo izgradnje tvrtke te upravljanja ljudima, proizvodima, prihodima, troškovima i operativnim ograničenjima.",
  "U Bitcoinu sam od 07.2014., a sustavno ga proučavam od približno 2018.",
  "Od 2020. radim u Bitcoin industriji, a od 10.2020. živim na punom Bitcoin standardu.",
  "Iza sebe imam više od 10.000 sati rada i učenja te blisku suradnju sa Saifedeanom Ammousom.",
  "Od 2022. vodim javni edukativni rad kroz DvadesetJedan.",
] as const

export const entrepreneurResponsibilities = {
  advisory: [
    "Razdvajam osobni i poslovni kontekst te vam pomažem precizno definirati pitanje prije ikakvog operativnog poteza.",
    "Uređujem redoslijed odluka: od tekućih poslovnih obveza do dugoročnog poslovnog salda i vlasnikove bilance.",
    "Mapiram uloge, ovlasti i sigurnosne principe (uključujući watch-only evidenciju) te sastavljam konkretan popis pitanja za vaše vanjske stručnjake.",
    "Nakon konzultacije dobivate pisani sažetak i jasan prijedlog prikladnog sljedećeg oblika rada.",
  ],
  external: [
    "Pravni oblik poslovanja, vlasničke odluke, statutarna pitanja i službeno pravno mišljenje pripadaju vašem odvjetniku.",
    "Porezni tretman, PDV, fiskalizacija i računovodstveno evidentiranje pripadaju vašem knjigovođi ili poreznom savjetniku.",
    "Formalna procjena likvidnosti i revizorsko mišljenje ostaju u nadležnosti ovlaštenog revizora i financijske struke.",
    "Kupnja, prodaja, razmjena, platne usluge, izvršenje transakcija i skrbništvo nad sredstvima pripadaju vama ili reguliranim pružateljima.",
  ],
} as const
