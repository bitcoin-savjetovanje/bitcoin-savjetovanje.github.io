import type { Guide } from "./guides"

export const CRYPTO_UPGRADE_GUIDE_SLUG = "nadogradnja-bitcoin-kriptografije"

export const cryptoUpgradeGuide: Guide = {
  slug: CRYPTO_UPGRADE_GUIDE_SLUG,
  title: "Mijenja li Bitcoin svoju glavnu bravu — i što to znači za cijenu?",
  eyebrow: "Živi vodič Bitcoin savjetovanja",
  seoTitle:
    "Mijenja li Bitcoin svoju glavnu bravu — i što to znači za cijenu?",
  ogTitle:
    "Mijenja li Bitcoin svoju glavnu bravu — i što to znači za cijenu?",
  ogDescription:
    "Kako su tajnovito upozorenje AI kompanija i nacrt novih digitalnih sefova uzburkali Bitcoin zajednicu — objašnjeno laički, s fokusom na tržište i cijenu.",
  metaDescription:
    "Kako su tajnovito upozorenje AI kompanija i nacrt novih digitalnih sefova uzburkali Bitcoin zajednicu — objašnjeno laički, s fokusom na tržište i cijenu.",
  excerpt:
    "Kako su tajnovito upozorenje AI kompanija i nacrt novih digitalnih sefova uzburkali Bitcoin zajednicu — objašnjeno laički, s fokusom na tržište i cijenu Bitcoina.",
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
  updatedAt: "2026-12-08",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 8. prosinca 2026. u 16:20 CET · Status: 🟡 Aktivni pomaci u raspravi (prvi znak kompromisa oko stare brave; bez dokaza hitnog napada).",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden, nijedna brava nije probijena i nikakav hitni napad nije dokazan; cijela se rasprava vodi o preventivnoj pripremi za budućnost.",
      "Što se upravo promijenilo? Desetero vodećih Bitcoin programera predložilo je novi tip adrese s dvoja vrata, ali je izbacilo staru 15-godišnju bravu. Nakon snažnog otpora, jedan od autora (Matt Corallo) danas je otvorio vrata kompromisu da stara i nova brava rade zajedno.",
      "Što to znači za cijenu? Kratkoročno naslovi stvaraju nervozu jer tržište mrzi neizvjesnost, no činjenica da velike institucije (BlackRock, Fidelity, Coinbase, Strategy) već financiraju pripremu nadogradnje dugoročno skida „kvantni bauk“ s leđa Bitcoina.",
    ],
  },
  sections: [
    {
      heading:
        "Zašto je tržište odjednom zadrhtalo: tajnovito upozorenje bez dokaza",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/02-upozorenje-horizont.webp",
        alt: "Visokotehnološki tablet na kamenoj terasi uz mjedeni pješčani sat i dalekozor okrenut prema maglovitom jadranskom horizontu",
      },
      body: [
        "Sve je počelo 5. prosinca 2026., kada su dvije najveće tvrtke za umjetnu inteligenciju, Anthropic i OpenAI, objavile neobično zajedničko priopćenje. Poručile su da su njihovi najnoviji, javnosti još nedostupni AI modeli otkrili matematičke slabosti u dijelu zaštite na kojoj danas počiva velik dio interneta.",
        "U tom priopćenju ostalo je jedno golemo prazno mjesto: nisu rekli što su točno pronašli. Pozvali su se na nacionalnu sigurnost i suradnju s američkom vladom, uz najavu da će vlastite sustave preseliti na novu, napredniju zaštitu već u prvoj polovici 2027. godine. Ubrzo su slične ubrzane poteze povukli i Google i Microsoft.",
        "Za obične ulagače i vlasnike Bitcoina takva poluotvorena poruka zvuči kao najgori oblik neizvjesnosti. Nitko nije rekao da je Bitcoinova brava razbijena — dapače, obje su tvrtke naglasile da nema neposredne opasnosti za javnost — ali čim se na naslovnicama spoje riječi „umjetna inteligencija“, „oslabljena zaštita“ i „vlada“, dio tržišta reagira nervozno i prodaje prije nego što pita za činjenice.",
        "Upravo zato su se u posljednja 24 sata oglasili neki od najpoznatijih Bitcoin stručnjaka, poput Robina Linusa i Adama Backa. Njihova je poruka kristalno jasna i izrazito smirujuća: u matematici je moguće dokazati da napad postoji bez otkrivanja same tajne metode napada. Dok takav dokaz ne vidimo na stolu, upozoravaju oni, mijenjati temelje mreže vrijedne bilijune dolara samo na temelju neprovjerenih priopćenja bilo bi neozbiljno.",
      ],
    },
    {
      heading:
        "Što programeri zapravo žele napraviti: novi digitalni sef s dvoja vrata",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/03-sef-dvoja-vrata.webp",
        alt: "Dvojna visokotehnološka komora trezora od brušenog mjeda i fasetiranog kobaltno plavog oklopnog stakla ugrađena u dalmatinski kameni zid",
      },
      body: [
        "Unatoč skepsi prema žurbi, skupina od desetero najiskusnijih Bitcoin programera odlučila je da ne smije sjediti prekriženih ruku. Objavili su prvi nacrt plana — ne kao gotov zakon koji odmah stupa na snagu, nego kao prijedlog za raspravu koji bi do siječnja 2027. trebao prerasti u formalnu dokumentaciju i kod.",
        "Da bismo razumjeli njihov plan, ne treba nam nijedna jednadžba. Zamislite da danas svi vlasnici Bitcoina drže svoj novac iza jedne te iste, petnaest godina stare brave. Ta je brava brza, jeftina i nikad nije popustila, ali ako jednog dana stignu supermoćna kvantna računala — ili ako nova AI matematika pokaže da su brave te veličine postale ranjivije nego što smo mislili — cijela bi se mreža našla u utrci s vremenom.",
        "Programeri zato predlažu novi tip Bitcoin adrese koji funkcionira kao sef s dvije velike prednosti. Prvo, za razliku od nekih današnjih adresa, ovaj novi sef uopće ne pokazuje kako izgleda vaša brava sve do samog trenutka kada trošite novac. Ipak, najnovije mjerenje sa same Bitcoin mreže podsjetilo je zašto ni to nije dovoljno za sve: u praksi se čak 92 % vrijednosti koja se aktivno troši na starijim adresama još uvijek šalje s ključeva koje su korisnici već ranije pokazali javnosti.",
        "Drugo, novi sef u sebi nosi dvoja vrata: lakša vrata za svaki dan i teška vrata za krajnju nuždu.",
      ],
      items: [
        "Lakša vrata za svaki dan: nova, znatno veća klasična brava koja zadržava manje naknade i brzinu na kakvu su ljudi navikli. U pravila je ugrađen sigurnosni prekidač pa se ta brava može ugasiti ako ikad oslabi, a da nitko ne izgubi novac. Odabrana je nakon što je u listopadu 2026. otkriveno da njezini brojevi nisu nikakva tajna vladina zamka, nego proizvod običnog računalnog sata iz 1997. godine.",
        "Teška vrata za krajnju nuždu: posve drukčija vrsta zaključavanja otporna i na kvantna računala i na AI napade, jer se temelji isključivo na istoj jednostavnoj matematičkoj podlozi koja već pokreće cijeli Bitcoin. Jedina joj je mana što su takvi potpisi osjetno veći pa bi transakcije bile skuplje kad bi ih svi koristili svaki dan.",
      ],
    },
    {
      heading:
        "Zašto su se programeri posvađali — i prvi veliki znak smirivanja",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/04-stara-i-nova-brava.webp",
        alt: "Dvije brave na isklesanim kamenim postoljima u dalmatinskom dvorištu: masivni mjedeni lokot i novi safirno plavi optički lokot povezani mjedenom vagom",
      },
      body: [
        "Gotovo nitko ne spori da je pametno pripremiti kvantno-otporna vrata i sakriti javne ključeve. Ono oko čega je buknula prava rasprava — i što je na društvenim mrežama odmah stvorilo buku — jest odluka autora da iz novog sefa u potpunosti izbace staru, 15 godina provjerenu Bitcoinovu bravu.",
        "Kritičari, među kojima su i vrlo ugledni programeri poput Jamesa O'Beirnea, Sjorsa Provoosta i Huntera Beasta, odmah su upozorili na zdrav razum: u sigurnosti se nova, neisprobana brava ne stavlja umjesto stare, nego pokraj nje. Ako se u potpuno novom softveru potkrade skrivena greška — a upravo je ovog tjedna u nacrtu koda za novi sef u zadnji čas otkriven i zakrpan težak propust koji bi jednostavne sefove ostavljao otključanima — stara brava ostaje kao zadnja linija obrane. Bez te sigurnosne mreže, mnogi veliki i oprezni vlasnici jednostavno se ne bi usudili preseliti svoj novac.",
        "Dodatni nemir na društvenim mrežama stvorila je riječ „prekidač za gašenje“, koju dio publike pogrešno tumači kao mogućnost da netko ljudima zamrzne postojeći Bitcoin, te činjenica da je zamjenska klasična brava izvorno dio američkog državnog standarda — što u Bitcoin kulturi uvijek budi refleksnu sumnju, unatoč nedavnim dokazima da u njoj nema skrivenih zamki.",
        "Ipak, u posljednjih nekoliko sati dogodio se najvažniji pozitivni pomak. Matt Corallo, jedan od ključnih autora prijedloga, odgovorio je kritičarima i pojasnio da autori i dalje ne žele da ljudi troše isključivo starom bravom (jer bi je u slučaju pravog napada morali hitno gasiti), ali je prvi put javno ostavio otvorena vrata kompromisu: dvostrukoj bravi koja istovremeno traži i staru provjerenu bravu i novi kvantno-otporni ključ. Upravo je to rješenje koje traži većina kritičara — i najbrži put da se cijela zajednica okupi oko istog stola.",
      ],
    },
    {
      heading: "Ono najvažnije: kako će sve ovo utjecati na cijenu Bitcoina?",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/guide-kriptografija/05-trziste-cijena-horizont.webp",
        alt: "Prozirni kobaltno plavi i mjedeni trezor pokraj pomorskog kompasa na kamenom zidiću iznad mirnog Jadranskog mora u zalazak sunca",
      },
      body: [
        "Za nekoga tko prati tržište, ključna je razlika između buke u naslovima i stvarnog stanja na mreži. Nitko danas ne može ukrasti nijedan jedini bitcoin, nikakva promjena pravila nije ni blizu aktivacije (prvi nacrti očekuju se u siječnju 2027., a eventualna primjena tek puno kasnije nakon dugog testiranja), i nijedna postojeća adresa nije ugrožena preko noći.",
        "Kratkoročno gledano (dani i tjedni pred nama), cijena ostaje osjetljiva na strah i naslove. Tržište kriptovaluta reagira refleksno kad god se pojave priče o „tajnim vladinim upozorenjima“, „AI razbijanju šifri“ ili svađama među developerima. Ako se na društvenim mrežama nastave širiti teorije zavjere o gašenju starih kovanica ili o „insajderskim informacijama“, to može stvarati povremene padove i kratkoročnu nervozu — slično paničnoj prodaji koja se već vidjela prošlog tjedna.",
        "No ispod te površinske nervoze stoji snažna institucionalna podloga. Veliki igrači koji drže goleme količine Bitcoina za svoje klijente — uključujući BlackRock, Fidelity, Coinbase, Strategy, Blockstream i druge — već su javno stali iza inicijative za kvantno-otpornu nadogradnju i najavili njezino financiranje i testiranje. Za veliki kapital ovo nije znak slabosti Bitcoina, nego upravo suprotno: dokaz da mreža ima vrhunske inženjere koji problem rješavaju godinama prije nego što postane stvaran rizik.",
        "Gledajući nekoliko mjeseci unaprijed, smjer tržišta ovisit će o dva jasna scenarija:",
      ],
      items: [
        "Pozitivni i zasad najvjerojatniji scenarij (smirivanje prema kompromisu): nakon početnog šoka, strah bez konkretnog dokaza polako se ispuhuje. Ako autori u siječnju 2027. prihvate kompromis i dopuste da nova kvantno-otporna zaštita radi u paru sa starom provjerenom bravom, nestaje glavni razlog za sukob među developerima. Dugoročno Bitcoin iz ove epizode izlazi jači i vredniji, jer velikim fondovima, državama i bankama skida s dnevnog reda pitanje „što će biti s Bitcoinom kad dođu kvantna računala?“.",
        "Rizični scenarij (konkretan dokaz napada ili teški sukob): kad bi Anthropic ili OpenAI objavili stvaran dokaz da je postojeća zaštita ozbiljno načeta već danas, ili kad bi se developeri i veliki vlasnici nepomirljivo posvađali oko gašenja starih adresa, tržište bi kratkoročno doživjelo snažan pritisak i val panike sve dok se ne aktivira sigurna nadogradnja.",
      ],
      calloutTitle: "Zaključak u jednoj rečenici",
      callout:
        "Za sada sve činjenice govore u prilog prvom, mirnijem scenariju: puno više dima nego vatre, puno zdravog opreza među inženjerima i prvi jasni signali da se ide prema sigurnom kompromisu bez žurbe.",
    },
    {
      heading: "Dnevnik promjena",
      body: [
        "Ovaj se vodič automatski osvježava kad se u raspravi na Delving Bitcoinu, GitHubu, mailing listi ili u javnim objavama pojave stvarne novosti.",
      ],
      items: [
        "8. prosinca 2026. (16:20 CET): Objavljeno prvo izdanje živog članka — nakon tajnovitog upozorenja Anthropica i OpenAI-ja te nacrta 10 developera, Matt Corallo je otvorio vrata kompromisu za zadržavanje stare brave u paru s novom zaštitom, dok podaci s mreže pokazuju da 92 % aktivno potrošenog BTC-a na starijim adresama još uvijek koristi već izložene ključeve.",
      ],
    },
    {
      heading: "Izvori za izravno praćenje",
      body: [
        "Ako želite pratiti tehničku raspravu, izmjene prijedloga i službene objave iz prve ruke, ovdje su glavni primarni izvori:",
      ],
      links: [
        {
          label:
            "Delving Bitcoin — Glavni prijedlog nadogradnje Bitcoin kriptografije (#3338)",
          href: "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338",
        },
        {
          label:
            "Delving Bitcoin — Odvojeni listovi za ECC i PQC skripte (#3288)",
          href: "https://delvingbitcoin.org/t/separate-leaf-types-for-ecc-and-pqc-scripts/3288",
        },
        {
          label:
            "GitHub — Bitcoin BIPs (BIP-360 / P2MR i otvoreni PR-ovi)",
          href: "https://github.com/bitcoin/bips/pulls",
        },
        {
          label: "GitHub — SHRINCS specifikacija i priprema BIP-a",
          href: "https://github.com/SHRINCS/shrincs-bip",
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
