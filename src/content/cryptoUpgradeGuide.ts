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
  updatedAt: "2026-12-16",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 16. prosinca 2026. u 09:05 CET · Status: 🔴 SHRINCS dobio službeni broj BIP-363 (PR #2407); Pieter Wuille prijedlog opisao kao selidbu na P-521 uz SHRINCS rezervu; BTC pao na ~44.280–44.400 USD.",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "🛡️ Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden, nijedna brava nije probijena i dalje nema javnog dokaza protiv krivulje secp256k1, iako gotovo 200 kriptografa pritišće AI laboratorije da otvore podatke radi provjere.",
      "⚙️ Što se događa među programerima? Kvantno-otporni potpis SHRINCS dobio je službeni broj BIP-363 (PR #2407), dio pojašnjenja za BIP-360 već je prihvaćen (PR #2406), dok Pieter Wuille jasno poručuje da je stvarni cilj prijelaz na lakšu krivulju P-521 sa SHRINCS-om isključivo kao rezervom.",
      "📈 Što to znači za cijenu? Nakon konsolidacije oko 48.000 USD, BTC je 15. prosinca pao do 43.646 USD i 16. prosinca drži se oko 44.280–44.400 USD pod pritiskom predblagdanskog makro opreza i neizvjesnosti oko brzine konsenzusa.",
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
        "U tom priopćenju ostala je ključna praznina: nisu objavljeni ni dokaz napada ni točna imena ugroženih algoritama, a Anthropic je zaključao svoje modele za kriptoanalizu. Taj je potez potaknuo snažan odgovor znanstvene zajednice — otvoreno pismo Anthropicu i OpenAI-ju (koje su pokrenuli Dan Boneh, Bruce Schneier i Martin Hellman) potpisuje gotovo 200 stručnjaka, tražeći ukidanje zabrana radi neovisne obrambene provjere.",
        "Među Bitcoin istraživačima, [Robin Linus](https://delvingbitcoin.org/u/RobinLinus) ([X](https://x.com/robin_linus)) i [Adam Back](https://x.com/adam3us) od početka naglašavaju da dokaz napada za Bitcoinovu bravu i dalje ne postoji (čak ni putem dokaza bez otkrivanja znanja, ZKP). Ipak, kriptograf [Tim Ruffing](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random)) u zapaženoj analizi ([#3588](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588)) upozorava da ozbiljni koraci tehnoloških divova i NSA-a znače da rizik ne treba podcjenjivati — jer jednokratno skupo računanje može pojeftiniti probijanje svih ključeva na istoj krivulji.",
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
        "🛡️ Teška kvantno-otporna vrata (SHRINCS / BIP-363 na SHA-256): potpis otporan i na kvantna računala i na napade na eliptičke krivulje jer se oslanja isključivo na istu sažetnu funkciju koja pokreće cijeli Bitcoin (SHA-256). Štedljivi način rada s pamćenjem stanja (stateful) vrlo je malen i brz, dok je rezervni način bez stanja (stateless) veći (~5.777 bajtova).",
        "🔀 Hibridne brave, Tripwire i Hashcover: spajanjem stare i nove brave novac ostaje siguran ako makar jedna izdrži. Glavni prijedlog dodaje prekidač za gašenje (Tripwire / NUMS) koji zaključava lakša vrata čim se na mreži pojavi dokaz proboja, dok minimalistička alternativa (Hashcover) želi uvesti samo P2MR i SHRINCS bez P-521 i bez prisilnog gašenja.",
      ],
      links: [
        {
          label: "GitHub — Službeni BIP-363 (SHRINCS) prijedlog (PR #2407)",
          href: "https://github.com/bitcoin/bips/pull/2407",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR prihvaćena izmjena svjedoka (PR #2406)",
          href: "https://github.com/bitcoin/bips/pull/2406",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR izmjene stabla i testovi (PR #2408 i #2415)",
          href: "https://github.com/bitcoin/bips/pull/2408",
        },
        {
          label:
            "GitHub — BIP-360 testni vektori (PR #2396 i #2387)",
          href: "https://github.com/bitcoin/bips/pull/2396",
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
        "Skupina od desetero vodećih Bitcoin programera — među kojima su [Antoine Poinsot](https://delvingbitcoin.org/u/AntoineP) ([X](https://x.com/darosior)), [Pieter Wuille](https://delvingbitcoin.org/u/sipa) ([X](https://x.com/pwuille)), [Matt Corallo](https://delvingbitcoin.org/u/MattCorallo) ([X](https://x.com/TheBlueMatt)) i [Tim Ruffing](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random)) — pokrenula je na [Delving Bitcoinu (#3338)](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) nacrt nove adrese kako bi mreža imala spremnu obranu. Nakon prvog vala kritika zbog izbacivanja stare brave, autori su vratili `secp256k1` u hibridne kombinacije ([objava #65](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/65)), a dio tehničkih dijelova sada već dobiva službeni oblik: **SHRINCS je dobio svoj službeni broj BIP-363** ([PR #2407](https://github.com/bitcoin/bips/pull/2407)), jedna izmjena za BIP-360 već je prihvaćena ([PR #2406](https://github.com/bitcoin/bips/pull/2406)), dok je raniji prijedlog za novčanike ([PR #2409](https://github.com/bitcoin/bips/pull/2409)) zatvoren bez spajanja dok se ne usuglase novi standardi izvođenja ključeva.",
        "U međuvremenu se rasprava izoštrila oko četiri ključna pitanja:",
      ],
      items: [
        "⚖️ Veliki zaokret oko cilja nadogradnje (P-521 u prvom planu): [Pieter Wuille](https://delvingbitcoin.org/u/sipa) u najnovijem istupu ([objava #225](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/225)) otvoreno je poručio da cjeloviti prelazak Bitcoina na post-kvantne potpise danas nije izvediv jer bi razbio većinu funkcija novčanika, pa prijedlog treba gledati kao **„selidbu na P-521, uz SHRINCS isključivo kao rezervu za nuždu”** — pri čemu nije protiv ni izbacivanja štedljivog (stateful) načina SHRINCS-a. Paralelno, [Olaoluwa Osuntokun (`roasbeef`)](https://delvingbitcoin.org/u/roasbeef) ([X](https://x.com/roasbeef)) već razrađuje BIP-32, Schnorr i MuSig2 za P-521 ([#3723](https://delvingbitcoin.org/t/exploring-p-521-for-bitcoin-bip-32-schnorr-and-musig2/3723)).",
        "⚡ Koliko je hitno napustiti staru bravu i Tripwire: Tim Ruffing ([tema #3588](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588)), Pieter Wuille, Matt Corallo i [Michael Ford (`fanquake`)](https://x.com/fanquake) traže što brži prijelaz sa `secp256k1`, dok [Sjors Provoost](https://delvingbitcoin.org/u/sjors) napominje kako izbor ovisi o roku i paralelno predlaže podračune za sigurnu obnovu SHRINCS stanja ([#3666](https://delvingbitcoin.org/t/shrincs-subaccounts-for-stateful-signatures-after-a-seed-restore/3666)). Nasuprot glavnom nacrtu s obveznim prekidačem za gašenje (Tripwire, [#3485](https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485)), jačaju alternative bez prisile poput minimalističkog Hashcovera ([James O'Beirne](https://delvingbitcoin.org/u/jamesob), [#3567](https://delvingbitcoin.org/t/hashcover-and-beyond-a-three-tier-path-with-shrincs-bigger-curves-and-tripwires/3567)), modularnog prijedloga Golditree ([#3663](https://delvingbitcoin.org/t/golditree-a-modular-non-coercive-soft-fork-proposal-for-hardening-bitcoin-cryptography-6-draft-bips-bip-54/3663)) i P2QOP-a ([#3650](https://delvingbitcoin.org/t/p2qop-a-gated-schnorr-leaf-and-a-hash-based-one-time-key-in-one-output/3650)).",
        "🚀 Skokovi u brzini i uštedi prostora: [Antoine Poinsot](https://x.com/darosior) smanjio je najgori slučaj provjere P-521 u bloku s ~20 na ~2 sekunde, [Faycal](https://delvingbitcoin.org/u/Faycal) je izračunao 87–91 % uštede prostora pri skupnom čišćenju starih adresa, a Hashcoverov prvi x86 prototip (`shrincs-x86`) potvrdio je 1,75× bržu provjeru SHRINCS potpisa od današnjeg Schnorra.",
        "🏠 Samostalno čuvanje, privatnost i stari novčići: [Ava Chow](https://delvingbitcoin.org/u/achow101) upozorila je na mogući 10× veći trošak ako korisnici s običnih 12/24 riječi budu prisiljeni koristiti veći SHRINCS potpis, [Dan Gould](https://delvingbitcoin.org/u/bitgould) i [Connoravila1](https://delvingbitcoin.org/u/Connoravila1) na rizike privatnosti i curenja seeda iz kompromitiranih uređaja, dok Ledger već testira SHRINCS, a paralelno se traži rješenje za ugrožene stare adrese bez zamrzavanja novčića ([#3615](https://delvingbitcoin.org/t/evidence-graded-settlement-handling-quantum-vulnerable-coins-without-a-freeze-spec-prototype-second-implementation/3615)).",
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
        "Nakon privremenog povratka iznad 50.000 USD i zadržavanja oko 48.000 USD tijekom vikenda, Bitcoin je sredinom prosinca ponovno skliznuo: 15. prosinca dotaknuo je dno oko 43.646 USD, a 16. prosinca kreće se oko 44.280–44.400 USD. Tržište je pod pritiskom predblagdanskog makro opreza, povremenih odljeva iz spot ETF-ova te spoznaje ulagača da put do kriptografskog konsenzusa — unatoč službenom dodjeljivanju broja BIP-363 — još čeka dogovor oko P-521, Tripwirea i alternativnih prijedloga.",
      ],
      items: [
        "🏛️ Institucionalna podloga: veliki skrbnici, proizvođači uređaja (Ledger) i institucije (BlackRock, Fidelity, Coinbase, Strategy, Blockstream) podržavaju pravovremenu pripremu, dok američki spot ETF-ovi i makro likvidnost diktiraju dnevni tempo cijene.",
        "⏳ Očekivani rokovi: iako je SHRINCS dobio broj BIP-363, sama dodjela broja ne mijenja pravila mreže; tržišta predviđanja procjenjuju oko 31 % šanse za aktivaciju kvantne nadogradnje do kraja 2027. i 67 % do kraja 2028.",
        "🟢 Pozitivni scenarij (najvjerojatniji): brza optimizacija koda (poput P-521 BIP-32/MuSig2 alata i ubrzane SHRINCS provjere) olakšava kompromis bez prisilnog gašenja, a Bitcoin dugoročno uklanja „kvantni upitnik“ kod velikih fondova.",
        "🔴 Rizični scenarij: jedino bi javni dokaz o proboju današnje brave ili duboki raskol među developerima oko prisilnih pravila kratkoročno vratili novu paničnu rasprodaju.",
      ],
      calloutTitle: "Zaključak u jednoj rečenici",
      callout:
        "Dok formalna priprema pravila ubrzava (SHRINCS je dobio broj BIP-363, a Pieter Wuille selidbu fokusira na P-521), cijenu Bitcoina oko 44.300 USD sredinom prosinca pritišću predblagdanski makro oprez i neizvjesnost oko brzine dogovora.",
    },
    {
      heading: "Dnevnik promjena",
      body: [
        "Sažetak ključnih prekretnica od početka priče — članak iznad uvijek je cjelovito osvježen prema najnovijem stanju.",
      ],
      items: [
        "16. prosinca 2026. (09:05 CET): SHRINCS dobio službeni broj BIP-363 (PR #2407), prihvaćen PR #2406 za BIP-360, a PR #2409 zatvoren bez spajanja; Pieter Wuille (#3338/225) otvoreno poručio da je glavni prijedlog zapravo „selidba na P-521 uz SHRINCS rezervu“, dok niču alternative poput Golditreeja (#3663) i P2QOP-a (#3650); BTC pao do 43.646 USD i kreće se oko 44.280–44.400 USD.",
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
            "Delving Bitcoin — Pieter Wuille o selidbi na P-521 i ulozi SHRINCS-a (#3338/225)",
          href: "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/225",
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
            "Delving Bitcoin — Istraživanje P-521: BIP-32, Schnorr i MuSig2 (#3723)",
          href: "https://delvingbitcoin.org/t/exploring-p-521-for-bitcoin-bip-32-schnorr-and-musig2/3723",
        },
        {
          label:
            "Delving Bitcoin — SHRINCS podračuni nakon obnove sjemena (#3666)",
          href: "https://delvingbitcoin.org/t/shrincs-subaccounts-for-stateful-signatures-after-a-seed-restore/3666",
        },
        {
          label:
            "Delving Bitcoin — Alternativni modularni prijedlog Golditree (#3663)",
          href: "https://delvingbitcoin.org/t/golditree-a-modular-non-coercive-soft-fork-proposal-for-hardening-bitcoin-cryptography-6-draft-bips-bip-54/3663",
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
            "GitHub — Službeni BIP-363 (SHRINCS) prijedlog (PR #2407)",
          href: "https://github.com/bitcoin/bips/pull/2407",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR prihvaćena izmjena svjedoka (PR #2406)",
          href: "https://github.com/bitcoin/bips/pull/2406",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR izmjene stabla (PR #2408)",
          href: "https://github.com/bitcoin/bips/pull/2408",
        },
        {
          label:
            "GitHub — BIP-360 rubni testovi (PR #2415)",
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
