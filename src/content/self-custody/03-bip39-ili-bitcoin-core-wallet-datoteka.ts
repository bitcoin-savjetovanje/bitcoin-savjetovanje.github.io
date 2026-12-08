import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const bip39IliCoreSafetyNote =
  "Ovaj vodič objašnjava sigurnosnu arhitekturu, nastanak ključeva i model sigurnosnih kopija u Bitcoin Coreu v32.1. Nije gotova konfiguracija za slijepo kopiranje. Prije prelaska na stvarni iznos cijeli postupak — od izrade novčanika i šifriranja do obnove iz kopije i potpisivanja — provjerite na Signetu ili s beznačajnim iznosom. Savjetovanje nikada ne traži vaš privatni ključ, backup datoteku novčanika, lozinku za šifriranje, BIP39 riječi ni pristup uređajima."

export const bip39IliBitcoinCoreWalletDatotekaGuide: Guide = {
  slug: "bip39-ili-bitcoin-core-wallet-datoteka",
  title:
    "Zašto 24 riječi (BIP39) nisu najbolja sigurnosna kopija — i kako Bitcoin Core stvara ključeve",
  eyebrow: "FAZA I · DIO 03 · PRVI PRINCIPI",
  seoTitle:
    "Zašto 24 riječi (BIP39) nisu najbolja sigurnosna kopija i kako Bitcoin Core stvara ključeve",
  ogTitle:
    "Zašto 24 riječi (BIP39) nisu najbolja sigurnosna kopija — i kako Bitcoin Core stvara ključeve",
  ogDescription:
    "Zašto je BIP39 učinio krivu stvar čitljivom ljudima, što je arheologija novčanika i kako Bitcoin Core v32.1 stvara i štiti ključeve.",
  metaDescription:
    "Usporedba BIP39 popisa riječi i šifrirane Bitcoin Core wallet.dat kopije: arheologija novčanika, phishing rizik, nastanak entropije u Coreu v32.1 i oporavak kroz desetljeća.",
  excerpt:
    "BIP39 je riješio kako zapisati nasumičnost na papir, a industrija ga je pretvorila u dogmu koja od čovjeka traži da glumi sef za goli korijenski ključ.",
  category: "Sigurnost i obitelj",
  difficulty: "Srednje",
  freshness: "stabilno",
  theme: "security",
  order: 113,
  readingMinutes: 14,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  securityReviewDate: "08.12.2026.",
  safetyNote: bip39IliCoreSafetyNote,
  series: {
    id: "bitcoin-core-self-custody",
    phase: 1,
    phaseTitle: "Faza I · Prvi principi",
    part: 3,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "hardverski-novcanici-ekonomija-sigurnosti",
    nextSlug: "vlastiti-bitcoin-core-node-provjera",
  },
  practicalQuestion:
    "Ako sutra morate obnoviti novčanik na drugom računalu, obnavljate li kompletan novčanik s njegovim kontekstom — ili samo sirovi korijenski ključ iz kojeg tek morate pogađati što ste nekad postavili?",
  relatedSlugs: [
    "hardverski-novcanici-ekonomija-sigurnosti",
    "vlastiti-bitcoin-core-node-provjera",
    "bitcoin-core-standard",
    "samostalna-pohrana-ili-skrbnik",
  ],
  cover: {
    webpSrc: "/images/self-custody/bip39-ili-bitcoin-core-wallet-datoteka-cover.webp",
    src: "/images/self-custody/bip39-ili-bitcoin-core-wallet-datoteka-cover.jpg",
    alt: "Mediteranski kameni stol s ugraviranim kamenim pločicama riječi pokraj otvorene bilježnice s jedne strane i voštanim pečatom zapečaćenim platnenim arhivskim paketom u kamenoj kutiji s druge strane na dnevnom svjetlu",
    position: "50% 50%",
    caption:
      "Dvije različite filozofije oporavka: goli korijenski ključ izložen na vidjelu nasuprot zaštićenoj arhivskoj datoteci odvojenoj od lozinke.",
    artPrompt:
      "On a Mediterranean limestone table, scattered engraved stone word-tiles lying exposed next to an open plain ledger on one side, and a sealed wax-stamped linen archive packet resting safely inside a carved stone case on the other side, warm coastal daylight. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "split",
    title: "Što čuvaju strojevi, a što čuvaju ljudi",
    leftLabel: "Stroj čuva šifrirani novčanik",
    leftItems: [
      "wallet.dat sigurnosna kopija (korijen, deskriptori, grane i oznake)",
      "Šifrirani privatni ključevi (AES) — beskorisni bez odvojene lozinke",
      "Bez 12 ili 24 riječi koje vrište da je riječ o Bitcoin imovini",
      "Više dosadnih kopija na odvojenim medijima bez umnožavanja gole tajne",
    ],
    rightLabel: "Čovjek čuva lozinku i plan",
    rightItems: [
      "Neovisna nasumična lozinka (npr. 6–8 riječi iz KeePassXC-a)",
      "Odvojena od backup datoteke — sama za sebe ne otvara nijedan novčanik",
      "Pisana uputa oporavka bez tajni za budućeg sebe ili nasljednika",
      "Redovita provjera obnove i potpisivanja, a ne divljenje čeličnoj pločici",
    ],
    caption:
      "Zdrava sigurnosna podjela rada ne tjera čovjeka da prepisuje i skriva goli kriptografski korijen.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "BIP32 je stvorio hijerarhijsko izvođenje ključeva; BIP39 je naknadno pretvorio korijensku tajnu u 12 ili 24 riječi za ljudsko prepisivanje. Prvo je inženjerski napredak, drugo je rizičan kompromis koji je postao dogma.",
      "Dvadeset četiri riječi nisu cijeli novčanik: ne nose oznake adresa (labels), politiku trošenja ni deskriptore, zbog čega se oporavak lako pretvara u arheologiju novčanika.",
      "Bitcoin Core v32.1 ne izlaže goli seed korisniku niti dopušta ručno biranje riječi: miješa OS slučajnost, hardver CPU-a, vrijeme, događaje i unutarnje stanje kroz SHA-512.",
      "Valjan kontrolni zbroj (checksum) u BIP39 novčaniku samo hvata pogrešku u prepisivanju — ne govori ništa o tome je li početna entropija bila kvalitetna.",
      "Bolji model razdvaja ono što posjedujete (šifrirana wallet.dat kopija u više primjeraka) od onoga što znate ili čuvate odvojeno (snažna neovisna lozinka).",
    ],
  },
  intro: [
    "Jedan mi je klijent poslao sigurnosnu kopiju svog Bitcoin novčanika. Datoteka je stigla s nastavkom .jpeg. Nije bilo dvanaest riječi. Nije bilo dvadeset četiri riječi, čelične pločice ni hardverskog novčanika. Nije mi poslao ni lozinku.",
    "Učitao sam tu datoteku u Bitcoin Core. Istog trenutka vidio sam stanje, povijest transakcija i neiskorištene izlaze (UTXO). Privatni ključevi ostali su zaključani šifriranjem novčanika, pa nisam mogao potrošiti ni satoshi. Sastavio sam nepotpisani PSBT za 1.000 satoshija i poslao mu ga natrag. On ga je na svom računalu provjerio, otključao novčanik svojom KeePassXC lozinkom, potpisao transakciju i vratio mi potpisanu datoteku. Emitirao sam je na mrežu.",
    "Prošlo je bez ijednog pitanja o putu izvođenja ili vrsti adrese. Nisam obnovio seed. Obnovio sam novčanik. Ta jedna razlika objašnjava zašto mislim da smo cijelo desetljeće učili ljude pogrešan temelj samostalne pohrane.",
  ],
  sections: [
    {
      heading: "BIP32 i BIP39 nisu ista stvar — i zašto je BIP39 pogriješio metu",
      body: [
        "Ljudi često govore o BIP32 i BIP39 kao da je riječ o jednom izumu. Nije. BIP32 je riješio stvarni inženjerski problem novčanika: iz jednog kriptografskog korijena deterministički se izvodi cijelo stablo budućih ključeva i adresa. Prije toga svaka nova skupina adresa mogla je učiniti staru kopiju nepotpunom. Bitcoin Core koristi BIP32 hijerarhijsko izvođenje još od verzije 0.13.0.",
        "BIP39 je donio posve drukčiju odluku. Njegova specifikacija opisuje način da se računalno stvorena slučajnost pretvori u popis engleskih riječi kako bi je čovjek mogao prepisati na papir ili prenijeti između uređaja. Tehnički gledano, taj mehanizam radi točno ono što obećava.",
        "Problem je nastao onoga trenutka kada je industrija tu prijenosnu bilješku proglasila univerzalnom sigurnosnom kopijom cijelog novčanika. U zrelim sigurnosnim sustavima softver čuva kriptografsko stanje i strukturu podataka, a čovjek upravlja pristupnom ovlasti i procedurom oporavka. Kod BIP39 napravili smo suprotno: izvukli smo najosjetljiviju korijensku tajnu iz stroja i gurnuli je čovjeku u ruke da je ugravira u metal i skriva po kući do kraja života.",
        "BIP32 je organizirao ključeve. BIP39 je učinio krivu stvar čitljivom ljudima. Ako išta uopće treba biti čitljivo i pamtljivo čovjeku, to je lozinka koja otključava šifrirani novčanik — ne goli korijenski ključ iz kojeg nastaju sva sredstva.",
      ],
      table: {
        columns: ["Svojstvo", "BIP39 (12 ili 24 riječi)", "Šifrirana Bitcoin Core kopija"],
        rows: [
          [
            "Što artefakt zapravo jest",
            "Ljudski čitljiv zapis entropije za korijenski seed",
            "Potpun strojni zapis novčanika i njegove strukture",
          ],
          [
            "Što nedostaje bez dodatnih bilješki",
            "Putovi izvođenja, vrsta skripte, oznake (labels), politike",
            "Samo lozinka za otključavanje privatnih ključeva",
          ],
          [
            "Profil bez dodatne lozinke",
            "Gola donositeljska tajna: tko pročita list, troši sve",
            "Privatni ključevi šifrirani; posjed datoteke ne daje trošenje",
          ],
          [
            "Pogreška pri unosu lozinke",
            "BIP39 passphrase tiho otvara drugi, prazan novčanik",
            "Netočna lozinka izričito odbija otključavanje ključeva",
          ],
          [
            "Fizička prepoznatljivost",
            "Pločica s 24 riječi odmah odaje Bitcoin pohranu",
            "Binarna datoteka može stajati među običnim arhivima",
          ],
        ],
      },
    },
    {
      heading: "Arheologija novčanika i univerzalni phishing API",
      body: [
        "Gotovo svaka loša priča o obnovi seeda počinje istim varljivo mirnim trenutkom. Otvorite novi novčanik, upišete 24 riječi, softver ih prihvati bez prigovora — i pokaže stanje nula.",
        "Sredstva su vjerojatno i dalje na mreži. Riječi su možda potpuno točne. Ali oporavak u tom trenutku više nije obnova, nego forenzika: je li bio BIP44, BIP49, BIP84 ili BIP86? Koji broj računa? Koliki je gap limit? Koji je stari softver koristio nestandardni put izvođenja? Je li postojala skrivena BIP39 passphrase u kojoj je jedno slovo bilo veliko? Kad sam učitao klijentovu kopiju iz Bitcoin Corea, nisam morao pogađati ništa od toga. Gledao sam točno onaj novčanik koji je koristio, uključujući deskriptore i njegove oznake adresa (labels) koje 24 riječi nikada ne pamte.",
        "Druga posljedica još je opasnija. Kad cijela industrija nauči milijune ljudi da se spašavanje novca svodi na upisivanje dvanaest ili dvadeset četiri riječi u zamjensku aplikaciju, napadačima ste poklonili univerzalni phishing API. Marka uređaja i povod se mijenjaju — curenje baze, hitna nadogradnja firmwarea, lažna podrška, krivotvorena aplikacija — ali završna naredba uvijek je ista: upišite svoje riječi.",
        "Nakon curenja podataka iz Ledgerove web-trgovine 2020. godine (više od milijun email adresa i oko 272.000 detaljnih zapisa s imenima, telefonima i poštanskim adresama), kupci su godinama bili meta ucjena, lažnih pisama i lažnih zamjenskih uređaja. A u travnju 2026. lažna Ledger aplikacija u Appleovu App Storeu bila je povezana s najmanje 9,5 milijuna USD gubitaka kod više od pedeset žrtava. Hardver nije trebalo slomiti. Dovoljno je bilo natjerati ljude da sami prenesu univerzalno prenosivu frazu u lažno sučelje.",
      ],
      calloutTitle: "Dvije vrste krađe koje se miješaju",
      callout:
        "Ni curenje podataka e-trgovine ni lažna aplikacija u trgovini aplikacijama nisu kriptografski slom BIP39 standarda. Upravo to i jest poanta: sustav može biti matematički ispravan, a operativno poguban ako tjera obične ljude da posjeduju i prepisuju goli prijenosni ključ.",
      dataCards: [
        {
          value: "103,4 bita",
          label: "entropije daje 8 neovisnih nasumičnih riječi iz KeePassXC popisa (7.772 riječi)",
        },
        {
          value: "77,5 bita",
          label: "entropije daje 6 neovisnih nasumičnih riječi za otključavanje wallet.dat datoteke",
        },
        {
          value: "272.000+",
          label: "detaljnih zapisa kupaca procurilo u Ledgerovu incidentu 2020. godine",
        },
        {
          value: "9,5 mil. USD+",
          label: "povezanih gubitaka zbog jedne lažne aplikacije u App Storeu u travnju 2026.",
        },
      ],
    },
    {
      heading: "Kako Bitcoin Core v32.1 zaista stvara ključeve i entropiju",
      body: [
        "Kada u Bitcoin Coreu v32.1 stvorite novi descriptor novčanik, iza jednog klika ne stoji jednostavan poziv jednoj funkciji niti popis riječi. Funkcija SetupOwnDescriptorScriptPubKeyMans u datoteci src/wallet/wallet.cpp pokreće stvaranje glavnog tajnog materijala kroz CKey::MakeNewKey u src/key.cpp, koji traži 32 bajta snažne kriptografske slučajnosti putem funkcije GetStrongRandBytes.",
        "U datoteci src/random.cpp vidi se filozofija obrane u dubini. Bitcoin Core ne vjeruje nijednom pojedinačnom izvoru entropije. Umjesto toga, kroz SeedStartup, SeedSlow i SeedPeriodic prikuplja i neprekidno osvježava materijal iz više neovisnih slojeva, a pri pokretanju dodatno ojačava unutarnje stanje kroz SeedStrengthen.",
        "Glavni temelj ostaje operacijski sustav putem GetOSRand (getrandom() na Linuxu, getentropy() na macOS-u). Ako taj sistemski izvor zakaže, GetStrongRandBytes ne improvizira slab ključ — program staje. Uz OS slučajnost, Core miješa hardversku slučajnost procesora (RDRAND i RDSEED kada postoje, nikada kao jedini izvor), precizno vrijeme izvođenja, događaje unutar procesa, statičke i dinamičke podatke okoline te vlastito prethodno unutarnje stanje akumulatora. Sve to prolazi kroz SHA-512 miješanje.",
        "Dobivena 32 bajta zatim prolaze provjeru raspona za eliptičku krivulju secp256k1 (rejection sampling), nakon čega Core izvodi javni ključ i testnim potpisom potvrđuje da par radi. Tek tada taj materijal postaje BIP32 glavni ključ (HMAC-SHA512 s oznakom \"Bitcoin seed\"), iz kojeg nastaju descriptor grane za primanje i ostatak (change) te keypool budućih adresa.",
      ],
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/bip39-ili-bitcoin-core-wallet-datoteka-inline.svg",
        title: "Tok entropije i nastanak ključa u Bitcoin Coreu v32.1",
        caption:
          "Pet slojeva entropije spajaju se u SHA-512 akumulatoru (random.cpp), prolaze kriptografske provjere (key.cpp) i pune descriptor novčanik (wallet.cpp) bez izlaganja golih riječi korisniku.",
        alt: "Urednički dijagram toka entropije u Bitcoin Coreu v32.1 od pet izvora slučajnosti preko SHA-512 miješanja i 32-bajtnog ključa do šifrirane backup datoteke",
      },
      calloutTitle: "Zašto Core i dalje traži čisto računalo",
      callout:
        "Vrhunski generator slučajnih brojeva ne može spasiti kompromitiran operacijski sustav. Ako zlonamjerni kod čita radnu memoriju ili snima tipkovnicu, kvaliteta SHA-512 miješanja postaje nebitna. Zato je čisti, namjenski Linux dio iste arhitekture.",
      calloutAfterItems: false,
    },
    {
      heading: "Pouka slabih seedova: kontrolni zbroj nije entropija",
      body: [
        "Kada sam u jednom popularnom desktop novčaniku (poput Sparrowa, na putanji za BIP39 softverski novčanik) testirao ručni unos riječi, mogao sam sam upisati niz riječi po vlastitom izboru — i čim je zadnja riječ pogodila valjani kontrolni zbroj, novčanik je mirno stvorio adresu i otvorio se.",
        "Ta opcija postoji zbog obnove postojećeg novčanika, ne zato da bi ljudi izmišljali fraze. Ali sučelje koje spaja ta dva svijeta poziva na pogrešku: početnik vidi polje za unos riječi i ne razlikuje oporavak starog seeda od izmišljanja lozinke. Pristran ljudski izbor ili loše bačene kockice prolaze provjeru bez ikakva upozorenja.",
        "Kontrolni zbroj (checksum) u BIP39 novčaniku — svega nekoliko bitova na kraju niza — hvata samo slučajnu pogrešku u prepisivanju. Ne mjeri kvalitetu entropije i ne prepoznaje slabi generator. Istu lekciju potvrdio je i incident s Coldcard firmwareom iz 2026. godine, kada je Coinkite otkrio da je pogođena verzija stvarala seedove kroz slabiji deterministički put nego što je bilo predviđeno, uz stvarne krađe na mreži: sigurni element savršeno štiti i slab ključ, a naknadna nadogradnja firmwarea popravlja samo buduće novčanike, ne već stvorene.",
        "Zato je velika prednost Bitcoin Corea to što prilikom stvaranja novčanika uopće ne dopušta korisniku da upisuje vlastite riječi ni da ručno glumi generator entropije. Čovjek ne smije biti izvor kriptografske slučajnosti za korijen svoje štednje.",
      ],
    },
    {
      heading: "Što čuvaju strojevi, a što ljudi — podjela odgovornosti",
      body: [
        "Kada maknemo mit o 24 riječi, odgovor na pitanje što čuvam dijeli se na dva potpuno različita dijela koji bez međusobnog spajanja ne mogu potrošiti ni satoshi.",
        "Prvi dio je strojni artefakt: sigurnosna kopija wallet.dat izrađena službenom funkcijom backupwallet ili naredbom iz sučelja, nikada nasumičnim kopiranjem baze dok program radi. U njoj su šifrirani ključevi, BIP32 korijen, output deskriptori za sve vrste skripti, povijest transakcija i vaše oznake. Treba biti potpuno pošten oko granica: ugrađeno šifriranje Bitcoin Corea (encryptwallet) zaključava privatni ključni materijal, dok javni ključevi, adrese i oznake u datoteci ostaju vidljivi. Za potpunu povjerljivost cijele datoteke na vanjskom mediju oko nje se dodaje vanjski šifrirani omotač, poput simetričnog AES-256 GPG-a.",
        "Drugi dio je ljudska pristupna ovlast: snažna, računalno generirana lozinka dobivena u KeePassXC-u na provjerenom računalu. Šest neovisnih riječi iz ugrađenog popisa (eff_large.wordlist u KeePassXC-u 2.7.12 sadrži 7.772 jedinstvena zapisa) daje oko 77,5 bita entropije; osam riječi daje oko 103,4 bita. Bez odgovarajuće wallet.dat datoteke, osam riječi ne otključava ništa.",
        "Pogledajte i ulogu prikrivanja, poput .jpeg nastavka mog klijenta. Promjena imena datoteke nije šifriranje i nikada je ne smijemo tako zvati. Ali to što prikrivanje nije kriptografska granica ne znači da ima nultu vrijednost: binarna datoteka među običnim arhivima ne poziva provalnika na akciju kao čelična pločica s 24 riječi.",
      ],
      cards: [
        {
          title: "Posjed: šifrirana wallet.dat kopija",
          text: "Čuva potpuni kontekst novčanika, deskriptore i oznake. Može se umnožiti na USB memorije, SSD diskove, arhivske optičke medije ili GPG-om zaštićene udaljene arhive bez širenja gole tajne.",
        },
        {
          title: "Znanje: neovisna KeePassXC lozinka",
          text: "Šest do osam nasumičnih riječi čuva se strogo odvojeno od backup datoteka i u pisanoj rezervi za nasljednike. Sama lozinka ne sadrži nijedan ključ.",
        },
        {
          title: "Zašto se pogreška odmah vidi",
          text: "Ako pogriješite pri upisu Coreove lozinke, novčanik odbija otključavanje i javlja grešku. Ne vodi vas tiho u drugi, prazan novčanik kao BIP39 passphrase.",
        },
        {
          title: "Pravila održavanja kopije",
          text: "Kod modernih descriptor novčanika kopiju ne morate raditi nakon svake uplate, ali je obavezno obnovite odmah nakon encryptwallet, promjene lozinke ili uvoza novih deskriptora.",
        },
      ],
    },
    {
      heading: "Pošteni protuargumenti — i zašto preporuka i dalje stoji",
      body: [
        "Najjači prigovor modelu s wallet.dat datotekom zvuči vrlo razumno: papir i čelik traju desetljećima bez elektronike, dok se digitalna datoteka može oštetiti, USB može otkazati, a softver zastarjeti. Ako se wallet.dat izgubi ili ošteti, vaša osmorična lozinka postaje beskorisna i novac je izgubljen zauvijek.",
        "Taj prigovor je točan i ne treba ga uljepšavati. Gubitak svih kopija wallet.dat datoteke znači trajni gubitak pristupa, baš kao i gubitak svih kopija BIP39 papira. Razlika je u cijeni umnožavanja.",
        "Kod nezaštićenog BIP39 papira svaka dodatna kopija umnožava izloženost krađi: tri pločice znače tri lokacije na kojima jedna fotografija mobitelom završava priču. Kod šifrirane wallet.dat kopije možete imati tri, pet ili sedam neovisnih primjeraka na različitim medijima i lokacijama jer nijedan sam ne omogućuje trošenje. Drugi dio odgovora je disciplina: kopije se čitaju i provjeravaju u redovitoj godišnjoj vježbi obnove.",
        "Drugi čest prigovor kaže da se na kraju lanca oba sustava izjednačavaju: ako napadač dobije vašu wallet.dat datoteku i vašu lozinku, uzima bitcoin — baš kao kad dobije vaše 24 riječi i vašu BIP39 passphrase. Na kraju lanca to jest isto. Ali sigurnosna arhitektura nije samo zadnja točka sloma. Ona je broj putova koji do tog sloma vode, ponašanje sustava kod ljudske pogreške, prepoznatljivost artefakta i činjenica da pri obnovi ne morate igrati detektiva s putovima izvođenja.",
      ],
      calloutTitle: "Za ozbiljnu štednju preporuka je jasna",
      callout:
        "Za dugoročnu Bitcoin štednju ne preporučujem držanje golog korijenskog ključa u obliku 12 ili 24 riječi kao primarnog modela. Preporučujem Bitcoin Core na čistom namjenskom Linuxu, šifriranu backup datoteku u više provjerenih primjeraka, odvojenu snažnu lozinku i dokazanu obnovu. BIP39 s odvojenom jakom lozinkom i dokumentiranim deskriptorima može biti robusno izveden u rukama stručnjaka, ali to ne mijenja činjenicu da je Coreova podjela čišća za većinu ozbiljnih štediša.",
    },
    {
      heading: "Ovisnosti oporavka na 20, 40 i 80 godina",
      body: [
        "Prava provjera svake odluke o pohrani nije kako izgleda na dan postavljanja, nego što mora postojati za dvadeset, četrdeset ili osamdeset godina kada vi možda više nećete biti za stolom da objasnite detalje.",
        "Ako računate na BIP39, vaši nasljednici ne nasljeđuju samo riječi. Nasljeđuju i potrebu da znaju jeste li koristili dodatnu passphrase, koji je tip skripte bio aktivan, je li postojao multisig prag i iz kojih je xpub zapisa sastavljena javna politika.",
        "Kod Bitcoin Core modela dugoročne ovisnosti su konkretne: čitljiva datoteka novčanika u više primjeraka, dostupna odvojena lozinka (i eventualna GPG lozinka), otvoreni dokumentirani formati koje podržava Bitcoin Core te pisani plan oporavka bez tajni. Redovito testirana obnova — podizanje sustava na drugom uređaju, učitavanje kopije i potpisivanje testne transakcije — vrjednija je od bilo kakvog egzotičnog komada metala jer svake godine potvrđuje da cijeli lanac i dalje radi.",
      ],
      orderedItems: [
        "Koristite otvorene, široko dokumentirane formate: Bitcoin Core wallet.dat u descriptor modelu i standardni AES-256 GPG omotač za vanjsku zaštitu.",
        "Držite najmanje dvije do tri provjerene kopije datoteke na različitim medijima i u odvojenim domenama kvara (primarni sef i odvojena obiteljska lokacija).",
        "Lozinku za otključavanje novčanika i eventualnu vanjsku GPG lozinku čuvajte fizički odvojeno od backup datoteka, uz jasan trag za oporavak.",
        "Napišite uputu oporavka bez ijedne tajne: koje datoteke postoje, kojim se redom spajaju i na kojem offline sustavu se obnavljaju.",
        "Jednom godišnje obnovite novčanik iz jedne od kopija na čistom testnom okruženju i potvrdite da su mediji čitljivi i postupak razumljiv.",
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Tehničke tvrdnje o stvaranju ključeva, prikupljanju entropije, descriptor novčanicima i sigurnosnim kopijama u ovom vodiču provjerene su izravno prema službenoj dokumentaciji i izvornom kodu Bitcoin Corea v32.1.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "createwallet — stvaranje descriptor i watch-only novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/createwallet/",
        },
        {
          label: "backupwallet — službena izrada sigurnosne kopije novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/backupwallet/",
        },
        {
          label: "restorewallet — obnova novčanika iz sigurnosne kopije",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/restorewallet/",
        },
        {
          label: "encryptwallet — šifriranje privatnog ključnog materijala",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/encryptwallet/",
        },
        {
          label: "Managing Wallets — pravila šifriranja i sigurnosnih kopija",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "Descriptors — dokumentacija descriptor novčanika",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/descriptors.md",
        },
        {
          label: "src/wallet/wallet.cpp — SetupOwnDescriptorScriptPubKeyMans",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/wallet.cpp",
        },
        {
          label: "src/key.cpp — CKey::MakeNewKey i GetStrongRandBytes",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/key.cpp",
        },
        {
          label: "src/random.cpp — GetOSRand, SeedStartup, SeedSlow i SeedStrengthen",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/random.cpp",
        },
      ],
    },
  ],
  checklist: {
    title: "Provjera prije nastavka",
    intro:
      "Prije nego što u sljedećem koraku prijeđemo na ulogu vlastitog Bitcoin Core čvora, provjerite držite li čvrsto ovih pet razlika:",
    items: [
      "Razlikujete BIP32 determinističko izvođenje ključeva od BIP39 prikaza tajne u obliku riječi.",
      "Razumijete zašto 24 riječi ne čuvaju oznake, strukturu računa ni politiku složenijeg novčanika.",
      "Znate zašto valjan BIP39 kontrolni zbroj potvrđuje samo točnost prepisivanja, a ne kvalitetu entropije.",
      "Jasno odvajate posjed šifrirane backup datoteke od znanja neovisne lozinke koja otključava ključeve.",
      "Prihvaćate da sigurnosna kopija nije dokazana dok je niste stvarno obnovili i potpisali testnu transakciju.",
    ],
  },
  faq: [
    {
      question: "Zar Bitcoin Core zaista ne daje 12 ili 24 riječi kada stvorim novi novčanik?",
      answer:
        "Ne. Moderni Bitcoin Core stvara 32 bajta snažne kriptografske entropije unutar sustava, iz toga izvodi BIP32 korijenski ključ i descriptor grane te sprema cijelo stanje u bazu novčanika. Sigurnosna kopija je datoteka izrađena funkcijom backupwallet, a ne popis riječi na papiru.",
    },
    {
      question: "Što ako se datoteka wallet.dat ošteti na USB sticku ili računalo izgori?",
      answer:
        "Zato nikada ne držite jednu kopiju. Budući da su privatni ključevi unutar kopije šifrirani snažnom neovisnom lozinkom (a po želji dodatno zaštićeni vanjskim GPG slojem), možete i trebate čuvati više provjerenih kopija na odvojenim medijima i lokacijama — bez straha da svaka kopija predstavlja goli ključ na vidjelu.",
    },
    {
      question: "Što je s javnim podacima unutar šifrirane wallet.dat datoteke?",
      answer:
        "Važno je znati granicu: encryptwallet u Bitcoin Coreu šifrira privatni ključni materijal, dok javni ključevi, adrese, povijest transakcija i vaše oznake ostaju čitljivi unutar datoteke. Ako kopiju pohranjujete na mjesto gdje ne želite izložiti ni povijest transakcija, dodajte vanjski sloj šifriranja poput simetričnog AES-256 GPG-a.",
    },
    {
      question: "Mogu li jednostavno uvesti svoj stari BIP39 seed u Bitcoin Core?",
      answer:
        "Ne na način na koji većina ljudi očekuje — i u pravilu to ne biste trebali ni pokušavati. Ako prelazite s hardverskog novčanika i BIP39 riječi na Bitcoin Core, čist i siguran put je stvoriti novu entropiju iz nule na provjerenom offline sustavu, dokazati obnovu praznog novčanika i zatim poslati sredstva u novi novčanik.",
    },
    {
      question: "Zašto je loše da korisnik sam bira riječi ili baca kockice pri stvaranju novčanika?",
      answer:
        "Ljudi su izuzetno loši u stvaranju prave slučajnosti, a ručni postupci s kockicama lako unose pristranost ili pogrešku u pretvorbi. Valjan BIP39 kontrolni zbroj pritom neće upozoriti da je ulazna entropija bila slaba. Bitcoin Core zato taj posao zadržava u provjerenom kriptografskom generatoru koji staje ako operacijski sustav ne može dati snažnu slučajnost.",
    },
  ],
  disclaimer:
    "Ovaj tekst je edukativni vodič o arhitekturi Bitcoin skrbništva i ne predstavlja individualni pravni ni investicijski savjet. Prije bilo kakvog prijenosa stvarnih sredstava svaki postupak provjerite na testnoj mreži i potvrdite ga na vlastitoj opremi.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle: "Želite provjeriti drži li vaš plan oporavka vodu?",
  finalCtaPrompt:
    "U kratkom uvodnom razgovoru možemo proći kroz vašu trenutnu podjelu sigurnosnih kopija, lozinki i koraka obnove — prije nego što u sustav prebacite ozbiljan iznos. Nikada ne šaljete niti pokazujete datoteke novčanika, lozinke, početne riječi ni iznose.",
  finalCtaNote:
    "Savjetovanje ne prima, ne pohranjuje i ne rekonstruira vaše tajne niti ikada preuzima kontrolu nad vašim bitcoinom.",
}
