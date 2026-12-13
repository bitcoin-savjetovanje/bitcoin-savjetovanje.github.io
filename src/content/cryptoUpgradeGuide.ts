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
  updatedAt: "2026-12-13",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 13. prosinca 2026. u 09:05 CET · Status: 🟡 Tim Ruffing (#3588) i Pieter Wuille pozivaju na hitno napuštanje secp256k1; jača minimalistička alternativa Hashcover; BTC oko 47.650–48.000 USD.",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "🛡️ Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden niti je brava probijena, ali ugledni kriptograf Tim Ruffing (uz podršku Pietera Wuillea) upozorava da se rizik napada na krivulju secp256k1 ne smije podcjenjivati; otvoreno pismo protiv AI restrikcija naraslo je na gotovo 200 stručnjaka.",
      "⚙️ Što se događa među programerima? Rasprava se profilira oko dva puta: glavnog nacrta (P-521 + SHRINCS + Tripwire) i minimalističke alternative Hashcover (samo P2MR + SHRINCS), dok novi prototipovi pokazuju da SHRINCS provjera može biti čak 1,75× brža od današnjih potpisa.",
      "📈 Što to znači za cijenu? Nakon početnog prosinačkog pada ispod 42.000 USD i povratka iznad 50.000 USD, BTC se 13. prosinca drži oko 47.650–48.000 USD — tržištem ponovno upravljaju ETF tokovi i kamatne stope, a ne kriptografska panika.",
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
        "Sve je počelo 5. prosinca 2026., kada su Anthropic i OpenAI u neuobičajenom [zajedničkom priopćenju](https://www.anthropic.com/news/joint-statement-cryptography) objavili da su njihovi javnosti nedostupni AI modeli otkrili matematičke slabosti u dijelu zaštite na kojoj počiva internet. Pozvali su se na nacionalnu sigurnost i najavili prelazak vlastitih sustava na post-kvantnu zaštitu u prvoj polovici 2027., nakon čega su Google, Microsoft i Cloudflare ubrzali gašenje povjerenja u internetske certifikate na krivulji ECDSA P-256 već od ožujka 2027.",
        "U tom priopćenju ostala je ključna praznina: nisu objavljeni ni dokaz napada ni točna imena ugroženih algoritama, a Anthropic je zaključao svoje modele za kriptoanalizu. Taj je potez potaknuo snažan odgovor znanstvene zajednice — otvoreno pismo Anthropicu i OpenAI-ju (koje su pokrenuli Dan Boneh, Bruce Schneier i Martin Hellman) sada potpisuje gotovo 200 stručnjaka, tražeći ukidanje zabrana radi neovisne obrambene provjere.",
        "Među Bitcoin istraživačima, [Robin Linus](https://delvingbitcoin.org/u/RobinLinus) ([X](https://x.com/robin_linus)) i [Adam Back](https://x.com/adam3us) od početka naglašavaju da dokaz napada za Bitcoinovu bravu i dalje ne postoji (čak ni putem dokaza bez otkrivanja znanja, ZKP). Ipak, kriptograf [Tim Ruffing](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random)) u zapaženoj novoj analizi ([#3588](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588)) upozorava da ozbiljni koraci velikih tehnoloških kompanija i NSA-a znače da napad vjerojatno nije prazna priča — i da jednokratno skupo računanje može pojeftiniti probijanje svih ključeva na istoj krivulji.",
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
        "🔑 Današnja brava (ECDSA i Schnorr na krivulji secp256k1): već 15 godina dokazuje vlasništvo pomoću tajnog i javnog ključa (problem diskretnog logaritma na eliptičkoj krivulji, ECDLP). Nikad nije popustila, ali na starijim adresama velik dio novčića već ima javno vidljive ključeve na mreži.",
        "🧱 Novi „neprozirni“ sef (P2MR / BIP-360): novi tip adrese (Pay-to-Merkle-Root) skriva sve uvjete trošenja iza kriptografskog sažetka sve do samog trenutka plaćanja, uklanjajući izravno izložen ključ kakav koristi današnji Taproot (key-path).",
        "🚪 Lakša vrata za svaki dan (P-521 / secp521r1): znatno veća standardizirana eliptička krivulja koja čuva niske naknade i uobičajeno stvaranje adresa u novčanicima (BIP-32 i xpub), a njezina provjera iz 1997. nije pokazala skrivene zamke.",
        "🛡️ Teška kvantno-otporna vrata (SHRINCS na SHA-256): potpis otporan i na kvantna računala i na napade na eliptičke krivulje jer se oslanja isključivo na istu sažetnu funkciju koja pokreće cijeli Bitcoin (SHA-256). Štedljivi način rada s pamćenjem stanja (stateful) vrlo je malen i brz, dok je rezervni način bez stanja (stateless) veći.",
        "🔀 Hibridne brave, Tripwire i Hashcover: spajanjem stare i nove brave novac ostaje siguran ako makar jedna izdrži. Glavni prijedlog dodaje prekidač za gašenje (Tripwire / NUMS) koji zaključava lakša vrata čim se na mreži pojavi dokaz proboja, dok minimalistička alternativa (Hashcover) želi uvesti samo P2MR i SHRINCS bez P-521 i bez prisilnog gašenja.",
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
            "GitHub — BIP-360 / P2MR izmjene stabla i testovi (PR #2408 i #2415)",
          href: "https://github.com/bitcoin/bips/pull/2408",
        },
        {
          label:
            "GitHub — BIP-360 veličina svjedoka i vektori (PR #2406 i #2396)",
          href: "https://github.com/bitcoin/bips/pull/2406",
        },
        {
          label:
            "GitHub — Brzi x86 prototip SHRINCS provjere (bitcoin-hashcover/shrincs-x86)",
          href: "https://github.com/bitcoin-hashcover/shrincs-x86",
        },
        {
          label:
            "GitHub — Brža implementacija krivulje P-521 (Roasbeef/libp521)",
          href: "https://github.com/Roasbeef/libp521",
        },
        {
          label:
            "GitHub — Formalna analiza sigurnosti SHRINCS potpisa (Security-Analysis)",
          href: "https://github.com/SHRINCS/Security-Analysis",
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
        "Skupina od desetero vodećih Bitcoin programera — među kojima su [Antoine Poinsot](https://delvingbitcoin.org/u/AntoineP) ([X](https://x.com/darosior)), [Pieter Wuille](https://delvingbitcoin.org/u/sipa) ([X](https://x.com/pwuille)), [Matt Corallo](https://delvingbitcoin.org/u/MattCorallo) ([X](https://x.com/TheBlueMatt)) i [Tim Ruffing](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random)) — pokrenula je na [Delving Bitcoinu (#3338)](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) nacrt nove adrese kako bi mreža imala spremnu obranu. Nakon prvog vala kritika zbog izbacivanja stare brave, autori su vratili `secp256k1` u hibridne kombinacije ([objava #65](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/65)) i predali prve službene BIP prijedloge na GitHub ([PR #2407](https://github.com/bitcoin/bips/pull/2407) i [PR #2409](https://github.com/bitcoin/bips/pull/2409)).",
        "U međuvremenu se rasprava izoštrila oko četiri ključna pitanja:",
      ],
      items: [
        "⚡ Koliko je hitno napustiti staru bravu: Tim Ruffing ([tema #3588](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588)), Pieter Wuille, Matt Corallo i održavatelj Bitcoin Corea [Michael Ford (`fanquake`)](https://x.com/fanquake) traže što brži prijelaz sa `secp256k1`, dok [Sjors Provoost](https://delvingbitcoin.org/u/sjors) napominje kako izbor ovisi o roku — ako imamo mjesece, treba najkraći put; ako imamo godine, puni paket.",
        "⚖️ Glavni nacrt protiv Hashcovera i Tripwirea: [Antoine Poinsot](https://x.com/darosior) brani uključenje lakše krivulje P-521 jer većina današnjih novčanika i servisa ne može brzo podržati SHRINCS, dok [James O'Beirne](https://delvingbitcoin.org/u/jamesob) ([X](https://x.com/jamesob)) sa svojim minimalističkim prijedlogom Hashcover ([tema #3567](https://delvingbitcoin.org/t/hashcover-and-beyond-a-three-tier-path-with-shrincs-bigger-curves-and-tripwires/3567)) želi samo P2MR + SHRINCS — bez P-521 i bez obveznog prekidača za gašenje (Tripwire, [tema #3485](https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485)).",
        "🚀 Neočekivani skokovi u brzini i uštedi prostora: Antoine Poinsot već je smanjio najgori slučaj provjere P-521 u bloku s ~20 na ~2 sekunde, [Olaoluwa Osuntokun (`roasbeef`)](https://delvingbitcoin.org/u/roasbeef) ([X](https://x.com/roasbeef)) optimizira P-521 u kodu (`Roasbeef/libp521`), [Faycal](https://delvingbitcoin.org/u/Faycal) je izračunao 87–91 % uštede prostora pri skupnom čišćenju starih adresa, a Hashcoverov prvi x86 prototip (`shrincs-x86`) potvrdio je **1,75× bržu provjeru** SHRINCS potpisa od današnjeg Schnorra.",
        "🏠 Samostalno čuvanje, privatnost i stari novčići: [Ava Chow](https://delvingbitcoin.org/u/achow101) upozorila je na komplikacije kod zapisa od 12/24 riječi, [Dan Gould](https://delvingbitcoin.org/u/bitgould) i [Connoravila1](https://delvingbitcoin.org/u/Connoravila1) na rizike privatnosti i curenja seeda iz kompromitiranih uređaja, dok Ledger već testira SHRINCS, otvorena zajednica provodi AI-reviziju koda (*shrincs.review*), a paralelno se raspravlja i kako postupiti s ugroženim starim adresama bez zamrzavanja ([tema #3615](https://delvingbitcoin.org/t/evidence-graded-settlement-handling-quantum-vulnerable-coins-without-a-freeze-spec-prototype-second-implementation/3615)).",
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
        "Za ulagače je najvažnija razlika između medijskih nagađanja i stvarnog stanja na mreži: nijedna postojeća adresa nije probijena, a svaka promjena pravila mreže zahtijeva dugotrajno testiranje. Početkom prosinca nejasan ton prvih objava i prisilne likvidacije zaduženih pozicija nakratko su srušili Bitcoin s oko 59.500 USD sve ispod 42.000 USD.",
        "Do 13. prosinca tržište je kriptografski šok u potpunosti apsorbiralo: nakon povratka iznad 50.000 USD i novog vala volatilnosti poslije Fedove odluke o kamatama, Bitcoin se kreće stabilno oko 47.650–48.000 USD (uz otpor prema 49.500 USD i podršku oko 45.000–46.000 USD). Američki spot Bitcoin ETF-ovi upravo su prekinuli šestotjednu seriju odljeva prvim neto pozitivnim tjednim priljevom, iako je kraj tjedna donio kratkoročne odljeve od ~197–238 milijuna USD — jasan znak da tržištem ponovno upravljaju kamate i institucionalni tokovi kapitala.",
      ],
      items: [
        "🏛️ Institucionalna podloga: veliki skrbnici, proizvođači uređaja (Ledger) i institucije (BlackRock, Fidelity, Coinbase, Strategy, Blockstream) podržavaju pravovremenu pripremu i otvorene sigurnosne revizije, čitajući ih kao zrelost mreže.",
        "⏳ Očekivani rokovi: tržišta predviđanja procjenjuju oko 31 % šanse za aktivaciju kvantne nadogradnje do kraja 2027. i 67 % do kraja 2028. — potvrda da je posrijedi višegodišnji inženjerski proces.",
        "🟢 Pozitivni scenarij (najvjerojatniji): brza optimizacija koda (poput ubrzanja P-521 i SHRINCS provjere) olakšava kompromis bez prisilnog gašenja, a Bitcoin dugoročno uklanja „kvantni upitnik“ kod velikih fondova.",
        "🔴 Rizični scenarij: jedino bi javni dokaz o proboju današnje brave ili duboki raskol među developerima oko prisilnih pravila kratkoročno vratili snažniju nervozu na tržište.",
      ],
      calloutTitle: "Zaključak u jednoj rečenici",
      callout:
        "Kriptografska panika iz početka prosinca ustupila je mjesto živoj inženjerskoj utrci za najbržim i najsigurnijim rješenjem, dok cijenu Bitcoina oko 47.650–48.000 USD ponovno predvode kamatne stope i ETF tokovi.",
    },
    {
      heading: "Dnevnik promjena",
      body: [
        "Sažetak ključnih prekretnica od početka priče — članak iznad uvijek je cjelovito osvježen prema najnovijem stanju.",
      ],
      items: [
        "13. prosinca 2026. (09:05 CET): Kriptograf Tim Ruffing (#3588) upozorio na hitnost napuštanja krivulje secp256k1 uz podršku Pietera Wuillea i Michaela Forda (fanquake); James O'Beirne predstavio 1,75× brži x86 prototip SHRINCS provjere u sklopu minimalističkog Hashcovera, otvoreno pismo protiv AI zabrana naraslo na gotovo 200 potpisa, a BTC se drži oko 47.650–48.000 USD uz prekid šestotjedne serije odljeva iz spot ETF-ova.",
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
            "Delving Bitcoin — Tim Ruffing: Zašto Bitcoin mora brzo napustiti secp256k1 (#3588)",
          href: "https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588",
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
            "Delving Bitcoin — Troslojni put Hashcover, veće krivulje i Tripwire (#3567)",
          href: "https://delvingbitcoin.org/t/hashcover-and-beyond-a-three-tier-path-with-shrincs-bigger-curves-and-tripwires/3567",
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
            "Delving Bitcoin — Postupanje s ranjivim novčićima bez zamrzavanja (#3615)",
          href: "https://delvingbitcoin.org/t/evidence-graded-settlement-handling-quantum-vulnerable-coins-without-a-freeze-spec-prototype-second-implementation/3615",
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
            "GitHub — BIP-360 veličina svjedoka i rubni testovi (PR #2406 i #2415)",
          href: "https://github.com/bitcoin/bips/pull/2415",
        },
        {
          label:
            "GitHub — BIP-360 testni vektori (PR #2396 i #2387)",
          href: "https://github.com/bitcoin/bips/pull/2396",
        },
        {
          label:
            "GitHub — Alternativni BIP nacrt s ML-DSA-65 potpisima (PR #2398)",
          href: "https://github.com/bitcoin/bips/pull/2398",
        },
        {
          label: "GitHub — Brzi x86 prototip SHRINCS provjere (bitcoin-hashcover/shrincs-x86)",
          href: "https://github.com/bitcoin-hashcover/shrincs-x86",
        },
        {
          label: "GitHub — Brža implementacija krivulje P-521 (Roasbeef/libp521)",
          href: "https://github.com/Roasbeef/libp521",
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
