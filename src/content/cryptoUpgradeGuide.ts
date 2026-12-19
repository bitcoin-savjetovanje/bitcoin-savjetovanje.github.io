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
  updatedAt: "2026-12-19",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 19. prosinca 2026. u 13:33 CET · Status: 🟡 Nove objave u temi #3338 donose rasprave vodećih programera o arhitekturi P-521, SHRINCS-a i uklanjanju secp256k1; BTC stabilan oko ~47.279 USD.",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "🛡️ Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden niti je brava probijena; ni AI-podržani rad Kaiyija Zhanga ne ugrožava secp256k1 u praksi, a uklanjanje prisilnog Tripwirea u prijedlogu Waystone smirilo je napetosti.",
      "⚙️ Što se događa među programerima? Tema o prijedlogu Waystone (#3789) i izvorna rasprava o dizajnu (#3338) s preko 250 novih objava nastavljaju definirati arhitekturu prijelaza na SHRINCS i P-521 krivulju uz uključivanje ključnih stručnjaka poput Grega Maxwella i Pietera Wuillea.",
      "📈 Što to znači za cijenu? Nakon ovotjednog pada do ~43.800 USD, BTC je 18.–19. prosinca probio 46.000 USD i skočio do ~47.279 USD — snažan short squeeze uz oporavak tehnoloških dionica i manje straha od raskola oko Waystonea.",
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
        "Sve je počelo 5. prosinca 2026., kada su Anthropic i OpenAI u neuobičajenom [zajedničkom priopćenju](https://www.anthropic.com/news/joint-statement-cryptography) objavili da su njihovi javnosti nedostupni AI modeli otkrili matematičke slabosti u dijelu zaštite na kojoj počiva internet. Nakon što su Google, Microsoft i Cloudflare ubrzali gašenje povjerenja u web certifikate na krivulji ECDSA P-256 za ožujak 2027., šef Anthropica Dario Amodei u emisiji *60 Minutes* ponovio je kako je AI otkrio postojeće matematičke rupe te upozorio da bi konkurentski modeli mogli doći do istoga za 6 do 12 mjeseci.",
        "Zbog zaključavanja AI modela i izostanka javnih dokaza, otvoreno pismo protiv tajnovitosti sada potpisuje gotovo 200 stručnjaka (uz podršku Scotta Aaronsona i organizacije EFF). Dodatnu raspravu potaknuo je preprint Kaiyija Zhanga ([kzoacn/math](https://github.com/kzoacn/math)) izrađen uz pomoć OpenAI-jeva modela o teorijskom napadu na eliptičke krivulje — no kriptografi poput [Matta Coralla](https://delvingbitcoin.org/u/MattCorallo) ([X](https://x.com/TheBlueMatt)) i [Robina Linusa](https://delvingbitcoin.org/u/RobinLinus) ([X](https://x.com/robin_linus)) odmah su potvrdili da je metoda „galaktički” neupotrebljiva u stvarnosti i daleko sporija od postojećih napada.",
        "Iako dakle nijedan dokaz za proboj Bitcoinove brave u praksi ne postoji, analize poput one [Tima Ruffinga](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random), [#3588](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588)) učvrstile su stav među ključnim programerima da Bitcoin treba pripremiti čišći i lakši prijelaz na veću krivulju i post-kvantne potpise prije nego što nastane stvarna žurba.",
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
        "🧱 Novi „neprozirni“ sef (P2MR / BIP-360 / Waystone): novi tip adrese (`bc1z`, Pay-to-Merkle-Root) skriva sve uvjete trošenja iza kriptografskog sažetka sve do samog trenutka plaćanja, uklanjajući izravno izložen ključ kakav koristi današnji Taproot (key-path).",
        "🚪 Lakša vrata za svaki dan (P-521 / secp521r1 Schnorr): znatno veća standardizirana eliptička krivulja s ključem od 66 i potpisom od 131 bajta (odbačena je sporija ECDSA varijanta). Čuva niske naknade i navike novčanika (BIP-32), a brza provjera već je izmjerena na samo 73,36 mikrosekundi.",
        "🛡️ Teška kvantno-otporna vrata (SHRINCS / BIP-363 na SHA-256): potpis otporan i na kvantna računala i na napade na eliptičke krivulje jer se oslanja isključivo na istu sažetnu funkciju koja pokreće cijeli Bitcoin (SHA-256). Štedljivi način rada sa stanjem (stateful) iznosi 548–4.615 bajtova, dok je rezervni način bez stanja (stateless) 5.777 bajtova.",
        "🔀 Hibridi bez „prekidača za gašenje“ (Waystone vs. Hashcover): u novom prijedlogu Waystone novčanik može koristiti P-521, SHRINCS ili njihov hibrid — po želji i u paru sa starom bravom `secp256k1`, ali bez samostalnog `secp256k1`. Prisilni prekidač za gašenje (Tripwire) izbačen je i ostavljen za eventualnu dobrovoljnu (opt-in) nadogradnju kasnije, dok alternativa Hashcover zagovara samo P2MR + SHRINCS bez P-521.",
      ],
      links: [
        {
          label: "Delving Bitcoin — Novi prijedlog Waystone (#3789)",
          href: "https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789",
        },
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
        "Skupina vodećih Bitcoin programera — predvođena [Pieterom Wuilleom](https://delvingbitcoin.org/u/sipa) ([X](https://x.com/pwuille)), [Antoineom Poinsotom](https://delvingbitcoin.org/u/AntoineP) ([X](https://x.com/darosior)), [Mattom Corallom](https://delvingbitcoin.org/u/MattCorallo) ([X](https://x.com/TheBlueMatt)) i [Timom Ruffingom](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random)) — napravila je dosad najveći kompromis od početka krize. Nakon intenzivne dvotjedne rasprave u temama poput [#3338](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338), dodjele broja **BIP-363** za SHRINCS ([PR #2407](https://github.com/bitcoin/bips/pull/2407)) i prihvaćanja prvih izmjena za BIP-360 ([PR #2406](https://github.com/bitcoin/bips/pull/2406)), autori su objavili potpuno prerađeni prijedlog **[Waystone (#3789)](https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789)** — koji je privukao stotine objava.",
        "U novoj verziji napušten je najsporniji dio starog nacrta, pa rasprava sada stoji na četiri jasne točke:",
      ],
      items: [
        "🏳️ Izbačen „prekidač za gašenje“ (Tripwire) i ulazak Grega Maxwella: Waystone u potpunosti uklanja prisilni Tripwire iz glavnog prijedloga — što znači da SHRINCS više nije obvezan, čime se olakšava brža selidba na lakšu krivulju P-521 (Schnorr). Potez su pozdravili raniji kritičari ([Brandon Black](https://delvingbitcoin.org/u/reardencode), [Ben Carman](https://x.com/benthecarman)), a u raspravu su se uključili i [Neha Narula](https://delvingbitcoin.org/u/neha) te legendarni kriptograf [Greg Maxwell](https://delvingbitcoin.org/u/gmaxwell) ([objava #63](https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789/63)), koji brani čistu `bc1z` adresu i kombinaciju `P-521 + secp256k1` te upozorava na patentne zamke kod alternativnih potpisa s oporavkom ključa.",
        "⚖️ Što ostaje sporno oko stare brave i alternativa: Waystone dopušta `secp256k1` u paru s P-521 ili SHRINCS-om, ali zabranjuje samostalni `secp256k1` kako bi svaka nova `bc1z` adresa jamčila veću sigurnost. Upravo sukob osobnog izbora i sustavnog rizika sada je glavna točka spora između [Pietera Wuillea](https://delvingbitcoin.org/u/sipa), [Sjorsa Provoosta](https://delvingbitcoin.org/u/sjors) i [hodlinatora](https://delvingbitcoin.org/u/hodlinator), dok paralelno postoje i alternativni nacrti poput Hashcovera ([James O'Beirne](https://delvingbitcoin.org/u/jamesob), [#3567](https://delvingbitcoin.org/t/hashcover-and-beyond-a-three-tier-path-with-shrincs-bigger-curves-and-tripwires/3567)), Golditreeja ([#3663](https://delvingbitcoin.org/t/golditree-a-modular-non-coercive-soft-fork-proposal-for-hardening-bitcoin-cryptography-6-draft-bips-bip-54/3663)) i P2QOP-a ([#3650](https://delvingbitcoin.org/t/p2qop-a-gated-schnorr-leaf-and-a-hash-based-one-time-key-in-one-output/3650)).",
        "🚀 Brzina provjere i optimizacije za novčanike: [Pieter Wuille](https://delvingbitcoin.org/u/sipa) izmjerio je provjeru 521-bitnog Schnorra u čistom C kodu na samo **73,36 mikrosekundi** ([#3723/7](https://delvingbitcoin.org/t/exploring-p-521-for-bitcoin-bip-32-schnorr-and-musig2/3723/7)), [Olaoluwa Osuntokun (`roasbeef`)](https://delvingbitcoin.org/u/roasbeef) ([X](https://x.com/roasbeef)) razrađuje P-521 BIP-32/MuSig2 alate (`Roasbeef/libp521`), [Antoine Poinsot](https://x.com/darosior) ubrzao je najgoru provjeru bloka (~20 s na ~2 s), a Hashcoverov x86 prototip potvrdio je 1,75× bržu provjeru SHRINCS potpisa od današnjeg Schnorra.",
        "🏠 Samostalno čuvanje, hardver i stari novčići: [Ava Chow](https://delvingbitcoin.org/u/achow101) i dalje upozorava na troškove za korisnike sa zapisom od 12/24 riječi ako odaberu SHRINCS, [Sjors Provoost](https://delvingbitcoin.org/u/sjors) istražuje podračune za obnovu stanja ([#3666](https://delvingbitcoin.org/t/shrincs-subaccounts-for-stateful-signatures-after-a-seed-restore/3666)), Ledger i novi testovi mjere brzinu SHRINCS-a na hardverskim novčanicima ([#3809](https://delvingbitcoin.org/t/shrincs-signing-performance-on-hardware-wallets/3809)), a paralelno se traži i rješenje za ugrožene stare adrese bez zamrzavanja novčića ([#3615](https://delvingbitcoin.org/t/evidence-graded-settlement-handling-quantum-vulnerable-coins-without-a-freeze-spec-prototype-second-implementation/3615)).",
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
        "Nakon srednjotjednog spuštanja prema ~43.800 USD, tržište je između 18. i 19. prosinca snažno odskočilo: Bitcoin je probio granicu od 46.000 USD i dosegnuo oko 47.279 USD, pokrenuvši masovni short squeeze koji je izbrisao stotine milijuna dolara oklada na pad. Oporavku su pridonijeli i zeleni val na američkim tehnološkim dionicama (Nasdaq) te olakšanje što su autori u prijedlogu Waystone uklonili prisilni Tripwire i tako smanjili rizik raskola među developerima.",
      ],
      items: [
        "🏛️ Institucionalna podloga: veliki skrbnici, proizvođači uređaja (Ledger) i institucije (BlackRock, Fidelity, Coinbase, Strategy, Blockstream) podržavaju pravovremenu pripremu, dok američki spot ETF-ovi i makro likvidnost diktiraju dnevni tempo cijene.",
        "⏳ Očekivani rokovi: iako je SHRINCS dobio broj BIP-363, a Waystone pročistio nacrt za lakše usvajanje, sama aktivacija na mreži tek je pred tehničkom raspravom; tržišta predviđanja procjenjuju oko 31 % šanse do kraja 2027. i 67 % do kraja 2028.",
        "🟢 Pozitivni scenarij (najvjerojatniji): uklanjanje Tripwirea u Waystoneu i uključivanje veterana poput Grega Maxwella ubrzavaju put prema dogovoru oko P-521 + opcionalnog SHRINCS-a, čime Bitcoin dugoročno uklanja „kvantni upitnik“ kod velikih fondova.",
        "🔴 Rizični scenarij: jedino bi javni dokaz o praktičnom proboju današnje brave ili novi zastoj oko izostanka samostalne opcije za `secp256k1` mogli kratkoročno vratiti nesigurnost na tržište.",
      ],
      calloutTitle: "Zaključak u jednoj rečenici",
      callout:
        "Uklanjanje spornog Tripwirea u Waystoneu i uključivanje Grega Maxwella u raspravu smiruju tehničke tenzije, dok Bitcoinov skok iznad 47.000 USD potvrđuje da tržištem ponovno upravljaju likvidnost i makro optimizam.",
    },
    {
      heading: "Dnevnik promjena",
      body: [
        "Sažetak ključnih prekretnica od početka priče — članak iznad uvijek je cjelovito osvježen prema najnovijem stanju.",
      ],
      items: [
        "19. prosinca 2026. (13:33 CET): Nova velika serija objava u temi #3338 (preko 250 novih unosa) nastavlja razradu arhitekture P-521, hibridnih potpisa i pitanja kompatibilnosti s klasičnim eliptičkim krivuljama; istovremeno tema Waystone (#3789) bilježi nove doprinose Grega Maxwella, a BTC se čvrsto drži oko ~47.279 USD.",
        "19. prosinca 2026. (10:40 CET): Tema o prijedlogu Waystone (#3789) u 24 sata prešla 100 objava; u raspravu se sa sedam istupa uključio Greg Maxwell braneći čistu bc1z adresu i kombinaciju P-521 + secp256k1, a SHRINCS (BIP-363) dobio je 10 novih commita i testove performansi za hardverske novčanike (#3809); BTC je u snažnom short squeezeu probio 46.000 USD i dosegnuo ~47.279 USD.",
        "18. prosinca 2026. (09:50 CET): Velika promjena dizajna — autori su objavili revidirani prijedlog pod imenom Waystone (#3789) u kojem su potpuno izbacili sporni prisilni „prekidač za gašenje“ (Tripwire) i obveznu SHRINCS rezervu, stavljajući fokus na lakši prijelaz na P-521 Schnorr uz opcionalni SHRINCS (BIP-363) i bez samostalnog secp256k1; rani kritičari (reardencode, benthecarman) pozdravili zaokret, a BTC se drži oko 44.000–45.600 USD.",
        "17. prosinca 2026. (09:05 CET): Objavljen AI-podržani preprint Kaiyija Zhanga (kzoacn/math) o teorijskom napadu na eliptičke krivulje koji se na secp256k1 spušta na eksponent √6, no kriptografi potvrđuju da je u praksi „galaktički“ neupotrebljiv; Pieter Wuille izmjerio brzu C implementaciju P-521 Schnorra (73,36 µs, #3723/7); nakon TV intervjua Darija Amodeija (60 Minutes) i pojačane borbe na derivatima, BTC se kreće oko 44.000–45.100 USD.",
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
            "Delving Bitcoin — Waystone: revidirani prijedlog nadogradnje bez Tripwirea (#3789)",
          href: "https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789",
        },
        {
          label:
            "Delving Bitcoin — Greg Maxwell o bc1z adresama u raspravi o Waystoneu (#3789/63)",
          href: "https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789/63",
        },
        {
          label:
            "Delving Bitcoin — SHRINCS performanse na hardverskim novčanicima (#3809)",
          href: "https://delvingbitcoin.org/t/shrincs-signing-performance-on-hardware-wallets/3809",
        },
        {
          label:
            "Delving Bitcoin — Početni prijedlog nadogradnje Bitcoin kriptografije (#3338)",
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
            "Delving Bitcoin — Istraživanje P-521: BIP-32, Schnorr i MuSig2 (#3723) i Wuilleove brojke",
          href: "https://delvingbitcoin.org/t/exploring-p-521-for-bitcoin-bip-32-schnorr-and-musig2/3723/7",
        },
        {
          label:
            "GitHub — Preprint Kaiyija Zhanga o ECDLP u L[1/2] vremenu (kzoacn/math)",
          href: "https://github.com/kzoacn/math",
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