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
  updatedAt: "2026-12-11",
  practicalQuestion:
    "Je li Bitcoin danas ugrožen i kako se rasprava o novoj kriptografiji odražava na tržište i cijenu?",
  relatedSlugs: ["bitcoin-kao-novac", "bitcoin-core-standard"],
  statusNotes: [
    "Zadnje ažuriranje: 11. prosinca 2026. u 09:05 CET · Status: 🔴 Službeni BIP nacrt za kvantne potpise predan na GitHub (PR #2407), oštar spor oko prekidača za gašenje; BTC na 46.300–47.500 USD.",
  ],
  summary: {
    title: "U 60 sekundi",
    items: [
      "Je li Bitcoin danas u opasnosti? Ne — nijedan bitcoin nije ukraden, nijedna brava nije probijena i nikakav hitni napad nije dokazan; rasprava se vodi isključivo o preventivnoj zaštiti za naredne godine.",
      "Što se upravo promijenilo? Kvantno-otporni potpis (SHRINCS) jutros je službeno predan kao formalni prijedlog u glavni repozitorij Bitcoinovih pravila (PR #2407), uz prvi prijedlog standarda za novčanike (PR #2409) i ohrabrujuće hardverske testove. Istodobno se rasplamsao spor oko obveznog „prekidača za gašenje“, pa dio developera traži podjelu plana u dvije mirnije faze.",
      "Što to znači za cijenu? Bitcoin se danas kreće oko 46.300–47.500 USD pod makroekonomskim pritiskom nakon Fedova dizanja kamata. Kladioničarska tržišta procjenjuju 31 % šanse za aktivaciju nadogradnje do kraja 2027. i 67 % do kraja 2028., što pokazuje da tržište ovo vidi kao spor, višegodišnji proces bez naglih šokova.",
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
        "U tom priopćenju ostalo je jedno golemo prazno mjesto: nisu rekli što su točno pronašli. Pozvali su se na nacionalnu sigurnost i suradnju s američkom vladom, uz najavu da će vlastite sustave preseliti na novu, napredniju zaštitu već u prvoj polovici 2027. godine. Anthropic je u međuvremenu dodatno postrožio pravila svojih AI modela kako bi zabranio njihovo korištenje za istraživanje napada na standardnu enkripciju, dok su slične ubrzane poteze prema 2027. povukli i Google i Microsoft.",
        "Za obične ulagače i vlasnike Bitcoina takva poluotvorena poruka zvuči kao najgori oblik neizvjesnosti. Nitko nije rekao da je Bitcoinova brava razbijena — dapače, obje su tvrtke naglasile da nema neposredne opasnosti za javnost, a industrijski rokovi poput najava Googlea i Microsofta za 2027. prvenstveno ciljaju uobičajene web certifikate kojima se služe internetske stranice, a ne specifičnu Bitcoinovu zaštitu. Ipak, čim se na naslovnicama spoje riječi „umjetna inteligencija“, „oslabljena zaštita“ i „vlada“, dio tržišta reagira nervozno i prodaje prije nego što pita za činjenice.",
        "Upravo zato su se oglasili neki od najpoznatijih Bitcoin stručnjaka, poput Robina Linusa i Adama Backa. Njihova je poruka kristalno jasna i izrazito smirujuća: u matematici je moguće dokazati da napad postoji bez otkrivanja same tajne metode napada. Dok takav dokaz ne vidimo na stolu, upozoravaju oni, mijenjati temelje mreže vrijedne bilijune dolara samo na temelju neprovjerenih priopćenja bilo bi neozbiljno. Slično vrijedi i za novi znanstveni rad tima Google Quantum AI koji se jutros proširio društvenim mrežama: iako na papiru pokazuje da bi buduća kvantna računala mogla brže pokušavati probiti ključ u samom trenutku slanja transakcije, takvi strojevi i dalje ne postoje u stvarnosti, a ni najnoviji javni testovi na tisućama klasičnih procesora nisu ni blizu razbijanja Bitcoinove prave brave.",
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
        "Ipak, u poslijepodnevnim satima dogodio se dvostruki pomak. Prvo je Matt Corallo, jedan od ključnih autora prijedloga, odgovorio kritičarima i prvi put javno ostavio otvorena vrata kompromisu: dvostrukoj bravi koja istovremeno traži i staru provjerenu bravu i novi kvantno-otporni ključ.",
        "Nedugo zatim uslijedio je novi snažan val argumenata iskusnih programera (među njima Brandona Blacka, Adama Gibsona, Abubakara Sadiqa Ismaila i autorice poznate pod nadimkom niftynei) koji su upozorili da nacrt u sadašnjem obliku vjerojatno neće zaživjeti ako autori ne popuste oko dviju stvari. Prvo, obvezni „prekidač za gašenje“ nosi novi rizik: ako netko jednog dana na silu ugasi lakša vrata, a korisnik je ranije napravio grešku na rezervnim kvantno-otpornim vratima, novac bi mogao ostati trajno zarobljen — dok bi običnim ulagačima naknade preko noći naglo poskupjele bez prava izbora. Drugo, sve više sudionika pita zašto uopće uvoditi novu, sporiju državnu krivulju kad bi se ista razina opreza mogla postići jednostavnije: kombinacijom stare provjerene brave i kvantno-otpornog ključa, uz pametnije rukovanje adresama bez otkrivanja zajedničkih „glavnih“ ključeva.",
        "U večernjoj rundi rasprave (12 novih objava) po prvi se put javno oglasio i jedan od glavnih kreatora novih kvantno-otpornih potpisa i samog „prekidača za gašenje“ (poznat pod nadimkom conduition). Oštro je branio obje odluke autora: poručio je da „prekidač“ služi kao Damoklov mač koji od prvog dana svima daje do znanja da nitko ne smije trajno ostati samo na klasičnoj bravi, te da bi vraćanje stare brave u novi sef — ako se sutra doista pokaže da je načeta — bilo tek „sigurnosno kazalište“. Kritičari su mu odmah uzvratili da se kriptografija gotovo nikad ne lomi preko noći te predložili jednostavan kompromis: da „prekidač“ bude dobrovoljan izbor samog korisnika, ili da stara brava ostane dostupna barem kao napredna opcija uz obavezni kvantno-otporni izlaz.",
        "Možda najvažniji novi detalj za obične vlasnike Bitcoina večeras se otvorio oko pitanja gužve na mreži i cijene transakcija. Prema prvim izračunima iznesenima u raspravi, svakodnevno korištenje novih kvantno-otpornih potpisa zauzima gotovo dvostruko više prostora u blokovima od današnjih najmodernijih transakcija, dok bi u krajnjem rezervnom načinu rada zauzimalo i do deset puta više prostora. Kad bi se svih oko 170 milijuna postojećih „pretinaca“ na Bitcoin mreži moralo preseliti na nove adrese, to bi pri potpuno punim blokovima trajalo od tri do deset mjeseci — premda su istraživači odmah smirili procjenu podsjetnikom da oko 90 % tih pretinaca drži sitne iznose ispod 0,01 BTC ili izgubljenu „prašinu“, pa bi selidba stvarno vrijednog novca stala u jedan do dva mjeseca. Uz to je stiglo i važno upozorenje da bi najveća pogreška bila podijeliti Bitcoin zajednicu oko tehničkih detalja prije nego što postoji ikakav stvarni dokaz napada.",
        "No rasprava je već tijekom noći i jutra donijela prvi veliki preokret u samom nacrtu. Rano jutros 9. prosinca glavni autor prijedloga Antoine Poinsot službeno je izmijenio dokument i prihvatio dio kritika: u oba nova izlaza — i u svakodnevna vrata i u kvantno-otpornu rezervu — dodana je opcija koja zadržava staru, 15 godina provjerenu Bitcoinovu bravu u kombinaciji s novom zaštitom. Drugim riječima, novac više ne bi ovisio isključivo o novoj, tek uvedenoj matematici.",
        "Međutim, taj ustupak još nije zatvorio raspravu — naprotiv, jasno je razdvojio dva tabora oko pitanja koliko slobode treba ostaviti korisnicima. Dok iskusni programeri poput Adama Backa i Olaoluwe Osuntokuna podržavaju uvođenje veće i sigurnije zamjenske brave kao pametnog osigurača pred mogućim probojima, sve glasniji dio zajednice (među kojima su Ben Carman, Giacomo Zucco, Kevin Loaec i Brandon Black) poručuje da ni izmijenjeni nacrt nije dovoljno otvoren. Njihove su zamjerke vrlo jednostavne: ne žele da ih sustav prisiljava na korištenje nove zamjenske krivulje niti na obvezni „prekidač za gašenje“, nego traže da novčanici sami mogu kombinirati staru bravu i kvantno-otporni ključ kako korisniku odgovara.",
        "Uz to su na površinu isplivala i važna praktična pitanja za obične korisnike i tvrtke. Najprije je sigurnosna analiza upozorila da kod novih adresa uobičajeni zapis od 12 ili 24 riječi možda neće biti dovoljan za siguran povrat novca bez standardiziranih postavki novčanika. Zatim je tijekom prijepodneva upozoreno i na ozbiljnu prepreku za zajedničke i poslovne trezore u kojima je potrebno više potpisa (primjerice dva od tri suvlasnika): kod novih kvantno-otpornih ključeva suvlasnici više ne mogu jednostavno dijeliti javne podatke za stvaranje novih adresa, a trenutni nacrt zabranjuje mješoviti model u kojem više suvlasnika potpisuje starom bravom uz jedan rezervni kvantno-otporni ključ.",
        "Upravo zato je u posljednjim objavama sve glasniji strateški savjet programera poput Joosta Jagera i autora pod nadimcima darioAnongba i pyth: ako je cilj brzo vratiti puno povjerenje tržišta, važnije je da se zajednica brzo složi oko jednostavnog i svima prihvatljivog jezgra bez „prekidača za gašenje“ i bez nametanja nove državne krivulje, nego da jedan paket pokušava riješiti sve odjednom.",
        "U posljednja 24 sata rasprava je dobila još oštriji ton oko toga tko bi u praksi platio cijenu novih pravila. Dok jedan od autora nacrta, Matt Corallo, brani stroža pravila željom da običan čovjek bez tehničkog znanja jednostavno zna da mu je novac na novoj adresi siguran, održavateljica Bitcoin Corea Ava Chow upozorila je na ozbiljnu nepravdu za samostalno čuvanje Bitcoina: štedljivi oblik novih kvantnih potpisa traži pamćenje stanja koje je teško uskladiti s običnim zapisom od 12 ili 24 riječi. Zbog toga bi veliki skrbnici i banke mogli slati jeftinije transakcije, dok bi građani koji sami čuvaju svoj novac plaćali i do deset puta skuplje naknade — iako pojedini istraživači već traže načine da te potpise smanje otprilike upola.",
        "Istodobno su prvi testovi na računalima i malim uređajima za potpisivanje pokazali da bi i zamjenska klasična krivulja bila nekoliko puta sporija za provjeru od današnje Bitcoinove brave. Dio zajednice pokrenuo je zato peticiju za drugu krivulju izvan američkih državnih standarda, no iskusni kriptografi (uključujući Tima Ruffinga) pokazali su na konkretnim primjerima da su takve zamjene programerski puno neprovjerenije i sklonije skrivenim greškama, dok je predložena veća krivulja već godinama ispitana — što su potvrdila i najnovija neovisna testiranja podrijetla njezinih brojeva iz 1997. godine.",
        "U posljednja 24 sata rasprava je napravila dva velika koraka — jedan naprijed u kodu, a drugi prema jasnoj podjeli mišljenja oko pravila. S tehničke strane, prijedlog za nove kvantno-otporne potpise (SHRINCS) jutros je 11. prosinca službeno predan kao formalni Bitcoin prijedlog (BIP PR #2407) zajedno s prvim prijedlogom za novčanike i sigurnosne kopije (PR #2409). Osim toga, prvi neovisni test na stvarnom čipu za hardverske novčanike pokazao je da štedljivi kvantni potpis traje manje od jedne milisekunde, dok najglomazniji rezervni potpis traje oko četiri sekunde — ali i potvrdio da zamjenska klasična krivulja osjetno usporava uređaje u usporedbi s postojećom Bitcoinovom bravom.",
        "S političke i filozofske strane, ključni programer Pieter Wuille otvorio je zasebnu raspravu u kojoj čvrsto brani obvezni „prekidač za gašenje“ jer strahuje da zatvoreni novčanici i manje mjenjačnice inače neće ugraditi kvantnu rezervu. No jednako snažan tabor developera (među kojima su Fabian Jahr, James O'Beirne i mnogi autori novčanika) uzvraća da prisila u pravilima mreže stvara prevelik rizik i odbija korisnike. Zato se sve glasnije predlaže kompromis u dvije faze: najprije uvesti samo ono oko čega postoji širok dogovor (skrivanje ključeva i kvantno-otpornu rezervu), a o eventualnim strožim pravilima odlučivati tek ako se ikad pojavi stvaran dokaz prijetnje.",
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
        "Kratkoročno gledano (dani i tjedni pred nama), cijena ostaje osjetljiva na strah i naslove. Tržište kriptovaluta reagira refleksno kad god se pojave priče o „tajnim vladinim upozorenjima“, „AI razbijanju šifri“ ili svađama među developerima. Upravo je takva kombinacija straha i prisilnog zatvaranja zaduženih pozicija početkom prosinca srušila Bitcoin s oko 59.500 USD sve do privremenog dna ispod 42.000 USD. No već od 10. i 11. prosinca vidljivo je da tržište ponovno pokreće makroekonomija, a ne kriptografija: Bitcoin je uoči sastanka američke središnje banke nakratko dosegnuo ~50.900 USD, a nakon što je Fed jednoglasno podigao kamatne stope za 0,25 postotnih bodova (na 4,00 %–4,25 %) i najavio strože projekcije za 2027., cijena se 11. prosinca povukla u raspon od 46.300 do 47.500 USD. Istodobno tržišta predviđanja procjenjuju oko 31 % šanse da će se kvantno-otporna nadogradnja aktivirati do kraja 2027., a 67 % do kraja 2028. — potvrđujući da veliki ulagači ovo vide kao dugoročan, uredan proces bez iznenadne krize.",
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
        "11. prosinca 2026. (09:05 CET): Službeni BIP prijedlozi na GitHubu (PR #2407 za SHRINCS potpise i PR #2409 za novčanike) + nova vruća tema na Delvingu (#3485, 57 objava) — Pieter Wuille i autori čvrsto brane ulogu „prekidača za gašenje“ protiv velikog broja kritičara koji traže podjelu plana u dvije faze (#3495). Neovisni testovi na čipu za hardverske novčanike potvrdili su brze štedljive SHRINCS potpise (0,93 ms) i znatno sporiju krivulju P-521. Cijena Bitcoina danas se kreće oko 46.300–47.500 USD pod makro pritiskom nakon Fedova dizanja kamata.",
        "10. prosinca 2026. (09:46 CET): Velika 24-satna runda (Delving +55 objava, 4 nove povezane teme, bitcoin-dev +14 poruka, SHRINCS +10 commita) — održavateljica Bitcoin Corea Ava Chow upozorila je da bi novi kvantni potpisi mogli višestruko poskupjeti samostalno čuvanje u odnosu na velike skrbnike, a mjerenja su pokazala osjetno sporiju provjeru zamjenske krivulje P-521 (iako su kriptografi odbacili neprovjereni Ed448). Na tržištu je BTC nakratko dotaknuo ~50.900 USD pa se nakon Fedovog podizanja kamata za 0,25 pb stabilizirao oko 48.700–50.000 USD.",
        "9. prosinca 2026. (13:02 CET): Prijepodnevni nastavak rasprave (Delving +8 objava, bitcoin-dev +3 poruke, SHRINCS PR #143) — istaknut je konkretan problem za zajedničke i poslovne trezore s više potpisa (kod novih kvantnih potpisa suvlasnici ne mogu dijeliti javne podatke za adrese), uz sve glasnije pozive na jednostavnije i brže usuglašavanje radi povjerenja tržišta. Bitcoin se popeo u raspon 48.000–48.150 USD uz povratak neto priljeva u spot ETF-ove.",
        "9. prosinca 2026. (09:28 CET): Službena promjena dizajna prijedloga (Delving #3338, +23 objave, +12 poruka na bitcoin-dev listi i aktivni komentari na X-u) — glavni autor Antoine Poinsot vratio je staru bravu (secp256k1) kao kombinaciju u oba nova izlaza (P-521 + secp256k1 i SHRINCS + P-521 + secp256k1), no dio zajednice i dalje traži dobrovoljni prekidač za gašenje i opciju bez nove krivulje. Cijena Bitcoina jutros ostaje mirna između 47.000 i 48.000 USD unatoč novom Google Quantum AI radu.",
        "8. prosinca 2026. (21:01 CET): Novi blok od 12 objava na Delving Bitcoinu i dorađeni PR-ovi na GitHubu (BIP-360 #2388, SHRINCS #105 i #143) — autor mehanizma „prekidača za gašenje“ (conduition) branio je odbacivanje stare brave i stroga pravila, dok su kritičari otvorili temu opterećenja mreže i naknada: selidba značajnih sredstava na nove adrese trajala bi 1–2 mjeseca (jer ~90 % svih pretinaca drži manje od 0,01 BTC). Na tržištu je medijski val prošao bez novog pada, uz cijenu BTC-a stabilnu oko 47.000–47.300 USD.",
        "8. prosinca 2026. (18:27 CET): Novi val od 11 objava na Delving Bitcoinu i tehničke dopune na GitHubu (BIP-360 PR #2388 i SHRINCS PR #142) — istaknuti programeri upozorili su da nacrt s obveznim prekidačem za gašenje i novom državnom krivuljom neće lako dobiti podršku te sve glasnije traže kombinaciju stare brave i kvantno-otpornog ključa. Na tržištu se Bitcoin nakon prosinačkog pada prema 41.000 USD oporavio na oko 47.000–47.800 USD.",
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
            "Delving Bitcoin — Izmjena nacrta i dodavanje hibrida sa secp256k1 (Antoine Poinsot, #65)",
          href: "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/65",
        },
        {
          label:
            "Delving Bitcoin — Odvojeni listovi za ECC i PQC skripte (#3288)",
          href: "https://delvingbitcoin.org/t/separate-leaf-types-for-ecc-and-pqc-scripts/3288",
        },
        {
          label:
            "Delving Bitcoin — Rasprava o gašenju starih brava i Tripwireu (Pieter Wuille, #3485)",
          href: "https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485",
        },
        {
          label:
            "GitHub — Bitcoin BIPs (BIP-360 / P2MR i otvoreni PR-ovi)",
          href: "https://github.com/bitcoin/bips/pulls",
        },
        {
          label:
            "GitHub — Službeni BIP PR #2407 za SHRINCS potpise",
          href: "https://github.com/bitcoin/bips/pull/2407",
        },
        {
          label:
            "GitHub — BIP-360 PR #2388 (ažurirani prijedlog za P2MR skripte)",
          href: "https://github.com/bitcoin/bips/pull/2388",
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
