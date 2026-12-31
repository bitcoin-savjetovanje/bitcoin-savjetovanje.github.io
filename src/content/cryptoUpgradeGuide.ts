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
  updatedAt: "2026-12-31",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 31. prosinca 2026. u 17:19 CET · Status: 🔴 Veliki kompromis programera: Matt Corallo objavio je 30. prosinca da prijedlog Waystone sada dopušta samostalni secp256k1 u P2MR-u (čime se uklanja glavni spor s Hashstoneom), a osam programera objavilo je tri službena BIP nacrta (Waystone, Wayscript i secp521r1). Nema novih objava Anthropica ni OpenAI-ja, dok je Bitcoin na vijest o dogovoru probio 50.000 USD do najviše razine od 4. prosinca (51.600–51.740 USD) i kreće se oko 50.557–50.974 USD.",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "🛡️ Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden niti je sadašnja zaštita probijena. Nakon objave 222 Claudeove radne bilješke 22. prosinca, Anthropic i OpenAI nisu izdali nova upozorenja, a programer Matt Corallo 30. prosinca izričito je naglasio da poznati algoritmi ne ugrožavaju današnju 128-bitnu razinu sigurnosti te da nema razloga za paniku.",
      "⚙️ Što se događa među programerima? Postignut je ključni kompromis: tim iza prijedloga Waystone odustao je od zabrane samostalnog secp256k1 potpisa u novoj bc1z adresi, čime je uklonjena glavna razlika u odnosu na konkurentski Hashstone (#3835, 282 objave). Istodobno je osam programera objavilo tri formalna BIP nacrta (Waystone, Wayscript i Schnorr za secp521r1) na javnu recenziju, uz snažnu preporuku novčanicima da biraju jaču zaštitu.",
      "📈 Što to znači za cijenu? Tržište je dogovor programera nagradilo snažnim skokom: Bitcoin je probio granicu od 50.000 USD i nakratko dosegnuo 51.600–51.740 USD, najvišu razinu od 4. prosinca. Danas, 31. prosinca, cijena se kreće oko 50.557–50.974 USD (+3 do 4,5 % u 24 sata), potaknuta likvidacijom gotovo 500 milijuna USD kratkih pozicija u 12 sati i neto priljevom od 53 milijuna USD u američke spot ETF-ove.",
    ],
  },
  sections: [
    {
      heading:
        "Zašto je tržište zadrhtalo: tajnovito upozorenje i Anthropicove istraživačke bilješke",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/02-upozorenje-horizont.webp",
        alt: "Visokotehnološki tablet na kamenoj terasi uz mjedeni pješčani sat i dalekozor okrenut prema maglovitom jadranskom horizontu",
      },
      body: [
        "Sve je počelo 5. prosinca 2026., kada su Anthropic i OpenAI u neuobičajenom [zajedničkom priopćenju](https://www.anthropic.com/news/joint-statement-cryptography) objavili da su njihovi javnosti nedostupni AI modeli otkrili matematičke slabosti u dijelu zaštite na kojoj počiva internet. Tehnološki divovi brzo su reagirali vlastitim rokovima: Google, Microsoft i Cloudflare ubrzali su gašenje povjerenja u web certifikate na krivulji ECDSA P-256 za ožujak 2027., a Meta je 21. prosinca najavila ubrzanje prelaska na post-kvantnu kriptografiju (PQC) do kraja 2027. godine. Šef Anthropica Dario Amodei u emisiji *60 Minutes* ocijenio je da bi i konkurentski modeli mogli doći do sličnih rezultata za 6 do 12 mjeseci, dok otvoreno pismo protiv tajnovitosti AI modela potpisuje gotovo 200 stručnjaka (uz podršku Scotta Aaronsona i organizacije EFF).",
        "Veliki obrat stigao je 22. prosinca, kada je Anthropic bez službene objave na blogu otvorio javni GitHub repozitorij [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes) s 222 radne istraživačke bilješke o kriptografiji, sve potpisane s „By Claude“ i predstavljene kao nerecenzirani nacrti. Od tada Anthropic i OpenAI nisu objavili nikakva nova upozorenja, a ni objavljene bilješke ne pokazuju da je Bitcoinova sadašnja brava probijena. Iako su kriptografi [Matt Corallo](https://delvingbitcoin.org/u/MattCorallo) ([X](https://x.com/TheBlueMatt)) i [Robin Linus](https://delvingbitcoin.org/u/RobinLinus) ([X](https://x.com/robin_linus)) odbacili teorijski preprint Kaiyija Zhanga ([kzoacn/math](https://github.com/kzoacn/math)) kao neupotrebljiv u praksi, Corallo je 30. prosinca sažeo trezven stav struke: brži teorijski napadi na eliptičke krivulje sada djeluju uvjerljivije nego prije, ali poznati algoritmi nemaju praktičan utjecaj na današnju 128-bitnu razinu sigurnosti krivulje `secp256k1` pa nema mjesta panici.",
        "Posebnu pozornost privukla je [bilješka 000011](https://github.com/anthropics/crypto-notes/blob/main/notes/000011-bitcoin-upgrade/README.md), koja u 17 poglavlja analizira početni prosinački nacrt nadogradnje Bitcoina (prethodnik novijeg Waystonea). Claudeova analiza upozorava da puko dodavanje rezervne brave u dvostranim platnim kanalima može dovesti do zamrzavanja sredstava ako se stara grana naknadno isključi, te procjenjuje da u jedan blok stane približno 4.728 današnjih Taproot plaćanja, 3.361 plaćanje preko krivulje P-521 ili tek 321 plaćanje preko rezervnog SHRINCS potpisa bez stanja (stateless). Uz ranije analize poput one [Tima Ruffinga](https://delvingbitcoin.org/u/real-or-random) ([X](https://x.com/real_or_random), [#3588](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588)), time je učvršćen zajednički cilj: bez žurbe i bez zamrzavanja sredstava pripremiti uredan prijelaz na snažniju kriptografiju.",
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
        "🧱 Novi „neprozirni“ sef (P2MR / BIP-360 i Waystone): novi tip adrese (`bc1z`, Pay-to-Merkle-Root) skriva sve uvjete trošenja iza kriptografskog sažetka sve do samog trenutka plaćanja, uklanjajući izravno izložen ključ kakav koristi današnji Taproot (key-path).",
        "🚪 Lakša vrata za svaki dan (P-521 / secp521r1 Schnorr): znatno veća standardizirana eliptička krivulja s ključem od 66 i potpisom od 131 bajta (odbačena je sporija ECDSA varijanta). Ne pruža zaštitu od kvantnih računala, ali daje znatno veću sigurnosnu marginu protiv klasičnih napada, čuva niske naknade i navike novčanika (BIP-32), a brza provjera već je izmjerena na samo 73,36 mikrosekundi.",
        "🛡️ Teška kvantno-otporna vrata (SHRINCS / BIP-363 na SHA-256): potpis otporan na kvantna računala i na napade na eliptičke krivulje jer se oslanja isključivo na istu sažetnu funkciju koja pokreće cijeli Bitcoin (SHA-256). Štedljivi način rada sa stanjem (stateful) iznosi 548–4.615 bajtova, dok je rezervni način bez stanja (stateless) 5.777 bajtova.",
        "🔀 Približavanje Waystonea i Hashstonea u jednu jezgru: oba glavna prijedloga sada dijele istu osnovu — novu adresu P2MR (`bc1z`), lakšu krivulju P-521 (Schnorr), opcionalnu kvantno-otpornu bravu SHRINCS i dopuštenje za samostalni `secp256k1` bez prisilnog „prekidača za gašenje“ (Tripwire). Waystone je 30. prosinca pretočen u tri prateća BIP nacrta — **Waystone** (novi tip adrese), **Wayscript** (pravila skripti za nove i hibridne potpise) i **Schnorr za secp521r1** — dok se paralelno razrađuju dobrovoljne sigurnosne mjere poput javnog „kanarinca“ (`OP_UTXOEXISTS`) i novijih istraživanja kao što je SHRINCS-ZK.",
      ],
      links: [
        {
          label: "Bitcoin-Dev — Objava triju Waystone BIP nacrta (Greg Sanders, 30. prosinca 2026.)",
          href: "https://gnusha.org/pi/bitcoindev/14a94ba0-fbb2-491e-9253-9fbcc6411d13n@googlegroups.com/",
        },
        {
          label: "GitHub — Waystone BIP nacrt: varijanta P2MR / BIP-360 (PR #2)",
          href: "https://github.com/BitcoinWaystone/bips/pull/2",
        },
        {
          label: "GitHub — Wayscript BIP nacrt: Tapscript s P-521, SHRINCS i hibridima (PR #1)",
          href: "https://github.com/BitcoinWaystone/bips/pull/1",
        },
        {
          label: "GitHub — Schnorr potpisi za secp521r1: BIP nacrt (PR #3)",
          href: "https://github.com/BitcoinWaystone/bips/pull/3",
        },
        {
          label: "Delving Bitcoin — Prijedlog Hashstone: Hashcover + P-521 (#3835)",
          href: "https://delvingbitcoin.org/t/hashstone-hashcover-p-521/3835",
        },
        {
          label: "Delving Bitcoin — Dobrovoljni Tripwire preko javnog „kanarinca“ (OP_UTXOEXISTS, #3995)",
          href: "https://delvingbitcoin.org/t/implementing-opt-in-tripwire-via-utxo-existence-op-utxoexists-canary-outpoints/3995",
        },
        {
          label: "GitHub — Anthropicove kriptografske bilješke: analiza Bitcoina (000011)",
          href: "https://github.com/anthropics/crypto-notes/blob/main/notes/000011-bitcoin-upgrade/README.md",
        },
        {
          label: "GitHub — Službeni BIP-363 (SHRINCS) prijedlog (PR #2407)",
          href: "https://github.com/bitcoin/bips/pull/2407",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR prazne skripte i testni vektori (PR #2420)",
          href: "https://github.com/bitcoin/bips/pull/2420",
        },
        {
          label:
            "GitHub — Brzi x86 prototip SHRINCS provjere (bitcoin-hashcover/shrincs-x86)",
          href: "https://github.com/bitcoin-hashcover/shrincs-x86",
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
        "Tijekom prosinca rasprava je prošla put od prvog grubog nacrta ([#3338](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338)) i odbacivanja prisilnog Tripwirea do sučeljavanja dvaju vrlo sličnih prijedloga: **[Waystonea (#3789)](https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789)** i **[Hashstonea (#3835)](https://delvingbitcoin.org/t/hashstone-hashcover-p-521/3835)** (koji je dosegnuo 282 objave). Sve do kraja godine jedini pravi kamen spoticanja ostalo je pitanje smije li nova `bc1z` adresa dopuštati samostalni potpis na današnjoj krivulji `secp256k1`.",
        "Ključni preokret dogodio se **30. prosinca**: [Matt Corallo](https://delvingbitcoin.org/u/MattCorallo) objavio je na Delving Bitcoinu da Waystone ukida zabranu samostalnog `secp256k1` potpisa unutar P2MR izlaza, čime je uklonjena glavna razlika prema Hashstoneu. Istodobno je osam programera — [Antoine Poinsot](https://delvingbitcoin.org/u/AntoineP), Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Murch, [Pieter Wuille](https://delvingbitcoin.org/u/sipa) i [Tim Ruffing](https://delvingbitcoin.org/u/real-or-random) — objavilo tri službena BIP nacrta na GitHubu i mailing listi [bitcoin-dev](https://gnusha.org/pi/bitcoindev/14a94ba0-fbb2-491e-9253-9fbcc6411d13n@googlegroups.com/): **[Waystone](https://github.com/BitcoinWaystone/bips/pull/2)**, **[Wayscript](https://github.com/BitcoinWaystone/bips/pull/1)** i **[Schnorr potpise za secp521r1](https://github.com/BitcoinWaystone/bips/pull/3)** (uz prateći zatvoreni [bitcoin/bips PR #2444](https://github.com/bitcoin/bips/pull/2444)). Rasprava je time ušla u novu, konkretniju fazu oko četiri glavne točke:",
      ],
      items: [
        "🤝 Široki kompromis i približavanje dvaju tabora: autori Waystonea jasno su poručili da promjena pravila mreže traži široki dogovor zajednice, a obvezno izbacivanje samostalnog `secp256k1` takav dogovor nije imalo. I dalje snažno preporučuju novčanicima da na svakoj grani trošenja koriste jače potpise (P-521 ili SHRINCS), ali bez prisile i bez zamrzavanja sredstava. Odluka se nadovezuje na ranije mostove koje su gradili [Greg Maxwell](https://delvingbitcoin.org/u/gmaxwell) (podrškom Hashstoneu), [Adam Back](https://x.com/adam3us) (prijedlogom [opcionalne zastavice](https://x.com/adam3us/status/2136748117328601513)) te nacrti dobrovoljnog Tripwirea poput javnog „kanarinca“ Jeremyja Rubina (**[OP_UTXOEXISTS, #3995](https://delvingbitcoin.org/t/implementing-opt-in-tripwire-via-utxo-existence-op-utxoexists-canary-outpoints/3995)**), **[Stonehedgea (#3838)](https://delvingbitcoin.org/t/stonehedge-secp256k1-on-waystone-with-spend-time-optional-tripwire/3838)** i **[Freestonea (#3953)](https://delvingbitcoin.org/t/freestone-opt-in-tripwire-per-leaf-on-top-of-hashstone/3953)**. Autor Hashstonea [James O'Beirne](https://delvingbitcoin.org/u/jamesob) ([X](https://x.com/jamesob)) pozdravio je ishod kao pozitivan za Bitcoin, primijetivši da se prijedlozi sada suštinski poklapaju.",
        "🔍 Stroga tehnička recenzija novih BIP nacrta: objavom triju nacrta rasprava se seli s načelnih stavova na konkretne detalje protokola — aktivacijski rokovi još nisu zadani jer slijedi temeljita provjera. Već prvoga dana na listi `bitcoin-dev` autor SHRINCS-a `conduition` ([poruka](https://gnusha.org/pi/bitcoindev/c8b83577-c6e4-449b-aa9c-049d2f795592n@googlegroups.com/)) izrazio je blago razočaranje ostankom samostalnog `secp256k1` te otvorio primjedbe na način kako Wayscript kombinira sheme potpisa i računa cijenu provjere SHRINCS-a. Paralelno se otvaraju tehničke rasprave o tome trebaju li P2MR izlazi podržavati neparne verzije listova ([#4107](https://delvingbitcoin.org/t/should-p2mr-support-odd-valued-leaf-versions/4107)) te kako će izgledati cjelovita post-kvantna migracija Bitcoina ([#4135](https://delvingbitcoin.org/t/what-is-the-shape-of-bitcoins-full-pq-migration/4135)).",
        "🚀 Ubrzani rad na kodu i novi PQC prijedlozi: inženjerska podloga neprekidno se dorađuje — od [Wuilleove](https://delvingbitcoin.org/u/sipa) brze C implementacije 521-bitnog Schnorra (**73,36 µs**, [#3723/7](https://delvingbitcoin.org/t/exploring-p-521-for-bitcoin-bip-32-schnorr-and-musig2/3723/7)) i brže provjere blokova (~2 s) do novih ažuriranja za **BIP-363** ([PR #2407](https://github.com/bitcoin/bips/pull/2407)), **BIP-360** ([PR #2420](https://github.com/bitcoin/bips/pull/2420), [PR #2396](https://github.com/bitcoin/bips/pull/2396)), **BIP-77** ([PR #2437](https://github.com/bitcoin/bips/pull/2437)) i repozitorij `SHRINCS/shrincs-bip` (novi commiti te testni PR-ovi [#144](https://github.com/SHRINCS/shrincs-bip/pull/144), [#233](https://github.com/SHRINCS/shrincs-bip/pull/233) i [#235](https://github.com/SHRINCS/shrincs-bip/pull/235)). Istodobno niču novi istraživački prijedlozi: Khalil Ibrahim Chergui predstavio je **SHRINCS-ZK** s BIP nacrtom i referentnom implementacijom ([#4113](https://delvingbitcoin.org/t/introducing-shrincs-zk-post-quantum-bitcoin-upgrade-bip-draft-reference-implementation/4113), [bitcoin-dev](https://gnusha.org/pi/bitcoindev/CAPwu14JPQD3dsdoRtH7KaAEDveXiRONVcj02G-s=ECE0x-OUEQ@mail.gmail.com/)), otvorena je tema **Predicated SHRINCS** ([#4111](https://delvingbitcoin.org/t/predicated-shrincs/4111)), a studije mjere opterećenje blokova pri migraciji ([#3951](https://delvingbitcoin.org/t/exact-blockspace-lower-bounds-for-mainnet-p2mr-migration-block-961-000-census/3951), [#3977](https://delvingbitcoin.org/t/how-much-of-the-utxo-set-could-pay-for-its-own-shrincs-spend/3977)).",
        "🏠 Samostalno čuvanje, hardver i stari ranjivi novčići: [Ava Chow](https://delvingbitcoin.org/u/achow101) upozorava na praktične troškove korisnika sa zapisom od 12/24 riječi kod SHRINCS-a, [Sjors Provoost](https://delvingbitcoin.org/u/sjors) istražuje podračune za obnovu stanja ([#3666](https://delvingbitcoin.org/t/shrincs-subaccounts-for-stateful-signatures-after-a-seed-restore/3666)), mjeri se brzina potpisivanja na hardverskim novčanicima ([#3809](https://delvingbitcoin.org/t/shrincs-signing-performance-on-hardware-wallets/3809)), a za zaštitu starih ugroženih adresa bez zamrzavanja sredstava upravo je predložen i **dvofazni mehanizam trošenja za kvantno ranjive UTXO-ove** ([#4141](https://delvingbitcoin.org/t/a-two-stage-spending-mechanism-for-quantum-vulnerable-bitcoin-utxos/4141)), nadovezujući se na ranije koncepte ([#3615](https://delvingbitcoin.org/t/evidence-graded-settlement-handling-quantum-vulnerable-coins-without-a-freeze-spec-prototype-second-implementation/3615)).",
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
        "Tijekom cijelog prosinca tržište je pokazalo koliko osjetljivo vrednuje neizvjesnost oko upravljanja mrežom. Početno tajnovito AI priopćenje i prisilne likvidacije zaduženih pozicija nakratko su srušili Bitcoin s oko 59.500 USD ispod 42.000 USD, nakon čega je cijena tjednima ostala zarobljena između 43.800 i 48.000 USD dok su se programeri sporili oko dizajna nadogradnje.",
        "Oporavak je započeo 22. prosinca objavom Anthropicovih bilješki bez dokaza o proboju, a pojačao se na Badnjak povratkom snažnih priljeva u američke spot ETF-ove (+281,7 milijuna USD) i božićnim probojem iznad 50.600 USD. Prava potvrda preokreta stigla je **30. i 31. prosinca**, odmah nakon vijesti o Waystone kompromisu i objavi triju BIP nacrta: Bitcoin je probio granicu od 50.000 USD i dosegnuo **51.600–51.740 USD**, što je najviša razina od 4. prosinca — dana uoči zajedničkog priopćenja Anthropica i OpenAI-ja. Na Staru godinu cijena se drži oko **50.557–50.974 USD** (porast od 3 do 4,5 % u 24 sata), potaknuta likvidacijom gotovo **500 milijuna USD** kratkih pozicija u samo 12 sati te svježim neto priljevom od **53 milijuna USD** u američke spot Bitcoin ETF-ove 30. prosinca.",
      ],
      items: [
        "🏛️ Tržište nagrađuje dogovor programera: veliki ulagači i skrbnici (BlackRock, Fidelity, Coinbase, Blockstream) više se boje dugotrajne podjele među programerima nego same tehničke nadogradnje. Čim je uklonjen glavni prijepor između Waystonea i Hashstonea, svježi kapital nastavio je ulaziti kroz spot ETF-ove (+53 milijuna USD 30. prosinca, nakon +281,7 milijuna USD na Badnjak), nadovezujući se na ranije kupnje dugoročnih ulagača poput Strategyja (1.500 BTC po prosječnoj cijeni od 45.551 USD).",
        "⏳ Krah oklada na pad i smirivanje AI strahova: tjednima je dio trgovaca držao kratke pozicije računajući na nove loše vijesti iz AI laboratorija ili blokadu razvoja. Izostanak novih upozorenja Anthropica i OpenAI-ja, Corallova jasna poruka da `secp256k1` nije praktično ugrožen i objava formalnih BIP nacrta pokrenuli su val prisilnog zatvaranja kratkih pozicija (~500 milijuna USD u 12 sati), čime je izbrisan velik dio prosinačkog „popusta na strah“.",
        "🟢 Pozitivni scenarij (najvjerojatniji): prijelaz rasprave u urednu recenziju triju BIP nacrta, nastavak priljeva u spot ETF-ove početkom 2027. te daljnje dorade za BIP-360 i BIP-363 otvaraju jasan put do dobrovoljne i mirne nadogradnje. Time Bitcoin postupno skida „kvantni upitnik“ kod velikih fondova i potvrđuje otpornost svog modela upravljanja.",
        "🔴 Rizični scenarij: kratkoročnu nestabilnost mogla bi vratiti pojava ozbiljnijih tehničkih zastoja tijekom recenzije Wayscripta i pravila za platne kanale, slabiji ETF priljevi nakon povratka punog siječanjskog volumena trgovanja ili stvarni dokaz o praktičnom proboju današnje eliptičke kriptografije.",
      ],
      calloutTitle: "Zaključak u jednoj rečenici",
      callout:
        "Kompromis kojim je Waystone uklonio glavni spor s Hashstoneom i objava triju službenih BIP nacrta pokrenuli su proboj Bitcoina do najviše razine od 4. prosinca (51.600–51.740 USD, uz stabilizaciju oko 50.557–50.974 USD), potvrđujući da tržište izravno nagrađuje smirivanje AI strahova i slogu među programerima.",
    },
    {
      heading: "Dnevnik promjena",
      body: [
        "Sažetak ključnih prekretnica od početka priče — članak iznad uvijek je cjelovito osvježen prema najnovijem stanju.",
      ],
      items: [
        "31. prosinca 2026. (17:19 CET): Veliki kompromis u dizajnu i tri službena BIP nacrta — Matt Corallo objavio je 30. prosinca na Delving Bitcoinu da Waystone ukida zabranu samostalnog secp256k1 potpisa u P2MR (bc1z) izlazima, čime se uklanja glavni prijepor s Hashstoneom (#3835, 282 objave); osam programera (Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Murch, Pieter Wuille i Tim Ruffing) istodobno je objavilo tri prateća BIP nacrta na GitHubu i listi bitcoin-dev (Waystone, Wayscript i Schnorr za secp521r1, uz zatvoreni bitcoin/bips PR #2444). Otvorene su nove teme SHRINCS-ZK (#4113), Predicated SHRINCS (#4111), dvofazno trošenje kvantno ranjivih UTXO-ova (#4141), oblik pune PQ migracije (#4135) i neparne verzije listova u P2MR-u (#4107), uz ažuriranja za BIP-363 (#2407), BIP-360 (#2420, #2396), BIP-77 (#2437) i SHRINCS/shrincs-bip. Bez novih objava Anthropica i OpenAI-ja, Bitcoin je na vijest o dogovoru probio 50.000 USD do najviše razine od 4. prosinca (51.600–51.740 USD) i kreće se oko 50.557–50.974 USD (+3–4,5 % u 24 h), uz gotovo 500 milijuna USD likvidacija kratkih pozicija u 12 sati i 53 milijuna USD priljeva u američke spot ETF-ove.",
        "26. prosinca 2026. (15:52 CET): Bez novih kriptografskih objava Anthropica i OpenAI-ja, ali uz konkretne pomake u raspravi i na tržištu — Adam Back predložio je kompromis za samostalni secp256k1 u P2MR-u (uz opciju dobrovoljnog isključenja, podršku za Schnorr i SHRINCS u P2WSH/P2TR te kasniju integraciju krivulje secp521r1), na Delvingu je tema Waystone (#3789) dobila 20 novih objava (ukupno 255), Jeremy Rubin u temi OP_UTXOEXISTS / Canary Outpoints (#3995) razrađuje dobrovoljni Tripwire bez zamrzavanja sredstava putem javnog „kanarinca“, a BIP-363 (PR #2407) dobio je novo ažuriranje uz tri manja testna i tehnička PR-a u SHRINCS/shrincs-bip (#233–#235); potaknut neto priljevom od 281,7 milijuna USD u američke spot ETF-ove na Badnjak (FBTC +140,8 mil., IBIT +135,7 mil.) i ~105,4 milijuna USD likvidacija kratkih pozicija, BTC je na Božić probio 50.000 USD i dosegnuo ~50.651–50.654 USD prije blagog povlačenja oko 48.900–49.270 USD na slabijem blagdanskom volumenu (indeks straha i pohlepe 15).",
        "23. prosinca 2026. (16:43 CET): Anthropic je 22. prosinca objavio GitHub repozitorij anthropics/crypto-notes s 222 Claudeove radne bilješke (bilješka 000011 u 17 poglavlja analizira prosinački nacrt nadogradnje Bitcoina, upozorava na zamrzavanje sredstava u dvostranim platnim kanalima i procjenjuje pad kapaciteta bloka s ~4.728 Taproot plaćanja na 3.361 za P-521 ili 321 za stateless SHRINCS); na Delvingu je Greg Maxwell u više od 20 objava podržao Hashstone (#3835, +28 objava na 242) ispred Waystonea kao strogi nadskup i predložio kombinaciju secp256k1 + P-521, Brandon Black poslao je Hashstone na listu bitcoin-dev, otvoreni su BIP 77 PR #2437 i nove teme Freestone (#3953), Waycover (#3967), BQP (#3958), blokovni prostor za P2MR (#3951) i UTXO troškovi za SHRINCS (#3977), a BTC je u short squeezeu (362–612 milijuna USD likvidacija) skočio do ~49.500 USD prije smirivanja oko 47.160–47.500 USD unatoč odljevima od 77,38 milijuna USD iz spot ETF-ova.",
        "21. prosinca 2026. (18:51 CET): James O'Beirne objavio je prijedlog Hashstone (#3835) dodavši P-521 u raniji nacrt Hashcover, čime su se Waystone (#3789, 130 objava) i Hashstone približili na gotovo istu jezgru uz jedino veće sporno pitanje samostalnog secp256k1; Matt Corallo kritizirao je oslanjanje na tajnost javnih ključeva, pojavio se kompromisni Stonehedge (#3838), Meta je najavila ubrzanje vlastitog prelaska na PQC do kraja 2027., a BTC se nakon vikend-vrha iznad 47.500 USD vratio na ~44.960–45.150 USD uz tjedne odljeve iz spot ETF-ova, unatoč Strategyjevoj kupnji 1.500 BTC i skoku Polymarket izgleda za nadogradnju do 2027. na rekordnih 60 %.",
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
            "Bitcoin-Dev — Greg Sanders: objava triju Waystone BIP nacrta (30. prosinca 2026.)",
          href: "https://gnusha.org/pi/bitcoindev/14a94ba0-fbb2-491e-9253-9fbcc6411d13n@googlegroups.com/",
        },
        {
          label:
            "GitHub — Waystone BIP nacrt: varijanta P2MR / BIP-360 (BitcoinWaystone/bips PR #2)",
          href: "https://github.com/BitcoinWaystone/bips/pull/2",
        },
        {
          label:
            "GitHub — Wayscript BIP nacrt: Tapscript s P-521, SHRINCS i hibridima (BitcoinWaystone/bips PR #1)",
          href: "https://github.com/BitcoinWaystone/bips/pull/1",
        },
        {
          label:
            "GitHub — Schnorr potpisi za secp521r1: BIP nacrt (BitcoinWaystone/bips PR #3)",
          href: "https://github.com/BitcoinWaystone/bips/pull/3",
        },
        {
          label:
            "GitHub — Schnorr potpisi za secp521r1 u bitcoin/bips (zatvoreni PR #2444)",
          href: "https://github.com/bitcoin/bips/pull/2444",
        },
        {
          label:
            "Bitcoin-Dev — conduition: prve primjedbe na Wayscript i samostalni secp256k1",
          href: "https://gnusha.org/pi/bitcoindev/c8b83577-c6e4-449b-aa9c-049d2f795592n@googlegroups.com/",
        },
        {
          label:
            "Delving Bitcoin — SHRINCS-ZK: post-kvantni BIP nacrt i referentna implementacija (#4113)",
          href: "https://delvingbitcoin.org/t/introducing-shrincs-zk-post-quantum-bitcoin-upgrade-bip-draft-reference-implementation/4113",
        },
        {
          label:
            "Delving Bitcoin — Predicated SHRINCS (#4111)",
          href: "https://delvingbitcoin.org/t/predicated-shrincs/4111",
        },
        {
          label:
            "Delving Bitcoin — Dvofazni mehanizam trošenja kvantno ranjivih UTXO-ova (#4141)",
          href: "https://delvingbitcoin.org/t/a-two-stage-spending-mechanism-for-quantum-vulnerable-bitcoin-utxos/4141",
        },
        {
          label:
            "Delving Bitcoin — Oblik pune post-kvantne migracije Bitcoina (#4135)",
          href: "https://delvingbitcoin.org/t/what-is-the-shape-of-bitcoins-full-pq-migration/4135",
        },
        {
          label:
            "Delving Bitcoin — Trebaju li P2MR izlazi podržavati neparne verzije listova (#4107)",
          href: "https://delvingbitcoin.org/t/should-p2mr-support-odd-valued-leaf-versions/4107",
        },
        {
          label:
            "GitHub — BIP-360: prazne skripte i vektori trošenja (PR #2420)",
          href: "https://github.com/bitcoin/bips/pull/2420",
        },
        {
          label:
            "X — Adam Back: kompromisni prijedlog za secp256k1, P2MR i SHRINCS (26. prosinca 2026.)",
          href: "https://x.com/adam3us/status/2136748117328601513",
        },
        {
          label:
            "Delving Bitcoin — Dobrovoljni Tripwire preko javnog „kanarinca“ (OP_UTXOEXISTS / Canary Outpoints, #3995)",
          href: "https://delvingbitcoin.org/t/implementing-opt-in-tripwire-via-utxo-existence-op-utxoexists-canary-outpoints/3995",
        },
        {
          label:
            "GitHub — Anthropic: 222 Claudeove istraživačke bilješke o kriptografiji (anthropics/crypto-notes)",
          href: "https://github.com/anthropics/crypto-notes",
        },
        {
          label:
            "GitHub — Anthropic bilješka 000011: analiza nacrta Bitcoin nadogradnje",
          href: "https://github.com/anthropics/crypto-notes/blob/main/notes/000011-bitcoin-upgrade/README.md",
        },
        {
          label:
            "Delving Bitcoin — Hashstone: Hashcover proširen krivuljom P-521 (#3835)",
          href: "https://delvingbitcoin.org/t/hashstone-hashcover-p-521/3835",
        },
        {
          label:
            "Bitcoin-Dev — Brandon Black: Hashstone (SHRINCS + P-521 u P2MR i P2TR)",
          href: "https://gnusha.org/pi/bitcoindev/aysXmUJMDON9k32q@console/",
        },
        {
          label:
            "Delving Bitcoin — Waystone: revidirani prijedlog nadogradnje bez Tripwirea (#3789)",
          href: "https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789",
        },
        {
          label:
            "Delving Bitcoin — Freestone: dobrovoljni Tripwire po grani na vrhu Hashstonea (#3953)",
          href: "https://delvingbitcoin.org/t/freestone-opt-in-tripwire-per-leaf-on-top-of-hashstone/3953",
        },
        {
          label:
            "Delving Bitcoin — Waycover: strože zadane postavke P2MR novčanika (#3967)",
          href: "https://delvingbitcoin.org/t/waycover-a-stricter-p2mr-wallet-default-for-the-next-few-years/3967",
        },
        {
          label:
            "Delving Bitcoin — Bitcoin Quantum Parachute (BQP): pričuvni plan za hitni prijelaz (#3958)",
          href: "https://delvingbitcoin.org/t/bitcoin-quantum-parachute-bqp-a-dormant-emergency-plan-for-the-quantum-transition/3958",
        },
        {
          label:
            "Delving Bitcoin — Donje granice blokovnog prostora za P2MR migraciju (#3951)",
          href: "https://delvingbitcoin.org/t/exact-blockspace-lower-bounds-for-mainnet-p2mr-migration-block-961-000-census/3951",
        },
        {
          label:
            "Delving Bitcoin — Koliki dio UTXO skupa može platiti vlastito SHRINCS trošenje (#3977)",
          href: "https://delvingbitcoin.org/t/how-much-of-the-utxo-set-could-pay-for-its-own-shrincs-spend/3977",
        },
        {
          label:
            "Delving Bitcoin — Stonehedge: secp256k1 u Waystoneu uz opcionalni Tripwire (#3838)",
          href: "https://delvingbitcoin.org/t/stonehedge-secp256k1-on-waystone-with-spend-time-optional-tripwire/3838",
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
            "GitHub — BIP 77: opcionalna post-kvantna enkripcija (PR #2437)",
          href: "https://github.com/bitcoin/bips/pull/2437",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR prihvaćena izmjena svjedoka (PR #2406)",
          href: "https://github.com/bitcoin/bips/pull/2406",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR pooštrene provjere strukture (PR #2430)",
          href: "https://github.com/bitcoin/bips/pull/2430",
        },
        {
          label:
            "GitHub — BIP-360 / P2MR napomena za sigops budžet i verziju lista 0x50 (PR #2431)",
          href: "https://github.com/bitcoin/bips/pull/2431",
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
