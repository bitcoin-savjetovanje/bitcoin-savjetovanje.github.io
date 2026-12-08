import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const hardwareWalletsSafetyNote =
  "Ovaj vodič analizira sigurnosnu arhitekturu, ekonomiju napada i rizike lanca opskrbe. Nijedan alat — ni hardverski novčanik ni namjenski Linux s Bitcoin Coreom — ne oprašta preskakanje provjere potpisa, čuvanje lozinke uz sigurnosnu kopiju ni prebacivanje značajnog iznosa bez dokazane obnove na Signetu ili s beznačajnim sredstvima. Savjetovanje nikada ne traži privatni ključ, wallet datoteku, wallet passphrase, početne riječi ni pristup uređaju."

export const hardverskiNovcaniciEkonomijaSigurnostiGuide: Guide = {
  slug: "hardverski-novcanici-ekonomija-sigurnosti",
  title:
    "Zašto hardverski novčanici nisu kraj priče: ekonomija napada, ciljanost i lanac opskrbe",
  eyebrow: "FAZA I · DIO 02 · PRVI PRINCIPI",
  seoTitle:
    "Zašto hardverski novčanici nisu kraj priče: ekonomija napada, ciljanost i lanac opskrbe",
  ogTitle:
    "Zašto hardverski novčanici nisu kraj priče: ekonomija napada, ciljanost i lanac opskrbe",
  ogDescription:
    "Matematika honeypota, ciljanost kupaca i dokumentirani incidenti iz 2026. u usporedbi s čistim namjenskim Debian Linuxom i Bitcoin Coreom v32.1.",
  metaDescription:
    "Analiza ekonomije napada na hardverske novčanike, ciljanosti u lancu opskrbe, incidenata iz 2026. i zašto je namjensko opće računalo s Debian Linuxom i Bitcoin Coreom v32.1 zdraviji temelj.",
  excerpt:
    "Specijalizirani hardverski novčanici ne uklanjaju rizik povjerenja i lanca opskrbe — oni ga koncentriraju u prepoznatljivu metu. Evo kako ekonomija napada mijenja računicu.",
  category: "Sigurnost i obitelj",
  difficulty: "Srednje",
  freshness: "stabilno",
  theme: "security",
  safetyNote: hardwareWalletsSafetyNote,
  securityReviewDate: "08.12.2026.",
  order: 112,
  readingMinutes: 15,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  series: {
    id: "bitcoin-core-self-custody",
    phase: 1,
    phaseTitle: "Faza I · Prvi principi",
    part: 2,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "model-prijetnji-prije-alata",
    nextSlug: "bip39-ili-bitcoin-core-wallet-datoteka",
  },
  cover: {
    webpSrc: "/images/self-custody/hardverski-novcanici-ekonomija-sigurnosti-cover.webp",
    src: "/images/self-custody/hardverski-novcanici-ekonomija-sigurnosti-cover.jpg",
    alt: "Red identičnih zapečaćenih drvenih kutija s prepoznatljivim voštanim pečatom nasuprot običnoj tamnoj bilježnici i keramičkoj šalici na kamenom stolu u toplom mediteranskom svjetlu",
    position: "50% 50%",
    caption:
      "Specijalizirani uređaj već svojim postojanjem najavljuje što štiti; obično računalo utapa se u masi svakodnevnih alata.",
    artPrompt:
      "A row of identical sealed specialty wooden boxes stamped with a distinctive wax seal on one side of a stone table, contrasted with a plain unadorned dark slate notebook and ceramic cup on the other side in warm Mediterranean sunlight, expressing targetedness vs. blending into ordinary tools. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "split",
    title: "Dva pogleda na isti sigurnosni problem",
    leftLabel: "Specijalizirani hardverski novčanik",
    leftItems: [
      "svaka narudžba i dostava nosi jasan Bitcoin signal",
      "vlastiti firmware, bootloader, sigurni element i prateća aplikacija",
      "rast baze kupaca povećava isplativost proboja tog brenda",
      "oporavak najčešće vezan uz ručni prijepis 12 ili 24 BIP39 riječi",
    ],
    rightLabel: "Namjensko opće računalo + Debian + Bitcoin Core v32.1",
    rightItems: [
      "robni hardver kupljen bez Bitcoin konteksta u masi milijuna istih uređaja",
      "namjena se određuje tek kod vas, čistom i provjerenom instalacijom",
      "sigurnosna recenzija Bitcoin Corea akumulira se kroz cijelu industriju",
      "enkriptirana wallet datoteka i odvojena lozinka bez papirnatih seed riječi",
    ],
    caption:
      "Oba sustava odvajaju potpisivanje od svakodnevnog interneta. Razlika je u tome kome sve time najavljujete da posjedujete bitcoin.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Hardverski novčanici 2014. su rješavali stvaran problem — krađu ključeva sa zaraženih svakodnevnih računala — ali je industrija iz toga izvukla krivu pouku da opće računalo ne može biti sigurno.",
      "Svaki specijalizirani Bitcoin uređaj stvara koncentriranu metu: 1.000 kupaca jednog brenda po 0,1 BTC čini 100 BTC izravne nagrade, dok 1.000 običnih prijenosnika sadrži tek djelić Bitcoin korisnika.",
      "Pet odvojenih objava proizvođača od srpnja do studenoga 2026. (Coinkite, Trezor, Ledger) pokazalo je kako rizik napada pogađa i entropiju firmwarea, i logistiku, i newslettere, i preprodavače.",
      "Multi-vendor multisig ne rješava ciljanost nego umnožava firmware, aplikacije, popise kupaca i lance opskrbe; isti 2-od-3 prag možete složiti s tri neovisna obična računala i Bitcoin Coreom.",
      "Za ozbiljnu dugoročnu štednju preporuka je ukloniti ovisnost o Bitcoin-specifičnom hardveru i prijeći na čisti namjenski Debian Linux i Bitcoin Core v32.1.",
    ],
  },
  intro: [
    "Od srpnja do studenoga 2026. vidjeli smo pet zasebnih sigurnosnih objava vodećih proizvođača hardverskih novčanika: slabe seedove u dijelu Coldcardova firmwarea, curenje podataka Trezorovih kupaca kod logističkog partnera ShipMonka, phishing poslan izravno kroz Trezorov newsletter na Brevu, Ledgerove uređaje s neovlaštenim hardverskim implantatom u distribuciji u Jugoistočnoj Aziji te tri izmijenjena Trezor Safe 5 uređaja kod istog preprodavača CryptoBilisa.",
    "Svaki put kada takva vijest izađe u javnost, Bitcoin scena ponovi isti refleks. Nemoj kupovati kod preprodavača, kupi izravno od proizvođača. Ledger je kompromitiran, prijeđi na Trezor. Trezor je procurio, uzmi Coldcard. Brine te sve skupa? Kupi tri različita uređaja i nazovi to multi-vendor multisig.",
    "Taj refleks promašuje ono najvažnije. Problem nije u tome što su ljudi izabrali krivi logotip na kutiji. Problem je u ekonomiji napada koju stvara cijela kategorija uređaja čija jedina svrha vrišti da se iza njih nalazi bitcoin.",
  ],
  sections: [
    {
      heading: "Kako je razumna ideja iz 2014. skrenula u pogrešnu paradigmu",
      body: [
        "Da bismo pošteno sudili hardverskim novčanicima, moramo se vratiti na problem koji su pokušali riješiti. Već oko 2011. godine zlonamjerni programi na osobnim računalima masovno su krali datoteke novčanika s istih strojeva na kojima su ljudi otvarali e-poštu, preuzimali privitke i instalirali dodatke u preglednik.",
        "Kada je Trezor 2014. lansirao ono što opisuje kao prvi hardverski novčanik — a njegovi suosnivači Marek Palatinus i Pavol Rusnak godinu ranije su sudjelovali u pisanju prijedloga BIP39 — osnovna intuicija bila je zdrava. Ako je svakodnevno računalo zaraženo ili ranjivo, nemoj na njemu držati privatne ključeve za potpisivanje transakcija.",
        "Tu je industrija skrenula u krivu ulicu. Umjesto da odvoji prljavo svakodnevno računalo od čistog namjenskog računala, cijeli se ekosustav zapleo u pretpostavku da opći računalni hardver sam po sebi ne može sigurno čuvati ključeve.",
        "Rješenje problema 'koristim Bitcoin na nesigurnom računalu' nije moralo postati stvaranje nove grane potrošačke elektronike s prilagođenim čipovima, zatvorenim sigurnim elementima, vlastitim bootloaderima, pratećim aplikacijama i izvozom korijenske tajne u 24 papirnate riječi. Moglo je biti mnogo dosadnije: uzmi drugo obično računalo, obriši disk, instaliraj čisti Linux, stavi Bitcoin Core i ne koristi taj stroj ni za što drugo.",
      ],
      calloutTitle: "Dvije različite dijagnoze istog simptoma",
      callout:
        "Problem 2011. nije bio to što je prijenosnik bio opće računalo. Problem je bio to što je isti prijenosnik istovremeno služio za web, poštu, preuzimanja i čuvanje nešifriranih privatnih ključeva.",
    },
    {
      heading: "Matematika honeypota: zašto rast brenda radi protiv vas",
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/hardverski-novcanici-ekonomija-sigurnosti-inline.svg",
        title: "Ekonomija napada: koncentrirani brend naspram raspršenih običnih računala",
        caption:
          "Usporedba očekivanog plijena za isti uloženi trud napadača kada je svaka jedinica u bazi Bitcoin kupac naspram opće populacije prijenosnika.",
        alt: "Urednički dijagram koji uspoređuje 1.000 kupaca specijaliziranog hardverskog novčanika po 0,1 BTC (ukupno 100 BTC koncentrirane mete) i 1.000 običnih prijenosnika od kojih samo 10 potpisuje za Bitcoin po 0,1 BTC (ukupno 1 BTC, 100 puta niži očekivani plijen po uređaju).",
      },
      body: [
        "Napadači ne biraju mete prema tome koji proizvod ima ljepšu ambalažu ili strožu objavu na blogu. Biraju ih prema jednadžbi isplativosti: očekivana isplata jednaka je vjerojatnosti uspjeha pomnoženoj s potencijalnim plijenom, minus trošak samog napada.",
        "Usporedite dvije skupine od po tisuću uređaja. U prvoj skupini nalazi se 1.000 kupaca jednog specijaliziranog hardverskog novčanika, pri čemu svaki na uređaju u prosjeku čuva 0,1 BTC. Iza tog jednog brenda, njegovih popisa kupaca, dostavne službe, firmwarea i prateće aplikacije koncentrirano je 100 BTC.",
        "U drugoj skupini nalazi se 1.000 običnih prijenosnika kupljenih u redovnoj prodaji. Njih devedeset devet posto služi za tablice, školu, programiranje, račune i poštu. Ako u toj istoj tisući njih tek deset potpisuje za Bitcoin po 0,1 BTC, ukupan plijen iznosi 1 BTC. Uz istu vjerojatnost uspjeha, očekivana isplata po napadu na uređaj iz prve skupine stotinu je puta veća.",
        "Sada zamislite uspjeh koji industrija slavi. Što se događa kada jedan proizvođač hardverskih novčanika naraste toliko da iza njegovih uređaja stoji 100 milijardi dolara u bitcoinu? Napadaču više ne treba potpuni slom cijelog sustava. Dovoljno je da uhvati 0,1 posto tog iznosa i otići će sa 100 milijuna dolara. Koliko se racionalnom protivniku isplati uložiti za 100 milijuna dolara izravno naplative imovine bez posrednika i povrata transakcije? Sto tisuća dolara? Milijun? Deset milijuna za vrbovanje insajdera u tvornici, potkupljivanje dobavljača čipa ili razvoj hardverskog implantata?",
        "U lipnju 2026. Reuters je izvijestio o curenju povjerljivih podataka o komponentama i dobavljačima za iPhone 18 Pro kod Appleova proizvodnog partnera Tata Electronics. Apple raspolaže golemim financijskim resursima i desetljećima strogog nadzora dobavljača, pa opet ne može hermetički zatvoriti prošireni proizvodni lanac čak ni kada je nagrada tek industrijska tajna o budućem telefonu. U Bitcoinu nagrada nisu nacrti telefona, nego sam novac.",
        "Ovdje se vidi i obrnuta ekonomija kod softvera. Bitcoin Core ne brani budžet jednog proizvođača uređaja od dvjesto eura. Na ispravnost iste kodne baze oslanjaju se burze, rudari, skrbnici, infrastrukturne tvrtke i milijuni pojedinačnih čvorova. Kada netko od njih pronađe propust, zakrpa štiti sve ostale. Pregled se zbraja i množi iz godine u godinu, dok se kod desetaka zasebnih hardverskih novčanika, čipova i pratećih aplikacija sigurnosni pregled razbija u male, međusobno izolirane otoke.",
      ],
      dataCards: [
        {
          value: "100 BTC",
          label: "1.000 kupaca jednog HW brenda × 0,1 BTC u istoj meti",
        },
        {
          value: "1 BTC",
          label: "1.000 običnih prijenosnika (10 potpisnika × 0,1 BTC)",
        },
        {
          value: "100×",
          label: "veća koncentracija nagrade po uređaju kod specijaliziranog brenda",
        },
      ],
      calloutTitle: "Paradoks rasta hardverskog novčanika",
      callout:
        "Što je proizvođač hardverskih novčanika uspješniji i što više ljudi vjeruje istom brendu, to njegov lanac opskrbe, firmware i baza kupaca postaju vredniji plijen. Rast ne rješava taj problem — rast ga povećava.",
    },
    {
      heading: "Ciljanost: zašto uređaj nije samo komad elektronike nego i poruka",
      body: [
        "U raspravama o sigurnosti najčešće se gleda samo trenutak potpisivanja transakcije na stolu. Zanemaruje se sve što se događa prije nego što uređaj ikada dotaknete i sve što ostaje nakon što ga spremite u ladicu.",
        "Specijalizirani hardverski novčanik nije samo alat. On je informacija. Kupnja takvog uređaja proizvođaču, procesoru plaćanja, skladištu i dostavnoj službi govori nešto iznimno konkretno: na ovoj adresi vjerojatno živi osoba koja drži bitcoin i spremna je uložiti novac u njegovu zaštitu.",
        "To zovemo ciljanost. Napadač koji dođe do popisa kupaca hardverskog novčanika ne mora nagađati čime se bave ti ljudi. Niti mora trošiti milijune na razbijanje sigurnog elementa u samom uređaju. Može napasti izravno ljude: lažnom podrškom, lažnim sigurnosnim upozorenjem, lažnim ažuriranjem aplikacije, SIM napadom ili, u najgorem slučaju, fizičkom ucjenom na kućnoj adresi s dostavnice.",
        "Uređaj na vašem stolu može biti kriptografski besprijekoran dok vas cijeli komercijalni omotač oko njega čini znatno lakšom metom.",
      ],
      cards: [
        {
          title: "1. Kupnja i baza narudžbi",
          text: "Ime, e-pošta, podaci o plaćanju i adresa ulaze u sustave trgovca, marketinške alate i podršku kupcima.",
        },
        {
          title: "2. Dostava i presretanje",
          text: "Paket putuje od tvornice do skladišta, distributera, preprodavača i kurira s jasnom namjenom svakog primjerka.",
        },
        {
          title: "3. Specijalizirani firmware i aplikacija",
          text: "Vlastiti kod potpisnika, ažuriranja i prateći programi na računalu postaju jedinstvena točka napada za cijelu bazu korisnika.",
        },
        {
          title: "4. Phishing i socijalni inženjering",
          text: "Korisnici istrenirani na brendirane poruke i rituale obnove lakše nasjedaju na lažna upozorenja koja izgledaju kao službena podrška.",
        },
      ],
    },
    {
      heading: "Pet dokumentiranih incidenata iz 2026.: što su potvrdili sami proizvođači",
      body: [
        "Ovo nije teoretska rasprava o tome što bi se jednom moglo dogoditi u laboratoriju. Dovoljno je pogledati pet incidenata iz druge polovice 2026. godine, redom potvrđenih u objavama samih proizvođača.",
        "Primijetite širinu napadačke površine kroz tih pet mjeseci. Nijedan se nije dogodio na isti način, ali svi su proizašli iz činjenice da postoji Bitcoin-specifična naprava sa svojom industrijom oko sebe: jednom je zakazalo generiranje entropije u samom firmwareu, drugi put je procurila baza logističkog partnera, treći put je oteta infrastruktura za slanje newslettera, a četvrti i peti put fizički su izmijenjeni uređaji u kanalu ovlaštenog preprodavača.",
        "Posebno je poučan srpanjski slučaj Coinkiteova Coldcarda. Kod koji proizvodi nasumičnost imao je propust prisutan godinama i javno vidljiv u repozitoriju — pod licencom s dodatkom Commons Clause na MIT uvjete, dakle javno dostupan za uvid. Unatoč svim ritualima zračnog jaza i odvojenog potpisivanja, dio uređaja stvarao je slabe seedove koje su napadači uspjeli rekonstruirati i isprazniti.",
        "Ta činjenica trebala bi zauvijek ugasiti naviku da se na svako pitanje o sigurnosti odgovara sloganom 'ali firmware je open source'. Javno dostupan kod ne pregledava sam sebe. Pregled ovisi o tome koliko stručnih ljudi ima stvarni ekonomski poticaj kopati dovoljno duboko da nađe upravo takvu pogrešku.",
      ],
      table: {
        columns: ["Mjesec 2026.", "Proizvođač / kanal", "Dokumentirana činjenica iz objave", "Što incident otkriva"],
        rows: [
          [
            "Srpanj 2026.",
            "Coinkite / COLDCARD",
            "Potvrđena greška u dijelu firmwarea koja je slabila generiranje seedova i omogućila napadačima rekonstrukciju ključeva za trošenje i krađu sredstava.",
            "Javna vidljivost koda i air-gap ne spašavaju novčanik ako je početna entropija slaba; kontrolni zbroj BIP39 riječi ne otkriva predvidivost.",
          ],
          [
            "Kolovoz 2026.",
            "Trezor / ShipMonk",
            "Proboj kod logističkog partnera ShipMonk izložio je kontaktne podatke dijela kupaca, uključujući kućne adrese dostave.",
            "Fizička adresa kupca postaje trajni rizik čak i kada sam hardver u ladici radi bez ijedne greške.",
          ],
          [
            "Rujan 2026.",
            "Trezor / Brevo",
            "Neovlašteni pristup računu kod pružatelja newslettera Brevo iskorišten je za slanje lažnog sigurnosnog upozorenja na adrese pretplatnika prema lažnoj aplikaciji koja traži backup.",
            "Napadač ne mora probiti čip ako može iskoristiti službeni kanal obavijesti samog brenda.",
          ],
          [
            "Listopad 2026.",
            "Ledger (Jugoistočna Azija)",
            "Izmijenjeni uređaji prodani preko distribucijskog kanala u Jugoistočnoj Aziji pri postavljanju su krali fraze oporavka; potvrđen je neovlašteni hardverski implantat.",
            "Ovlaštena prodaja i zaštitna ambalaža ne uklanjaju rizik presretanja kada je vrijednost plijena dovoljno velika.",
          ],
          [
            "Studeni 2026.",
            "Trezor Safe 5 / CryptoBilis",
            "Tri fizički izmijenjena Trezor Safe 5 uređaja povezana s preprodavačem CryptoBilis; u trenutku objave bez prijavljenog gubitka sredstava.",
            "Bijeg od jednog brenda drugome u istom distribucijskom lancu seli istu strukturnu izloženost na novi logotip.",
          ],
        ],
      },
      calloutTitle: "Zašto kontrolni zbroj ne spašava slab seed",
      callout:
        "Kratki SHA-256 kontrolni zbroj u BIP39 zapisu provjerava samo jeste li ispravno prepisali riječi s popisa. Savršeno valjanih 12 ili 24 riječi mogu nastati iz katastrofalno slabe entropije.",
    },
    {
      heading: "Multi-vendor multisig nije čarobni izlaz nego umnožavanje ovisnosti",
      body: [
        "Kada pojedinačni incidenti postanu neugodni za obranu, najčešći savjet glasi: nemoj vjerovati jednom proizvođaču, napravi 2-od-3 multisig s uređajima triju različitih tvrtki.",
        "Razdvojimo odmah ono što je u toj ideji točno od onoga što je čista prodajna iluzija. Prag potpisa 2-od-3 jest stvarna, iznimno korisna kriptografska sigurnosna mjera. Ako je jedan potpisnik kompromitiran ili pokvaren, napadač još uvijek nema dva potpisa potrebna za trošenje.",
        "Ali odakle dolazi to svojstvo? Iz samog Bitcoin protokola. Ne iz Ledgera, ne iz Trezora i ne iz Coldcarda.",
        "Kada taj prag ostvarite kupnjom triju različitih hardverskih novčanika, niste pobjegli iz ekonomije ciljanosti. Upravo suprotno: pomnožili ste je s tri. Sada u vašem sustavu postoje tri proizvođača, tri baze kupaca, tri dostavna traga, tri zasebna firmwarea, tri postupka ažuriranja, tri prateće koordinacijske pretpostavke i znatno teža rekonstrukcija za nasljednike ako nešto krene po zlu.",
        "Ako vam doista treba 2-od-3 multisig — primjerice za obiteljsko ili poslovno upravljanje s više sudionika — ništa u Bitcoinu ne traži da ta tri potpisnika budu specijalizirane kutijice. Istu kriptografsku politiku možete složiti s tri neovisna obična računala na čistom Linuxu i Bitcoin Coreu, bez ijedne narudžbe kod proizvođača Bitcoin gadgeta.",
      ],
    },
    {
      heading: "Poštena usporedba pod neprijateljskom recenzijom",
      body: [
        "Svaki pošten sigurnosni argument mora proći test najjačeg mogućeg prigovora. Zato ovdje ne uspoređujemo pažljivo podešeni hardverski novčanik s prljavim svakodnevnim Windows prijenosnikom punim igara, piratskog softvera i desetaka dodataka u pregledniku. To bi bila nepoštena karikatura.",
        "Usporedimo najbolju realnu verziju oba pristupa: kompetentni, ispravno korišteni hardverski novčanik naspram čistog, namjenskog općeg računala s Debian Linuxom i Bitcoin Coreom v32.1.",
        "Prvo priznajmo stvarne rizike općeg računala bez uljepšavanja. Opći operacijski sustav poput Linuxa ima neusporedivo više linija koda nego mali mikrokontroler u potpisnom uređaju. Obični prijenosnik ima BIOS ili UEFI, upravljačke slojeve procesora, USB kontrolere, bežične kartice, kamere i priključke koji čine veću lokalnu površinu napada. Robni hardver također ima svoj proizvodni lanac opskrbe, a instalacijski medij ili postavke korisnika mogu se kompromitirati ako se preskoči kriptografska provjera.",
        "Zašto onda namjenska konfiguracija na običnom računalu mijenja cijelu računicu? Iz tri konkretna razloga: anonimnosti kupnje, kontrole okruženja nakon kupnje i dubine pregleda softvera.",
        "Prvo, rabljeni ThinkPad ili običan stolni PC utapa se u stotinama milijuna istih strojeva za ured, školu i programiranje. Nitko na računu, jamstvu ni dostavnici ne vidi znak da će taj stroj ikada dodirnuti bitcoin. Ako postoji i opći rizik tvorničke kompromitacije, napadaču je ekonomski neisplativo ugrađivati skupe hardverske zamke u nasumične rabljene uredske prijenosnike u nadi da će jedan od tisuću postati offline Bitcoin potpisnik.",
        "Drugo, računalo postaje Bitcoin uređaj tek kada stigne u vaše ruke. Disk se briše, instalira se minimalni Debian Stable bez preglednika, pošte i uredskih paketa, a Bitcoin Core v32.1 provjerava se preko reproducibilnih Guix izdanja i potpisanih kontrolnih zbrojeva. Za ozbiljnu štednju potpisnik ostaje trajno izvan mreže — u RAM sesiji uživo ili na čistoj offline instalaciji s isključenim ili fizički uklonjenim mrežnim sučeljem — dok drugi, online uređaj s vlastitim Bitcoin Core čvorom prati stanje u watch-only načinu i priprema PSBT transakcije.",
        "Treće, sigurnosna kopija ostaje normalna šifrirana datoteka. Bitcoin Core stvara ključeve vlastitim kriptografski jakim generatorom koji miješa entropiju operacijskog sustava i ne dopušta korisniku upisivanje predvidivih riječi. Enkriptirani wallet backup sprema se kao obična datoteka — po potrebi dodatno omotana standardnim GnuPG slojem uz jaku nasumičnu lozinku pohranjenu odvojeno. Takve kopije mogu stajati na više medija i lokacija bez stvaranja papirnatih ili metalnih ploča koje svakome tko ih nađe odmah viču da pred sobom ima Bitcoin bogatstvo.",
      ],
      table: {
        columns: [
          "Dimenzija rizika",
          "Kompetentni HW novčanik",
          "Namjenski Debian + Bitcoin Core v32.1",
        ],
        rows: [
          [
            "Ciljanost pri kupnji i dostavi",
            "Visoka: proizvođač, logistika i baza kupaca izravno povezuju osobu s Bitcoinom.",
            "Niska: robno računalo bez Bitcoin konteksta u masi općih korisnika.",
          ],
          [
            "Površina softvera na potpisniku",
            "Manja na samom čipu, ali ovisi o zatvorenim elementima i pratećim aplikacijama.",
            "Veća kod pune Linux jezgre; ublažena uklanjanjem preglednika, mreže i suvišnih servisa.",
          ],
          [
            "Ekonomija pregleda koda",
            "Rascjepkana na pojedine brendove i njihove male timove.",
            "Kumulativna: Bitcoin Core i Debian brani globalna infrastruktura.",
          ],
          [
            "Reproducibilnost i provjera",
            "Razlikuje se od uređaja do uređaja; krajnji korisnik ne može provjeriti silicij.",
            "Guix reproducibilne binarne datoteke s neovisnim kriptografskim potvrdama.",
          ],
          [
            "Sigurnosna kopija i oporavak",
            "Najčešće 12/24 plaintext BIP39 riječi + zasebni putevi izvođenja i politike.",
            "Cjelovita enkriptirana wallet datoteka (ključevi, adrese, oznake) + odvojena lozinka.",
          ],
          [
            "Privatnost provjere stanja",
            "Često preko poslužitelja proizvođača ili zasebnog koordinatora.",
            "Izravno preko vlastitog potpuno validirajućeg Bitcoin Core čvora.",
          ],
        ],
      },
      calloutTitle: "Iskrena koncesija prije preporuke",
      callout:
        "Opći Linux laptop ima više koda od mikrokontrolera i traži da vlasnik zna obrisati disk, provjeriti SHA-256 potpis i izvesti obnovu iz datoteke. No ta cijena učenja ulaže se jednom u razumijevanje standardnih alata, umjesto u trajnu ovisnost o zatvorenim kutijama i ciljanim bazama kupaca.",
    },
    {
      heading: "Jasna preporuka: gdje povući crtu za dugoročnu štednju",
      body: [
        "Kod ovakvih tema najlakše je završiti rečenicom da svatko ima drukčiji model prijetnji i da oba pristupa imaju prednosti i mane. To bi bilo izbjegavanje zaključka koji sama analiza jasno nameće.",
        "Za ozbiljnu dugoročnu štednju, glavni osobni saldo i obiteljski trezor ne preporučujem graditi arhitekturu oko specijaliziranih hardverskih novčanika. Sigurniji i dugoročno održiviji put jest ukloniti ovisnost o Bitcoin-specifičnom hardveru te postaviti čisti, namjenski Debian Linux i Bitcoin Core v32.1 na običnom računalu — idealno s potpisnikom odvojenim od interneta i online watch-only čvorom koji komuniciraju putem PSBT-a.",
        "Granica ove preporuke pritom je sasvim precizna. Ako tek učite s beznačajnim iznosima na Signetu ili držite mali operativni iznos za svakodnevna plaćanja, brzina i praktičnost imaju drukčiju težinu od životne ušteđevine. A ako još niste spremni provjeriti preuzetu datoteku, napraviti enkriptiranu sigurnosnu kopiju i na odvojenom uređaju dokazati obnovu bez stvarnog novca, niste spremni za ozbiljnu samostalnu pohranu ni na jednom uređaju — uključujući i najskuplji hardverski novčanik.",
        "Prava sigurnost ne dolazi u zapečaćenoj kutijici s marketinškim sloganom. Dolazi iz jednostavnih, provjerljivih dijelova koje razumijete i možete obnoviti za deset godina bez dozvole ijednog proizvođača.",
      ],
      orderedItems: [
        "Prestanite tretirati svaki novi incident kao problem 'krivog brenda' hardverskog novčanika.",
        "Odvojite obično, namjensko računalo bez Bitcoin oznake i obrišite ga do čistog početka.",
        "Instalirajte minimalni Debian Linux i kriptografski provjereni Bitcoin Core v32.1.",
        "Uvježbajte stvaranje novčanika, enkriptirani backup i potpunu obnovu na Signetu prije nego što ijedan satoshi životne štednje napusti prethodni sustav.",
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru (Bitcoin Core v32.1)",
      body: [
        "Sve tehničke tvrdnje o radu novčanika, generatoru slučajnosti, PSBT tijeku i izdanjima u ovom vodiču provjerene su prema službenoj dokumentaciji i izvornom kodu Bitcoin Corea v32.1 te objavljenim izdanjima namjenskih Debian sustava Vault i Node.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "Bitcoin Core preuzimanje i provjera Guix potpisa",
          href: "https://bitcoincore.org/en/download/",
        },
        {
          label: "Managing Wallets — službene upute za backup i enkripciju (v32.1)",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "Offline Signing Tutorial — službeni tijek dvaju računala (v32.1)",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
        },
        {
          label: "PSBT dokumentacija u Bitcoin Coreu (v32.1)",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/psbt.md",
        },
        {
          label: "Output Descriptors — dokumentacija (v32.1)",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/descriptors.md",
        },
        {
          label: "createwallet RPC — stvaranje descriptor i watch-only novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/createwallet/",
        },
        {
          label: "encryptwallet RPC — zaštita privatnih ključeva",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/encryptwallet/",
        },
        {
          label: "backupwallet RPC — podržani izvoz sigurnosne kopije",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/backupwallet/",
        },
        {
          label: "restorewallet RPC — obnova novčanika iz datoteke",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/restorewallet/",
        },
        {
          label: "random.cpp — miješanje entropije OS-a i jakih izvora (v32.1)",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/random.cpp",
        },
        {
          label: "key.cpp — put generiranja privatnih ključeva (v32.1)",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/key.cpp",
        },
        {
          label: "Bitcoin Core Vault v0.9.0 — izdanje i zapisi provjere",
          href: "https://github.com/btcpavao/bitcoin-core-vault-releases/releases/tag/v0.9.0",
        },
        {
          label: "Bitcoin Core Node v0.1.0-rc.5 — testno izdanje i kontrolni zbroj",
          href: "https://github.com/btcpavao/bitcoin-core-node-releases/releases/tag/v0.1.0-rc.5",
        },
      ],
    },
  ],
  checklist: {
    title: "Provjera prije nastavka",
    intro:
      "Prije nego što odlučite kako ćete čuvati dugoročnu ušteđevinu ili prijeđete na idući korak o BIP39 zapisu, potvrdite ovih pet točaka:",
    items: [
      "Razumijete razliku između ciljanog Bitcoin-specifičnog lanca opskrbe i kupnje običnog robnog računala bez Bitcoin konteksta.",
      "Svjesni ste da 'open source' kod na hardverskom novčaniku ne jamči da ga je dovoljno stručnjaka dubinski provjerilo.",
      "Znate zašto kontrolni zbroj u 12 ili 24 BIP39 riječi ne otkriva slabu početnu entropiju uređaja.",
      "Razlikujete kriptografski prag 2-od-3 multisiga (svojstvo Bitcoina) od gomilanja triju različitih proizvođača gadgeta.",
      "Imate jasan plan kako ćete na čistom namjenskom stroju prvo uvježbati stvaranje, enkripciju i obnovu Bitcoin Core novčanika bez stvarnih sredstava.",
    ],
  },
  practicalQuestion:
    "Ako netko sutra dobije popis kupaca proizvođača vašeg uređaja ili presretne njegov kanal ažuriranja, koliko se lako može povezati izravno s vama i vašim ušteđenim bitcoinom?",
  faq: [
    {
      question:
        "Znači li to da su svi hardverski novčanici odmah probijeni i da danas moram panično prebacivati sredstva?",
      answer:
        "Ne. Ako uređaj nije zahvaćen konkretnim propustom poput kompromitirane entropije ili izmijenjenog hardvera, nagli i neprovjereni prijenos bez uvježbane obnove često nosi veći rizik ljudske pogreške nego kratko čekanje. Prvo izgradite i testirajte novo okruženje na praznom novčaniku, a tek zatim mirno migrirajte.",
    },
    {
      question: "Nije li i običan laptop ranjiv u tvornici ili preko BIOS-a i Wi-Fi kartice?",
      answer:
        "Jest, opće računalo ima svoj lanac opskrbe i veću softversku površinu nego mikrokontroler. Razlika je u ekonomiji napada i kontroli nakon kupnje: masovno računalo ne otkriva da će ikada čuvati Bitcoin, a čistom namjenskom instalacijom Debiana i trajnim odvajanjem mreže na offline potpisniku uklanjate svakodnevne kanale napada.",
    },
    {
      question:
        "Što ako već imam hardverski novčanik i 24 riječi — trebam li ih samo uvesti u Bitcoin Core?",
      answer:
        "Ne. Ako želite ukloniti rizike ranijeg uređaja, njegovog generatora entropije ili činjenice da su riječi već možda bile izložene na papiru ili u pratećim aplikacijama, novi novčanik stvarate izravno u čistom offline Bitcoin Coreu i sredstva šaljete čistom on-chain transakcijom nakon provjere obnove.",
    },
    {
      question:
        "Zašto ne bih jednostavno uzeo tri različita hardverska novčanika za 2-od-3 multisig?",
      answer:
        "Multisig doista uklanja ovisnost o jednom ključu, ali tri komercijalna Bitcoin uređaja znače tri baze kupaca, tri dostavna lanca, tri različita firmwarea i složeniju obnovu. Isti 2-od-3 prag možete postići s tri odvojena obična računala na čistom Linuxu i Bitcoin Coreu.",
    },
    {
      question: "Koliko košta prijelaz na namjensko opće računalo?",
      answer:
        "Često ništa ili manje od jednog skupljeg hardverskog novčanika: rabljeni provjereni 64-bitni prijenosnik za offline potpisnik i postojeći ili drugi stroj za online Node s vlastitim Bitcoin Core čvorom. Ne plaćate premiju na specijaliziranu Bitcoin kutiju ni ponovnu kupnju pri svakoj zamjeni modela.",
    },
  ],
  disclaimer:
    "Ovaj vodič služi isključivo za edukaciju i analizu sigurnosne arhitekture. Ne predstavlja financijski, pravni ni porezni savjet te ne zamjenjuje osobnu procjenu rizika ni testiranje obnove na beznačajnim sredstvima prije prijenosa ušteđevine.",
  relatedSlugs: [
    "model-prijetnji-prije-alata",
    "bip39-ili-bitcoin-core-wallet-datoteka",
    "bitcoin-core-standard",
    "samostalna-pohrana-ili-skrbnik",
  ],
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Želite prijeći s hardverskog novčanika na čistu Bitcoin Core arhitekturu bez žurbe?",
  finalCtaPrompt:
    "U uvodnom razgovoru možemo proći vaš postojeći raspored uređaja, ciljeve i redoslijed čistog prijelaza bez ugrožavanja UTXO-a. Nikada ne šaljete niti pokazujete privatne ključeve, wallet datoteke, lozinke, početne riječi ni iznose.",
  finalCtaNote:
    "Savjetovanje ne prima, ne čuva i ne rekonstruira vaše tajne niti ikada preuzima kontrolu nad vašim bitcoinom.",
}
