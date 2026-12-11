import type { Guide } from "./guides"

export const CRYPTO_UPGRADE_GUIDE_SLUG = "nadogradnja-bitcoin-kriptografije"

export const cryptoUpgradeGuide: Guide = {
  slug: CRYPTO_UPGRADE_GUIDE_SLUG,
  title: "Mijenja li Bitcoin svoju glavnu bravu — i što to znači za cijenu?",
  eyebrow: "Živi vodič · Kriptografija",
  seoTitle:
    "Mijenja li Bitcoin svoju glavnu bravu — i što to znači za cijenu?",
  ogTitle:
    "Mijenja li Bitcoin svoju glavnu bravu — i što to znači za cijenu?",
  ogDescription:
    "Kako su tajnovito upozorenje AI kompanija i službeni prijedlozi novih digitalnih sefova uzburkali Bitcoin zajednicu — cjelovit, laički pregled s fokusom na tržište i cijenu.",
  metaDescription:
    "Kako su tajnovito upozorenje AI kompanija i službeni prijedlozi novih digitalnih sefova uzburkali Bitcoin zajednicu — cjelovit, laički pregled s fokusom na tržište i cijenu.",
  excerpt:
    "Kako su tajnovito upozorenje AI kompanija i službeni prijedlozi novih digitalnih sefova uzburkali Bitcoin zajednicu — objašnjeno laički, s kratkim tehničkim vodičem i fokusom na cijenu Bitcoina.",
  category: "Bitcoin kao novac",
  difficulty: "Početno",
  freshness: "često se mijenja",
  theme: "bitcoin",
  cover: {
    src: "/images/guide-kriptografija/01-naslovna-trezor.jpg",
    webpSrc: "/images/guide-kriptografija/01-naslovna-trezor.webp",
    alt: "Novi digitalni sef s dvostrukom bravom od brušenog mjeda i kobaltno plavog kristala na sunčanoj dalmatinskoj terasi",
    position: "50% 50%",
    caption: "",
  },
  order: 998,
  readingMinutes: 5,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-11",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 11. prosinca 2026. u 09:45 CET · Status: 🔴 Službeni BIP prijedlozi na GitHubu (PR #2407 i #2409), podjela oko prekidača za gašenje; BTC oko 46.300–47.500 USD.",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "🛡️ Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden, nijedna brava nije probijena i nikakav hitni napad nije dokazan; rasprava se vodi isključivo o preventivnoj pripremi za naredne godine.",
      "⚙️ Što se događa među programerima? Kvantno-otporni potpis (SHRINCS) predan je kao službeni prijedlog na GitHubu (PR #2407) uz standard za novčanike (PR #2409), no zajednica se podijelila oko obveznog „prekidača za gašenje“ (Tripwire) i cijene za samostalno čuvanje.",
      "📈 Što to znači za cijenu? Nakon početnog prosinačkog pada prema 41.000 USD i povratka iznad 50.000 USD, BTC se 11. prosinca kreće oko 46.300–47.500 USD pod utjecajem Fedova dizanja kamata — znak da tržište više ne pokreće strah od kriptografije.",
    ],
  },
  sections: [
    {
      heading:
        "Zašto je tržište zadrhtalo: tajnovito upozorenje bez javnog dokaza",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/02-upozorenje-horizont.webp",
        alt: "Visokotehnološki tablet na kamenoj terasi uz mjedeni pješčani sat i dalekozor okrenut prema maglovitom jadranskom horizontu",
      },
      body: [
        "Sve je počelo 5. prosinca 2026., kada su Anthropic i OpenAI u neuobičajenom [zajedničkom priopćenju](https://www.anthropic.com/news/joint-statement-cryptography) objavili da su njihovi javnosti nedostupni AI modeli otkrili matematičke slabosti u dijelu zaštite na kojoj počiva internet. Pozvali su se na nacionalnu sigurnost i suradnju s američkom vladom te najavili prelazak vlastitih sustava na post-kvantnu zaštitu u prvoj polovici 2027., nakon čega su slične ubrzane rokove (primarno za web certifikate na krivulji ECDSA P-256) postavili i Google i Microsoft.",
        "U tom priopćenju ostala je jedna ključna praznina: nisu objavili nijedan konkretan dokaz ni ime ugroženog algoritma, a Anthropic je dodatno postrožio pravila svojih modela kako se ne bi koristili za napade na enkripciju. Obje su tvrtke naglasile da nema neposredne opasnosti za javnost, no sam spoj riječi „umjetna inteligencija“, „oslabljena zaštita“ i „vlada“ odmah je izazvao nervoznu prodaju na kripto tržištu.",
        "Najpoznatiji Bitcoin istraživači i kriptografi — među njima [Robin Linus](https://delvingbitcoin.org/u/RobinLinus) ([X](https://x.com/robin_linus)) i [Adam Back](https://x.com/adam3us) — smirili su strasti jednostavnom činjenicom: u matematici je moguće dokazati da napad postoji (primjerice dokazom bez otkrivanja znanja, ZKP) bez otkrivanja same metode. Dok takav dokaz za Bitcoinovu bravu ne postoji, a slično vrijedi i za teorijske radove poput Google Quantum AI-ja o budućim kvantnim strojevima kojih danas nema, panika nema uporište u činjenicama.",
      ],
    },
    {
      heading:
        "Kratki tehnički podsjetnik za laike: što se događa ispod haube?",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/03-sef-dvoja-vrata.webp",
        alt: "Dvojna visokotehnološka komora trezora od brušenog mjeda i fasetiranog kobaltno plavog oklopnog stakla ugrađena u dalmatinski kameni zid",
      },
      body: [
        "Za praćenje cijele priče ne treba vam znanje kriptografije ni programiranja. Zamislite Bitcoinovu adresu kao digitalni sef, a svaki dio novog prijedloga kao određenu vrstu brave — u zagradama ostavljamo stručne nazive za čitatelje koji žele zaroniti u tehničku dokumentaciju ispod ovog odjeljka.",
      ],
      items: [
        "🔑 Današnja brava (ECDSA i Schnorr na krivulji secp256k1): već 15 godina dokazuje vlasništvo pomoću tajnog i javnog ključa (problem diskretnog logaritma na eliptičkoj krivulji, ECDLP). Brava nikad nije popustila, ali na starijim adresama čak 92 % vrijednosti koja se aktivno troši i dalje koristi javne ključeve već otkrivene na mreži.",
        "🧱 Novi „neprozirni“ sef (P2MR / BIP-360): novi tip adrese (Pay-to-Merkle-Root) skriva sve uvjete trošenja iza kriptografskog sažetka sve do samog trenutka trošenja, uklanjajući izravno izložen ključ kakav koristi današnji Taproot (key-path).",
        "🚪 Lakša vrata za svaki dan (P-521 / secp521r1): znatno veća standardizirana eliptička krivulja koja čuva male naknade i uobičajeno stvaranje adresa u novčanicima (BIP-32 i xpub), a nedavna provjera njezina podrijetla iz 1997. pokazala je da u njoj nema skrivenih zamki.",
        "🛡️ Teška kvantno-otporna vrata (SHRINCS na SHA-256): potpis otporan i na kvantna računala i na napade na eliptičke krivulje jer ovisi isključivo o istoj sažetnoj funkciji koja pokreće cijeli Bitcoin (SHA-256). U štedljivom načinu rada s pamćenjem stanja (stateful) potpis je malen (~548 bajtova i traje manje od 1 ms na čipu), dok je rezervni način bez stanja (stateless) znatno veći (~5.777 bajtova i traje oko 4 sekunde).",
        "🔀 Hibridne brave i „prekidač za gašenje“ (Tripwire / NUMS): spajanjem stare i nove brave (P-521 + secp256k1 ili SHRINCS + P-521 + secp256k1) novac ostaje siguran ako makar jedna brava izdrži. Predloženi prekidač za gašenje (Tripwire) automatski bi zaključao lakša vrata ako netko na mreži dokaže da može potpisati s javnim ključem bez poznatog privatnog ključa (NUMS točka).",
      ],
      links: [
        {
          label: "GitHub — Službeni BIP SHRINCS prijedlog (PR #2407)",
          href: "https://github.com/bitcoin/bips/pull/2407",
        },
        {
          label:
            "GitHub — BIP PQDESC za novčanike, ključeve i PSBT (PR #2409)",
          href: "https://github.com/bitcoin/bips/pull/2409",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR izmjene stabla (PR #2408)",
          href: "https://github.com/bitcoin/bips/pull/2408",
        },
        {
          label:
            "GitHub — BIP-360 veličina svjedoka (PR #2406)",
          href: "https://github.com/bitcoin/bips/pull/2406",
        },
        {
          label:
            "GitHub — Formalna analiza sigurnosti SHRINCS potpisa (Security-Analysis)",
          href: "https://github.com/SHRINCS/Security-Analysis",
        },
        {
          label:
            "GitHub — Neovisni hardverski testovi na mikrokontroleru (21Fruits/shrincs-c)",
          href: "https://github.com/21Fruits/shrincs-c",
        },
        {
          label:
            "Delving Bitcoin — Istraživanje smanjenja stateless SHRINCS potpisa (#3454)",
          href: "https://delvingbitcoin.org/t/reducing-the-stateless-shrincs-signature-size-constructions-trade-offs-and-open-research/3454",
        },
      ],
    },
    {
      heading:
        "Kako se rasprava odvija i gdje su danas glavne točke prijepora",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/04-stara-i-nova-brava.webp",
        alt: "Dvije brave na isklesanim kamenim postoljima u dalmatinskom dvorištu: masivni mjedeni lokot i novi safirno plavi optički lokot povezani mjedenom vagom",
      },
      body: [
        "Skupina od desetero vodećih Bitcoin programera — predvođena [Antoineom Poinsotom](https://delvingbitcoin.org/u/AntoineP) ([X](https://x.com/darosior)), [Pieterom Wuilleom](https://delvingbitcoin.org/u/sipa) ([X](https://x.com/pwuille)) i [Mattom Corallom](https://delvingbitcoin.org/u/MattCorallo) ([X](https://x.com/TheBlueMatt)) — pokrenula je na [Delving Bitcoinu (#3338)](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) nacrt nove adrese kako bi ekosustav imao spremno rješenje prije nego što nastane stvarna kriza. Nakon prvog vala kritika zbog potpunog izbacivanja stare brave, autori su već izmijenili nacrt ([objava #65](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/65)) i vratili `secp256k1` u hibridnim kombinacijama, dok su prvi tehnički dijelovi sada i službeno predani kao prijedlozi u repozitorij Bitcoinovih pravila na GitHubu ([PR #2407](https://github.com/bitcoin/bips/pull/2407) i [PR #2409](https://github.com/bitcoin/bips/pull/2409)).",
        "Ipak, sam nacrt još nema široki dogovor zajednice, a rasprava se iskristalizirala oko četiri jasne točke:",
      ],
      items: [
        "⚡ Obvezni „prekidač za gašenje“ (Tripwire): Pieter Wuille ([Delving](https://delvingbitcoin.org/u/sipa) / [X](https://x.com/pwuille)) otvorio je zasebnu temu ([#3485](https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485)) u kojoj brani prekidač kao jedini način da zatvoreni novčanici i manje burze doista ugrade kvantnu rezervu, dok [James O'Beirne](https://delvingbitcoin.org/u/jamesob) ([X](https://x.com/jamesob)), [Fabian Jahr](https://delvingbitcoin.org/u/fjahr), [Brandon Black](https://delvingbitcoin.org/u/reardencode) i [Kevin Loaec](https://delvingbitcoin.org/u/kloaec) upozoravaju da prisilno gašenje u pravilima mreže stvara rizik trajnog gubitka sredstava i odbija korisnike.",
        "🏠 Cijena za samostalno čuvanje i poslovne trezore: održavateljica Bitcoin Corea [Ava Chow](https://delvingbitcoin.org/u/achow101) upozorila je da je štedljivi SHRINCS potpis teško spojiv s običnim zapisom od 12 ili 24 riječi, zbog čega bi građani koji sami čuvaju Bitcoin mogli plaćati i do 10× skuplje naknade nego veliki skrbnici, dok je [SomberNight](https://delvingbitcoin.org/u/SomberNight) ukazao na prepreke kod zajedničkih novčanika s više suvlasnika (HD multisig).",
        "🐢 Brzina zamjenske krivulje (P-521): neovisni testovi na stvarnom hardverskom čipu ([21Fruits/shrincs-c](https://github.com/21Fruits/shrincs-c)) potvrdili su brze štedljive SHRINCS potpise (< 1 ms), ali i osjetno sporiji rad krivulje P-521 u odnosu na staru bravu. Ipak, kriptografi poput [Tima Ruffinga](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random)) pokazali su zašto su alternativne krivulje (Ed448/decaf448) zasad previše neispitane i rizične za ugradnju.",
        "🧭 Kompromis u dvije faze: sve veći krug programera predlaže da se najprije bez žurbe usvoji samo nesporna jezgra — skriveni ključevi i kvantno-otporna rezerva uz zadržanu staru bravu ([tema #3495](https://delvingbitcoin.org/t/a-two-phases-approach-to-the-potential-cryptography-upgrade/3495)) — a o novoj krivulji i prekidaču odlučuje tek ako se ikad pojavi javni dokaz napada.",
      ],
    },
    {
      heading: "Što sve ovo znači za cijenu i tržište Bitcoina?",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/05-trziste-cijena-horizont.webp",
        alt: "Prozirni kobaltno plavi i mjedeni trezor pokraj pomorskog kompasa na kamenom zidiću iznad mirnog Jadranskog mora u zalazak sunca",
      },
      body: [
        "Za ulagače je najvažnija razlika između buke u naslovima i stvarnog stanja na mreži: nijedna postojeća adresa nije probijena, a eventualna aktivacija novih pravila udaljena je godinama testiranja. Početkom prosinca strah od nejasnih objava i prisilne likvidacije zaduženih pozicija nakratko su srušili Bitcoin s oko 59.500 USD sve do dna ispod 42.000 USD.",
        "Međutim, već do 10. i 11. prosinca tržište je taj početni šok gotovo potpuno apsorbiralo: Bitcoin se najprije vratio iznad 50.000 USD (do ~50.900 USD), a zatim se povukao u raspon od 46.300 do 47.500 USD nakon što je američka središnja banka (Fed) podigla kamatne stope za 0,25 postotnih bodova i najavila strožu politiku za 2027. To je jasan signal da cijenu ponovno vode kamate i makroekonomija, a ne strah od kriptografije.",
      ],
      items: [
        "🏛️ Institucionalna podloga: veliki skrbnici i institucije (BlackRock, Fidelity, Coinbase, Strategy, Blockstream) već podupiru i financiraju pripremu nadogradnje, pa veliki kapital ovo vidi kao znak zrelosti mreže, a ne slabosti.",
        "⏳ Očekivani rokovi: tržišta predviđanja procjenjuju oko 31 % šanse za aktivaciju kvantne nadogradnje do kraja 2027. i 67 % do kraja 2028. — potvrda da je riječ o višegodišnjem procesu bez naglih preokreta.",
        "🟢 Pozitivni scenarij (najvjerojatniji): autori i kritičari dogovaraju čišći kompromis bez prisilnog gašenja, a Bitcoin dugoročno izlazi snažniji jer s dnevnog reda velikih fondova skida „kvantni upitnik“.",
        "🔴 Rizični scenarij: pojava stvarnog javnog dokaza o proboju današnje brave ili duboki raskol među developerima mogli bi kratkoročno vratiti nervozu na tržište dok se siguran izlaz ne aktivira.",
      ],
      calloutTitle: "Zaključak u jednoj rečenici",
      callout:
        "Kriptografska panika iz početka prosinca već je splasnula, tehnički prijedlozi prelaze iz forumaških rasprava u službene BIP nacrte na GitHubu, a cijenu Bitcoina ponovno ponajprije određuju kamatne stope i dugoročna potražnja.",
    },
    {
      heading: "Dnevnik promjena",
      body: [
        "Sažetak ključnih prekretnica od početka priče — članak iznad uvijek je cjelovito osvježen prema najnovijem stanju.",
      ],
      items: [
        "11. prosinca 2026. (09:45 CET): Cjelovito uređivanje vodiča u jedinstvenu priču uz laički tehnički podsjetnik, piktograme i provjerene linkove na profile autora i GitHub BIP prijedloge (PR #2407 za SHRINCS, PR #2409 za novčanike, PR #2408 za BIP-360). Na Delvingu se rasprava zaoštrila u temi #3485 oko Tripwirea i podjele u dvije faze (#3495), a BTC je oko 46.300–47.500 USD pod utjecajem Fedove odluke.",
        "10. prosinca 2026. (09:46 CET): Velika runda rasprave (Delving +55 objava, bitcoin-dev +14 poruka) — Ava Chow upozorila na mogući 10× trošak samostalnog čuvanja, testovi pokazali sporiju provjeru krivulje P-521, a BTC nakratko dotaknuo ~50.900 USD prije Fedova dizanja kamata.",
        "9. prosinca 2026. (13:02 CET): Istaknuta ograničenja za zajedničke višepotpisne novčanike (SomberNight) i pozivi na brže usuglašavanje radi povjerenja tržišta; BTC u rasponu 48.000–48.150 USD.",
        "9. prosinca 2026. (09:28 CET): Glavni autor Antoine Poinsot izmijenio nacrt (#65) i vratio staru bravu (secp256k1) u kombinaciju u oba nova izlaza.",
        "8. prosinca 2026. (16:20–21:01 CET): Objavljeno prvo izdanje živog vodiča nakon priopćenja Anthropica i OpenAI-ja te nacrta 10 Bitcoin programera na Delvingu (#3338), uz prve procjene opterećenja blokova pri selidbi mreže.",
      ],
    },
    {
      heading: "Izvori za izravno praćenje",
      body: [
        "Ako želite pratiti tehničku raspravu, konkretan kod i službene objave iz prve ruke, ovdje su glavni primarni izvori:",
      ],
      links: [
        {
          label:
            "Delving Bitcoin — Glavni prijedlog nadogradnje Bitcoin kriptografije (#3338)",
          href: "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338",
        },
        {
          label:
            "Delving Bitcoin — Izmjena nacrta i povratak hibrida sa secp256k1 (#65)",
          href: "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/65",
        },
        {
          label:
            "Delving Bitcoin — Rasprava o gašenju starih brava i Tripwireu (#3485)",
          href: "https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485",
        },
        {
          label:
            "Delving Bitcoin — Prijedlog podjele nadogradnje u dvije faze (#3495)",
          href: "https://delvingbitcoin.org/t/a-two-phases-approach-to-the-potential-cryptography-upgrade/3495",
        },
        {
          label:
            "Delving Bitcoin — Odvojeni listovi za ECC i PQC skripte (#3288)",
          href: "https://delvingbitcoin.org/t/separate-leaf-types-for-ecc-and-pqc-scripts/3288",
        },
        {
          label:
            "GitHub — Službeni BIP SHRINCS prijedlog (PR #2407)",
          href: "https://github.com/bitcoin/bips/pull/2407",
        },
        {
          label:
            "GitHub — BIP PQDESC za novčanike, deskriptore i PSBT (PR #2409)",
          href: "https://github.com/bitcoin/bips/pull/2409",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR izmjene stabla (PR #2408)",
          href: "https://github.com/bitcoin/bips/pull/2408",
        },
        {
          label:
            "GitHub — BIP-360 veličina svjedoka (PR #2406)",
          href: "https://github.com/bitcoin/bips/pull/2406",
        },
        {
          label:
            "GitHub — Alternativni BIP nacrt s ML-DSA-65 potpisima (PR #2398)",
          href: "https://github.com/bitcoin/bips/pull/2398",
        },
        {
          label: "GitHub — Svi otvoreni PR-ovi u repozitoriju bitcoin/bips",
          href: "https://github.com/bitcoin/bips/pulls",
        },
        {
          label: "GitHub — SHRINCS specifikacija i priprema BIP-a",
          href: "https://github.com/SHRINCS/shrincs-bip",
        },
        {
          label: "GitHub — SHRINCS analiza sigurnosti i formalni dokazi",
          href: "https://github.com/SHRINCS/Security-Analysis",
        },
        {
          label: "Bitcoin-Dev mailing lista (arhiva rasprava)",
          href: "https://gnusha.org/pi/bitcoindev/",
        },
        {
          label:
            "Anthropic & OpenAI — Zajedničko priopćenje o kriptografiji (5. prosinca 2026.)",
          href: "https://www.anthropic.com/news/joint-statement-cryptography",
        },
        {
          label:
            "Anthropic Research — Podrijetlo NIST ECDSA krivulja (16. listopada 2026.)",
          href: "https://www.anthropic.com/research/ecdsa-curve-origins",
        },
      ],
    },
  ],
  finalCta:
    "Ako želite proći ovu temu mirno i provjeriti je li vaš osobni ili poslovni Bitcoin sustav dugoročno dobro postavljen, uvijek mi se možete javiti za kratak razgovor.",
}
