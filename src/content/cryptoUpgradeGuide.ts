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
  updatedAt: "2026-12-12",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 12. prosinca 2026. u 10:20 CET · Status: 🟡 Tehnički proboj za P-521, Ledger testira SHRINCS, 140 kriptografa pritišće AI laboratorije; BTC stabilan oko 47.500–47.600 USD.",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "🛡️ Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden, nijedna brava nije probijena i nikakav dokaz napada nije objavljen; 140 vodećih kriptografa sada otvoreno traži od Anthropica i OpenAI-ja da ublaže ograničenja na AI modelima radi provjere tih tvrdnji.",
      "⚙️ Što se događa među programerima? Prijedlozi za kvantno-otporni potpis (PR #2407) i novčanike (PR #2409) bruse se na GitHubu, Antoine Poinsot riješio je problem sporog provjeravanja krivulje P-521, a Ledger već testira SHRINCS — dok su u fokusu još Tripwire i rizici privatnosti i curenja seeda.",
      "📈 Što to znači za cijenu? Nakon početnog prosinačkog šoka prema 41.000 USD i povratka iznad 50.000 USD, BTC se 12. prosinca stabilizirao oko 47.500–47.600 USD, vođen Fedovim kamatama, a ne strahom od kriptografije.",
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
        "Sve je počelo 5. prosinca 2026., kada su Anthropic i OpenAI u neuobičajenom [zajedničkom priopćenju](https://www.anthropic.com/news/joint-statement-cryptography) objavili da su njihovi javnosti nedostupni AI modeli otkrili matematičke slabosti u dijelu zaštite na kojoj počiva internet. Pozvali su se na nacionalnu sigurnost i najavili prelazak vlastitih sustava na post-kvantnu zaštitu u prvoj polovici 2027., nakon čega su slične ubrzane rokove (primarno za web certifikate na krivulji ECDSA P-256) postavili i Google i Microsoft.",
        "U tom priopćenju ostala je ključna praznina: nije objavljen nijedan dokaz napada ni ime ugroženog algoritma, dok je Anthropic dodatno zaključao svoje modele kako se ne bi koristili za kriptoanalizu. Taj je potez sada izazvao snažnu akademsku reakciju — skupina od 140 vodećih svjetskih kriptografa (uključujući Dana Boneha, Brucea Schneiera i Martina Hellmana) uputila je otvoreno pismo Anthropicu i OpenAI-ju tražeći ukidanje ograničenja jer ona blokiraju neovisnu znanstvenu provjeru.",
        "Istaknuti Bitcoin istraživači — među njima [Robin Linus](https://delvingbitcoin.org/u/RobinLinus) ([X](https://x.com/robin_linus)) i [Adam Back](https://x.com/adam3us) — od početka podsjećaju na jednostavnu činjenicu: u matematici je moguće dokazati postojanje napada (primjerice dokazom bez otkrivanja znanja, ZKP) bez otkrivanja same metode. Dok takav dokaz za Bitcoinovu bravu ne postoji — što potvrđuju i izravni kontakti pojedinih timova s bankama, burzama i AI laboratorijima — početna tržišna panika nema uporište u činjenicama.",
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
        "Za praćenje priče ne treba vam znanje kriptografije ni programiranja. Zamislite Bitcoinovu adresu kao digitalni sef, a predložene nadogradnje kao novu vrstu brava — u zagradama su stručni nazivi za one koji žele zaviriti u tehničke izvore na dnu vodiča.",
      ],
      items: [
        "🔑 Današnja brava (ECDSA i Schnorr na krivulji secp256k1): već 15 godina dokazuje vlasništvo pomoću tajnog i javnog ključa (problem diskretnog logaritma na eliptičkoj krivulji, ECDLP). Nikad nije popustila, ali velik dio sredstava na starijim adresama već ima javno vidljive ključeve na mreži.",
        "🧱 Novi „neprozirni“ sef (P2MR / BIP-360): novi tip adrese (Pay-to-Merkle-Root) skriva sve uvjete trošenja iza kriptografskog sažetka sve do samog trenutka plaćanja, uklanjajući izravno izložen ključ kakav koristi današnji Taproot (key-path).",
        "🚪 Lakša vrata za svaki dan (P-521 / secp521r1): znatno veća standardizirana eliptička krivulja koja čuva niske naknade i uobičajeno stvaranje adresa u novčanicima (BIP-32 i xpub), a nedavna provjera njezina podrijetla iz 1997. potvrdila je da nema skrivenih zamki.",
        "🛡️ Teška kvantno-otporna vrata (SHRINCS na SHA-256): potpis otporan i na kvantna računala i na napade na eliptičke krivulje jer ovisi isključivo o istoj sažetnoj funkciji koja pokreće cijeli Bitcoin (SHA-256). Štedljivi način rada s pamćenjem stanja (stateful) vrlo je malen i brz, dok je rezervni način bez stanja (stateless) znatno veći.",
        "🔀 Hibridne brave i „prekidač za gašenje“ (Tripwire / NUMS): spajanjem stare i nove brave novac ostaje siguran ako makar jedna brava izdrži. Predloženi prekidač za gašenje (Tripwire) automatski bi zaključao lakša vrata ako netko dokaže proboj potpisom nad javnim ključem bez poznatog privatnog ključa (NUMS točka).",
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
            "GitHub — Testni vektori za BIP-360 / P2MR (PR #2396 i #2387)",
          href: "https://github.com/bitcoin/bips/pull/2396",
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
        "Skupina od desetero vodećih Bitcoin programera — predvođena [Antoineom Poinsotom](https://delvingbitcoin.org/u/AntoineP) ([X](https://x.com/darosior)), [Pieterom Wuilleom](https://delvingbitcoin.org/u/sipa) ([X](https://x.com/pwuille)) i [Mattom Corallom](https://delvingbitcoin.org/u/MattCorallo) ([X](https://x.com/TheBlueMatt)) — pokrenula je na [Delving Bitcoinu (#3338)](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) nacrt nove adrese kako bi ekosustav bio spreman prije eventualne krize. Nakon početnih kritika zbog izbacivanja stare brave, autori su već vratili `secp256k1` u hibridne kombinacije ([objava #65](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/65)), predali službene BIP prijedloge ([PR #2407](https://github.com/bitcoin/bips/pull/2407) i [PR #2409](https://github.com/bitcoin/bips/pull/2409)) te počeli rješavati konkretna tehnička uska grla — uključujući proboj u brzini provjere krivulje P-521 i prve prilagodbe hardverskih novčanika poput Ledgera.",
        "Ipak, do širokog konsenzusa još vode četiri ključne točke rasprave:",
      ],
      items: [
        "⚡ Obvezni „prekidač za gašenje“ (Tripwire): Pieter Wuille ([Delving](https://delvingbitcoin.org/u/sipa) / [X](https://x.com/pwuille)) u temi [#3485](https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485) brani prekidač kao jedini način da novčanici i burze doista ugrade kvantnu rezervu, dok [James O'Beirne](https://delvingbitcoin.org/u/jamesob) ([X](https://x.com/jamesob)), [Fabian Jahr](https://delvingbitcoin.org/u/fjahr), [Brandon Black](https://delvingbitcoin.org/u/reardencode) i [Kevin Loaec](https://delvingbitcoin.org/u/kloaec) upozoravaju na rizik prisilnog zaključavanja sredstava. U međuvremenu je [SomberNight](https://delvingbitcoin.org/u/SomberNight) u temi [#3288](https://delvingbitcoin.org/t/separate-leaf-types-for-ecc-and-pqc-scripts/3288) ublažio svoje prigovore nakon potvrde da bi SHRINCS služio isključivo kao „padobran za sudnji dan“.",
        "🏠 Trošak za samostalno čuvanje i sigurnost uređaja: održavateljica Bitcoin Corea [Ava Chow](https://delvingbitcoin.org/u/achow101) upozorila je da štedljivi SHRINCS može otežati čuvanje uz običnih 12 ili 24 riječi, [Dan Gould](https://delvingbitcoin.org/u/bitgould) istaknuo je rizike gubitka privatnosti zbog praćenja stanja potpisa, a [Connoravila1](https://delvingbitcoin.org/u/Connoravila1) otkrio je kako bi kompromitirani hardverski uređaj mogao kroz slučajni broj u SHRINCS potpisu iscuriti cijeli seed u jednoj transakciji — što traži zajedničko generiranje slučajnosti.",
        "🐢 Brzina krivulje P-521 i gužva u blokovima: nakon ranijih testova ([21Fruits/shrincs-c](https://github.com/21Fruits/shrincs-c)) koji su pokazali sporiji rad P-521, [Antoine Poinsot](https://delvingbitcoin.org/u/AntoineP) osmislio je pametno priručno spremanje već provjerenih potpisa čime je najgori slučaj provjere bloka skraćen s ~20 na ~2 sekunde. Istodobno je [Faycal](https://delvingbitcoin.org/u/Faycal) izračunao da bi skupno čišćenje starih adresa jednim potpisom moglo uštedjeti 87–91 % prostora u blokovima prilikom masovne selidbe mreže.",
        "🧭 Postupna selidba bez žurbe: sve je više prijedloga za fazni prijelaz — od podjele nadogradnje u dvije faze ([tema #3495](https://delvingbitcoin.org/t/a-two-phases-approach-to-the-potential-cryptography-upgrade/3495)) do pristupa „zaključaj sada, potpisuj kasnije“ koji predlaže [shehzanmaredia](https://delvingbitcoin.org/u/shehzanmaredia) kako bi korisnici mogli sigurno preseliti novac prije nego što novčanici dobiju punu novu potpisnu logiku.",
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
        "Za ulagače je ključna razlika između medijske buke i stvarnog stanja na mreži: nijedna postojeća adresa nije ugrožena, a aktivacija bilo koje nove nadogradnje udaljena je godinama temeljitog testiranja. Početkom prosinca nejasan ton prvih objava i prisilne likvidacije zaduženih pozicija nakratko su srušili Bitcoin s oko 59.500 USD sve ispod 42.000 USD.",
        "Već do sredine drugog tjedna prosinca tržište je taj kriptografski šok gotovo potpuno progutalo: Bitcoin se najprije vratio iznad 50.000 USD (do ~50.900 USD), potom pao pod utjecajem odluke američke središnje banke (Fed) o podizanju kamata za 0,25 postotnih bodova, a 12. prosinca stabilizirao se u mirnom rasponu oko 47.500–47.600 USD. Tržištem sada ponovno vladaju kamate i makroekonomija, a ne strah od sloma kriptografije.",
      ],
      items: [
        "🏛️ Institucionalna podloga: veliki skrbnici, proizvođači uređaja (poput Ledgera koji već testira SHRINCS) i institucije (BlackRock, Fidelity, Coinbase, Strategy, Blockstream) podržavaju pravovremenu pripremu, što veliki kapital čita kao znak zrelosti mreže.",
        "⏳ Očekivani rokovi: tržišta predviđanja procjenjuju oko 31 % šanse za aktivaciju kvantne nadogradnje do kraja 2027. i 67 % do kraja 2028. — jasan podsjetnik da nema naglih preokreta preko noći.",
        "🟢 Pozitivni scenarij (najvjerojatniji): tehnički problemi s brzinom provjere i sigurnošću uređaja rješavaju se u hodu, autori pronalaze kompromis bez prisilnog gašenja, a Bitcoin dugoročno skida „kvantni upitnik“ s dnevnog reda velikih fondova.",
        "🔴 Rizični scenarij: jedino bi objava stvarnog matematičkog dokaza o proboju današnje brave ili duboki raskol među developerima oko prisilnih pravila mogli kratkoročno vratiti nervozu na tržište.",
      ],
      calloutTitle: "Zaključak u jednoj rečenici",
      callout:
        "Početna prosinačka panika splasnula je, pritisak znanstvenika na AI laboratorije raste dok se tehnički problemi novih potpisa rješavaju u kodu, a cijenu Bitcoina oko 47.500 USD ponovno vode kamate i dugoročna potražnja.",
    },
    {
      heading: "Dnevnik promjena",
      body: [
        "Sažetak ključnih prekretnica od početka priče — članak iznad uvijek je cjelovito osvježen prema najnovijem stanju.",
      ],
      items: [
        "12. prosinca 2026. (10:20 CET): 140 vodećih kriptografa poslalo otvoreno pismo Anthropicu i OpenAI-ju tražeći ukidanje ograničenja; na Delvingu riješena sporost P-521 provjere bloka (pad s ~20 s na ~2 s), Ledger testira podršku za SHRINCS, istaknuti rizici privatnosti i curenja seeda te ušteda prostora pri masovnoj selidbi (87–91 %); BTC se stabilizirao oko 47.500–47.600 USD.",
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
            "Delving Bitcoin — Utjecaj post-kvantnih potpisa na kapacitet blokova (#3574)",
          href: "https://delvingbitcoin.org/t/the-squeezing-effect-of-post-quantum-signatures-on-bitcoin-block-capacity/3574",
        },
        {
          label:
            "Delving Bitcoin — Troslojni put Hashcover, veće krivulje i Tripwire (#3567)",
          href: "https://delvingbitcoin.org/t/hashcover-and-beyond-a-three-tier-path-with-shrincs-bigger-curves-and-tripwires/3567",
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
            "GitHub — BIP-360 testni vektori i provjere rubnih slučajeva (PR #2396 i #2387)",
          href: "https://github.com/bitcoin/bips/pull/2396",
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
