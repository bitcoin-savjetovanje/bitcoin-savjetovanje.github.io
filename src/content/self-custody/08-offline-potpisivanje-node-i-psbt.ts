import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const offlinePsbtSafetyNote =
  "Ovaj vodič opisuje arhitekturu razdvajanja online Nodea, offline potpisnika i prijenosa transakcija putem PSBT datoteka u Bitcoin Coreu v32.1. Svi primjeri naredbi i koraci namijenjeni su isključivo praznom vježbenom novčaniku na Regtest ili Signet mreži bez stvarnog bitcoina i bez stvarnih tajni. Savjetovanje nikada ne traži vaše privatne ključeve, wallet.dat datoteke, watch-only izvoze, wallet passphrase, GPG lozinke ni pristup uređajima."

export const offlinePotpisivanjeNodeIPsbtGuide: Guide = {
  slug: "offline-potpisivanje-node-i-psbt",
  title:
    "Dva računala, jedna granica povjerenja: online Node, offline potpisnik i PSBT",
  eyebrow: "FAZA III · DIO 08 · DVA RAČUNALA",
  seoTitle:
    "Dva računala, jedna granica povjerenja: online Node, offline potpisnik i PSBT",
  ogTitle:
    "Dva računala, jedna granica povjerenja: online Node, offline potpisnik i PSBT",
  ogDescription:
    "Kako odvojiti online Bitcoin Core Node od offline potpisnika na dva obična Debian računala: watch-only uparivanje, getwalletinfo provjera, cijeli PSBT ciklus, USB higijena i uloga Tailsa.",
  metaDescription:
    "Detaljni vodič kroz sustav s dva obična Debian računala i Bitcoin Coreom v32.1: granica povjerenja, tri uloge novčanika, Export watch-only wallet, PSBT potpisivanje bez slijepog povjerenja, USB higijena i Tails.",
  excerpt:
    "Jedno računalo spojeno na mrežu bilo je učionica. Ozbiljna štednja počinje tek kad internet i privatni ključevi više nikada ne dijele istu matičnu ploču — i kad između njih ostane samo jedna, strogo kontrolirana granica povjerenja.",
  category: "Sigurnost i obitelj",
  difficulty: "Napredno",
  freshness: "stabilno",
  theme: "security",
  order: 118,
  readingMinutes: 19,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  securityReviewDate: "08.12.2026.",
  safetyNote: offlinePsbtSafetyNote,
  series: {
    id: "bitcoin-core-self-custody",
    phase: 3,
    phaseTitle: "Faza III · Dva računala, Vault/Node, migracija i oporavak",
    part: 8,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "bitcoin-core-backup-gpg-i-oporavak",
    nextSlug: "bitcoin-core-vault-i-node-sustavi",
  },
  practicalQuestion:
    "Ako vam netko noćas ukrade ili kompromitira računalo spojeno na internet, hoće li moći potrošiti ijedan satoshi — i jeste li sigurni da vaš offline potpisnik ne potpisuje transakciju naslijepo?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "bitcoin-core-backup-gpg-i-oporavak",
    "bitcoin-core-vault-i-node-sustavi",
    "vlastiti-bitcoin-core-node-provjera",
    "samostalna-pohrana-ili-skrbnik",
  ],
  cover: {
    webpSrc: "/images/self-custody/offline-potpisivanje-node-i-psbt-cover.webp",
    src: "/images/self-custody/offline-potpisivanje-node-i-psbt-cover.jpg",
    alt: "Dva odvojena minimalistička radna stola razdvojena trakom osunčanog mediteranskog dvorišta: na jednom mjedeni pečat, na drugom otvorena arhivska knjiga i šestar, a između njih jedna mala drvena palica kao prijenosni most",
    position: "50% 50%",
    caption:
      "Online čvor vidi javnu knjigu i sastavlja prijedlog. Offline potpisnik drži pečat i nikada ne izlazi na mrežu.",
    artPrompt:
      "Two ordinary minimalist worktables separated by a clear strip of sunlit limestone courtyard: on one table a plain brass seal and wax stamp, on the other a thick open archival ledger and compass, with a single small wooden baton resting between them as the transfer bridge. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "boundary",
    title: "Granica povjerenja između dva obična Debian računala",
    caption:
      "Svaki uređaj zna samo ono što mora za svoju ulogu. Prijenosni USB most nosi isključivo javne prijedloge i potpisane transakcije.",
    leftTitle: "Online Node (spojen na mrežu)",
    leftItems: [
      "Validira sve blokove i pravila mreže",
      "Watch-only novčanik (private_keys_enabled: false)",
      "UTXO oznake i praćenje stanja",
      "Sastavlja nepotpisani .psbt prijedlog",
      "Emitira završenu transakciju (Broadcast Tx)",
    ],
    bridgeLabel: "Prijenosni USB most",
    bridgeItems: [
      "Jednokratno: watch-only.dat (Offline → Node)",
      "Svako plaćanje: nepotpisani.psbt (Node → Offline)",
      "Nakon provjere: potpisani.psbt (Offline → Node)",
    ],
    rightTitle: "Offline potpisnik (bez mreže)",
    rightItems: [
      "Čisti Debian ili Live RAM okruženje bez interneta",
      "Šifrirani potpisni novčanik (private_keys_enabled: true)",
      "Ne treba preuzeti blockchain",
      "Ručno provjerava primatelja, iznos, naknadu i change",
      "Potpisuje tek nakon provjere i sprema pod novim imenom",
    ],
    excludedNote:
      "Nikada ne prelazi granicu na Node: privatni ključevi za trošenje (xprv), Core wallet passphrase, GPG lozinke za backup ni potpisni wallet.dat.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Sustav od dva obična Debian računala povlači tvrdu fizičku crtu: online Node validira blockchain, prati watch-only stanje i priprema PSBT prijedloge, dok offline potpisnik čuva privatne ključeve i nikada se ne spaja na mrežu tijekom rada.",
      "U cijelom procesu susrećete točno tri uloge: potpisni novčanik (private_keys_enabled: true), watch-only novčanik (private_keys_enabled: false) i privremenu PSBT datoteku kao nepotpisani ili potpisani prijedlog.",
      "Jednokratno uparivanje preko File → Export watch-only wallet prenosi javne deskriptore, adrese, povijest i oznake; obvezno ga provjeravate s getwalletinfo na Nodeu i ručnom usporedbom cijele adrese na oba ekrana.",
      "Svako plaćanje mora proći ručnu provjeru na offline potpisniku prije unosa lozinke: uspoređujete primatelja, iznos, rudarsku naknadu i povrat ostatka (change) jer online Node smije predlagati, ali ne i odlučivati.",
      "Prijenosni USB stick služi isključivo za prijenos između dva računala — nikada se ne miješa s backup medijima — a svaki znak fizičkog petljanja znači trenutačno zaustavljanje bez unosa ijedne lozinke.",
    ],
  },
  intro: [
    "U drugoj fazi ovog serijala namjerno ste sve radili na jednom računalu. Trebalo vam je da pod prstima osjetite kako Bitcoin Core stvara descriptor novčanik, kako radi Encrypt Wallet, koliko je duga lozinka potrebna i kako izgleda stvarna obnova iz GPG omotača. To je bila učionica.",
    "Ali računalo koje razgovara s internetom — pa makar na njemu bio čisti Debian i isključivo Bitcoin Core — nikada nije dobro konačno prebivalište za privatne ključeve vaše dugoročne štednje. Mrežni stog, driveri mrežne kartice, ažuriranja paketa i vanjski promet uvijek ostavljaju površinu napada. Ne morate vjerovati u filmske hakere da biste shvatili jednostavnu istinu: ključ koji nikada ne dodirne mrežnu karticu ne može biti ukraden kroz mrežni kabel.",
    "Za tu izolaciju ne trebate kupiti namjenski hardverski novčanik s logotipom bitcoina, ne trebate se vratiti na BIP39 riječi i ne trebate komercijalnu prateću aplikaciju. Dovoljna su dva obična Debian računala, Bitcoin Core v32.1 na oba i jedna mala PSBT datoteka koja prelazi s jednog stola na drugi pod vašim okom.",
  ],
  sections: [
    {
      heading:
        "Zašto jedno računalo nije kraj puta — i gdje točno leži granica povjerenja",
      body: [
        "Kada industrija priča o cold storageu, obično vam odmah nudi sliku malog USB uređaja s ekrančićem i dvadeset četiri riječi na čeličnoj pločici. Takav uređaj zaista odvaja ključ od vašeg preglednika. Ali usput kupujete i cijeli jedan Bitcoin-specifični lanac opskrbe: zatvoreni sigurnosni čip koji ne možete pregledati, vlastiti firmware proizvođača, prateću aplikaciju i trag kupnje koji vas povezuje s kriptovalutama.",
        "Postoji pošten prigovor koji svaki ozbiljan inženjer treba odmah staviti na stol: ni opće računalo s Debian Linuxom nije bezgrešno. Operacijski sustav opće namjene ima znatno više linija koda od malog mikrokontrolera, a prijenos datoteke putem USB memorije između dva računala predstavlja stvaran fizički most. Zato se ovdje ne uspoređuje neuredan svakodnevni laptop pun igrica i preglednika s najboljim hardverskim novčanikom. Uspoređujemo dva čista, namjenska Debian računala s minimalnim skupom paketa.",
        "Što dobivate kada granicu povjerenja povučete između dva takva obična računala? Online Node obavlja sav težak i mrežni posao: skida i validira blokove, održava veze s drugim čvorovima, čuva javne deskriptore i priprema nacrte transakcija. Offline potpisnik ne treba blockchain, ne treba Wi-Fi i ne treba mrežni kabel. Njegov je jedini zadatak čuvati šifrirani potpisni novčanik, pregledati prijedlog transakcije i dati kriptografski potpis.",
        "Ta granica povjerenja funkcionira i u suprotnom smjeru. Online Node nije slijepo pouzdani gospodar kojem offline potpisnik bespogovorno vjeruje. Upravo suprotno: cijela arhitektura pretpostavlja da bi online Node jednoga dana mogao biti kompromitiran ili ukraden. Ako napadač zauzme Node, može vidjeti vaše javne adrese, povijest transakcija i UTXO oznake koje ondje držite — zato i online okruženje štitimo i ne ostavljamo podatke otvorenima bez potrebe. Ali napadač s Nodea ne može potrošiti vaš bitcoin bez privatnih ključeva, niti može podvaliti lažnu transakciju ako offline potpisnik odbije potpisati naslijepo.",
      ],
      table: {
        columns: [
          "Podatak ili radnja",
          "Online Node",
          "Offline potpisnik",
        ],
        rows: [
          [
            "Validirani blokovi i chainstate",
            "Da — puni ili pruned čvor provjerava svako pravilo mreže",
            "Ne — ne mora preuzeti ni jedan jedini blok",
          ],
          [
            "Javni deskriptori i adrese (watch-only)",
            "Da — prati priljeve, stanja i UTXO skup",
            "Da — izvodi iste adrese iz vlastitih ključeva radi provjere",
          ],
          [
            "Lokalne UTXO oznake (Labels)",
            "Da — korisne pri odabiru kovanica (šifrirati u backupu GPG-om)",
            "Samo izvorne oznake ako su bile u novčaniku pri izradi",
          ],
          [
            "Privatni ključevi za trošenje (xprv)",
            "Strogo zabranjeno — nikada ne prelaze na Node",
            "Da — nastaju i ostaju isključivo ovdje, šifrirani u Coreu",
          ],
          [
            "Core wallet passphrase i GPG lozinke",
            "Strogo zabranjeno — nikad se ne upisuju na online stroj",
            "Unose se isključivo offline, neposredno pri potpisu ili obnovi",
          ],
          [
            "PSBT transakcija",
            "Kreira nepotpisani PSBT i emitira potpisani PSBT",
            "Provjerava svaki izlaz, potpisuje i sprema pod novim imenom",
          ],
        ],
      },
    },
    {
      heading: "Tri uloge novčanika koje ćete susresti u ovom sustavu",
      body: [
        "Najveća zbrka kod prvog susreta s odvojenim potpisivanjem nastaje kad ljudi misle da na dva računala imaju 'isti novčanik'. Nemate isti novčanik u smislu istih ovlasti. Susrećete tri strogo različita objekta, od kojih svaki ima svoju datoteku, svoju svrhu i svoj životni vijek.",
        "Prva uloga je potpisni novčanik na offline računalu. U njegovoj konfiguraciji stoji private_keys_enabled: true. Taj novčanik posjeduje tajni ključni materijal, zaključan Coreovom lozinkom od najmanje osam nasumičnih KeePassXC riječi. Samo on može proizvesti valjani potpis i samo iz njega nastaje vaša glavna GPG-šifrirana sigurnosna kopija za dugoročnu pohranu.",
        "Druga uloga je watch-only novčanik na online Nodeu. On nastaje izvoznom javnom slikom ili uvozom javnih deskriptora i u njegovom stanju stoji private_keys_enabled: false. Zna sve vaše javne adrese, prati potvrde i slaže UTXO-e za slanje, ali u njemu nema ni jednog privatnog ključa. Ako taj novčanik netko kopira s vašeg Nodea, dobio je vaše adrese i bilancu, ali ne i ključ za trošenje.",
        "Treća uloga zapravo uopće nije trajni novčanik nego privremena datoteka u formatu PSBT (Partially Signed Bitcoin Transaction). PSBT je standardizirani prijedlog transakcije. U trenutku kad krene s Nodea, u njemu stoje ulazi koje želite potrošiti, potrebni podaci o tim prethodnim izlazima (witness UTXO) kako bi potpisnik znao što potpisuje, odredišna adresa, povratna change adresa i rudarska naknada. Nije privatni ključ, ali nije ni bezazlen javni tekst: otkriva koje UTXO-e povezujete u jednu transakciju i kamo šaljete.",
      ],
      cards: [
        {
          title: "1. Offline potpisni novčanik",
          text: "Živi na računalu bez mreže (private_keys_enabled: true). Drži šifrirane privatne ključeve, provjerava prijedlog transakcije i dodaje potpis.",
        },
        {
          title: "2. Online watch-only novčanik",
          text: "Živi na vašem validirajućem Nodeu (private_keys_enabled: false). Prati stanje, vodi oznake UTXO-a, sastavlja nepotpisani PSBT i emitira gotov prijenos.",
        },
        {
          title: "3. Privremena PSBT datoteka",
          text: "Prijedlog transakcije na prijenosnom mediju. Putuje od Nodea do potpisnika bez ključeva, a vraća se s potpisom pod novim imenom i briše nakon emitiranja.",
        },
      ],
      dataCards: [
        {
          value: "2 računala",
          label: "obični 64-bitni Debian strojevi bez specijaliziranog Bitcoin hardvera",
        },
        {
          value: "0 xprv",
          label: "privatnih ključeva smije postojati na online Nodeu ili na prijenosnom USB-u",
        },
        {
          value: "4 polja",
          label: "provjeravate prije potpisa: primatelj, iznos, naknada i change adresa",
        },
        {
          value: "1 most",
          label: "namjenski prijenosni USB stick isključivo za watch-only izvoz i PSBT",
        },
      ],
      visualPosition: "bottom",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/offline-potpisivanje-node-i-psbt-inline.svg",
        title:
          "Granica povjerenja: jednokratno uparivanje i svako plaćanje kroz PSBT",
        caption:
          "Korak 1 (jednokratno) prenosi javni watch-only izvoz s offline potpisnika na Node. Korak 2 (za svako plaćanje) šalje nepotpisani PSBT prijedlog na provjeru i potpis pa ga vraća pod novim imenom na emitiranje.",
        alt: "Urednički dijagram toka podataka između online Nodea, prijenosnog USB mosta i offline potpisnika u Bitcoin Coreu v32.1",
      },
    },
    {
      heading:
        "Jednokratno uparivanje: Export watch-only wallet, getwalletinfo i usporedba pune adrese",
      body: [
        "Prije nego što napravite ijedan prijenos, online Node mora znati koje adrese pripadaju vašem offline potpisniku. To povezivanje radite samo jednom za taj novčanik — nema ponavljanja prije svake uplate jer deterministički descriptor novčanik na Nodeu sam izvodi tisuće budućih adresa za primanje i povrat.",
        "U Bitcoin Coreu v32.1 najčišći je put na offline potpisniku odabrati vaš vježbeni potpisni novčanik i kliknuti File → Export watch-only wallet. Bitcoin Core će spremiti javnu datoteku (primjerice watch-only.dat) izravno na prijenosni USB stick. Alternativno, napredniji korisnici mogu na praznom online novčaniku izrađenom s opcijom Disable Private Keys uvesti javne deskriptore putem importdescriptors, no Export watch-only wallet u Coreu v32.1 radi točno to jednim potezom i čuva urednu strukturu deskriptora.",
        "Odmah pri izvozu obratite pozornost na upozorenje koje vam Bitcoin Core prikazuje. Ta javna kopija ne sadrži privatne ključeve, ali sadrži vaše javne deskriptore, adrese, dosadašnju povijest transakcija i lokalne oznake iz adresara. Drugim riječima: svatko tko pročita watch-only.dat znat će točno koliko imate i koje su adrese vaše. Zato ga ne šaljete elektroničkom poštom, ne ostavljate na tuđim računalima i ne prenosite preko sticka koji sutra posuđujete kolegi.",
        "Na online Nodeu provjerite da ste na potpuno istoj Bitcoin mreži kao i na offline potpisniku (za vježbu Signet ili Regtest). Odaberite File → Restore Wallet i otvorite tu prenesenu watch-only.dat datoteku pod jasnim lokalnim imenom, primjerice VjezbaWatchOnly.",
        "Sada slijede dvije obvezne provjere koje nikada ne preskačete. Prvo, na Nodeu otvorite Window → Console, odaberite novoučitani watch-only novčanik i pokrenite naredbu getwalletinfo. Morate vlastitim očima vidjeti redak private_keys_enabled: false i potvrditi da je riječ o descriptor novčaniku (descriptors: true). Ako ondje ikada vidite true, stali ste na pogrešnom novčaniku ili ste greškom prenijeli pogrešnu datoteku.",
        "Drugo, prije nego što na bilo koju adresu s Nodea ikada pošaljete novčiće — pa čak i testne Signet satoshije — otvorite karticu Receive na Nodeu, stvorite prvu adresu za primanje i učinite isto na offline potpisniku. Usporedite cijelu adresu od prvog do zadnjeg znaka na oba zaslona. Ne samo prva četiri i zadnja četiri znaka. Cijelu adresu. Ta navika u sekundi razotkriva scenarij u kojem bi kompromitirani online Node pokušao prikazati tuđu adresu za uplatu.",
      ],
      codeBlocks: [
        {
          title:
            "Vježbena provjera watch-only novčanika na Nodeu (Core konzola ili Regtest/Signet CLI)",
          language: "bash",
          code: `# U grafičkoj konzoli Bitcoin Corea na Nodeu (Window -> Console) za odabrani watch-only novčanik:
getwalletinfo
# Potvrdite u ispisu:
#   "private_keys_enabled": false
#   "descriptors": true

# Pregled javnih deskriptora koji su uvezeni na Node (bez ikakvih privatnih ključeva):
listdescriptors

# Ekvivalent iz terminala na Signetu za vježbeni watch-only novčanik:
bitcoin-cli -signet -rpcwallet="VjezbaWatchOnly" getwalletinfo
bitcoin-cli -signet -rpcwallet="VjezbaWatchOnly" listdescriptors false`,
          warning:
            "Isključivo za prazni vježbeni novčanik na Regtestu ili Signetu bez stvarnih tajni. Na stvarnom Nodeu provjeravate isto pravilo: private_keys_enabled mora biti false, a prvih nekoliko adresa morate usporediti znak po znak s offline potpisnikom prije bilo kakve uplate.",
        },
      ],
    },
    {
      heading:
        "Cijeli ciklus plaćanja korak po korak (Signet i Regtest vježba)",
      body: [
        "Jednom kad je watch-only novčanik na Nodeu provjeren i uparen, više ne morate dirati offline potpisnik da biste primali uplate ili pratili potvrde. Offline stroj ostaje ugašen ili zaključan u ladici sve dok ne odlučite potrošiti dio sredstava.",
        "Kada želite poslati uplatu, cijeli ciklus izgleda ovako na vašem vježbenom Signet ili Regtest sustavu. Prvo na online Nodeu otvarate watch-only novčanik i na kartici Send upisujete adresu primatelja i iznos. Pametno je odmah uključiti Coin Control kako biste sami izabrali konkretan UTXO iz kojeg plaćate, te svjesno odredili rudarsku naknadu u sat/vB. Kako taj novčanik nema privatnih ključeva, gumb za izravno slanje je zamijenjen izradom PSBT-a (Create Unsigned). Spremite tu nepotpisanu .psbt datoteku na vaš namjenski prijenosni USB stick.",
        "Drugi korak je fizički prijenos. Odspojite prijenosni USB s Nodea, ubacite ga u offline potpisnik (na kojem su kabel i Wi-Fi isključeni) i učitajte nepotpisani PSBT u Bitcoin Core putem File → Load PSBT from file (ili iz međuspremnika unutar istog offline sustava).",
        "Treći korak je najvažniji dio cijelog sustava i tu nema žurbe. Prije nego što uopće upišete svoju Core wallet passphrase, na ekranu offline potpisnika provjeravate četiri stvari: (1) je li adresa primatelja znak po znak identična adresi koju ste dobili neovisnim kanalom od primatelja, (2) odgovara li iznos slanja točno onome što želite poslati, (3) je li rudarska naknada razumna (primjerice 282 satoshija u čistom testnom primjeru, a ne 0,25 BTC greškom ili podmetanjem), i (4) kamo ide ostatak (change izlaz). Bitcoin Core na offline potpisniku ima vlastite descriptore pa izravno prepoznaje je li povratna adresa zaista vaša. Ako vam ekran pokazuje dva vanjska izlaza umjesto jednog primatelja i vašeg povrata — ili ako ukupna naknada izgleda suludo visoka — odmah zatvarate prozor i ne potpisujete.",
        "Tek kad sva četiri podatka štimaju, kliknete Sign Tx, upišete svoju Core wallet passphrase i potpišete. Zatim odaberete Save… i potpisani PSBT spremate na prijenosni USB pod novim, jasnim imenom — primjerice placanje-01-potpisano.psbt — kako ga nikada ne biste pomiješali s izvornom nepotpisanom datotekom.",
        "Peti korak vraća vas na online Node. Ubacite prijenosni USB, otvorite potpisanu datoteku u watch-only novčaniku na Nodeu, zadnji put bacite oko na sažetak i kliknete Broadcast Tx. Vaš vlastiti Node predaje gotovu transakciju svojim peerovima na mreži i daje vam TXID putem kojeg odmah pratite prvu i sljedeće potvrde u vlastitom lancu blokova.",
      ],
      orderedItems: [
        "Priprema na online Nodeu: odaberite UTXO (Coin Control), unesite primatelja, iznos i naknadu te spremite nepotpisani .psbt na prijenosni USB.",
        "Prijenos na offline potpisnik: ubacite namjenski USB u offline računalo bez mreže i učitajte .psbt u Bitcoin Core.",
        "Obavezna provjera prije lozinke: usporedite punu adresu primatelja, iznos, rudarsku naknadu i potvrdite da se change izlaz vraća u vaš novčanik.",
        "Potpis i novo ime: kliknite Sign Tx, unesite Core lozinku i putem Save… spremite potpisani .psbt pod novim nazivom na USB.",
        "Povratak i emitiranje na Nodeu: učitajte potpisani .psbt u watch-only novčanik, odaberite Broadcast Tx i potvrdite TXID na vlastitom čvoru.",
      ],
      codeBlocks: [
        {
          title:
            "Vježbeni Regtest / Signet PSBT ciklus putem RPC konzole (bez stvarnog novca)",
          language: "bash",
          code: `# 1. NA ONLINE NODEU (watch-only novčanik): izrada nepotpisanog PSBT-a
#    Zamijenite adresu i iznos vašim vježbenim Signet/Regtest podacima:
walletcreatefundedpsbt [] '[{"tb1qPRIJATELJ_TEST_ADRESA": 0.05}]' 0 '{"fee_rate": 2}' true

# 2. NA OFFLINE POTPISNIKU: obavezni pregled sadržaja PSBT-a PRIJE potpisa
decodepsbt "<BASE64_NEPOTISANOG_PSBT>"
analyzepsbt "<BASE64_NEPOTISANOG_PSBT>"

# 3. NA OFFLINE POTPISNIKU: privremeno otključavanje (npr. 60 s) i potpisivanje
walletpassphrase "VAS-VJEZBENI-CORE-PASSPHRASE" 60
walletprocesspsbt "<BASE64_NEPOTISANOG_PSBT>"
walletlock

# 4. NA ONLINE NODEU: finalizacija i provjera gotovog hex-a za emitiranje
finalizepsbt "<BASE64_POTPISANOG_PSBT>"
# Vraća { "hex": "...", "complete": true } — tek tada šaljete putem sendrawtransaction`,
          warning:
            "Ovaj kod služi isključivo za učenje na izoliranom Regtest ili Signet vježbenom sustavu bez stvarnih tajni i bez stvarnog bitcoina. U stvarnom radu walletpassphrase nikada ne upisujte kao argument u shell povijest nego kroz GUI dijalog ili -stdin unos, i uvijek prvo provjerite svaki izlaz u decodepsbt / grafičkom pregledu prije potpisivanja.",
        },
      ],
      calloutTitle:
        "Nikad ne potpisujte naslijepo — ni kad mislite da poznajete vlastiti Node",
      callout:
        "Čitava svrha offline potpisnika pada u vodu ako na njemu samo mehanički kliknete Sign Tx jer 'ja sam to maloprije složio na Nodeu'. Ako je online Node kompromitiran, upravo je to trenutak u kojem će napadač tiho zamijeniti odredišnu adresu u PSBT datoteci ili povratni change preusmjeriti sebi. Offline potpisnik je zadnja točka ljudske i kriptografske kontrole — i vrijedi točno onoliko koliko pažljivo pročitate njegov zaslon.",
    },
    {
      heading:
        "Higijena prijenosnog USB-a i znakovi fizičkog petljanja kad morate odmah stati",
      body: [
        "Mnogi ljudi shvate zaštitu ključeva, a onda sve potkopaju jednim običnim USB stickom iz džepa. Onim istim na kojem nose prezentacije za posao, slike s mora, instalacijske ISO slike i povremeno backup.dat datoteku. To je najbrži način da prenesete zlonamjerni kod s tuđeg računala ili slučajno ostavite osjetljivu povijest novčanika tamo gdje ne pripada.",
        "Pravilo je jednostavno: za prijenos između online Nodea i offline potpisnika imate jedan jeftin, jasan, isključivo toj svrsi namijenjen prijenosni USB stick. Dok sama šifrirana .gpg kopija nije osjetljiv podatak i možete je slobodno čuvati gdje god želite (u oblaku, na NAS-u, e-poštom ili na optičkom disku), prijenosni USB most namjerno ostavljamo čist samo za watch-only.dat i PSBT datoteke kako ne bismo miješali svakodnevnu radnu razmjenu s dugoročnim arhivama niti gurali isti stick u tuđe ili uredske uređaje.",
        "Još je čistije kada na oba računala koristite privremenu mapu u radnoj memoriji (poput Private Workspace radnog prostora u sustavima Vault i Node) tako da ni nepotpisani ni potpisani PSBT ne ostaju trajno na internim diskovima nakon gašenja. Kad transakcija dobije potvrdu, obrišete privremene PSBT datoteke i s prijenosnog USB-a.",
        "Ali higijena nije samo softverska. Morate unaprijed donijeti jednu tvrdu odluku o tome što radite kad vam nešto fizički izgleda sumnjivo. Što ako iz ladice izvadite offline laptop i vidite da je vijak na donjem poklopcu ogreben, da sigurnosna naljepnica ne sjedi kako ste je zalijepili, da između sticka i utora stoji nepoznati mali adapter, da se BIOS izbornik pokreće drugačije nego inače ili da vam na offline računalu zasvijetli mrežni indikator koji bi trebao biti mrtav?",
        "U tom trenutku nema 'ajde da ipak brzo provjerim stanje'. Pravilo je bez iznimke: STANITE ODMAH. Ne upisujte svoju Core wallet passphrase. Ne upisujte GPG lozinku. Ne spajajte medij sa sigurnosnom kopijom na to računalo. Kompromitirani uređaj bez vaše lozinke ne može ništa ako mu sami ne otključate ključeve. Isključite taj stroj, uzmite čisto, neovisno računalo i provedite oporavak iz svojih odvojenih backupa.",
      ],
      table: {
        columns: [
          "Vrsta medija",
          "Jedina dopuštena namjena",
          "Što NIKADA ne smije na njega",
        ],
        rows: [
          [
            "Prijenosni USB most",
            "Jednokratni watch-only.dat i privremene .psbt datoteke između Nodea i potpisnika",
            "Neomotani wallet.dat potpisnika, KeePassXC lozinke, svakodnevni dokumenti",
          ],
          [
            "Backup medij (USB / CD-R)",
            "Šifrirani backup.gpg (i opcionalno šifrirani izvoz oznaka s Nodea) za dugoročnu pohranu",
            "Svakodnevne PSBT datoteke, lozinke u istom spremniku, ukapčanje u online računala",
          ],
          [
            "Dnevni USB stick",
            "Posao, fotografije, opće instalacije na svakodnevnom računalu",
            "Bilo kakav doticaj s offline potpisnikom, Nodeom ili backup datotekama",
          ],
        ],
      },
      calloutTitle: "Pravilo zaustavljanja spašava sustav",
      callout:
        "Zloćudni hardver ili preinačeni offline sustav često ne može doći do vaših sredstava sve dok mu sami ne utipkate lozinku. Ako vam se ikada učini da su računalo, USB port, BIOS ili prijenosni medij dirani — ne testirajte sreću. Odustanite od te sesije i obnovite novčanik na svježem računalu.",
    },
    {
      heading:
        "Tails kao opcionalni Live USB za offline okruženje: što rješava, a što ne",
      body: [
        "Često se javi pitanje: umjesto da Debian Stable instaliram na disk starog offline laptopa, mogu li za offline potpisnik jednostavno pokrenuti Tails s verificiranog USB sticka?",
        "Možete, i za određene situacije to ima jasnu logiku. Tails je Debian-temeljeni Live operacijski sustav koji se pokreće izravno s USB-a i u osnovnom načinu rada ne zapisuje tragove sesije na unutarnji disk računala. Nakon što ga ugasite, radna memorija se oslobađa, a na disku tog laptopa ne ostaju lokalne datoteke novčanika, povijest konzole ni zapisnici sesije (osim ako sami svjesno ne uključite Persistent Storage). Upravo u tom dijelu dijeli sličnu filozofiju amnezijske sesije u radnoj memoriji koju koristi i naš namjenski Vault sustav, o kojem ćemo detaljno u devetom dijelu.",
        "Ali nemojte od Tailsa praviti čarobni štit. Prvo, Tails je i dalje samo nosač operacijskog sustava — Bitcoin Core unutar njega i dalje je taj koji stvara ključeve, obrađuje wallet.dat i potpisuje PSBT transakcije. Morate strogo provjeriti PGP potpis samog Tails ISO-a i koristiti jednako provjereni Bitcoin Core v32.1.",
        "Drugo, i još važnije: niti jedan Live USB operacijski sustav ne može učiniti kompromitirani hardver pouzdanim. Ako je netko fizički ugradio keylogger u tipkovnicu, promijenio UEFI/BIOS firmware matične ploče ili preinačio čipove na tom računalu, Tails koji se diže u radnu memoriju i dalje radi na tom istom nepoštenom hardveru. Amnezijski sustav smanjuje ono što ostaje na disku nakon vas; ne liječi nepouzdano računalo koje ste posudili u internet kafiću.",
        "Zato je preporuka jasna: za većinu ljudi čisti Debian Stable na vlastitom, namjenskom offline računalu (ili namjenski Vault Live RAM sustav izravno skrojen za Bitcoin Core v32.1) ostaje najuredniji temelj. Tails birajte svjesno tek onda kada u svom modelu prijetnji želite upravo amnezijski USB sustav bez pisanja po disku.",
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Sve tvrdnje o ponašanju watch-only novčanika, naredbi getwalletinfo, radu s deskriptorima i PSBT toku provjerene su u službenoj dokumentaciji Bitcoin Corea v32.1 te aktualnim izdanjima Vault i Node sustava.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "Offline Signing Tutorial (v32.1) — službeni vodič za dva računala",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
        },
        {
          label: "PSBT dokumentacija (v32.1) — format i uloge u Coreu",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/psbt.md",
        },
        {
          label: "Output Descriptors (v32.1) — javni deskriptori i backup obveze",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/descriptors.md",
        },
        {
          label: "getwalletinfo — provjera private_keys_enabled i statusa novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/getwalletinfo/",
        },
        {
          label: "listdescriptors — ispis javnih i privatnih deskriptora",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/listdescriptors/",
        },
        {
          label: "importdescriptors — uvoz deskriptora u watch-only novčanik",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/importdescriptors/",
        },
        {
          label: "walletcreatefundedpsbt — priprema nepotpisanog PSBT-a na Nodeu",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/walletcreatefundedpsbt/",
        },
        {
          label: "walletprocesspsbt — potpisivanje PSBT-a na offline potpisniku",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/walletprocesspsbt/",
        },
        {
          label: "finalizepsbt — finalizacija potpisanog PSBT-a prije emitiranja",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/rawtransactions/finalizepsbt/",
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
      "Prije nego što u sljedećem koraku upoznate namjenske sustave Vault i Node ili krenete prema stvarnom bitcoinu, potvrdite da ste cijeli krug na dva odvojena vježbena računala zaista odradili:",
    items: [
      "Izvezli ste javni watch-only novčanik (File → Export watch-only wallet) s offline potpisnika i otvorili ga na online Nodeu na istoj mreži.",
      "U Core konzoli na Nodeu pokrenuli ste getwalletinfo i potvrdili da piše private_keys_enabled: false.",
      "Znak po znak ste usporedili cijelu prvu adresu za primanje na online Nodeu i na offline potpisniku prije bilo kakvog slanja testnih novčića.",
      "Proveli ste barem jedno puno plaćanje na Signetu ili Regtestu: izrada PSBT-a na Nodeu → provjera primatelja, iznosa, naknade i change adrese na offline potpisniku → potpis i spremanje pod novim imenom → Broadcast Tx na Nodeu.",
      "Odvojili ste namjenski prijenosni USB stick samo za razmjenu watch-only i PSBT datoteka, odvojeno od svakodnevnih računala i pohrane lozinki.",
    ],
  },
  faq: [
    {
      question:
        "Moram li ponovno izvoziti watch-only datoteku nakon svake nove adrese ili transakcije?",
      answer:
        "Ne. Moderni Bitcoin Core descriptor novčanici deterministički izvode sve buduće adrese za primanje i adrese za povrat ostatka iz istih javnih deskriptora. Jedan watch-only izvoz na početku dovoljan je da online Node trajno prati sve buduće priljeve i trošenja tog novčanika.",
    },
    {
      question:
        "Što ako netko ukrade moj prijenosni USB stick dok je na njemu watch-only.dat ili PSBT?",
      answer:
        "Ne može potrošiti vaš bitcoin jer ni watch-only.dat ni nepotpisani ili potpisani PSBT ne sadrže privatne ključeve. Međutim, watch-only.dat otkriva vaše javne deskriptore, sve adrese, povijest transakcija i lokalne oznake, dok PSBT otkriva konkretne UTXO-e i odredište transakcije. Zato prijenosni USB čuvate pod kontrolom i brišete privremene datoteke čim više nisu potrebne.",
    },
    {
      question:
        "Zašto potpisani PSBT na offline računalu moram spremiti pod novim imenom umjesto da prepišem izvornu datoteku?",
      answer:
        "Spremanje pod novim imenom (npr. placanje-potpisano.psbt) jasno razdvaja nepotpisani prijedlog od potpisanog rezultata, sprječava zabunu kad imate više pokušaja ili multisig krugova i štiti vas od situacije u kojoj na Node greškom vratite stari nepotpisani nacrt.",
    },
    {
      question:
        "Mogu li umjesto dva posebna računala koristiti virtualni stroj na svom svakodnevnom laptopu?",
      answer:
        "Za vježbu na praznom Signet ili Regtest novčaniku — da, to je odličan način da naučite mehaniku bez ikakvog rizika. Za stvarnu ušteđevinu — ne. Virtualni stroj dijeli memoriju, tipkovnicu, zaslon i hardver s host sustavom koji je spojen na internet; ako je host zaražen, izolacija virtualnog stroja ne spašava vaše lozinke ni ključeve.",
    },
    {
      question:
        "Ako koristim Tails na USB-u za offline potpisivanje, trebam li i dalje vanjski backup wallet.dat datoteke?",
      answer:
        "Obavezno. Upravo zato što je Tails po zadanim postavkama amnezijski, gašenje računala briše sve iz radne memorije. Bez prethodno spremljene i provjerene GPG-šifrirane sigurnosne kopije vašeg potpisnog novčanika na odvojenom backup mediju, gubitkom sesije gubite i pristup novčaniku.",
    },
  ],
  disclaimer:
    "Ovaj tekst je edukativni vodič o arhitekturi odvojenog offline potpisivanja i PSBT tijeka u Bitcoin Coreu v32.1. Svi primjeri naredbi služe isključivo za prazne vježbene sustave na Regtestu ili Signetu. Ne predstavlja investicijski, pravni ni porezni savjet.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Želite provjeriti granicu povjerenja u svom sustavu prije prelaska na stvarni saldo?",
  finalCtaPrompt:
    "U uvodnom razgovoru možemo zajedno proći kroz uloge vašeg Nodea, offline potpisnika, prijenosnog USB-a i planirane provjere prije potpisa. Nikada ne šaljete privatne ključeve, wallet.dat datoteke, watch-only izvoze, PSBT datoteke, lozinke ni iznose.",
  finalCtaNote:
    "Savjetovanje ne prima, ne pohranjuje i ne rekonstruira vaše tajne niti ikada preuzima kontrolu nad vašim bitcoinom.",
}
