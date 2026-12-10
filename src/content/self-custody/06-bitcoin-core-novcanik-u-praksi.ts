import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const corePracticeSafetyNote =
  "Ovaj vodič namijenjen je isključivo vježbi na testnoj mreži Signet ili praznom vježbenom novčaniku bez stvarnog bitcoina. Naredbe i korake nemojte izvoditi nad novčanikom sa stvarnom ušteđevinom niti na svakodnevnom računalu koje je spojeno na internet za pregled weba i e-poštu. Savjetovanje nikada ne traži privatni ključ, wallet backup datoteku, wallet passphrase ni pristup vašim uređajima."

export const bitcoinCoreNovcanikUPraksiGuide: Guide = {
  slug: "bitcoin-core-novcanik-u-praksi",
  title:
    "Bitcoin Core novčanik u praksi: šifriranje, snaga lozinke i kontrola transakcija",
  eyebrow: "FAZA II · DIO 06 · JEDAN NOVČANIK",
  seoTitle:
    "Bitcoin Core novčanik u praksi: šifriranje, snaga lozinke i kontrola transakcija",
  ogTitle:
    "Bitcoin Core novčanik u praksi: šifriranje, snaga lozinke i kontrola transakcija",
  ogDescription:
    "Cijeli životni ciklus vježbenog novčanika u Bitcoin Coreu v32.1 na Signetu: otvaranje naspram otključavanja, KeePassXC lozinka od 8 riječi, ekonomija brute-force napada, Coin Control i konzola.",
  metaDescription:
    "Praktični rad u Bitcoin Core v32.1 novčaniku na Signetu: izrada i šifriranje descriptor novčanika, KeePassXC EFF lozinka (6 vs. 8 riječi), lokalne oznake, Coin Control, change izlazi i konzola.",
  excerpt:
    "Kad prvi put šifrirate novčanik u Bitcoin Coreu, a program ga ipak otvori bez traženja lozinke, lako pomislite da nešto ne radi. Ne radi se o grešci, nego o jednoj od najvažnijih sigurnosnih granica u cijelom sustavu.",
  category: "Sigurnost i obitelj",
  difficulty: "Srednje",
  freshness: "stabilno",
  theme: "security",
  safetyNote: corePracticeSafetyNote,
  securityReviewDate: "08.12.2026.",
  order: 116,
  readingMinutes: 16,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  series: {
    id: "bitcoin-core-self-custody",
    phase: 2,
    phaseTitle: "Faza II · Jedan novčanik i dokazani backup",
    part: 6,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "debian-linux-i-verifikacija-bitcoin-core",
    nextSlug: "bitcoin-core-backup-gpg-i-oporavak",
  },
  practicalQuestion:
    "Ako netko dobije pristup vašem otvorenom Bitcoin Core novčaniku ili samoj wallet datoteci, što točno može vidjeti — a što mu je bez lozinke potpuno nedostupno?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "vlastiti-bitcoin-core-node-provjera",
    "debian-linux-i-verifikacija-bitcoin-core",
    "bitcoin-core-backup-gpg-i-oporavak",
  ],
  cover: {
    webpSrc: "/images/self-custody/bitcoin-core-novcanik-u-praksi-cover.webp",
    src: "/images/self-custody/bitcoin-core-novcanik-u-praksi-cover.jpg",
    alt: "Masivna mjedena brava s kombinacijom pokraj otvorene prazne krem bilježnice i isklesane zdjele od vapnenca s odvojenim tamnim riječnim oblucima na toplom kamenom stolu u mediteranskom svjetlu",
    position: "50% 50%",
    caption:
      "Snaga šifre i kontrola svakog pojedinog izlaza (UTXO) određuju tko može trošiti i što ostaje odvojeno od ostatka povijesti.",
    artPrompt:
      "A heavy brass combination lock beside an open blank cream ledger and a carved limestone bowl holding separated dark river pebbles on a warm Mediterranean stone desk in coastal light, representing passphrase strength and UTXO coin control. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "matrix",
    title: "Četiri stupa rada u jednom Bitcoin Core novčaniku",
    caption:
      "Svaki korak u praksi odvaja ono što smije biti javno vidljivo na vašem stolu od onoga što zahtijeva otključavanje ključeva.",
    cells: [
      {
        badge: "01 · Izrada",
        title: "Descriptor novčanik + Encrypt Wallet",
        metric: "Neutralno ime",
        description:
          "Privatni ključevi nastaju šifrirani od prve sekunde. Neutralni lokalni naziv ne otkriva svrhu datoteke na disku.",
        tone: "default",
      },
      {
        badge: "02 · Entropija",
        title: "8 nasumičnih KeePassXC riječi",
        metric: "103,39 bita",
        description:
          "60.403.984× veći prostor pretrage od 6 riječi. Nikakve vlastite rečenice, citati ni reciklirane lozinke.",
        tone: "accent",
      },
      {
        badge: "03 · Signet i UTXO",
        title: "Coin Control i provjera povrata",
        metric: "1 izlaz = 1 kovanica",
        description:
          "Lokalna oznaka ne ide na blockchain. Pri svakom slanju ručno birate izlaze, provjeravate naknadu i change adresu.",
        tone: "default",
      },
      {
        badge: "04 · Higijena",
        title: "Zaključavanje i novi backup",
        metric: "Odmah nakon promjene",
        description:
          "Otvaranje ne otključava trošenje. Svaka promjena passphrasea traži trenutačni novi backupwallet i novi GPG omotač.",
        tone: "caution",
      },
    ],
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Otvaranje novčanika u Bitcoin Coreu v32.1 ne traži lozinku jer čita javne deskriptore, stanje i adrese; lozinka je potrebna tek kada otključavate privatne ključeve za potpisivanje transakcije ili promjenu postavki.",
      "Coreova ugrađena lozinka štiti privatne ključeve od neovlaštenog trošenja, ali ne skriva adrese, povijest i saldo unutar same datoteke — za tu privatnost u sljedećem dijelu dodajemo vanjski sloj GPG enkripcije.",
      "Za lozinku koristite KeePassXC generator s EFF listom (7.772 jedinstvene riječi u verziji 2.7.10) i podignite zadani klizač sa 6 na najmanje 8 nasumičnih riječi (103,39 bita entropije, 60.403.984× više posla za napadača nego 6 riječi).",
      "Na testnoj mreži Signet uvježbajte lokalne oznake (koje se ne zapisuju na blockchain), Coin Control, ručnu provjeru primatelja, naknade i adrese povrata (change), te rad u Core konzoli (getwalletinfo, getbalances, listdescriptors).",
      "Nakon svake promjene passphrasea (walletpassphrasechange) ili početnog šifriranja odmah izradite potpuno novu backup datoteku jer stari backup ostaje vezan uz staro stanje.",
    ],
  },
  intro: [
    "Gotovo svaki čovjek koji prvi put prijeđe s potrošačkog novčanika ili prateće aplikacije hardverskog uređaja na Bitcoin Core doživi isti trenutak zbunjenosti. Izradi novčanik, označi opciju za šifriranje, dvaput upiše dugu lozinku i potvrdi. Sljedeći dan pokrene program, klikne na otvaranje novčanika — i novčanik se otvori odmah. Bez ijednog pitanja za lozinku. Na ekranu stoje adrese, transakcije i saldo.",
    "Prva reakcija gotovo uvijek bude blaga panika: pa jesam li ja to uopće šifrirao? Zašto me ne pita za lozinku ako sam jučer upisao osam riječi? Je li zaštita uopće uključena?",
    "Jest. Taj trenutak nije bug u Bitcoin Coreu, nego prva konkretna lekcija o tome kako ozbiljan novčanik razdvaja gledanje od trošenja. Dok to ne osjetite pod prstima na bezvrijednom Signet novčaniku — zajedno s izradom lozinke, ekonomijom njezina probijanja i kontrolom pojedinih UTXO-a — sučelje će vam uvijek djelovati strano. Kad jednom shvatite logiku iza tih tipki, više je nikada nećete htjeti zamijeniti šarenim automatizmom.",
  ],
  sections: [
    {
      heading:
        "Izrada vježbenog novčanika u Bitcoin Coreu v32.1: čisti početak na Signetu",
      body: [
        "U petom dijelu pripremili smo računalo s čistim Debian Linuxom i kriptografski provjerili instalaciju Bitcoin Corea v32.1. Sada otvaramo program prvi put s jednim jasnim pravilom: prije nego što ikada pomislite na stvarni bitcoin, cijeli životni ciklus novčanika prolazimo na testnoj mreži Signet s bezvrijednim testnim kovanicama.",
        "Provjera mreže nije sitnica koju radite usput. Kada pokrenete Bitcoin Core u Signet načinu rada (zastavica -signet u naredbi ili opcija signet=1 u konfiguraciji), u sučelju jasno stoji oznaka Signet, a nove adrese za primanje počinju prefiksom tb1 umjesto mainnet prefiksa bc1. Ta vizualna razlika mora postati refleks: nikada ne pretpostavljajte na kojoj ste mreži prije nego što to pročitate vlastitim očima.",
        "Kada u gornjem izborniku odaberete File → Create Wallet, Bitcoin Core v32.1 otvara prozor za izradu novog descriptor novčanika. U modernom Coreu descriptor novčanik je zadani i jedini preporučeni format: umjesto stare hrpe nepovezanih ključeva, novčanik čuva jasne, provjerljive output descriptore koji točno opisuju kako se izvode adrese za primanje i adrese za povrat ostatka.",
        "Kod imena novčanika držite se istog pravila skromnosti kao i kod budućih backup datoteka. Dajte mu neutralno lokalno ime poput VjezbeniNovcanik ili SignetTest01. Nemojte ga nazivati MojaZivotnaUstedjevina, GlavniTrezor ili ObiteljskiBTC. Lokalne nazive vidi svatko tko ikada baci pogled na mapu na disku ili na zaslon dok program radi.",
        "Unutar istog prozora uključite kvačicu na Encrypt Wallet. Sve tri ostale opcije za ovaj vježbeni potpisujući novčanik moraju ostati isključene: Disable Private Keys (to koristimo tek u Fazi III za watch-only koordinator), Make Blank Wallet i External signer. Time govorite Coreu: ovaj novčanik sam stvara i čuva vlastite privatne ključeve, i to šifrirane od prvog trenutka.",
      ],
      codeBlocks: [
        {
          title: "Pokretanje vježbenog okruženja na Signetu i provjera statusa (Debian terminal)",
          language: "bash",
          code: `# 1. Pokretanje Bitcoin Corea na Signetu s uključenim RPC poslužiteljem za bitcoin-cli:
bitcoin-qt -signet -server &

# 2. Izrada šifriranog descriptor novčanika (zamijenite placeholder svojom lozinkom od 8+ riječi):
bitcoin-cli -signet createwallet "VjezbeniNovcanik" false false "ZAMIJENI-LOZINKOM-OD-8-RIJECI" false true true

# 3. Provjera statusa mreže i novčanika (chain: "signet", descriptors: true, unlocked_until: 0):
bitcoin-cli -signet getblockchaininfo
bitcoin-cli -signet -rpcwallet="VjezbeniNovcanik" getwalletinfo`,
          warning:
            "Isključivo za prazni vježbeni novčanik na mreži Signet bez stvarnih tajni i bez stvarnog bitcoina. Prazan string \"\" na mjestu četvrtog argumenta (passphrase) stvorio bi nešifriran novčanik — zato ondje obavezno ide jaka lozinka. U praksi je najpreglednije i najsigurnije novčanik izraditi kroz GUI dijalog File -> Create Wallet s uključenim Encrypt Wallet (ili putem bitcoin-cli -signet -stdin), kako lozinka ne bi ostala zapisana u povijesti terminala (~/.bash_history).",
        },
      ],
      calloutTitle: "Zašto odmah uključujemo Encrypt Wallet",
      callout:
        "Ako najprije izradite nešifriran novčanik pa ga naknadno šifrirate putem encryptwallet, u međuvremenu su nešifrirani ključevi već postojali na disku i u radnoj memoriji, a Core nakon naknadnog šifriranja rotira ključni fond i zahtijeva novu sigurnosnu kopiju. Uključivanje šifriranja pri samom stvaranju čuva čistoću od prvog bajta.",
    },
    {
      heading: "Otvaranje novčanika nije otključavanje za trošenje",
      body: [
        "Sada se vratimo na onu zbunjujuću situaciju s početka. Zašto Bitcoin Core nakon ponovnog pokretanja otvori vaš šifrirani VjezbeniNovcanik bez traženja lozinke?",
        "Zato što Bitcoin Core strogo razdvaja dva stanja koja potrošački novčanici spajaju u jedno: učitavanje novčanika (Open / loadwallet) i otključavanje privatnih ključeva (Unlock / walletpassphrase). Kada se novčanik otvori, Core učitava javne deskriptore, popis adresa, zabilježene transakcije i UTXO skup. Bez ijedne lozinke možete vidjeti točan saldo, provjeriti potvrde, pratiti priljeve i čak stvoriti novu adresu za primanje. Jer za primanje bitcoina i čitanje javnog lanca ne trebate privatni ključ.",
        "Privatni ključ potreban je tek u trenutku kada želite nešto odobriti: potpisati transakciju, potpisati poruku ili promijeniti samu lozinku novčanika. Tek tada Core traži vašu lozinku kako bi nakratko u radnoj memoriji dešifrirao privatni ključni materijal, izvršio potpis i odmah ga ponovno zaključao.",
        "Ali ovdje postoji i druga strana medalje koju previše vodiča prešućuje. Upravo zato što se šifrirani novčanik otvara bez lozinke, svatko tko dođe do vaše sirove backup datoteke (wallet.dat) i učita je u svoj Bitcoin Core moći će vidjeti sve vaše adrese, cijelu povijest transakcija i ukupan saldo. Neće moći potrošiti niti jedan satoshi bez vaše lozinke — ali znat će točno koliko imate i koje su adrese vaše.",
        "To nije propust, nego svjestan dizajn Bitcoin Corea. Coreova lozinka čuva pravo na potpisivanje. Za skrivanje same činjenice da je datoteka Bitcoin novčanik i za zaštitu privatnosti salda na backup mediju u sedmom dijelu dodajemo vanjski sloj simetrične GPG enkripcije. Jedan alat rješava autorizaciju trošenja; drugi rješava tajnost cijele datoteke.",
      ],
      table: {
        columns: [
          "Stanje novčanika",
          "Što korisnik ili napadač može napraviti",
          "Je li potreban passphrase?",
        ],
        rows: [
          [
            "Otvoren i zaključan (zadano stanje u Coreu)",
            "Vidjeti adrese, povijest, UTXO-e, saldo i generirati nove adrese za primanje",
            "Ne — privatni ključevi ostaju šifrirani",
          ],
          [
            "Otključan u memoriji (walletpassphrase)",
            "Potpisati transakciju, potpisati poruku ili promijeniti lozinku novčanika",
            "Da — Core traži lozinku za dešifriranje ključeva",
          ],
          [
            "Sirova backup datoteka bez GPG omotača",
            "Bilo tko s datotekom može je učitati i vidjeti saldo, ali ne može trošiti",
            "Ne za čitanje povijesti; Da za potpisivanje",
          ],
          [
            "Backup omotan GPG slojem (dio 07)",
            "Bez GPG lozinke vidi se samo šum bez ikakve oznake da se radi o Bitcoinu",
            "Da — najprije GPG lozinka, tek zatim Core lozinka",
          ],
        ],
      },
    },
    {
      heading:
        "KeePassXC i ekonomija brute-force napada: zašto šest riječi nije isto što i osam",
      body: [
        "Ako je Coreova lozinka jedina brana između ukradene sirove datoteke i vaših ključeva, njezina snaga ne smije počivati na vašoj mašti. Ljudski mozak je očajan generator slučajnosti. Čak i kada mislite da ste izmislili briljantnu, neobičnu rečenicu s velikim slovima i godinom rođenja vaše bake naopako, napadačev softver ne pogađa nasumično slovo po slovo — pogađa prema jezičnim obrascima, rječnicima, citatima i ljudskim navikama.",
        "Zato u Bitcoin Core Standardu lozinku ne izmišljate sami. Otvarate KeePassXC (ne morate čak ni stvarati bazu lozinki ako ga koristite samo kao generator na vježbenom sustavu), idete na Tools → Password Generator → Passphrase i birate ugrađenu veliku EFF listu riječi. Postavite mala slova, razmak kao jedini razdjelnik i pustite generatoru da odradi posao. Zadržite točan redoslijed koji dobijete, uključujući i eventualno ponavljanje iste riječi — izbacivanje ponovljenih riječi zapravo smanjuje entropiju.",
        "Obratite pažnju na jedan važan detalj: KeePassXC u zadanom prikazu često nudi 6 riječi. Sam dijalog Bitcoin Corea pri šifriranju preporučuje najmanje 8 riječi. Prije nego što stisnete gumb za generiranje, pomaknite broj riječi sa 6 na najmanje 8.",
        "Što u stvarnom novcu i vremenu znači razlika između šest i osam nasumičnih riječi? Pogledajmo konkretan model koji koristimo i na btcpavao.com: ugrađena lista u KeePassXC 2.7.10 sadrži točno 7.772 jedinstvene riječi (izvorna EFF velika lista ima 7.776 riječi). Prema javno objavljenom Hashcat 7.0.0 benchmarku za Bitcoin Core wallet.dat (mode 11300, pri 200.459 iteracija), jedna moderna grafička kartica Nvidia RTX 4090 postiže približno 32.880 pokušaja u sekundi, uz cijenu najma oko 0,89 USD po GPU-satu.",
        "Sa 6 nasumičnih riječi imate 77,54 bita entropije (7.772⁶ mogućih kombinacija). Da bi prosječno pregledao polovicu tog prostora, jedan RTX 4090 GPU trebao bi oko 106 milijardi godina, što uz navedenu cijenu najma odgovara prosječnom trošku od oko 829 bilijuna dolara (8,29 × 10¹⁴ USD). Već to zvuči nezamislivo. Ali dodavanjem samo još dvije nasumične riječi — na 8 riječi prema Coreovoj preporuci — entropija skače na 103,39 bita (+25,85 bita). Svaka dodatna riječ množi prostor pretrage sa 7.772, pa 8 riječi zahtijeva točno 60.403.984 puta više posla nego 6 riječi. Prosječno vrijeme na jednom GPU-u raste na oko 6,41 × 10¹⁸ godina, a teorijski trošak najma na oko 5 × 10²² dolara (50 trilijardi dolara).",
      ],
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/bitcoin-core-novcanik-u-praksi-inline.svg",
        title:
          "Ekonomija brute-force napada: 6 nasumičnih riječi vs. 8 nasumičnih riječi",
        caption:
          "Modelirano za wallet.dat (Hashcat 7.0.0 mode 11300 na RTX 4090 pri ~32.880 pokušaja/s i ~$0,89/GPU-sat) uz KeePassXC 2.7.10 EFF listu (7.772 riječi). Dodavanje dvije nasumične riječi uvećava prostor pretrage više od 60 milijuna puta.",
        alt: "Urednički dijagram usporedbe snage lozinke od 6 i 8 nasumičnih riječi iz KeePassXC EFF liste uz proračun vremena, troška najma RTX 4090 GPU-a i granice modela",
      },
      dataCards: [
        {
          value: "7.772 riječi",
          label:
            "ugrađena EFF lista u KeePassXC 2.7.10 (izvorna EFF lista ima 7.776)",
        },
        {
          value: "103,39 bita",
          label:
            "entropija 8 nasumičnih riječi — minimalna Coreova preporuka pri šifriranju",
        },
        {
          value: "60.403.984×",
          label:
            "veći prostor pretrage s 8 riječi u odnosu na 6 riječi (+25,85 bita)",
        },
      ],
      calloutTitle: "Gdje ova matematika prestaje vrijediti",
      callout:
        "Goleme brojke vrijede isključivo pod strogim pretpostavkama: da su riječi doista generirane neovisno i nasumično, da nijedna nije procurila i da se napad provodi pogađanjem wallet.dat datoteke. Budući hardver za 10, 20 ili 30 godina bit će brži i jeftiniji — zato i uzimamo rezervu od najmanje 8 riječi. Ako dio riječi procuri putem snimke zaslona ili međuspremnika (clipboard), prostor pretrage se ruši. A ako računalo nosi malware, napadač uopće ne pogađa: pročitat će vašu lozinku izravno s tipkovnice ili iz memorije čim otključate novčanik. Zato ozbiljna štednja ne živi na svakodnevnom računalu.",
    },
    {
      heading:
        "Signet praksa: adresa za primanje, lokalna oznaka i prva transakcija sebi",
      body: [
        "Jednom kada imate šifriran VjezbeniNovcanik s lozinkom od osam nasumičnih riječi spremljenom na odvojeni papir (nikada u istu mapu i nikada trajno u međuspremniku), vrijeme je da novčanik prođe prvi stvarni promet na mreži Signet.",
        "Otvorite karticu Receive (Primanje). U polje za oznaku (Label) upišite jasan opis koji vama znači kontekst, primjerice Vjezba Signet 01 ili Testni priljev faucet. Zatim kliknite Create new receiving address. Bitcoin Core ispisuje novu Signet adresu koja počinje s tb1q... ili tb1p... te prikazuje QR kod. Tu adresu i točnu oznaku zapišite sa strane — trebat će vam za provjeru oporavka u sljedećem koraku.",
        "Ovdje je važno razumjeti jednu stvar koju mnogi početnici pogrešno pretpostave zbog straha za privatnost: lokalna oznaka koju upišete u Bitcoin Core nikada se ne zapisuje na Bitcoin blockchain. Mreža vidi samo javnu adresu i iznos. Tekst Vjezba Signet 01 živi isključivo u vašoj lokalnoj bazi novčanika kako biste za tri godine znali od koga je ili zašto koji izlaz stigao. Zato je toliko važno čuvati i novije sigurnosne kopije ili izvoz oznaka ako ih redovito upisujete.",
        "Zatražite malu količinu bezvrijednih Signet novčića s javnog Signet fauceata na tu novu adresu. Pričekajte da transakcija stigne u mempool, a zatim dobije prvu potvrdu u bloku. U kartici Transactions vidjet ćete priljev, a vaš će saldo pokazati stvarni UTXO na kojem sada možete vježbati trošenje.",
        "Sada napravite ono što svaki vlasnik novčanika mora uvježbati prije nego što ikada pošalje novac drugoj osobi: pošaljite malu transakciju samome sebi. Otvorite ponovno karticu Receive, stvorite drugu, potpuno novu adresu za primanje s oznakom Povratni test 01, kopirajte je i prijeđite na karticu Send. Time vježbate cijeli ciklus slanja bez rizika da ćete izgubiti novčiće na nepoznatu adresu — a Core će vas upravo tada prvi put pitati za onu lozinku od osam riječi.",
      ],
      items: [
        "Provjerite je li u sučelju aktivna mreža Signet i počinje li adresa prefiksom tb1.",
        "Upisana oznaka (Label) ostaje isključivo u vašem lokalnom novčaniku i nije vidljiva na blockchainu.",
        "Primanje i generiranje novih adresa radi dok je novčanik zaključan; tek slanje traži otključavanje lozinkom.",
        "Slanje testne transakcije na drugu vlastitu adresu uvježbava otključavanje, izbor naknade i potvrdu bez vanjskog rizika.",
      ],
    },
    {
      heading:
        "Coin Control, UTXO higijena, naknade i provjera povrata (change)",
      body: [
        "Većina novčanika za pametne telefone uči vas opasno pogrešnoj mentalnoj slici: prikazuje jedan veliki broj na vrhu ekrana i pretvara se da je Bitcoin poput tekućeg računa u banci s kojeg samo odlijevate eure.",
        "Bitcoin tako ne funkcionira. Vaš saldo u Bitcoin Coreu nije jedna jedinstvena hrpa, nego zbroj odvojenih, neovisnih komada — nepotrošenih izlaza transakcija (UTXO). Svaki put kad primite uplatu na adresu, nastaje novi UTXO. Zamislite ih kao novčanice različitih apoena u fizičkom novčaniku: jedna od 50.000 satoshija, druga od 200.000, treća od 1.000.000.",
        "Ako u postavkama Bitcoin Corea ne uključite kontrolu izlaza (Settings → Options → Wallet → Enable coin control features), program će sam birati koje će vaše UTXO-e spojiti kao ulaze u novu transakciju. Ponekad će to napraviti optimalno za naknadu, ali pritom može bez vašeg znanja spojiti UTXO koji ste kupili na burzi uz osobne podatke (KYC) s UTXO-om koji ste primili izravno za neki posao ili privatno.",
        "U analizi blockchaina vrijedi snažna pretpostavka poznata kao heuristika zajedničkog vlasništva ulaza (Common Input Ownership Heuristic): ako dva različita UTXO-a uđu u istu transakciju kao ulazi, vanjski promatrači pretpostavljaju da oba pripadaju istom vlasniku. Slijepo spajanje svih malih izlaza odjednom zato često uništava privatnost cijele vaše financijske povijesti i nepotrebno podiže veličinu transakcije u bajtovima, a time i naknadu u satoshijima.",
        "Kada uključite Coin Control, prije slanja dobivate tipku Inputs na kartici Send. Klikom na nju vidite svaki pojedini UTXO s njegovom adresom, oznakom, brojem potvrda i iznosom. Sami birate koju točno kovanicu želite potrošiti. A prije konačne potvrde i upisa lozinke za potpisivanje uvijek provjeravate četiri stvari: točnu adresu primatelja, točan iznos koji šaljete, stopu naknade u sat/vB (te ukupnu naknadu u satoshijima) i izlaz za povrat ostatka — change.",
        "Ako trošite UTXO od 1.000.000 satoshija da biste nekome poslali 300.000 satoshija uz naknadu od 2.000 satoshija, preostalih 698.000 satoshija ne ostaje na staroj adresi. Bitcoin Core ih u istom trenutku šalje na svježu, automatski generiranu internu change adresu u vašem vlastitom novčaniku. Na ekranu potvrde vidjet ćete dva izlaza — onaj prema primatelju i onaj koji se vraća vama. Naučite čitati taj pregled bez žurbe: on je ista ona disciplina koja vas u Fazi III spašava od slijepog potpisivanja na offline potpisniku.",
      ],
      cards: [
        {
          title: "1. Ulazi (UTXO)",
          text: "Birajte najmanji dovoljan broj izlaza s jasnim podrijetlom. Ne miješajte različite izvore privatnosti bez stvarne potrebe.",
        },
        {
          title: "2. Adresa i iznos primatelja",
          text: "Provjerite prve, srednje i zadnje znakove odredišne adrese te točan iznos prije nego što ikada otključate ključeve.",
        },
        {
          title: "3. Naknada (sat/vB i ukupno)",
          text: "Provjerite i stopu po virtualnom bajtu i apsolutni iznos naknade kako greška u decimali ne bi preplatila rudare.",
        },
        {
          title: "4. Povrat sebi (Change izlaz)",
          text: "Razlika nakon uplate i naknade mora ići na svježu internu adresu vašeg novčanika, nikada na nepoznato odredište.",
        },
      ],
    },
    {
      heading:
        "Zaključavanje, promjena lozinke i što GUI zapravo traži od Core konzole",
      body: [
        "Kada završite slanje na Signetu, ne ostavljajte novčanik otključanim dulje nego što je potrebno. U konzoli ili preko kratkog vremenskog ograničenja pri otključavanju ključevi se vraćaju u zaključano stanje naredbom walletlock. Navika je jednostavna: kratko otključaj, provjeri, potpiši, odmah zaključaj. I nikada ne ostavljajte lozinku u međuspremniku operacijskog sustava nakon što ste je upisali.",
        "Što ako posumnjate da je netko vidio vašu lozinku ili je iz nekog razloga želite promijeniti (Settings → Change Passphrase ili RPC naredba walletpassphrasechange)? Core to dopušta — ali odmah nakon promjene lozinke slijedi pravilo koje spašava ljude od katastrofe: morate izraditi potpuno novu sigurnosnu kopiju (File → Backup Wallet ili backupwallet) i ponovno je obložiti GPG enkripcijom.",
        "Zašto? Zato što stara backup datoteka koju ste spremili prije mjesec dana i dalje sadrži staru šifriranu verziju novčanika koja se otključava starom lozinkom. Ako promijenite lozinku, bacite zapis stare i za dvije godine pokušate obnoviti stari backup s novom lozinkom, oporavak neće proći. Svaki put kad promijenite lozinku, prvi put šifrirate novčanik ili uvozite nove deskriptore, stari backup postaje neusklađen s novim stanjem i odmah radite svježu kopiju.",
        "Na kraju, vrijedi skinuti mistiku s grafičkog sučelja. Sve one tipke u Bitcoin Coreu nisu nikakva čarolija nego grafička maska za čiste, determinističke RPC pozive. Ako u izborniku otvorite Window → Console i odaberete svoj VjezbeniNovcanik, možete izravno vidjeti što Core u tom trenutku zna o vašem novčaniku.",
        "Naredba getwalletinfo ispisuje naziv novčanika, format baze (format: \"sqlite\", descriptors: true), jesu li privatni ključevi omogućeni (private_keys_enabled: true) i polje unlocked_until koje jasno pokazuje je li novčanik trenutačno zaključan ili do kada je otključan. Za samo stanje novčanika u Bitcoin Coreu v32.1 koristite zasebnu naredbu getbalances (polje balance uklonjeno je iz getwalletinfo od verzije v30.0), koja pregledno odvaja potvrđena sredstva (trusted) od nepotvrđenih (untrusted_pending) i nezrelih izlaza (immature). Naredba listdescriptors ispisuje vaše javne output deskriptore zajedno s njihovim kontrolnim zbrojevima i rasponom indeksa — bez izlaganja privatnih ključeva, sve dok je namjerno ne pozovete s parametrom za privatne ključeve, što na online ili dijeljenom računalu nikada ne radite olako.",
      ],
      codeBlocks: [
        {
          title: "Uvid ispod haube u Core konzoli (Window -> Console na Signetu)",
          language: "text",
          code: `getwalletinfo
getbalances
listdescriptors
# Zaključavanje ključeva nakon provjere ili potpisa:
walletlock
# Nakon promjene lozinke odmah izradite svježu kopiju:
backupwallet "/putanja/do/izdvojene-mape/vjezbeni-nakon-promjene.dat"`,
          warning:
            "Samo za vježbeni Signet novčanik bez stvarnih sredstava. Naredbu listdescriptors nemojte pozivati s parametrom true na online računalu jer tada ispisuje privatne xprv ključeve.",
        },
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Sve opisane mogućnosti novčanika, naredbe konzole, ponašanje descriptor novčanika i pravila izrade sigurnosnih kopija nakon šifriranja ili promjene lozinke usklađeni su sa službenom dokumentacijom izdanja Bitcoin Core v32.1 te aktualnim izdanjima Vault i Node sustava.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "Bitcoin Core RPC dokumentacija (32.0.0)",
          href: "https://bitcoincore.org/en/doc/32.0.0/",
        },
        {
          label: "createwallet — izrada šifriranog descriptor novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/createwallet/",
        },
        {
          label: "encryptwallet — šifriranje i obveza novog backupa",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/encryptwallet/",
        },
        {
          label: "backupwallet — podržani izvoz sigurnosne kopije",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/backupwallet/",
        },
        {
          label: "getwalletinfo — provjera statusa i zaključanosti novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/getwalletinfo/",
        },
        {
          label: "getbalances — provjera stanja novčanika po kategorijama",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/getbalances/",
        },
        {
          label: "listdescriptors — pregled javnih deskriptora novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/listdescriptors/",
        },
        {
          label: "Managing Wallets (v32.1) — službene napomene za backup i lozinke",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "Descriptors dokumentacija (v32.1) — struktura modernog novčanika",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/descriptors.md",
        },
        {
          label: "Bitcoin Core Vault v0.9.0 — izdanje offline potpisnika",
          href: "https://github.com/btcpavao/bitcoin-core-vault-releases/releases/tag/v0.9.0",
        },
        {
          label: "Bitcoin Core Node v0.1.0-rc.5 — izdanje online čvora",
          href: "https://github.com/btcpavao/bitcoin-core-node-releases/releases/tag/v0.1.0-rc.5",
        },
      ],
    },
  ],
  checklist: {
    title: "Provjera prije nastavka",
    intro:
      "Prije nego što u sedmom dijelu omotate sigurnosnu kopiju GPG enkripcijom i testirate potpunu obnovu, potvrdite da ste u Signet praksi odradili ovih pet koraka.",
    items: [
      "Izradili ste šifrirani descriptor novčanik s neutralnim lokalnim imenom i provjerili da ste na mreži Signet (prefiks adrese tb1).",
      "Razumijete razliku između otvaranja novčanika za pregled/primanje i otključavanja privatnih ključeva lozinkom pri potpisivanju.",
      "Generirali ste lozinku od najmanje 8 nasumičnih riječi u KeePassXC-u (EFF lista) i spremili je fizički odvojeno od računala i budućeg backupa.",
      "Primili ste testne Signet novčiće s lokalnom oznakom te poslali malu transakciju sebi uz uključeni Coin Control i provjeru naknade i povrata (change).",
      "Provjerili ste getwalletinfo, getbalances i listdescriptors u Core konzoli te znate zašto svaka promjena lozinke zahtijeva trenutnu izradu novog backupa.",
    ],
  },
  faq: [
    {
      question:
        "Zašto me Bitcoin Core ne pita lozinku kada otvorim šifrirani novčanik?",
      answer:
        "Zato što šifriranje u Bitcoin Coreu štiti privatne ključeve za potpisivanje, a ne javne podatke novčanika. Program može otvoriti novčanik za čitanje salda, povijesti i stvaranje adresa za primanje bez dešifriranja privatnih ključeva. Lozinku traži tek kada pokušate potpisati transakciju, potpisati poruku ili promijeniti lozinku.",
    },
    {
      question:
        "Zašto preporučujete 8 nasumičnih riječi ako i 6 riječi daje preko 100 milijardi godina na jednom GPU-u?",
      answer:
        "Iz dva razloga: prvo, sam Bitcoin Core pri šifriranju preporučuje najmanje 8 riječi; drugo, sigurnost za dugoročnu štednju planiramo za 10 do 30 godina unaprijed, kada će hardver biti bitno brži i jeftiniji. Dodavanje samo dvije nasumične riječi na EFF listi od 7.772 pojma povećava prostor pretrage više od 60 milijuna puta uz minimalan dodatni trud pri zapisivanju.",
    },
    {
      question:
        "Vide li drugi sudionici mreže oznake (Labels) koje upišem uz adrese za primanje?",
      answer:
        "Ne. Lokalne oznake spremaju se isključivo u vašu datoteku novčanika na vašem disku i nikada se ne šalju na Bitcoin blockchain. Upravo zato ih treba čuvati kroz redovite sigurnosne kopije ili izvoz oznaka ako su vam važne za praćenje podrijetla UTXO-a.",
    },
    {
      question:
        "Zašto ne bih jednostavno jednom mjesečno spojio sve male UTXO-e u jedan veliki da novčanik izgleda urednije?",
      answer:
        "Naslijepo spajanje svih UTXO-a u jednu transakciju povezuje sve vaše prijašnje priljeve u jedan javni skup pod istom pretpostavkom vlasništva (CIOH). Ako su među njima kovanice s KYC mjenjačnice i privatni priljevi, upravo ste ih sami javno povezali. UTXO-e spajate promišljeno, samo unutar iste domene privatnosti i kada to ima smisla zbog naknada.",
    },
    {
      question:
        "Moram li nakon promjene lozinke u Bitcoin Coreu ponovno raditi sigurnosnu kopiju?",
      answer:
        "Obavezno i odmah. Stara sigurnosna kopija ostaje zaštićena starom lozinkom. Ako u budućnosti posegnete za starim backupom misleći da vrijedi nova lozinka, nećete moći otključati ključeve. Nakon promjene lozinke ili prvog šifriranja odmah pokrenite backupwallet i izradite svježu GPG kopiju.",
    },
  ],
  disclaimer:
    "Ovaj vodič ima edukativnu svrhu i opisuje vježbu na testnoj mreži Signet bez stvarnih sredstava. Ne zamjenjuje osobnu procjenu rizika ni odvojeno testiranje obnove prije prijenosa značajnog iznosa.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Želite provjeriti svoj plan lozinki, UTXO higijenu i prijelaz na siguran backup?",
  finalCtaPrompt:
    "U individualnom razgovoru (Value for Value, bez plaćanja unaprijed) možemo proći vašu pripremu vježbenog sustava, strategiju odvajanja lozinki i pravila prije stvarnih sredstava. Nikada ne šaljete privatne ključeve, backup datoteke, lozinke ni iznose.",
  finalCtaNote:
    "Savjetovanje radi po Value for Value principu i nikada ne preuzima kontrolu nad vašim sredstvima niti traži pristup uređajima.",
}
