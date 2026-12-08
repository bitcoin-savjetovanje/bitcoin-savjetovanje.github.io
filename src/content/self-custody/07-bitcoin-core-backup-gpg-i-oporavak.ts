import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const backupGpgSafetyNote =
  "Ovaj vodič objašnjava arhitekturu šifriranih sigurnosnih kopija, simetričnog GPG omotača i provjere oporavka u Bitcoin Coreu v32.1. Nije gotova konfiguracija za slijepo kopiranje nad stvarnim novcem. Sve naredbe za vježbu izvodite isključivo nad praznim vježbenim novčanikom ili na Signet mreži, nikada nad novčanikom sa stvarnim sredstvima. Savjetovanje nikada ne traži vaš privatni ključ, neomotanu backup datoteku novčanika, wallet passphrase, GPG lozinku ni pristup uređajima."

export const bitcoinCoreBackupGpgIOporavakGuide: Guide = {
  slug: "bitcoin-core-backup-gpg-i-oporavak",
  title:
    'Sigurnosne kopije koje ne vrište "Bitcoin": GPG slojevi, mediji i dokazana obnova',
  eyebrow: "FAZA II · DIO 07 · JEDAN NOVČANIK",
  seoTitle:
    'Sigurnosne kopije koje ne vrište "Bitcoin": GPG slojevi, mediji i dokazana obnova',
  ogTitle:
    'Sigurnosne kopije koje ne vrište "Bitcoin": GPG slojevi, mediji i dokazana obnova',
  ogDescription:
    "Što Bitcoin Core enkripcija zapravo skriva a što ostavlja vidljivim, zašto dodati simetrični AES-256 GPG omotač, model tri neovisna dijela i jedini dokaz oporavka koji vrijedi.",
  metaDescription:
    "Praktični vodič kroz sigurnosne kopije Bitcoin Corea v32.1: granice encryptwallet naredbe, simetrični AES-256 GnuPG omotač, odabir medija, 3-od-30 redundantnost i dokazana obnova kroz Restore Wallet.",
  excerpt:
    "Šifriranje u Bitcoin Coreu zaključava samo trošenje. Ako želite da izgubljeni medij ne odaje adrese, stanja i da uopće posjedujete Bitcoin — i ako želite znati da kopija zaista radi — trebate vanjski GPG sloj, odvojene tajne i stvarnu obnovu.",
  category: "Sigurnost i obitelj",
  difficulty: "Srednje",
  freshness: "stabilno",
  theme: "security",
  order: 117,
  readingMinutes: 17,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  securityReviewDate: "08.12.2026.",
  safetyNote: backupGpgSafetyNote,
  series: {
    id: "bitcoin-core-self-custody",
    phase: 2,
    phaseTitle: "Faza II · Jedan novčanik i dokazani backup",
    part: 7,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "bitcoin-core-novcanik-u-praksi",
    nextSlug: "offline-potpisivanje-node-i-psbt",
  },
  practicalQuestion:
    "Ako vam netko sutra ukrade USB ili optički medij sa sigurnosnom kopijom, hoće li u trideset sekundi znati da štedite u Bitcoinu i koliki vam je saldo — i jeste li ikada osobno obnovili tu istu kopiju na čistom sustavu?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "bitcoin-core-novcanik-u-praksi",
    "offline-potpisivanje-node-i-psbt",
    "bip39-ili-bitcoin-core-wallet-datoteka",
    "samostalna-pohrana-ili-skrbnik",
  ],
  cover: {
    webpSrc: "/images/self-custody/bitcoin-core-backup-gpg-i-oporavak-cover.webp",
    src: "/images/self-custody/bitcoin-core-backup-gpg-i-oporavak-cover.jpg",
    alt: "Tri ugniježđene kutije na mediteranskom vapnenačkom stolu uz dvije odvojene obične omotnice na dnevnom svjetlu kao metafora slojevitog GPG backupa",
    position: "50% 50%",
    caption:
      "Unutarnji ključ, vanjski neupadljivi omotač i dvije odvojene lozinke: nijedan pojedinačni predmet na stolu ne otkriva cjelinu.",
    artPrompt:
      "Three nested containers on a Mediterranean limestone table: a small inner brass box tucked inside a wrapped linen cloth, enclosed in an unmarked dark ceramic vessel, with two separate plain envelopes placed far apart in soft sunlight, expressing layered GPG backup encryption and separated secrets. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "layers",
    title: "Slojevi zaštite i tri odvojena dijela oporavka",
    caption:
      "Svaki sloj rješava točno jednu prijetnju. Nijedna pojedinačna datoteka ni pojedinačna lozinka na jednoj lokaciji ne otvara sredstva.",
    layers: [
      {
        badge: "Jezgra",
        label: "Šifrirani wallet.dat (Bitcoin Core)",
        description:
          "Funkcija Encrypt Wallet zaključava privatne ključeve za potpisivanje transakcija. Sama po sebi NE skriva adrese, povijest transakcija ni vaše oznake.",
      },
      {
        badge: "Sloj 1",
        label: "Vanjski simetrični GPG omotač (AES-256)",
        description:
          "Stvara nečitljivu datoteku neutralnog naziva (npr. backup.gpg) koja skriva cijelu strukturu novčanika, adrese, stanja i činjenicu da je riječ o Bitcoin pohrani.",
      },
      {
        badge: "Opcionalno",
        label: "Dodatni GPG sloj za geografsko razdvajanje",
        description:
          "Kada prijetnja traži fizičku udaljenost jedne komponente, već šifriranu .gpg datoteku možete ponovno omotati neovisnom lozinkom i pri obnovi je otvarati obrnutim redom.",
      },
    ],
    separateSecrets: [
      {
        label: "1. Konačna .gpg datoteka",
        role: "Čuva se u više kopija na USB-u, optičkom CD-R mediju ili tek nakon provjere u udaljenoj arhivi. Bez lozinki je običan šum.",
      },
      {
        label: "2. GPG lozinka",
        role: "Nasumične riječi na papiru na drugoj lokaciji. Otvara isključivo vanjski AES-256 omotač i nikada ne otključava trošenje.",
      },
      {
        label: "3. Core wallet passphrase",
        role: "Čuva se na trećoj odvojenoj lokaciji. Otključava privatne ključeve u obnovljenom novčaniku tek u trenutku potpisivanja.",
      },
    ],
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Bitcoin Coreovo šifriranje (Encrypt Wallet) štiti isključivo privatne ključeve od neovlaštenog trošenja — svatko tko dođe do datoteke wallet.dat i dalje može otvoriti novčanik bez lozinke i vidjeti vaše adrese, stanja, povijest i oznake.",
      "Simetrična AES-256 GnuPG enkripcija oko cijele backup datoteke skriva sve metapodatke novčanika i omogućuje neutralan naziv (poput backup.gpg), ali sam naziv datoteke nije šifriranje nego samo smanjenje ciljanosti.",
      "Uz jedan GPG sloj čuvate tri neovisna dijela: bezopasnu .gpg datoteku (koju možete spremiti bilo gdje, uključujući oblak ili e-poštu), odvojenu GPG lozinku i Core wallet passphrase.",
      "Model '3-od-30' s po deset kopija svakoga od ta tri dijela pruža ogromnu redundantnost protiv gubitka bez pretvaranja prijatelja u odbor za trošenje i bez kupovanja triju Bitcoin-brendiranih uređaja.",
      "Kopija koju niste obnovili kroz File → Restore Wallet u svježem okruženju, usporedili cijelu adresu i oznaku te potpisali testnu poruku ili transakciju nije dokazana sigurnosna kopija.",
    ],
  },
  intro: [
    "Većina ljudi misli da je posao gotov onoga trenutka kada u Bitcoin Coreu označe kvačicu Encrypt Wallet, utipkaju snažnu lozinku iz KeePassXC-a i spreme wallet.dat na USB stick. Osjećaj olakšanja je razumljiv. Napravili ste sve što vam je program ponudio.",
    "Samo što ste pritom ostavili pola posla nedovršenim. Ako taj USB stick ispadne iz džepa ili ga netko otvori na tuđem računalu, lopov zaista ne može potrošiti vaš bitcoin bez lozinke. Ali može tu datoteku bez ikakve lozinke učitati u svoj Bitcoin Core i istoga trena vidjeti svaku vašu adresu, svaku uplatu, svaku oznaku koju ste upisali i točan saldo vaše štednje.",
    "Još gore: mnogi tu kopiju nazovu bitcoin-stednja-2026.dat i spremaju je jednom, bez ikakve provjere može li se uopće otvoriti. Dobar sustav sigurnosnih kopija ne oslanja se na sreću ni na nadu da će datoteka raditi kad zatreba. On skriva ono što posjedujete, razdvaja dijelove tako da nijedna lokacija ne vrijedi sama za sebe i ne priznaje nijednu kopiju dok je osobno ne obnovite.",
  ],
  sections: [
    {
      heading: "Što Bitcoin Core šifriranje zaista štiti — a što ostavlja na izvolite",
      body: [
        "Prva stvar koju morate raščistiti prije nego što napravite ijednu kopiju jest razlika između otvaranja novčanika i otključavanja ključeva za trošenje. U Bitcoin Coreu v32.1 to nisu ista radnja.",
        "Kada uključite šifriranje novčanika (bilo opcijom Encrypt Wallet pri izradi u dijalogu Create Wallet ili naknadnom RPC naredbom encryptwallet), Bitcoin Core šifrira privatni ključni materijal unutar baze novčanika. Bez vaše Core wallet passphrase nitko ne može upotrijebiti te privatne ključeve za potpisivanje transakcije ni za potpisivanje poruke.",
        "Ali javni dio novčanika ostaje potpuno čitljiv. Bitcoin Core može otvoriti šifriranu wallet.dat datoteku bez traženja ikakve lozinke. Čim je učita, na zaslonu se pojavljuju deskriptori, javne adrese, povijest transakcija, trenutno stanje i lokalne oznake koje ste sami unosili kako biste pratili odakle dolazi koji UTXO.",
        "Zamislite koliko je to neugodno u stvarnom životu. Izgubite USB ključ ili vam provalnik uzme rezervnu memoriju iz ladice. Sredstva su kriptografski zaključana, ali napadač sada točno zna koliku svotu štitite, kada ste primali uplate i s kim ste vjerojatno poslovali. U modelu prijetnji u kojem je fizička prisila ili ucjena stvarna mogućnost, curenje salda već je pola poraza.",
      ],
      table: {
        columns: [
          "Svojstvo",
          "Samo Bitcoin Core encryptwallet",
          "Core + vanjski simetrični GPG (AES-256)",
        ],
        rows: [
          [
            "Privatni ključevi za trošenje",
            "Šifrirani; potpisivanje traži Core passphrase",
            "Šifrirani dvostruko: Core iznutra, GPG izvana",
          ],
          [
            "Adrese, stanja i povijest",
            "Vidljivi svakome tko učita datoteku u Core",
            "Potpuno skriveni unutar AES-256 omotača",
          ],
          [
            "Lokalne oznake (labels)",
            "Čitljive unutar datoteke bez lozinke",
            "Nedostupne bez odvojene GPG lozinke",
          ],
          [
            "Prepoznatljivost medija",
            "Struktura SQLite/wallet baze odaje Bitcoin",
            "Nečitljiv binarni blok neutralnog naziva",
          ],
          [
            "Pogrešna lozinka pri pristupu",
            "Core izričito odbija otključati potpisivanje",
            "GPG odbija dešifrirati; Core odbija potpisati",
          ],
        ],
      },
      calloutTitle: "Otvaranje nije isto što i otključavanje",
      callout:
        "Kad obnovite šifrirani wallet.dat u Bitcoin Coreu i odmah vidite nulu ili povijest transakcija te adrese bez upita za lozinku, to nije greška programa. Bitcoin Core dopušta čitanje javnog stanja novčanika, a lozinku traži tek kada zatražite operaciju s privatnim ključem.",
    },
    {
      heading: "Simetrični GPG omotač i model tri neovisna dijela",
      body: [
        "Rješenje za ovu rupu u privatnosti nije egzotičan specijalizirani uređaj, nego jedan od najprovjerenijih alata u povijesti slobodnog softvera: GnuPG (GPG) i simetrična enkripcija algoritmom AES-256 oko cijele sigurnosne kopije nastale funkcijom backupwallet.",
        "U ovom modelu uopće ne morate generirati ni objavljivati osobni par PGP ključeva. Koristimo čistu enkripciju lozinkom — kao da cijeli šifrirani novčanik stavljamo u čeličnu omotnicu s neovisnom kombinacijom. Kada dobijete izlaznu datoteku, nazovite je neutralno, primjerice backup.gpg ili arhiva-2026.gpg. Nastavak .gpg vrijedi zadržati kako biste za pet godina bez nagađanja znali kojim alatom se omotač otvara.",
        "Ovdje treba povući vrlo preciznu crtu. Neutralan naziv datoteke nije šifriranje. Promjena imena datoteke iz moj-bitcoin.dat u fotografije.gpg ne dodaje nijedan bit kriptografske sigurnosti. Ali to što prikrivanje nije enkripcija ne znači da nema nikakvu sigurnosnu vrijednost: datoteka neutralnog imena zaštićena AES-256 šifrom ne vrišti na prvi pogled da sadrži Bitcoin i drastično smanjuje ciljanost ako netko letimično pregleda medij ili poslužitelj.",
        "S jednim vanjskim GPG slojem vaš cijeli plan oporavka počiva na točno tri odvojena dijela. Prvi je konačna .gpg datoteka — bezopasni šifrirani zapis koji nije osjetljiv podatak i možete ga slobodno držati bilo gdje (na USB-u, optičkom disku, NAS-u, u oblaku ili privitku e-pošte) u više kopija radi sigurnosti od kvara. Drugi je neovisna GPG lozinka iz KeePassXC-a koja otvara taj omotač. Treći je vaša Core wallet passphrase koja otključava privatne ključeve tek nakon što ste novčanik već obnovili u Bitcoin Coreu. Dok god su obje lozinke strogo odvojene od svake .gpg datoteke i međusobno razdvojene, jedna provala, izgubljen medij ili kompromitirani račun u oblaku ne otkrivaju ništa.",
      ],
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/bitcoin-core-backup-gpg-i-oporavak-inline.svg",
        title: "Koncentrični GPG omotač i tri neovisna dijela oporavka",
        caption:
          "Vanjski simetrični AES-256 omotač skriva cijeli wallet.dat od pogleda i neutralizira naziv, dok tri odvojene komponente na zasebnim lokacijama sprječavaju pojedinačnu točku sloma.",
        alt: "Urednički dijagram vanjskog AES-256 GPG omotača oko šifriranog wallet.dat novčanika i rasporeda triju neovisnih dijelova oporavka na odvojenim lokacijama",
      },
    },
    {
      heading: "Vježba u terminalu: jedan i dva GPG sloja bez rizika",
      body: [
        "Teorija zvuči uredno sve dok prvi put ne vidite kako se GPG zapravo ponaša pod rukama. Zato se cijeli postupak vježba na praznom, jednokratnom novčaniku na Signetu ili u čistom testnom okruženju — nikada na datoteci sa stvarnim bitcoinom. Najprije u Bitcoin Coreu napravite službenu sigurnosnu kopiju putem File → Backup Wallet (ili naredbe backupwallet) i spremite je izvan mapa koje se automatski sinkroniziraju u oblak, primjerice kao practice-wallet.dat.",
        "Zatim u KeePassXC-u generirajte posve novu, neovisnu lozinku od najmanje osam nasumičnih riječi za GPG omotač. Ugrađeni EFF popis u KeePassXC-u sadrži 7.772 riječi (za razliku od izvornoga EFF popisa od 7.776 riječi), što s osam riječi daje oko 103,4 bita entropije, a svaka dodatna riječ iz tog popisa množi prostor pretrage sa 7.772×. Nikada nemojte reciklirati Core wallet passphrase za GPG sloj. Ako biste koristili istu lozinku za oba sloja, kompromitacija jedne lozinke ruši obje granice odjednom.",
        "Pri pokretanju GPG naredbe u terminalu namjerno dodajemo zastavicu --no-symkey-cache. Ona sprječava da gpg-agent u memoriji zadrži simetričnu lozinku između uzastopnih naredbi — što je važno dok testirate možete li zaista sami dešifrirati datoteku bez tihe pomoći predmemorije. Lozinku uvijek upisujete tek na interaktivni upit u terminalu, nikada kao tekst unutar same naredbe kako ne bi ostala zapisana u povijesti ljuske (.bash_history ili .zsh_history).",
      ],
      codeBlocks: [
        {
          title: "Jedan simetrični AES-256 GPG sloj (stvaranje i testno otvaranje)",
          language: "bash",
          code: `gpg --version
gpg --no-symkey-cache --symmetric --cipher-algo AES256 --output backup.gpg practice-wallet.dat
gpg --no-symkey-cache --output recovered-wallet.dat --decrypt backup.gpg`,
          warning:
            "Vježbajte isključivo na praznom Signet ili testnom novčaniku bez stvarnog bitcoina. Šifriranje stvara novu .gpg datoteku, a izvorni practice-wallet.dat ostaje na disku dok ga ne uklonite nakon potvrđene obnove.",
        },
        {
          title: "Opcionalni drugi GPG sloj (otvaranje strogo obrnutim redom)",
          language: "bash",
          code: `gpg --no-symkey-cache --symmetric --cipher-algo AES256 --output backup-outer.gpg backup.gpg

# Pri obnovi najprije otvarate vanjski sloj lozinkom B, zatim unutarnji lozinkom A:
gpg --no-symkey-cache --output recovered-inner.gpg --decrypt backup-outer.gpg
gpg --no-symkey-cache --output recovered-wallet-2.dat --decrypt recovered-inner.gpg`,
          warning:
            "Samo za vježbeni sustav bez stvarnih tajni. Kod više slojeva na medije kopirate isključivo krajnju, najvanjskiju .gpg datoteku (backup-outer.gpg), a svaku lozinku čuvate odvojeno uz jasan zapis redoslijeda.",
        },
      ],
      calloutTitle: "Zašto većina ljudi treba početi s jednim GPG slojem",
      callout:
        "Drugi GPG sloj koristan je kada jednu ključnu lozinku želite držati satima daleko od kuće zbog prijetnje fizičke prisile. Ali svaki dodatni sloj dodaje još jednu lozinku čiji potpuni gubitak trajno zaključava oporavak. Dok jedan sloj ne možete obnoviti zatvorenih očiju, nemojte dodavati drugi.",
    },
    {
      heading: 'Logika visoke redundantnosti: "3-od-30" single-sig umjesto 2-od-3 hardverskog multisiga',
      body: [
        "U jednom trenutku samostalna pohrana pretvorila se u hobi kupovanja specijaliziranog hardvera. Kupi jedan potpisni uređaj. Zapiši 24 riječi. Bojiš se da će se uređaj pokvariti ili da proizvođač laže? Kupi još dva od različitih proizvođača, postavi 2-od-3 multisig, čuvaj tri pločice riječi i sve deskriptore te prati ažuriranja triju firmwarea. Tako završiš s tri mala elektronička oglasa koji doslovno viču da vjerojatno posjeduješ Bitcoin.",
        "Multisig postoji s dobrim razlogom: za podjelu ovlasti trošenja kada više neovisnih ljudi — poput direktora u tvrtki ili članova odbora — mora odobriti transakciju. Ali kada ga pojedinac koristi samo zato da bi dobio otpornost na gubitak jedne kopije, u sustav unosi problem koji multisig u svom temelju nosi: da bi sudionici znali što potpisuju, tipični multisig dijeli javni deskriptor politike trošenja. Svatko tko drži potpisnik i deskriptor može rekonstruirati adrese i vidjeti stanje računa.",
        "Pogledajte razliku na jednostavnom primjeru trojice pouzdanih prijatelja. Ako trojici prijatelja predate tri potpisnika 2-od-3 multisiga, upravo ste svoje čuvare kopija pretvorili u odbor za trošenje. Bilo koja dvojica koja se dogovore mogu bez vas poslati vaš bitcoin. Sada najednom morate razmišljati poznaju li se međusobno i kako se mijenjaju njihovi odnosi kroz godine.",
        "U modelu šifrirane Bitcoin Core datoteke s vanjskim GPG omotačem možete napraviti deset kopija bezopasne .gpg datoteke gdje god želite, deset kopija iste GPG lozinke na papiru i deset kopija svoje Core wallet passphrase na odvojenim mjestima — ukupno trideset dijelova. Za potpuni oporavak i otključavanje trošenja trebate po jednu kopiju od svake od triju komponenti: bilo koju jednu .gpg datoteku, bilo koju jednu GPG lozinku i bilo koju jednu Core wallet passphrase. A prijatelji i dalje ne postaju odbor za trošenje. Ako trojici prijatelja date po jednu omotnicu s istom GPG lozinkom, a oni se sastanu i otvore ih, nisu dobili tri različita ključa. Otkrili su da svi imaju istu lozinku za datoteku koju nemaju — a bez vaše Core wallet passphrase ne bi mogli otključati trošenje ni da dođu do datoteke. Prijatelji vam čuvaju pristup, bez ikakve ovlasti nad novcem i bez znanja što uopće čuvaju.",
      ],
      table: {
        columns: [
          "Kriterij",
          "2-od-3 hardverski multisig",
          "3-od-30 GPG Bitcoin Core single-sig",
        ],
        rows: [
          [
            "Fizički trag",
            "3 specijalizirana uređaja + 3 pločice s riječima",
            "Obične šifrirane datoteke i neoznačeni papiri s riječima",
          ],
          [
            "Privatnost kod čuvara",
            "Čuvar s deskriptorom vidi politiku i saldo",
            "Čuvar omotnice ili .gpg datoteke ne zna ni da je Bitcoin",
          ],
          [
            "Rizik dogovora čuvara",
            "Bilo koja 2 od 3 potpisnika mogu potrošiti sredstva",
            "3 kopije iste lozinke ne daju ni 1 bit dodatne ovlasti",
          ],
          [
            "Trošak dodatne kopije",
            "100–250 EUR po uređaju + praćenje firmwarea",
            "Nekoliko eura za papir, CD-R ili običan USB",
          ],
          [
            "Trenje za nasljednika",
            "Mora uskladiti više uređaja, kvorum i deskriptore",
            "Jedna .gpg datoteka, obje lozinke i Restore Wallet u Coreu",
          ],
        ],
      },
      dataCards: [
        {
          value: "103,4 bita",
          label: "entropije daje 8 neovisnih riječi iz KeePassXC EFF popisa (7.772 riječi)",
        },
        {
          value: "7.772×",
          label: "veći prostor pretrage dodaje svaka dodatna nasumična riječ iz KeePassXC popisa (izvorni EFF ima 7.776)",
        },
        {
          value: "3 dijela",
          label: "za oporavak s 1 GPG slojem: konačna .gpg datoteka + GPG lozinka + Core wallet passphrase",
        },
        {
          value: "0 uređaja",
          label: "specijaliziranih proizvođača u lancu opskrbe vaše sigurnosne kopije",
        },
      ],
    },
    {
      heading: "Odabir medija po načinu kvara: zašto je .gpg datoteka bezopasna svugdje",
      body: [
        "Digitalna datoteka može propasti na sasvim drukčiji način od komada papira, pa medije nikada ne birate iz navike nego prema tome kako koji medij umire. Svaki nosač podataka ima svoju slabost, a vaš je posao posložiti ih tako da se njihove slabosti ne preklapaju.",
        "USB memorije (flash stickovi) brze su, jeftine i praktične za svakodnevne provjere i držanje kopija u različitim prostorima. Njihova tiha mana jest što flash ćelije godinama bez napajanja gube električni naboj, a jeftini kontroleri znaju otkazati bez najave. Zato nikada ne držite jedinu kopiju na jednom USB-u i zato svaku kopiju provjeravate u godišnjoj vježbi.",
        "Optički mediji poput kvalitetnog CD-R ili DVD-R diska imaju rijetko cijenjenu osobinu u sigurnosti: jednom zapečaćeni, ne mogu se tiho prepisati niti ih zlonamjerni kod na tuđem računalu može izmijeniti kad ih ubacite u čitač. Ne izgledaju kao kriptografski hardver, ne spajaju vas s bazom kupaca i jeftino se umnožavaju. Za čitanje vam treba običan vanjski optički čitač koji možete kupiti u prvoj trgovini elektronikom bez ikakva Bitcoin traga.",
        "Za GPG lozinku i Core wallet passphrase papir ostaje najčistiji medij. Nema elektronike, nema firmwarea, nema kontrolera koji može otkazati i čitljiv je za pedeset godina. Dobar papir u običnoj omotnici na zasebnom mjestu ne otkriva na što se riječi odnose — pogotovo kada u istoj omotnici ne pišete upute s imenima datoteka i adresama.",
        "Što je s pohranom u oblaku, e-poštom ili kućnim NAS-om? Snažno GPG šifrirana .gpg datoteka je bezopasna — nije osjetljiv podatak jer bez lozinki ne otkriva ni adrese, ni saldo, ni da uopće posjedujete Bitcoin. Možete je slobodno držati gdje god želite: na Google Driveu, iCloudu, Dropboxu, u vlastitoj e-pošti, na USB-u, optičkom disku ili kod pouzdane osobe. Jedina prava osjetljiva tajna su vaše dvije lozinke (GPG lozinka i Core wallet passphrase), koje uvijek ostaju fizički izvan oblaka i odvojene jedna od druge. Uz pohranu u oblaku ipak čuvajte i lokalne fizičke kopije — ne zato što bi .gpg datoteka u oblaku bila nesigurna, nego isključivo zbog dostupnosti, kako vas zaključan račun ili prekid usluge nikada ne bi ostavio bez kopije. A samo dešifriranje .gpg datoteke lozinkom i dalje uvijek radite na čistom offline računalu.",
      ],
      cards: [
        {
          title: "USB memorija (više odvojenih)",
          text: "Brza provjera i lako ažuriranje nakon promjena novčanika. Zbog mogućeg kvara kontrolera i gubitka naboja uvijek držite najmanje dva neovisna primjerka.",
        },
        {
          title: "Optički medij (CD-R / DVD-R)",
          text: "Zapis jednom bez mogućnosti naknadnog prepisivanja ili tihe zaraze s tuđeg sustava. Neupadljiv fizički profil za dugoročnu pohranu izvan doma.",
        },
        {
          title: "Papir u odvojenoj omotnici",
          text: "Najpouzdaniji nosač za nasumične KeePassXC lozinke. Čuva se fizički odvojeno od svake .gpg datoteke i od druge lozinke.",
        },
        {
          title: "Oblak, e-pošta i udaljene arhive",
          text: "Bezopasna .gpg datoteka slobodno može stajati u oblaku ili e-pošti; samo obje lozinke ostaju izvan njega, uz fizičke kopije drugdje zbog dostupnosti.",
        },
      ],
    },
    {
      heading: "Jedini dokaz koji vrijedi: obnova u svježem okruženju i potpis",
      body: [
        "Gledanje ikone datoteke u upravitelju datoteka nije sigurnosna kopija. Ni to što vidite naziv backup.gpg na USB sticku ne dokazuje baš ništa. Datoteka je mogla biti oštećena tijekom zapisivanja, mogli ste krivo zapisati jedno slovo GPG lozinke ili ste greškom kopirali stariju kopiju prije šifriranja.",
        "Postoji samo jedan dokaz da vaša sigurnosna kopija vrijedi: stvarna obnova u svježem okruženju dok ste još mirni i dok u vježbenom novčaniku nema stvarnog novca.",
        "Postupak teče točno ovim redom. Prije izrade kopije u svom izvornom vježbenom novčaniku otvorite karticu Receive, upišite jasnu lokalnu oznaku — primjerice Recovery check — i stvorite novu adresu za primanje. Zapišite na papir cijelu adresu od prvog do zadnjeg znaka i točnu oznaku. Tu adresu u vježbi ostavite bez stvarnog bitcoina.",
        "Zatim napravite backup kroz File → Backup Wallet, omotajte ga u GPG i prenesite samo .gpg datoteku u svježe, odvojeno okruženje (zatvorite izvorni novčanik putem File → Close Wallet i uklonite ili odvojite izvornu mapu podataka, odnosno pokrenite čisti offline profil). Ondje u zasebnu mapu dešifrirajte .gpg datoteku kako biste dobili čisti .dat zapis.",
        "U Bitcoin Coreu odaberite File → Restore Wallet i otvorite tu svježe dešifriranu .dat datoteku — nikada samu .gpg datoteku — te joj dajte prepoznatljivo novo lokalno ime, primjerice Restored Practice. Nakon učitavanja otvorite Receive ili Window → Receiving addresses i znak po znak usporedite cijelu adresu i oznaku Recovery check s vašim zapisom. Na kraju u konzoli ili na testnoj mreži provjerite potpisivanje kratke poruke ili testne Signet transakcije koristeći vašu odvojenu Core wallet passphrase. Tek kad obnovljeni novčanik prepozna istu adresu, zadrži oznaku i uspješno potpiše, znate da cijeli krug radi.",
      ],
      orderedItems: [
        "Prije backupa stvorite novu adresu s oznakom Recovery check i zapišite punu adresu i točan tekst oznake.",
        "Izradite kopiju putem File → Backup Wallet i šifrirajte je vanjskim AES-256 GPG slojem.",
        "U čistom, odvojenom okruženju dešifrirajte .gpg datoteku u zasebnu mapu kako ne biste prepisali izvornik.",
        "U Bitcoin Coreu pokrenite File → Restore Wallet nad dešifriranom .dat datotekom pod novim lokalnim imenom.",
        "Usporedite punu adresu i oznaku te potvrdite da Core traži lozinku pri potpisivanju i da potpis prolazi bez greške.",
      ],
      codeBlocks: [
        {
          title: "Konzola Bitcoin Corea: brza provjera stanja obnovljenog vježbenog novčanika",
          language: "text",
          code: `getwalletinfo
listdescriptors`,
          warning:
            "Pokrećite u konzoli nad vježbenim ili watch-only novčanikom (Window → Console). Kod potpuno obnovljenog potpisnog novčanika getwalletinfo potvrđuje private_keys_enabled: true i ispravno stanje zaključanosti (unlocked_until), dok listdescriptors prikazuje aktivne deskriptore.",
        },
      ],
      calloutTitle: "Kada obavezno morate izraditi novu sigurnosnu kopiju",
      callout:
        "Moderni descriptor novčanik u Bitcoin Coreu ne traži novi backup nakon svake pojedinačne transakcije. Ali novi backup — i novo GPG omatanje te provjera obnove — obavezni su odmah nakon pokretanja encryptwallet, nakon svake promjene wallet passphrase, nakon uvoza novih deskriptora ili nakon migracije formata novčanika.",
    },
    {
      heading: "Gdje su granice ovog modela i što vas ne smije zavarati",
      body: [
        "Svaka poštena preporuka mora reći i gdje puca. U ovom modelu cijela otpornost na gubitak ovisi o tome da preživi barem jedna čitljiva kopija .gpg datoteke i svaka od potrebnih lozinki. Ako izgubite sve kopije backup.gpg datoteke, vaša lozinka od osam riječi na papiru postaje beskorisna i bitcoin je izgubljen zauvijek — jednako kao što je izgubljen ako nestanu sve kopije papira s 24 BIP39 riječi.",
        "Druga tvrda granica jest čistoća računala na kojem dešifrirate backup i otključavate novčanik. Niti najjači AES-256 GPG omotač niti osam nasumičnih KeePassXC riječi ne mogu vas spasiti ako kopiju otvarate na zaraženom svakodnevnom računalu s preglednikom, proširenjima i preuzimanjima s interneta. Zlonamjerni kod snimit će obje lozinke u trenutku upisa i pokupiti novčanik iz memorije. Zato stvarno štedno okruženje u sljedećim koracima ovog serijala potpuno odvaja offline potpisnika na čistom Debian Linuxu od online čvora.",
        "Treća granica je ljudska disciplina. Ako u želji za maksimalnom sigurnošću dodate četiri GPG sloja bez jasnog zapisa tko drži što i kojim se redom otvaraju, niste izgradili sigurniji trezor nego zamku za vlastitu obitelj. A ako vam stvarna situacija — poput suvlasništva u tvrtki ili zajedničke blagajne — traži da dvije različite osobe moraju odobriti svaku isplatu, tada to rješavate Bitcoin politikom trošenja (multisigom u Fazi IV), a ne umnožavanjem istih backup lozinki.",
        "Za ozbiljnu osobnu i obiteljsku dugoročnu štednju preporuka je jasna: nemojte stati na goloj wallet.dat kopiji ni na neprovjerenoj BIP39 pločici. Omotajte provjereni Bitcoin Core backup jednim čistim AES-256 GPG slojem, razdvojite tri komponente na više lokacija i barem jednom godišnje na čistom sustavu dokažite da ih zaista znate spojiti natrag u potpisani izlaz.",
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Tehničke tvrdnje o ponašanju naredbi backupwallet, encryptwallet, restorewallet, radu s deskriptorima te simetričnoj GnuPG enkripciji provjerene su prema službenoj dokumentaciji Bitcoin Corea v32.1, priručniku GnuPG-a, KeePassXC dokumentaciji i aktualnim izdanjima Vault i Node sustava.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "backupwallet — službena izrada sigurnosne kopije",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/backupwallet/",
        },
        {
          label: "encryptwallet — što točno šifrira Coreova lozinka",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/encryptwallet/",
        },
        {
          label: "restorewallet — obnova novčanika iz backup datoteke",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/restorewallet/",
        },
        {
          label: "getwalletinfo — provjera statusa ključeva i zaključanosti",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/getwalletinfo/",
        },
        {
          label: "listdescriptors — pregled deskriptora obnovljenog novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/listdescriptors/",
        },
        {
          label: "Managing Wallets (v32.1) — službene upute za backup i enkripciju",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "GnuPG dokumentacija i priručnici — simetrična enkripcija",
          href: "https://www.gnupg.org/documentation/manuals.html",
        },
        {
          label: "KeePassXC dokumentacija — generator nasumičnih fraza",
          href: "https://keepassxc.org/docs/",
        },
        {
          label: "btcpavao.com — namjenski Debian sustavi Vault i Node",
          href: "https://btcpavao.com/bitcoin-core/debian-images/",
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
      "Prije nego što u Fazi III odvojite online čvor i offline potpisnik preko PSBT-a, potvrdite da ste ovih pet koraka zaista proveli na vježbenom novčaniku:",
    items: [
      "Razumijete da Encrypt Wallet štiti privatne ključeve za potpisivanje, dok vanjski AES-256 GPG omotač skriva adrese, stanja i oznake.",
      "Izradili ste backup putem File → Backup Wallet (ne kopiranjem aktivne baze) i omotali ga neovisnom GPG lozinkom pod neutralnim nazivom backup.gpg.",
      "Konačnu, bezopasnu .gpg datoteku imate na više dostupnih mjesta (USB, optički disk, oblak), dok GPG lozinku i Core wallet passphrase čuvate fizički odvojeno na zasebnim lokacijama.",
      "U svježem okruženju dešifrirali ste .gpg datoteku, obnovili .dat kopiju kroz File → Restore Wallet i znak po znak usporedili punu adresu te oznaku Recovery check.",
      "Provjerili ste da obnovljeni novčanik traži Core wallet passphrase pri potpisivanju i da testni potpis uredno prolazi.",
    ],
  },
  faq: [
    {
      question: "Ako promijenim naziv wallet.dat u odmor-2026.jpg, je li datoteka zaštićena?",
      answer:
        "Nije. Promjena naziva datoteke nije šifriranje i ne daje nikakvu kriptografsku zaštitu. Svatko tko pokuša učitati tu datoteku u Bitcoin Core ili zaviri u njezino zaglavlje vidjet će da je riječ o SQLite bazi novčanika. Neutralni naziv ima smisla tek kao dodatak za smanjenje ciljanosti nakon što je cijela datoteka već šifrirana simetričnim AES-256 GPG-om.",
    },
    {
      question: "Mogu li u File → Restore Wallet u Bitcoin Coreu odabrati izravno backup.gpg?",
      answer:
        "Ne. Bitcoin Core ne otvara vanjski OpenPGP omotač. Pri obnovi najprije u čistom offline okruženju pomoću GnuPG-a dešifrirate backup.gpg (i eventualne vanjske slojeve strogo obrnutim redom) u zasebnu mapu kako biste dobili izvornu .dat datoteku, a tek zatim nju učitavate kroz File → Restore Wallet.",
    },
    {
      question: "Mogu li svoju backup.gpg datoteku držati na Google Driveu ili iCloudu?",
      answer:
        "Da, bez ikakve zadrške. Konačna, snažno GPG šifrirana .gpg datoteka je bezopasna i ne spada u osjetljive podatke — možete je bez brige staviti na Google Drive, iCloud, Dropbox, poslati sebi e-poštom ili držati na bilo kojem poslužitelju. Samo pazite da GPG lozinka i Core wallet passphrase nikada ne budu u istom računu ni na istom mjestu, te zadržite barem jednu fizičku kopiju kod kuće zbog dostupnosti ako vam pružatelj usluge zaključa račun.",
    },
    {
      question: "Što ako prijateljima dam po jednu kopiju svoje GPG lozinke na papiru?",
      answer:
        "Ako trojici prijatelja date istu lozinku u neoznačenoj omotnici bez samih .gpg datoteka, oni nemaju različite dijelove ključa i ne mogu sastaviti ništa više od onoga što već pojedinačno drže. Ne postaju odbor za trošenje i ne vide vaš saldo — za razliku od situacije u kojoj im podijelite potpisnike i deskriptor 2-od-3 multisiga.",
    },
    {
      question: "Zašto je za GPG bolje koristiti simetričnu lozinku nego PGP par ključeva?",
      answer:
        "Simetrični GPG (--symmetric) traži samo snažnu neovisnu lozinku i standardni alat GnuPG pri obnovi. Ne morate upravljati životnim ciklusom osobnog PGP privatnog ključa, njegovim istekom, podključevima ni još jednim tajnim ključem za koji biste opet morali raditi posebnu sigurnosnu kopiju.",
    },
  ],
  disclaimer:
    "Ovaj tekst je edukativni vodič o sigurnosnim kopijama i obnovi Bitcoin Core novčanika. Ne predstavlja pravni, porezni ni investicijski savjet. Svaki postupak šifriranja i obnove najprije uvježbajte na praznom vježbenom novčaniku ili Signet mreži prije prijenosa stvarnih sredstava.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle: "Želite provjeriti drži li vaš plan oporavka vodu prije pravog salda?",
  finalCtaPrompt:
    "U uvodnom razgovoru možemo zajedno proći kroz podjelu vaših .gpg datoteka, lokacija lozinki, odabir medija i korake koje trebate dokazati u vježbi obnove. Nikada ne šaljete i ne pokazujete neomotane .dat datoteke, lozinke, početne riječi ni iznose.",
  finalCtaNote:
    "Savjetovanje ne prima, ne pohranjuje i ne rekonstruira vaše tajne niti ikada preuzima kontrolu nad vašim bitcoinom.",
}
