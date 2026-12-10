import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const vlastitiNodeSafetyNote =
  "Ovaj vodič objašnjava ulogu vlastitog Bitcoin Core čvora u arhitekturi dugoročne štednje, a ne recept za kopiranje nad stvarnim sredstvima. Prije prijenosa ozbiljnog iznosa cijeli tok praćenja, potpisivanja i obnove provjerite na testnoj mreži Signet ili s beznačajnim iznosom. Savjetovanje nikada ne traži privatni ključ, wallet backup datoteku, wallet passphrase ni pristup vašim uređajima."

export const vlastitiBitcoinCoreNodeProvjeraGuide: Guide = {
  slug: "vlastiti-bitcoin-core-node-provjera",
  title:
    "Vlastiti Bitcoin Core node: zašto provjera pripada u sustav skrbništva",
  eyebrow: "FAZA I · DIO 04 · PRVI PRINCIPI",
  seoTitle:
    "Vlastiti Bitcoin Core node: zašto provjera pripada u sustav skrbništva",
  ogTitle:
    "Vlastiti Bitcoin Core node: zašto provjera pripada u sustav skrbništva",
  ogDescription:
    "Zašto vlastiti Bitcoin Core node nije hobi sa strane nego dio modela skrbništva, koliko košta kompromis Electruma i kada odabrati archival ili pruned čvor.",
  metaDescription:
    "Uloga vlastitog Bitcoin Core v32.1 čvora u samostalnoj pohrani: provjera konsenzusa, cijena laganih novčanika, IBD, archival vs. pruned node, rescanblockchain i prijenos blocks/chainstate mapa.",
  excerpt:
    "Posjedovanje privatnog ključa rješava samo polovicu problema. Ako tuđi poslužitelj odlučuje koje transakcije postoje i koliko potvrda imaju, provjeru ste izbacili iz vlastitog skrbništva.",
  category: "Sigurnost i obitelj",
  difficulty: "Srednje",
  freshness: "stabilno",
  theme: "security",
  safetyNote: vlastitiNodeSafetyNote,
  securityReviewDate: "08.12.2026.",
  order: 114,
  readingMinutes: 15,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  series: {
    id: "bitcoin-core-self-custody",
    phase: 1,
    phaseTitle: "Faza I · Prvi principi",
    part: 4,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "bip39-ili-bitcoin-core-wallet-datoteka",
    nextSlug: "debian-linux-i-verifikacija-bitcoin-core",
  },
  practicalQuestion:
    "Kada otvorite svoj novčanik i vidite saldo, koje računalo na svijetu zaista zna da ti izlazi postoje na valjanom Bitcoin lancu — vaše ili tuđe?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "samostalna-pohrana-ili-skrbnik",
    "bip39-ili-bitcoin-core-wallet-datoteka",
    "debian-linux-i-verifikacija-bitcoin-core",
  ],
  cover: {
    webpSrc: "/images/self-custody/vlastiti-bitcoin-core-node-provjera-cover.webp",
    src: "/images/self-custody/vlastiti-bitcoin-core-node-provjera-cover.jpg",
    alt: "Masivni stup od klesanog mediteranskog vapnenca u sunčanom dvorištu povezan urezanim kamenim kanalima s manjim mjedenim utezima sa strane",
    position: "50% 50%",
    caption:
      "Jedan potpuno validirajući čvor u središtu sustava provjerava pravila mreže za sve neovisne offline potpisnike.",
    artPrompt:
      "A solid carved limestone pillar standing firmly in the center of a sunlit Mediterranean stone courtyard, connected by fine inlaid stone channels to several small brass weights on the side, symbolizing one full validating node serving independent offline signers. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "network",
    title: "Što vlastiti Bitcoin Core node povezuje u jednu cjelinu",
    center: "Bitcoin Core v32.1 · Vlastiti čvor",
    nodes: [
      "Provjera pravila od geneze",
      "Lokalni UTXO skup (chainstate)",
      "Watch-only koordinator i PSBT",
      "Privatnost adresa bez curenja",
      "Podrška za više offline potpisnika",
    ],
    caption:
      "U Bitcoin Coreu validator konsenzusa i novčanik ne razgovaraju preko tuđeg API-ja. Novčanik stoji izravno na lokalno provjerenom stanju mreže.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Bitcoin Core nije samo novčanik niti samo alat za entuzijaste koji žele pomoći mreži — to je referentni validator konsenzusa i novčanik u istom programu.",
      "Bez vlastite provjere, privatni ključ držite sami, ali tuđem poslužitelju vjerujete za stanje, broj potvrda, valjanost pravila i popis vlastitih adresa.",
      "Lagani novčanici poput Electruma nude start u pet minuta, ali taj komfor plaćate curenjem klastera adresa poslužitelju i posrednim povjerenjem u njegov pogled na lanac.",
      "Početna sinkronizacija (IBD) nije greška sučelja nego cijena neovisnosti: računalo od prvog bloka samo dokazuje povijest i gradi vlastiti chainstate.",
      "I archival i pruned čvor jednako validiraju svaki blok; razlikuje ih čuvanje starih blokova na disku i mogućnost naredbe rescanblockchain ispod granice pruneheight.",
    ],
  },
  intro: [
    "Gotovo svatko tko krene u samostalnu pohranu doživi isti trenutak lažnog olakšanja. Izvadite novi uređaj iz kutije, priključite ga na laptop, otvorite prateću aplikaciju ili Electrum i u roku od deset sekundi zasvijetli zelena točkica. Na zaslonu stoji točan saldo. Ispod njega uredan popis transakcija i šest potvrda.",
    "U tom trenutku čovjek obično pomisli da je zatvorio krug. Više ne drži bitcoin na mjenjačnici. Ima svoje ključeve. Ne vjeruje nikome.",
    "Samo što to nije točno. Jer ako zastanete i pitate tko je vašem računalu upravo rekao da ta transakcija uopće postoji, da je u najdužem valjanom lancu i da nitko nije potajno promijenio pravila mreže, odgovor je neugodan. Niste to provjerili vi. Rekao vam je nečiji tuđi poslužitelj na internetu, a vaš je ekran to pristojno prenio.",
  ],
  sections: [
    {
      heading: "Zabluda da je provjera mreže odvojena od čuvanja ključeva",
      body: [
        "U Bitcoin kulturi godinama kruži rečenica koju ponavljaju čak i iskusni korisnici: Bitcoin Core je sjajan kao čvor, ali grozan kao novčanik. Tu rečenicu najčešće čujete od ljudi koji su navikli na šarene aplikacije s brzim grafikonima i nikad nisu zastali pitati što se zapravo događa ispod sučelja.",
        "Takva podjela promašuje srž onoga što Bitcoin Core jest. Bitcoin Core nije potrošački novčanik kojem je netko naknadno dodao opciju provjere mreže, niti je puki mrežni čvor na koji je netko nespretno zalijepio tipke za slanje. To je referentna implementacija Bitcoinovih pravila konsenzusa i novčanik unutar istog programa.",
        "Razlika nije kozmetička. Kada pokrenete vlastiti Bitcoin Core čvor, vaš watch-only koordinator ili lokalni novčanik ne šalje upit vanjskom API-ju s pitanjem koliko imam sredstava. On čita stanje izravno iz UTXO skupa koji je vaše vlastito računalo sastavilo provjeravajući svaki blok od geneze.",
        "Čak i ozbiljne institucije koje privatne ključeve drže u specijaliziranim modulima ili zasebnim offline ceremonijama i dalje se oslanjaju na Bitcoin Core da provjerava lanac, prati nepotrošene izlaze, slaže transakcije i emitira potpisani rezultat. Zato provjera ne pripada na rub priče kao neobavezni tehnički hobi za napredne. Ona pripada ravno u središte sustava skrbništva.",
      ],
      dataCards: [
        {
          value: "1 program",
          label: "referentni validator konsenzusa i upravljač novčanikom bez vanjskog posrednika",
        },
        {
          value: "0 upita",
          label: "tuđim blok-istraživačima ili javnim poslužiteljima za provjeru vlastitog salda",
        },
        {
          value: "Od bloka #0",
          label: "svaki potpis i svako pravilo ponude od 21 milijun provjeravaju se lokalno",
        },
      ],
    },
    {
      heading: "Electrum i lagani novčanici: stvarna cijena brzog početka",
      body: [
        "Najpošteniji argument u korist laganih novčanika poput zadanog Electruma nije ideološki, nego praktičan. Ne biraju ih ljudi zato što vole ovisiti o drugima. Biraju ih zato što nakon instalacije rade za pet minuta. Nema čekanja da se preuzmu stotine gigabajta povijesti, ne treba vam veći disk i ne morate razmišljati o sinkronizaciji.",
        "Za prvi test s beznačajnim iznosom ili za učenje osnovnih pojmova, taj kompromis može biti razumljiv. Ali za dugoročnu štednju morate pogledati račun koji za tih pet minuta udobnosti plaćate u tišini.",
        "Prvi trošak je privatnost. Kada se standardni Electrum klijent ili lagani novčanik spoji na javni poslužitelj kako bi prikazao stanje, on tom poslužitelju šalje popis skript-hasheva vaših adresa. Time u istom dahu otkrivate koje adrese pripadaju istom novčaniku, koliki je njihov zajednički saldo, kada provjeravate stanje i s koje mrežne lokacije dolazite.",
        "Drugi trošak je posredno povjerenje. Lagani novčanik vidi zaglavlja blokova ili se oslanja na sažetke koje mu servira poslužitelj. On ne provjerava sve transakcije u bloku niti može samostalno odbaciti suptilno krivotvorenu povijest ili cenzuriranu nepotvrđenu transakciju ako poslužitelj odluči prikazati nepotpunu sliku.",
        "Netko će odmah prigovoriti: pa mogu spojiti Electrum ili Sparrow na vlastiti Electrum poslužitelj iznad svog Bitcoin Core čvora. Istina, time zatvarate curenje prema tuđim poslužiteljima. Ali pogledajte što ste time napravili. Već vrtite Bitcoin Core, pa ste na njega dodali još jedan indeksirajući sloj i dodatnu aplikaciju novčanika koju morate ažurirati, nadzirati i usklađivati pri obnovi. Zašto graditi most do vlastite kuće kad već stojite u njoj?",
      ],
      table: {
        columns: [
          "Svojstvo",
          "Lagani novčanik na tuđem poslužitelju",
          "Vlastiti Bitcoin Core node",
        ],
        rows: [
          [
            "Vrijeme do prvog prikaza",
            "Nekoliko minuta nakon instalacije",
            "Tek nakon početne sinkronizacije (IBD)",
          ],
          [
            "Tko provjerava pravila konsenzusa",
            "Poslužitelj kojem se klijent spaja",
            "Vaše računalo od prvog bloka",
          ],
          [
            "Tko vidi povezane adrese i saldo",
            "Operator poslužitelja (uz IP ako nije skriven)",
            "Samo vaše lokalno računalo",
          ],
          [
            "Dostupnost u trenutku gužve",
            "Ovisite o opterećenju i pravilima tuđe infrastrukture",
            "Vaš čvor radi neovisno o tuđem poslužitelju",
          ],
          [
            "Uloga u ozbiljnoj štednji",
            "Prihvatljivo samo za mali iznos ili učenje",
            "Temeljni sloj za dugoročni sustav skrbništva",
          ],
        ],
      },
      calloutTitle: "Brzina bez dokaza je tuđe obećanje",
      callout:
        "Kad vam neka aplikacija u trideset sekundi pokaže stanje novčanika na Bitcoin mreži, to nije čudo modernog inženjeringa. To je znak da je provjeru obavio netko drugi i da ste njegov odgovor prihvatili na riječ.",
    },
    {
      heading: "Početna sinkronizacija (IBD) nije smetnja, nego osobina suvereniteta",
      body: [
        "Potrošački softver istrenirao nas je da svako čekanje doživimo kao kvar. Ako se aplikacija ne otvori odmah, mislimo da je spora ili loše napisana.",
        "U Bitcoinu vrijedi obrnuto pravilo. Početna sinkronizacija, odnosno Initial Block Download (IBD), jedini je trenutak u kojem od nule provjeravate da novac koji primate stvarno pripada jedinom lancu koji poštuje pravila mreže.",
        "Tijekom IBD-a vaše računalo preuzima blokove od susjednih čvorova na peer-to-peer mreži, provjerava svaki dokaz rada, strukturu blokova, pravila ponude kako nijedan blok ne bi stvorio nepostojeće kovanice te valjanost transakcija (uz mogućnost da u postavkama isključite assumevalid ako želite provjeriti i sve najstarije povijesne potpise). Paralelno gradi vlastiti chainstate — bazu svih trenutačno nepotrošenih izlaza (UTXO) na mreži.",
        "Da, to traje. Ovisno o brzini procesora, diska i internetske veze, traje od nekoliko sati do dan ili dva. Ali ključna je činjenica koju ljudi u panici zaboravljaju: IBD radite jednom.",
        "Ne sinkronizirate lanac od 2009. godine svaki put kad želite nekome poslati transakciju. Nakon što čvor jednom uhvati vrh lanca, dnevno održavanje svodi se na provjeru novih blokova koji stižu otprilike svakih deset minuta. Strpljenje od jednog vikenda kupuje godine rada u kojima nijedna aplikacija ne stoji između vas i mreže.",
      ],
    },
    {
      heading: "Archival full node ili pruned node: gdje leži stvarna razlika",
      body: [
        "Čim netko čuje da čvor skida cijeli blockchain, odmah postavlja pitanje o veličini diska. I tu nastaje druga velika zabluda: uvjerenje da pruned node ne provjerava sve blokove ili da pruža neku polovičnu, manje vrijednu sigurnost.",
        "To je potpuno pogrešno. Pruned node u Bitcoin Coreu prolazi identičan IBD kao i archival full node. Preuzima svaki blok od geneze, provjerava svako pravilo konsenzusa i gradi isti potpuni UTXO skup. Razlika ne nastaje tijekom provjere, nego tek nakon što je blok već dokazan kao valjan.",
        "Dok archival full node na disku trajno čuva sve sirove blokove u mapi blocks, pruned node nakon validacije briše najstarije blokove kako bi ostao unutar zadanog ograničenja prostora i zadržava samo noviji prozor iznad visine koju Bitcoin Core naziva pruneheight.",
        "Zašto onda za glavni koordinator dugoročne štednje i dalje prednost dajem archival čvoru? Odgovor je u obnovi i naredbi rescanblockchain. U Bitcoin Coreu v32.1, ako za pet ili deset godina na pruned čvoru uvozite starije deskriptore ili obnavljate stariju kopiju novčanika čije se transakcije nalaze u blokovima ispod pruneheight granice, čvor će odbiti ponovno skeniranje (kako je izričito propisano u službenoj dokumentaciji i implementirano u src/wallet/rpc/transactions.cpp) jer tih blokova na disku više nema.",
        "U takvoj situaciji niste izgubili bitcoin, ali usred stresne obnove morate ponovno preuzimati povijesne blokove od početka ili imati spremljenu noviju backup datoteku novčanika koja već sadrži zabilježenu povijest transakcija. Na arhivskom čvoru rescanblockchain prolazi kroz bilo koju visinu izravno s lokalnog diska.",
        "Pruned node ostaje izvrstan alat za učenje na računalu s manjim SSD-om i za početak rada u Fazi II bez troška novog hardvera. Jednostavno trebate znati koju granicu time prihvaćate.",
      ],
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/vlastiti-bitcoin-core-node-provjera-inline.svg",
        title: "Archival Full Node i Pruned Node u Bitcoin Coreu v32.1",
        caption:
          "Oba načina provode jednaku punu validaciju svakog bloka od geneze. Razlika se pojavljuje kod obnove starijih novčanika jer pruned čvor briše sirove blokove ispod pruneheight granice.",
        alt: "Usporedni dijagram arhivskog i pruned Bitcoin Core čvora s prikazom pune validacije od geneze i granice pruneheight za naredbu rescanblockchain",
      },
      table: {
        columns: ["Kriterij", "Archival Full Node", "Pruned Node"],
        rows: [
          [
            "Provjera konsenzusa (IBD)",
            "Potpuna od prvog bloka do vrha",
            "Potpuna od prvog bloka do vrha",
          ],
          [
            "Aktivni UTXO skup (chainstate)",
            "Potpun i lokalno održavan",
            "Potpun i lokalno održavan",
          ],
          [
            "Stari blokovi na disku",
            "Svi sačuvani od geneze",
            "Obrisani ispod granice pruneheight",
          ],
          [
            "rescanblockchain na staru visinu",
            "Radi odmah izravno s lokalnog diska",
            "Odbija visine ispod pruneheight (traži novi IBD)",
          ],
          [
            "Najbolja primjena",
            "Trajni online koordinator dugoročne štednje",
            "Početak na laptopu s ograničenim prostorom na disku",
          ],
        ],
      },
    },
    {
      heading: "Kako sačuvati već obavljeni validacijski rad",
      body: [
        "Jedan od praktičnijih uvida koji dobijete tek kad stvarno koristite Bitcoin Core jest koliko je vrijedan rad koji je vaše računalo već obavilo. Ako ste jednom prošli IBD, vi na disku već posjedujete provjerenu povijest mreže.",
        "U podatkovnoj mapi Bitcoin Corea glavninu tog posla čuvaju dvije mape: blocks i chainstate. Mapa blocks sadrži sirove podatke blokova koje ste preuzeli i validirali, dok chainstate čuva trenutačni skup svih nepotrošenih izlaza potrebnih za provjeru novih transakcija.",
        "U tim mapama nema vaših privatnih ključeva, nema vaše lozinke i nema zapisa o tome koje adrese pripadaju vama (osim ako na istom uređaju držite i novčanike u zasebnoj mapi wallets). To je čista, javna, već provjerena istina mreže.",
        "Kada za nekoliko godina zamijenite računalo online koordinatora ili podignete drugi čvor u obitelji, ne morate iznova trošiti dane na preuzimanje stotina gigabajta preko interneta. Kod arhivskog čvora dovoljno je nakon čistog gašenja Bitcoin Corea prenijeti vaše već provjerene mape blocks i chainstate na novi disk i pokrenuti čvor, koji zatim samo dovrši provjeru novih blokova nastalih u međuvremenu.",
      ],
      cards: [
        {
          title: "Mapa blocks",
          text: "Sadrži sirove blokove koje je vaš čvor već preuzeo i validirao. Može se izravno prenijeti na novi arhivski čvor bez ponovnog skidanja s interneta.",
        },
        {
          title: "Mapa chainstate",
          text: "Baza trenutačno važećih UTXO izlaza. Zajedno s mapom blocks čuva obavljeni validacijski rad nakon čistog gašenja programa.",
        },
        {
          title: "Odvojena mapa wallets",
          text: "Privatni podaci, deskriptori i lokalne oznake žive odvojeno od lanca blokova i imaju vlastitu strategiju sigurnosnih kopija.",
        },
      ],
    },
    {
      heading: "Jedan provjereni čvor može služiti više offline potpisnika",
      body: [
        "Druga česta briga zvuči ovako: ako imam zaseban potpisnik za svoju dugoročnu štednju, drugi za obiteljsku pričuvu i možda treći za testiranje ili poslovnu rezervu, zar svaki od njih mora skidati blockchain?",
        "Ne mora. Ni blizu.",
        "Offline potpisnici nikada ne trebaju preuzeti niti jedan blok. Njihova jedina zadaća jest čuvati privatne ključeve na čistom Linux uređaju bez mrežne veze, provjeriti detalje transakcije unutar PSBT datoteke i staviti potpis. Svu težinu praćenja lanca i sastavljanja transakcija nosi jedan online koordinator spojen na vaš vlastiti Bitcoin Core čvor.",
        "U praksi to znači da na tom jednom provjerenom online čvoru možete otvoriti više potpuno odvojenih watch-only novčanika — svaki s vlastitim javnim deskriptorima i lokalnim oznakama, bez ijednog privatnog ključa za trošenje. Jedan provjereni lanac blokova tako opslužuje više neovisnih hladnih potpisnika bez umnožavanja mrežne izloženosti i bez ponavljanja sinkronizacije.",
        "Upravo tako radi i naš model Node i Vault sustava: jedan namjenski online Node drži punu provjeru mreže i watch-only koordinaciju, dok offline potpisnik ostaje tih, odvojen od mreže i neovisan o veličini blockchaina.",
      ],
      calloutTitle: "Jedno sidro, odvojena odgovornost",
      callout:
        "Vlastiti node je sidro istine o mreži. Koliko ćete odvojenih novčanika i offline potpisnika nasloniti na to sidro ovisi o vašoj podjeli novca, a ne o tome imate li mjesta za tri kopije blockchaina.",
    },
    {
      heading: "Gdje su granice ove preporuke i što preskočiti",
      body: [
        "Kao i svaki drugi dio arhitekture, ni vlastiti čvor nije čarobni štit. On ne može popraviti kompromitiran operacijski sustav na koji ste ga instalirali bez provjere PGP potpisa i SHA-256 sažetka. Ne može spasiti sredstva ako ste privatne ključeve držali na računalu spojenom na internet. I ne može nadoknaditi neprovjerenu sigurnosnu kopiju.",
        "Osim toga, za sitne iznose za svakodnevno trošenje na mobitelu nećete sa sobom nositi stolno računalo s arhivskim čvorom. Ta razina novca ima drukčiji model rizika i gubitak mobitela ne smije biti životna katastrofa. Ovaj tekst govori o dugoročnoj štednji i glavnom obiteljskom saldu.",
        "Također ne vidim potrebu kupovati skupe zatvorene ili poluzatvorene \"node u kutiji\" uređaje prepune dodataka, web-ploča, kontejnera i desetaka servisa koji vam ne trebaju samo zato da biste pokrenuli Bitcoin Core. Obično rabljeno ili novo računalo s čistim Debian Linuxom i izravno provjerenim Bitcoin Coreom v32.1 daje vam manje slojeva između vas i konsenzusa, lakše održavanje i nultu ovisnost o tuđem sučelju.",
      ],
      items: [
        "Vlastiti node ne štiti ključeve ako se oni nalaze na kompromitiranom online računalu",
        "Pruned node je odličan za početak na manjem disku, ali nije najpraktičniji za dugoročni oporavak starih backupa bez ponovnog skidanja lanca",
        "Ne trebate specijalizirani brendirani uređaj da biste pokrenuli Bitcoin Core — obično računalo i čisti Debian rade izravnije",
        "Sitna dnevna potrošnja ima drukčiju granicu praktičnosti od dugoročne štednje",
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Sve tvrdnje o ponašanju Bitcoin Core čvora, granici pruneheight, naredbi rescanblockchain te radu s deskriptorima i PSBT-om usklađene su s dokumentacijom i izvornim kodom izdanja Bitcoin Core v32.1 te aktualnim izdanjima Vault i Node sustava.",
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
          label: "rescanblockchain — granice skeniranja na pruned čvoru",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/rescanblockchain/",
        },
        {
          label: "transactions.cpp (v32.1) — implementacija rescan provjere",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/wallet/rpc/transactions.cpp",
        },
        {
          label: "getwalletinfo — pregled stanja i visine sinkronizacije novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/getwalletinfo/",
        },
        {
          label: "importdescriptors — uvoz deskriptora i opcije skeniranja",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/importdescriptors/",
        },
        {
          label: "Managing Wallets (v32.1) — službene upute za novčanike i backup",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "PSBT dokumentacija (v32.1) — odvajanje koordinatora i potpisnika",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/psbt.md",
        },
        {
          label: "Offline Signing Tutorial (v32.1) — rad bez ključeva na online čvoru",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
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
      "Prije nego što u Fazi II krenete na instalaciju čistog Debiana i provjeru potpisa Bitcoin Corea, provjerite je li vam ovih pet stvari jasno bez nagađanja.",
    items: [
      "Razumijete zašto posjedovanje privatnog ključa bez vlastite provjere lanca i dalje ostavlja povjerenje u tuđem poslužitelju.",
      "Znate što dobivate, a što gubite korištenjem laganog novčanika poput Electruma u odnosu na vlastiti Bitcoin Core node.",
      "Razlikujete punu konsenzusnu validaciju (koju rade i archival i pruned čvor) od čuvanja starih blokova za budući rescanblockchain.",
      "Znate da offline potpisnik ne treba sinkronizirati blockchain jer svu provjeru i watch-only koordinaciju nosi jedan online čvor.",
      "Spremni ste odvojiti jedno obično računalo i dopustiti mu da jednom prođe početnu sinkronizaciju bez žurbe.",
    ],
  },
  faq: [
    {
      question:
        "Provjerava li pruned node jednako sigurno kao archival full node?",
      answer:
        "Da. Pruned node prolazi potpuno isti IBD od bloka #0 i provjerava svako pravilo konsenzusa i svaki potpis. Razlika je samo u tome što nakon provjere briše stare blokove s diska. Nedostatak se vidi tek kod kasnijeg uvoza starog novčanika ili deskriptora kad rescanblockchain ne može proći ispod pruneheight granice bez novog preuzimanja blokova.",
    },
    {
      question:
        "Zašto ne bih jednostavno spojio Sparrow ili Electrum na svoj vlastiti Electrum poslužitelj?",
      answer:
        "To jest puno bolje od spajanja na tuđi javni poslužitelj jer uklanja curenje adresa trećoj strani. No time iznad Bitcoin Core čvora dodajete još jedan poslužiteljski proces, dodatnu bazu indeksa i još jedan vanjski novčanik. Ako vam je cilj najmanji broj slojeva za održavanje kroz desetljeća, Bitcoin Coreov ugrađeni descriptor i watch-only novčanik uklanja tu suvišnu posredničku opremu.",
    },
    {
      question:
        "Mora li svaki moj offline potpisnik imati vlastiti sinkronizirani čvor?",
      answer:
        "Ne. Offline potpisnik uopće ne treba imati blockchain ni mrežnu vezu. Dovoljan je jedan sinkronizirani online Bitcoin Core node koji za svaki potpisnik drži zaseban watch-only novčanik i priprema PSBT datoteke.",
    },
    {
      question:
        "Što se dogodi s već preuzetim blokovima ako za tri godine kupim novo računalo za čvor?",
      answer:
        "Ne morate ponovno preuzimati cijeli blockchain preko interneta. Nakon čistog gašenja Bitcoin Corea možete prenijeti postojeće mape blocks i chainstate na novi uređaj i čvor će nastaviti provjeru samo od visine na kojoj je stao.",
    },
    {
      question:
        "Koliko je vremena potrebno da vlastiti Bitcoin Core čvor postane spreman za rad?",
      answer:
        "To ovisi o brzini procesora, diska (SSD je znatno brži od mehaničkog diska) i internetske veze — obično od pola dana do dva dana za prvu sinkronizaciju. Za vježbu na mreži Signet u Fazi II sinkronizacija traje tek nekoliko minuta, pa cijeli sustav možete učiti odmah dok se glavni čvor sinkronizira u pozadini.",
    },
  ],
  disclaimer:
    "Ovaj vodič ima edukativnu svrhu i objašnjava ulogu vlastitog čvora u arhitekturi dugoročnog skrbništva. Ne objavljuje gotove naredbe za rad sa stvarnim sredstvima i ne zamjenjuje provjeru na testnoj mreži prije prijenosa značajnih iznosa.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Niste sigurni kako posložiti čvor, koordinator i offline potpisnik?",
  finalCtaPrompt:
    "U individualnom razgovoru (Value for Value, bez plaćanja unaprijed) možemo proći vašu opremu, plan za archival ili pruned čvor i podjelu uloga prije nego što krenete u postavljanje. Nikada ne šaljete privatne ključeve, backup datoteke, lozinke ni iznose.",
  finalCtaNote:
    "Savjetovanje radi po Value for Value principu i nikada ne preuzima kontrolu nad vašim sredstvima niti traži pristup uređajima.",
}
