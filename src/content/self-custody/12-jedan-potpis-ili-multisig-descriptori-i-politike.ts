import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const multisigDescriptoriSafetyNote =
  "Ovaj vodič objašnjava arhitekturu ovlasti trošenja, output descriptore, Taproot politike i vremenski odgođeni oporavak u Bitcoin Coreu v32.1. Nije gotov predložak za kopiranje nad stvarnim novcem. Svaki Regtest eksperiment s deskriptorima, PSBT-om i timelockovima izvodite isključivo u izoliranom vježbenom okruženju bez stvarnih tajni i bez stvarnog bitcoina. Savjetovanje nikada ne traži vaše privatne ključeve, neomotane wallet backup datoteke, deskriptore sa stvarnim saldom, lozinke ni pristup uređajima."

export const jedanPotpisIliMultisigDescriptoriIPolitikeGuide: Guide = {
  slug: "jedan-potpis-ili-multisig-descriptori-i-politike",
  title:
    "Jedan potpis ili multisig: politika ovlasti, descriptori i vremenski odgođen oporavak",
  eyebrow: "FAZA IV · DIO 12 · NAPREDNE POLITIKE",
  seoTitle:
    "Jedan potpis ili multisig: politika ovlasti, descriptori i vremenski odgođen oporavak",
  ogTitle:
    "Jedan potpis ili multisig: politika ovlasti, descriptori i vremenski odgođen oporavak",
  ogDescription:
    "Zašto multisig nije viša razina sigurnosti ni strategija backupa, prava cijena triju hardverskih ekosustava, Bitcoin Core descriptori u Regtestu, Taproot i timelock oporavak.",
  metaDescription:
    "Završni vodič serijala Bitcoin Core samostalna pohrana: razlika redundantnosti i ovlasti, kada 2-od-3 multisig ima smisla, 2-novčanika po sudioniku u Coreu v32.1, Taproot tr(...) i Regtest provjera timelock putova.",
  excerpt:
    "Multisig nije 'single-sig za veći iznos' ni zamjena za sigurnosnu kopiju. To je politika ovlasti koja određuje tko i u kojem kvorumu smije pomaknuti bitcoin — i svaka dodatna složenost mora najprije opravdati svoj operativni trošak.",
  category: "Sigurnost i obitelj",
  difficulty: "Napredno",
  freshness: "stabilno",
  theme: "security",
  order: 122,
  readingMinutes: 19,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  securityReviewDate: "08.12.2026.",
  safetyNote: multisigDescriptoriSafetyNote,
  series: {
    id: "bitcoin-core-self-custody",
    phase: 4,
    phaseTitle: "Faza IV · Napredne politike potrošnje",
    part: 12,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
  },
  practicalQuestion:
    "Kad biste sutra morali napisati pravilo potrošnje običnim ljudskim jezikom bez spominjanja uređaja i cijena, bi li vaš sustav zaista zahtijevao više neovisnih potpisnika — ili vam zapravo treba bolji backup jednog dobro izoliranog ključa?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
    "obiteljski-pristup-bitcoinu",
    "poslovni-bitcoin-nije-privatni-bitcoin",
    "sigurnost-ne-smije-ovisiti-samo-o-vama",
  ],
  cover: {
    webpSrc: "/images/self-custody/jedan-potpis-ili-multisig-descriptori-i-politike-cover.webp",
    src: "/images/self-custody/jedan-potpis-ili-multisig-descriptori-i-politike-cover.jpg",
    alt: "Tri odvojene kamene ključanice uz mjedenu gredu i jedan brončani ključ na lanenom papiru na osunčanom mediteranskom kamenom stolu",
    position: "50% 50%",
    caption:
      "Jedan pouzdan ključ naspram zajedničke brave s kvorumom: razlika nije u vrijednosti štednje, nego u tome tko smije odobriti trošenje.",
    artPrompt:
      "Three separate carved stone keyholes aligned beside one solid brass architectural beam on a sunlit Mediterranean stone desk, contrasted with a single clean bronze key resting securely on linen paper, illustrating governance policy vs. single-signer simplicity. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "matrix",
    title: "Četiri politike ovlasti i stvarna cijena svake od njih",
    caption:
      "Iznos na računu nije arhitektura. Arhitekturu određuje tko smije potpisati, što se događa kod kvara i možete li sve ponovno složiti za deset godina.",
    cells: [
      {
        badge: "1-od-1 · Pojedinac",
        title: "Provjereni single-sig + GPG backupi",
        metric: "Zadani izbor",
        description:
          "Jedan offline Core potpisnik (Debian ili Vault), online Node watch-only i višestruke AES-256 GPG kopije. Visoka otpornost na kvar bez ikakvog odbora.",
        tone: "accent",
      },
      {
        badge: "2-od-2 · Veto",
        title: "Jednoglasna suglasnost dviju strana",
        metric: "Dvostruko odobrenje",
        description:
          "Nitko ne može potrošiti sam, ali svaka strana ima apsolutni veto. Gubitak jednog potpisnika bez valjanog backupa trajno zamrzava sredstva.",
        tone: "caution",
      },
      {
        badge: "2-od-3 · Kvorum",
        title: "Zajedničko upravljanje bez veta",
        metric: "Obitelj / Tvrtka",
        description:
          "Tri neovisna sudionika čuvaju vlastiti signer i zajednički watch-only descriptor. Dvojica odobravaju potrošnju, jedan kvar ne ruši pristup.",
        tone: "default",
      },
      {
        badge: "tr(...) + Timelock",
        title: "Taproot stabla i after(...) oporavak",
        metric: "Isključivo dokazano",
        description:
          "Taproot nije automatski kvorum. Vremenski odgođeni putovi dodaju se tek kad su i dopušteni put i namjerno odbijanje dokazani u Regtestu.",
        tone: "caution",
      },
    ],
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Multisig nije 'single-sig za veći iznos' ni strategija sigurnosnog kopiranja — to je politika ovlasti (upravljanja) koja definira tko i u kojem kvorumu smije odobriti transakciju.",
      "Redundantnost (koliko kopija istog šifriranog ključa imate) i autorizacija (koliko različitih potpisnika mora potpisati) dvije su neovisne osi; Coreov wallet.dat s vanjskim AES-256 GPG omotačem rješava redundantnost bez pretvaranja prijatelja u odbor za trošenje.",
      "Multi-vendor hardverski multisig uvodi tri firmwarea, tri lanca opskrbe, tri baze kupaca i ozbiljnu odgovornost čuvanja javnog deskriptora — dok je dobro provjeren single-sig Bitcoin Core sustav potpuno dovršena arhitektura za većinu pojedinaca.",
      "U 2-od-3 Bitcoin Core multisigu svaki sudionik čuva svoj privatni signer novčanik I pripadajući watch-only multisig novčanik s potpunom javnom politikom, a prije stvarnog bitcoina u Regtestu testira svaku kombinaciju dvojice i odbijanje jednoga potpisa.",
      "Taproot (tr(...)) je format izlaza i skripte, ne automatski kvorum; vremenski odgođeni oporavak (after(...) ili older(...)) dodajte tek kad postoji jasan razlog i kad u Regtestu dokažete i svaki dopušteni put i svako namjerno odbijanje.",
    ],
  },
  intro: [
    "Nakon jedne rasprave o Bitcoin sigurnosti dobio sam u porukama isto pitanje nekoliko puta zaredom: 'Do kojeg iznosa bi koristio single-sig, a na kojem iznosu prelaziš na multisig?' Čim čujete to pitanje, vidite koliko je duboko pogrešna pretpostavka ugrađena u industrijsku priču: mali novac ide u single-sig, ozbiljan novac ide u multisig, a golem novac traži tri različita hardverska uređaja u tri države.",
    "Ta ljestvica izgleda intuitivno sve dok ne postavite prvo pitanje iz prvih principa: kakve veze tečaj dolara ima s pravilom tko smije potpisati transakciju? Prije nego što sam se u potpunosti posvetio Bitcoinu, suosnovao sam startup sa šest pojedinačnih suosnivača, jednim korporativnim investitorom i jednom neprofitnom organizacijom iz koje je tvrtka potekla. Osam različitih pravnih i ljudskih entiteta u vlasničkoj strukturi. Da je ta tvrtka držala Bitcoin u blagajni, pitanje ne bi bilo kolika je trenutačna cijena u eurima. Pitanje bi bilo: koliko osnivača mora odobriti isplatu, ima li investitor pravo veta i što ako jedan osnivač nestane?",
    "To je multisig. Ne viša razina čarolije za bogatije pojedince, ne zamjena za dobar backup, nego mehanizam upravljanja koji ljudsko pravilo ovlasti prevodi u uvjet koji Bitcoin mreža može provjeriti bez posrednika. Kada to jednom razdvojite od straha oko gubitka uređaja, cijela Faza IV postaje daleko jasnija — i vidite zašto većini pojedinaca napredne politike uopće ne trebaju, a kada ipak trebaju, kako ih napraviti bez skrivenih zamki.",
  ],
  sections: [
    {
      heading: "Multisig nije strategija backupa — to je politika ovlasti",
      body: [
        "Gotovo sva zbrka oko multisiga potječe iz trenutka kada je industrija samostalnu pohranu svela na 12 ili 24 BIP39 riječi. Jednom kad je glavni ključ prikazan kao čitljiv popis riječi na papiru ili metalu, korisnik se našao pred neugodnom trgovinom: jedna kopija znači da vas jedan požar briše, a pet kopija znači da pet različitih mjesta drži potpun, nezaštićen nositeljski ključ koji odmah troši sav bitcoin.",
        "U takvom svijetu multisig se počeo prodavati kao trik za redundantnost. Umjesto da kopirate jedan ključ na pet mjesta, napravite tri različita ključa i tražite dva potpisa. Tada gubitak jednoga ne ruši pristup, a krađa jednoga ne krade novac. To su stvarna svojstva kvoruma — ali usput su se dva sasvim različita inženjerska pitanja spojila u istu rečenicu.",
        "U arhitekturi Bitcoin Corea te se dvije stvari čisto odvajaju od prvoga dana. Privatni ključevi žive u šifriranom wallet.dat zapisu, a cijela backup datoteka može se omotati vanjskim slojem simetrične AES-256 GPG enkripcije uz neovisnu lozinku iz KeePassXC-a. Tako dobivena .gpg datoteka sama je po sebi bezopasna — nije osjetljiv podatak i možete je slobodno staviti gdje god želite (u oblak, e-poštu, na NAS, USB ili kod prijatelja). Deset kopija bezopasne .gpg datoteke i deset kopija odvojene lozinke nisu deset različitih potpisnika. To je jedna jedina ovlast potrošnje s iznimno visokom otpornošću na gubitak.",
        "I pogledajte razliku u povjerenju kada u priču uvedete ljude. Ako trojici prijatelja date po jednu omotnicu s istom GPG lozinkom, bez same .gpg datoteke i bez vaše Core wallet passphrase, mogu se sastati za istim stolom, otvoriti omotnice i neće dobiti ništa novo — samo tri kopije iste lozinke za datoteku koju nemaju. Ako im umjesto toga predate tri potpisnika 2-od-3 multisiga s javnim deskriptorom, upravo ste svoje čuvare kopija pretvorili u odbor za trošenje koji u paru može pomaknuti vaš novac i vidjeti vaš saldo.",
      ],
      table: {
        columns: [
          "Dimenzija sustava",
          "Redundantnost backupa (Okomita os)",
          "Politika ovlasti / kvorum (Vodoravna os)",
        ],
        rows: [
          [
            "Pitanje na koje odgovara",
            "Koliko kopija istog ključa postoji da kvar medija ili požar ne uništi pristup?",
            "Tko i u kojem kvorumu (1-od-1, 2-od-2, 2-od-3) smije odobriti trošenje?",
          ],
          [
            "Mehanizam u Bitcoin Coreu",
            "backupwallet + Core passphrase + vanjski AES-256 GPG omotač u više kopija",
            "Descriptor novčanik (wsh(sortedmulti(...)), tr(...), Miniscript)",
          ],
          [
            "Granični trošak širenja",
            "Gotovo nula: dodatni USB, CD-R ili papirnata omotnica s istim ključem",
            "Visok: novi neovisni potpisnik, novi backupi, čuvanje politike i koordinacija",
          ],
          [
            "Što vidi čuvar jednog dijela",
            "Uz GPG omotač i odvojene tajne: običan šum bez adresa i bez salda",
            "U tipičnom multisigu: javni deskriptor koji otkriva politiku, adrese i stanje",
          ],
          [
            "Što se događa ako čuvari udruže kopije",
            "Tri kopije iste lozinke ne stvaraju novu ovlast ni bez ostatka dijelova",
            "Dvojica s potpisnicima u 2-od-3 mogu odmah sastaviti valjanu transakciju",
          ],
        ],
      },
      calloutTitle: "Prvo pravilo Faze IV",
      callout:
        "Multisig mijenja tko smije potpisati. Šifrirani backupi mijenjaju hoćete li preživjeti kvar opreme. Nikada nemojte plaćati cijenu multisig koordinacije ako vam zapravo nedostaje samo druga i treća provjerena GPG kopija.",
    },
    {
      heading: "Prava cijena triju hardverskih ekosustava — i zašto je provjereni single-sig dovršena arhitektura",
      body: [
        "Čim netko predloži multisig, industrijski refleks odmah dodaje još tri riječi: 'od tri različita proizvođača'. Ideja na papiru zvuči razumno. Ako jedan proizvođač hardverskog novčanika ima grešku u firmwareu ili slab generator slučajnih brojeva, druga dva uređaja neće pasti na istoj pogrešci. To je najjači argument za raznolikost potpisnika i treba ga priznati bez umanjivanja.",
        "Ali sada stavite na vagu cijelu cijenu koju za tu raznolikost plaćate. Tri specijalizirana uređaja znače tri različita firmwarea koja morate pratiti i ažurirati godinama, tri odvojena lanca opskrbe u kojima svaki paket na pošti ili kurirska baza kupaca može postati meta, tri prateće aplikacije ili mosta prema koordinatoru te tri skupa navika za provjeru ekrana.",
        "Još teži dio nije dan postavljanja, nego osma ili deseta godina održavanja. U single-sig sustavu trebate sačuvati jednu .gpg datoteku, GPG lozinku i Core wallet passphrase. U 2-od-3 multisigu više ne čuvate samo tri pojedinačna backupa potpisnika. Morate sačuvati i potpuni javni opis politike (output descriptor) sa sva tri proširena javna ključa, otiscima i putanjama izvođenja. Ako izgubite jedan potpisnik, a drugi ima neprovjereni backup bez sačuvane politike, ugodnih 2-od-3 preko noći postaje trajno zaključanih 1-od-3.",
        "I tu treba reći nešto što mnogi influenceri izbjegavaju: dobro izveden single-sig Bitcoin Core sustav nije 'početnički model' koji morate prerasti. Offline Debian ili Vault potpisnik, online Debian ili Node watch-only koordinator s vlastitim arhivskim čvorom, jaka lozinka iz KeePassXC-a, više GPG omotanih kopija na različitim lokacijama i jednom godišnje dokazana obnova na čistom sustavu čine potpuno ozbiljnu, dovršenu arhitekturu i za vrlo velike osobne ušteđevine. A ako vam stvarni model prijetnji ikada zaista traži raznolikost hardvera među potpisnicima, možete razdvojiti dva obična računala različitih proizvođača s čistim Debianom i Bitcoin Coreom — bez uvoza triju Bitcoin-brendiranih uređaja i njihovih baza kupaca.",
      ],
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/jedan-potpis-ili-multisig-descriptori-i-politike-inline.svg",
        title: "Dvije neovisne osi: redundantnost backupa naspram politike ovlasti",
        caption:
          "Put prema gore (više GPG kopija istog ključa) rješava kvar i gubitak bez novog odbora. Put udesno (multisig i timelock) opravdan je tek kada stvarno mijenjate pravilo tko i kada smije trošiti.",
        alt: "Urednički dijagram dviju neovisnih osi Bitcoin skrbništva: okomita os prikazuje redundantnost backupa, a vodoravna os politiku ovlasti od 1-od-1 pojedinca do 2-od-3 zajedničkog upravljanja s timelockom",
      },
      dataCards: [
        {
          value: "3×",
          label: "firmwarea, lanca opskrbe i prateća ekosustava u tipičnom multi-vendor hardverskom multisigu",
        },
        {
          value: "2 novčanika",
          label: "čuva svaki sudionik u Core 2-od-3 sustavu: svoj privatni signer i zajednički watch-only",
        },
        {
          value: "1 kvar + 1 greška",
          label: "u neprovjerenom backupu ili gubitku deskriptora pretvara 2-od-3 kvorum u zaključanih 1-od-3",
        },
        {
          value: "0 uređaja",
          label: "specijaliziranih proizvođača potrebno je za višestruke GPG kopije u dokazanom single-sigu",
        },
      ],
    },
    {
      heading: "Kada 2-od-3 (ili drugi kvorum) zaista zaslužuje svoje mjesto",
      body: [
        "Sve to ne znači da je multisig beskoristan. Znači da je specijalizirani alat za točno određene probleme ovlasti. Kada jedno ljudsko ili poslovno pravilo zahtijeva da nijedan pojedinac ne može povući novac sam, nikakva količina GPG slojeva na jednom ključu ne može zamijeniti kriptografski kvorum na razini Bitcoin skripte.",
        "Tri su situacije u kojima 2-od-3 ili sličan kvorum zaista zarađuje svoju cijenu. Prva je obiteljsko suodlučivanje: supružnici ili članovi obitelji žele da svakodnevno ili godišnje pomicanje štednje traži suglasnost dvoje ljudi, ali bez situacije u kojoj smrt, bolest ili tvrdoglavost jedne osobe trajno blokira sredstva (zato se dodaje treći, unaprijed dogovoreni sudionik ili obiteljski izvršitelj).",
        "Druga situacija je poslovna blagajna: direktor i voditelj financija drže po jedan neovisni potpisnik kako nijedna osoba u tvrtki ne bi mogla samostalno isprazniti račun niti pod vanjskim pritiskom ni zbog interne prijevare, dok treći ključ čuva nadzorni odbor, pravni savjetnik ili odvojeni trezor kao izlaz za izvanredne situacije. Treća je izravna prijetnja fizičke prisile ili kompromitacije jedne lokacije kada svjesno želite da nijedna kuća, nijedan grad ni nijedna pojedinačna osoba pod pritiskom u tom trenutku ne drže cjelovitu ovlast — premda i tu vrijedi usporediti je li vam jednostavnije držati vanjski GPG sloj satima daleko od kuće ili održavati puni kvorum potpisnika.",
        "Zato prije nego što dotaknete ijednu naredbu vrijedi tvrdo pravilo: napišite politiku običnim ljudskim jezikom na komad papira. Tko smije inicirati transakciju? Tko je mora potvrditi? Tko ima pravo veta? Što ako jedna osoba nestane na šest mjeseci? Smije li ijedan sudionik sam vidjeti ukupan saldo blagajne? Tek kada su odgovori zapisani bez spominjanja tehnologije, birate kvorum koji ih provodi.",
      ],
      cards: [
        {
          title: "1-od-1 · Jedan potpis",
          text: "Jedna konačna ovlast potrošnje. Za pojedinca koji želi najčišći oporavak, najmanju površinu napada i skalabilnu redundantnost kroz GPG slojeve.",
        },
        {
          title: "2-od-2 · Jednoglasni veto",
          text: "Oba partnera moraju potpisati svaku isplatu. Savršeno kada svaka strana mora moći zaustaviti potrošnju, ali krhko ako jedan potpisnik nestane bez backupa.",
        },
        {
          title: "2-od-3 · Upravljački kvorum",
          text: "Nitko ne troši sam i nitko sam nema vječni veto. Pravi alat za obiteljsko suodlučivanje, poslovnu blagajnu i kontroliranu podjelu odgovornosti.",
        },
      ],
    },
    {
      heading: "Primitivi Bitcoin Corea v32.1 u Regtest laboratoriju: dva novčanika po sudioniku",
      body: [
        "Ako ste se na temelju napisane politike ipak odlučili za 2-od-3 multisig, nikada ga ne gradite napamet i nikada ga prvi put ne sastavljate nad pravim sredstvima. Bitcoin Core v32.1 nudi lokalni Regtest laboratorij — potpuno izoliran lanac na vašem računalu u kojem možete stvarati blokove na zahtjev, testirati svaku kombinaciju potpisa i namjerno rušiti dijelove sustava bez ijednog satoshija stvarne vrijednosti.",
        "Najvažnija arhitektonska činjenica koju većina ljudi previdi pri prelasku na Coreov multisig jest sljedeća: u 2-od-3 sustavu svaki od triju sudionika mora održavati dva različita novčanika. Prvi je njegov osobni signer novčanik koji sadrži isključivo njegov vlastiti HD privatni ključni materijal (i taj se novčanik nikada ne dijeli ni s kim). Drugi je pripadajući watch-only multisig novčanik u koji je uvezena potpuna javna politika (wsh(sortedmulti(2, ...))) sa sva tri proširena javna ključa.",
        "Zašto svaki sudionik treba i watch-only multisig novčanik? Zato što osobni signer novčanik sam po sebi ne poznaje tuđe javne ključeve ni zajedničke adrese primanja. Bez watch-only kopije pune politike sudionik ne bi mogao neovisno provjeriti pripada li adresa povrata (change) zaista istom 2-od-3 kvorumu, niti bi imao javni descriptor za rekonstrukciju sustava ako online koordinator nestane. Online koordinator također drži kopiju iste javne politike za praćenje UTXO-a, pripremu nepotpisanog PSBT-a i konačno emitiranje.",
        "U Bitcoin Coreu v32.1 taj se postupak vrti oko tri primitiva: listdescriptors na pojedinačnim potpisnicima izvlači njihove javne deskriptore s otiskom prsta i putanjom izvođenja; getdescriptorinfo računa kontrolni zbroj (#checksum) za sklopljeni wsh(sortedmulti(2, ...)) izraz za vanjske adrese (/0/*) i unutarnji povrat (/1/*); a importdescriptors uvozi oba aktivna deskriptora u watch-only novčanik. Prije nego što ijedan potpisnik doda svoj potpis na PSBT, dužan je pregledati sadržaj transakcije kroz decodepsbt i analyzepsbt kako bi vidio stvarne ulaze, izlaze, naknadu i koliko potpisa još nedostaje — a tek onda u Regtestu prolazite test sva tri para potpisnika (1+2, 1+3, 2+3) i obavezni negativni test u kojem jedan samostalni potpis pada na finalizepsbt.",
      ],
      codeBlocks: [
        {
          title: "Regtest laboratorij (Core v32.1): izrada signera, pregled javnih deskriptora i uvoz 2-od-3 politike",
          language: "bash",
          code: `# 1. Izolirani vježbeni laboratorij u privremenoj mapi
mkdir -p /tmp/btc-policy-lab
bitcoind -regtest -datadir=/tmp/btc-policy-lab -fallbackfee=0.0001 -daemon

# 2. Stvaranje triju odvojenih signer novčanika i watch-only koordinatora
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -named createwallet wallet_name="signer1"
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -named createwallet wallet_name="signer2"
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -named createwallet wallet_name="signer3"
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -named createwallet wallet_name="koordinator" disable_private_keys=true

# 3. Pregled javnih deskriptora (bez privatnih ključeva!) svakog potpisnika (ponoviti za signer2 i signer3)
# Iz wpkh(...) zapisa svakog signera uzmite njegov [FP/84h/1h/0h]TPUB ključ
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -rpcwallet=signer1 listdescriptors

# 4. Provjera sintakse i izračun #checksum vrijednosti za vanjski (/0/*) i povratni (/1/*) 2-od-3 descriptor
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab getdescriptorinfo "wsh(sortedmulti(2,[FP1/84h/1h/0h]TPUB1/0/*,[FP2/84h/1h/0h]TPUB2/0/*,[FP3/84h/1h/0h]TPUB3/0/*))"
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab getdescriptorinfo "wsh(sortedmulti(2,[FP1/84h/1h/0h]TPUB1/1/*,[FP2/84h/1h/0h]TPUB2/1/*,[FP3/84h/1h/0h]TPUB3/1/*))"

# 5. Uvoz potpune javne politike u watch-only koordinator (i u watch-only novčanik svakog sudionika)
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -rpcwallet=koordinator importdescriptors '[
  {"desc":"wsh(sortedmulti(2,[FP1/84h/1h/0h]TPUB1/0/*,[FP2/84h/1h/0h]TPUB2/0/*,[FP3/84h/1h/0h]TPUB3/0/*))#CHECKSUM0","timestamp":"now","active":true,"internal":false,"range":[0,100]},
  {"desc":"wsh(sortedmulti(2,[FP1/84h/1h/0h]TPUB1/1/*,[FP2/84h/1h/0h]TPUB2/1/*,[FP3/84h/1h/0h]TPUB3/1/*))#CHECKSUM1","timestamp":"now","active":true,"internal":true,"range":[0,100]}
]'`,
          warning:
            "ISKLJUČIVO ZA PRAZNI REGTEST VJEŽBENI SUSTAV BEZ STVARNIH TAJNI. Nikada nemojte pokretati Regtest pokuse u mapi vašeg stvarnog novčanika (~/.bitcoin) i zamijenite [FP/putanja]TPUB te #CHECKSUM vrijednosti stvarnim ispisom iz vašeg Regtest laboratorija.",
        },
        {
          title: "Regtest provjera PSBT-a prije potpisa i dokaz svakog scenarija nedostajućeg potpisnika",
          language: "bash",
          code: `# 1. Koordinator priprema nepotpisani PSBT iz 2-od-3 watch-only novčanika
# (nakon generiranja testnih Regtest blokova na adresu koordinatora)
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -rpcwallet=koordinator walletcreatefundedpsbt '[]' '[{"<primatelj>":1.0}]' 0 '{"fee_rate": 2}' true

# 2. OBAVEZNI PREGLED PRIJE POTPISA: provjeri izlaze, povrat, naknadu i status potpisa
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab decodepsbt "<PSBT_OSNOVNI>"
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab analyzepsbt "<PSBT_OSNOVNI>"

# 3. Potpisuje samo prvi sudionik -> provjera da jedan potpis NE prolazi finalizaciju
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -rpcwallet=signer1 walletprocesspsbt "<PSBT_OSNOVNI>"
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab finalizepsbt "<PSBT_1_OD_2>"
# Očekivano: "complete": false (nedostaje drugi potpis!)

# 4. Dodaje potpis drugi (ili treći) sudionik -> finalizacija i emitiranje prolaze
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab -rpcwallet=signer2 walletprocesspsbt "<PSBT_1_OD_2>"
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab finalizepsbt "<PSBT_2_OD_2>"
# Ponovite test i za parove signer1+signer3 te signer2+signer3 kako biste dokazali sva 3 scenarija!`,
          warning:
            "Pokrećite isključivo u izoliranom Regtest laboratoriju bez stvarnog bitcoina i bez stvarnih ključeva. Ako u stvarnom multisigu preskočite testiranje svih parova (1+2, 1+3, 2+3), ne znate rade li zaista svi rezervni putovi.",
        },
      ],
      calloutTitle: "Zašto je backup javne politike jednako kritičan kao i backup signera",
      callout:
        "U pojedinačnom Bitcoin Core novčaniku vaš šifrirani wallet.dat već sadrži vlastiti descriptor. U 2-od-3 multisigu pojedinačni wallet.dat jednog sudionika čuva samo jedan od triju ključeva. Zato svaki sudionik mora odvojeno čuvati i backup svog privatnog signera i potpuni opis javne multisig politike (watch-only backup s deskriptorima) — inače bez koordinatora neće znati rekonstruirati adrese ni nakon obnove dvaju ključeva.",
    },
    {
      heading: "Taproot (tr(...)): format izlaza nije automatski kvorum",
      body: [
        "Jedna od novijih zabluda glasi da prelazak na Taproot adrese (bc1p...) sam po sebi čini novčanik naprednijim u pogledu ovlasti ili da Taproot automatski znači sigurniji multisig. Ne znači. Taproot, u deskriptorima zapisan kao tr(...), jest format izlaza i mehanizam zaključavanja skripti u Bitcoin protokolu — ne politika upravljanja.",
        "Ako u tr(...) stavite jedan javni ključ bez stabla skripti — primjerice tr([fp/86h/0h/0h]xpub.../0/*) — dobili ste čistu 1-od-1 single-sig politiku, samo kodiranu u modernijem Bech32m formatu. Razina ovlasti identična je klasičnom wpkh(...) deskriptoru.",
        "Još je važnije razumjeti skrivenu zamku kada u Taprootu koristite stablo skripti (script-path). Svaki Taproot izlaz u obliku tr(UNUTARNJI_KLJUC, STABLO_SKRIPTI) ima dva načina potrošnje: put preko unutarnjeg ključa (key-path) i alternativne grane unutar stabla skripti (script-path). Ako netko složi 2-od-3 politiku u grani skripte, ali kao UNUTARNJI_KLJUC ostavi običan ključ jedne osobe (umjesto agregiranog MuSig2 ključa svih sudionika ili dokazivo nepotrošive NUMS točke), ta jedna osoba može tiho potrošiti sva sredstva preko key-patha i potpuno zaobići multisig i sve vremenske brave!",
        "Zato u Bitcoin Coreu v32.1 nikada ne nagađate što Taproot adresa dopušta na temelju njezina izgleda. Uvijek čitate sam tekst descriptora kroz listdescriptors i getdescriptorinfo i postavljate dva izravna pitanja: tko kontrolira unutarnji ključ prije prvog zareza, i koje točno grane stoje u vitičastim zagradama nakon njega? Kada u Taproot stablu želite prisiliti potrošnju isključivo kroz skriptu (primjerice sortedmulti_a ili vremensku granu) bez agregiranog key-patha, kao unutarnji ključ koristi se standardna dokazivo nepotrošiva NUMS točka bez poznatog privatnog ključa (poput BIP341 konstante 50929b74c1a04954b78b4b6035e97a5e078a5a0f28ec96d547bfee9ace803ac0).",
      ],
      table: {
        columns: [
          "Izraz descriptora",
          "Tip izlaza",
          "Stvarna ovlast potrošnje — tko smije trošiti?",
        ],
        rows: [
          [
            "wpkh([fp/84h/0h/0h]xpub.../0/*)",
            "Native SegWit v0 (bc1q...)",
            "1-od-1 single-sig: dovoljan je jedan navedeni ključ.",
          ],
          [
            "wsh(sortedmulti(2, K1, K2, K3))",
            "Native SegWit v0 P2WSH",
            "2-od-3 kvorum: bilo koja dva od tri ključa; jedan ključ ne može sam.",
          ],
          [
            "tr([fp/86h/0h/0h]xpub.../0/*)",
            "Taproot v1 (bc1p...)",
            "1-od-1 single-sig: format je Taproot, ali ovlast je i dalje jedan ključ.",
          ],
          [
            "tr(K_OSOBE, {sortedmulti_a(2, K1, K2, K3), ...})",
            "Taproot v1 s osobnim key-pathom",
            "OPREZ: K_OSOBE sam zaobilazi cijelo stablo skripti preko key-patha!",
          ],
          [
            "tr(NUMS, {sortedmulti_a(2, K1, K2, K3), and_v(v:pk(K4), older(N))})",
            "Taproot v1 bez potrošivog key-patha",
            "Isključivo skripte: odmah troši 2-od-3 (K1–K3), a K4 tek nakon N blokova.",
          ],
        ],
      },
    },
    {
      heading: "Vremenski odgođeni oporavak (timelock / after(...) putovi): moćno oružje koje kažnjava improvizaciju",
      body: [
        "Jednom kad razumijete descriptore i Miniscript grane u Bitcoin Coreu v32.1, pojavljuje se primamljiva ideja: zašto ne bismo dodali i vremenski odgođenu granu za oporavak ili nasljeđivanje? Primjerice, u redovnom radu troše dvojica od trojice (ili vaš glavni ključ), a ako sredstva miruju šest mjeseci ili nakon određene visine bloka, otvara se rezervna grana s nasljednikovim ključem ili širim obiteljskim kvorumom.",
        "U Bitcoin skripti to se izražava kroz dvije različite vrste vremenske brave: apsolutni timelock after(VISINA_BLOKA_ILI_VRIJEME) koji veže potrošnju za fiksni trenutak u budućnosti, te relativni timelock older(BROJ_BLOKOVA) koji mjeri starost svakog pojedinog UTXO-a od trenutka potvrde u bloku. Obje konstrukcije rade na razini protokola i ne traže ničije dopuštenje.",
        "Problem nije u matematici, nego u operativnoj cijeni koju mnogi podcijene. Kod apsolutnog after(...) ili relativnog older(...) oporavka sat neprestano otkucava. Ako je rezervni ključ u rukama nasljednika ili treće osobe koji bi trebao vrijediti tek u hitnom slučaju, vi morate prije isteka roka redovito osvježavati UTXO-e (slati ih samome sebi u svježu transakciju) kako biste resetirali brojač — inače u jednom trenutku rezervni put postaje aktivan dok ste još živi i zdravi. S druge strane, ako zaboravite sačuvati točan Taproot/Miniscript descriptor sa svim granama, nijedan uobičajeni program neće sam od sebe pogoditi vaš custom older(26280) izraz prilikom obnove za petnaest godina.",
        "Zato za vremenski odgođeni oporavak vrijedi stroga kočnica: dodajte ga isključivo kada postoji jasno napisan zahtjev koji bez njega ne možete riješiti, i nikada ga ne puštajte u stvarni život dok u Regtestu ne testirate oba smjera. Morate dokazati da svaki dopušteni put uredno potpisuje i prolazi — ali jednako tako morate dokazati i svako namjerno odbijanje: da rezervni timelock put zaista bude odbijen prije isteka zadanog broja blokova, i da prođe tek nakon što generatetoaddress pomakne lanac preko praga.",
      ],
      codeBlocks: [
        {
          title: "Regtest dokaz timelock grane: provjera namjernog odbijanja prije roka i prolaza nakon isteka",
          language: "bash",
          code: `# 1. Pripremite i potpišite PSBT koristeći vremenski odgođenu (timelock) granu
# te ga finalizirajte u sirovu transakciju (<RAW_HEX_TIMELOCK>)

# 2. NEGATIVNI TEST (PRIJE ROKA): mreža MORA odbiti transakciju!
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab testmempoolaccept '["<RAW_HEX_TIMELOCK>"]'
# Očekivano: "allowed": false (odbijeno zbog neispunjenog vremenskog uvjeta)

# 3. Pomaknite lokalni Regtest lanac za potreban broj blokova (npr. 10 blokova)
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab generatetoaddress 10 "<LAB_ADRESA>"

# 4. POZITIVNI TEST (NAKON ROKA): ista transakcija sada MORA proći
bitcoin-cli -regtest -datadir=/tmp/btc-policy-lab testmempoolaccept '["<RAW_HEX_TIMELOCK>"]'
# Očekivano: "allowed": true -> tek tada slijedi sendrawtransaction`,
          warning:
            "Pokrećite isključivo u izoliranom Regtest laboratoriju bez stvarnog bitcoina. Ako u vježbi niste osobno vidjeli 'allowed: false' prije isteka blokova i 'allowed: true' nakon njih, niste dokazali da vaša vremenska brava zaista zaključava sredstva.",
        },
      ],
      calloutTitle: "Test koji razdvaja inženjering od igre",
      callout:
        "Provjera da transakcija prolazi samo je pola dokaza. Kod svake napredne politike — bilo 2-od-3 kvoruma ili timelock oporavka — jednako je važno dokazati da nedopušteni put (jedan potpis ili prerani oporavak) zaista ne prolazi.",
    },
    {
      heading: "Zaključak serijala: jednostavnost koja preživljava desetljeća",
      body: [
        "Kroz svih dvanaest dijelova ovog serijala vraćali smo se na istu okosnicu: prijetnja prije alata, obično računalo i čisti Debian Linux prije specijaliziranih gadgeta, vlastiti Bitcoin Core node za provjeru pravila, provjereni wallet.dat s vanjskim AES-256 GPG omotačem umjesto papira s 24 riječi, jasno odvojen offline potpisnik od online koordinatora preko PSBT-a i godišnja vježba obnove iz nule.",
        "U ovoj završnoj fazi vidjeli smo i što napredne politike zaista jesu. Multisig, descriptori, Taproot stabla i timelock putovi nisu medalja za napredne korisnike ni obavezni sljedeći korak nakon što vam saldo poraste. Oni su precizan odgovor za specifične probleme ovlasti — kad više osoba mora suodlučivati, kad tvrtka treba jasna pravila blagajne ili kad vremenski uvjet rješava točno opisan scenarij oporavka.",
        "Za većinu pojedinaca i obitelji najbolje je i najotpornije završiti Fazu III i ostati na besprijekorno dokazanom single-sig Bitcoin Core sustavu s više šifriranih GPG kopija i godišnjom vježbom obnove. Radije čuvajte jednostavan sustav koji svake godine mirno rastavite i ponovno sastavite bez izvornih računala, nego složenu katedralu od triju uređaja i pametnih skripti koju se bojite i dodirnuti.",
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Sve tvrdnje o deskriptorima, multisig primjerima, PSBT tijeku rada, naredbama listdescriptors, importdescriptors, walletcreatefundedpsbt, walletprocesspsbt i finalizepsbt provjerene su prema službenoj dokumentaciji Bitcoin Corea v32.1 te aktualnim izdanjima Vault i Node sustava.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "Output Descriptors (v32.1) — sintaksa, Taproot i osnovni multisig",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/descriptors.md",
        },
        {
          label: "PSBT dokumentacija (v32.1) — uloge koordinatora i potpisnika",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/psbt.md",
        },
        {
          label: "Offline Signing Tutorial (v32.1) — službeni tijek odvojenog potpisa",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
        },
        {
          label: "Managing Wallets (v32.1) — backup, enkripcija i upravljanje",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "listdescriptors — pregled aktivnih deskriptora novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/listdescriptors/",
        },
        {
          label: "importdescriptors — uvoz javnih i višepotpisnih deskriptora",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/importdescriptors/",
        },
        {
          label: "walletcreatefundedpsbt — izrada financiranog PSBT prijedloga",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/walletcreatefundedpsbt/",
        },
        {
          label: "walletprocesspsbt — provjera i potpisivanje PSBT-a",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/walletprocesspsbt/",
        },
        {
          label: "finalizepsbt — finalizacija i provjera potpunosti potpisa",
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
      "Prije nego što bilo kakvu višepotpisnu ili vremenski odgođenu politiku iz Regtest laboratorija ikada prenesete na stvarni novac, potvrdite da možete odgovoriti potvrdno na svaku od ovih točaka:",
    items: [
      "Napisali ste politiku potrošnje običnim ljudskim jezikom i jasno znate zašto vam problem ne rješava jednostavniji single-sig s više GPG kopija.",
      "Odlučili ste je li vam cilj politika ovlasti (tko smije potpisati) ili redundantnost (preživljavanje kvara), bez miješanja tih dviju osi.",
      "U 2-od-3 sustavu svaki sudionik odvojeno čuva i backup vlastitog privatnog signera i potpuni backup javne politike (watch-only deskriptore).",
      "U Regtest laboratoriju testirali ste sva tri dopuštena para potpisnika (1+2, 1+3, 2+3) te potvrdili da jedan samostalni potpis ne može finalizirati PSBT.",
      "Ako koristite Taproot (tr(...)) ili timelock putove, provjerili ste tko kontrolira unutarnji ključ (ili da je postavljen NUMS) i u Regtestu dokazali i odbijanje prije roka i prolaz nakon isteka blokova.",
    ],
  },
  faq: [
    {
      question:
        "Od kojeg iznosa u eurima ili bitcoinima bih trebao prijeći sa single-siga na 2-od-3 multisig?",
      answer:
        "Ne postoji takav tečajni prag. Iznos na računu utječe na to koliko vremena, fizičke zaštite i opreza ulažete u svoj sustav, ali ne pretvara automatski jednog vlasnika u tročlani odbor. Ako jedini odlučujete o sredstvima i imate offline Bitcoin Core potpisnik s višestrukim, odvojenim GPG backupima i dokazanom obnovom, snažan single-sig je dovršena arhitektura i za velike iznose. Na multisig prelazite kada trebate podijeliti ovlast trošenja između više osoba ili kada specifična prijetnja prisile to izričito zahtijeva.",
    },
    {
      question:
        "Ako koristim 2-od-3 multisig, moram li za svaki potpisnik kupiti hardverski novčanik drugog proizvođača?",
      answer:
        "Ne morate — dapače, takav pristup uvodi tri različita firmwarea, tri lanca opskrbe, tri baze kupaca i puno veće operativno trenje pri godišnjem održavanju i oporavku. U Bitcoin Core Standardu svaki od triju potpisnika može biti zaseban offline Linux uređaj (čisti Debian ili Vault) s vlastitim Bitcoin Core novčanikom. Ako vam model prijetnji doista traži hardversku raznolikost, možete upariti različite modele običnih prijenosnih računala bez oslanjanja na specijalizirane Bitcoin uređaje.",
    },
    {
      question:
        "Zašto u Bitcoin Core 2-od-3 multisigu svaki sudionik treba dva novčanika umjesto samo jednog?",
      answer:
        "Osobni signer novčanik sadrži samo privatni HD ključ tog jednog sudionika i ne zna javne ključeve ostalih sudionika ni zajedničke adrese primanja. Odgovarajući watch-only multisig novčanik sadrži potpuni javni descriptor (wsh(sortedmulti(2, ...))) i omogućuje tom sudioniku da sam provjeri adrese, stanje, izlaz povrata (change) i sadržaj PSBT transakcije prije potpisa — te da pomogne u obnovi politike ako koordinator nestane.",
    },
    {
      question:
        "Je li prelazak na Taproot (bc1p...) automatski sigurniji od SegWita (bc1q...)?",
      answer:
        "Nije automatski sigurniji u smislu ovlasti trošenja. Taproot (tr(...)) je moderan format izlaza i skripti, ali ako u njemu stoji samo jedan ključ, ovlast je i dalje 1-od-1 single-sig. Štoviše, ako gradite Taproot skriptno stablo za multisig ili timelock, a kao unutarnji ključ ostavite osobni ključ umjesto agregiranog ključa ili nepotrošive NUMS točke, taj unutarnji ključ može tiho zaobići cijelo stablo skripti preko key-patha.",
    },
    {
      question:
        "Trebam li svom obiteljskom sustavu odmah dodati after(...) ili older(...) vremenski odgođeni oporavak?",
      answer:
        "Samo ako imate jasno zapisan razlog zašto je to bolje od uredne podjele šifriranih GPG kopija i obiteljskog priručnika bez tajni, te ako ste spremni redovito pratiti rokove i osvježavati UTXO-e prije isteka. Svaki timelock uvodi dodatnu složenost deskriptora i obvezu da u Regtestu unaprijed dokažete i odbijanje transakcije prije isteka blokova i njezin prolaz nakon isteka.",
    },
  ],
  disclaimer:
    "Ovaj tekst je edukativni vodič o naprednim politikama potrošnje, output descriptorima, Taprootu i vremenski odgođenom oporavku u Bitcoin Coreu v32.1. Ne predstavlja pravni, porezni ni investicijski savjet. Pravna pitanja nasljeđivanja i korporativnog ovlašćivanja rješavajte s ovlaštenim pravnim stručnjacima, a svaki tehnički postupak provjerite isključivo u izoliranom Regtest laboratoriju bez stvarnog novca.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Niste sigurni treba li vašoj situaciji 2-od-3 politika ili čistiji single-sig oporavak?",
  finalCtaPrompt:
    "U uvodnom razgovoru možemo prevesti vaše obiteljske ili poslovne uloge u konkretna pravila ovlasti, procijeniti je li dodatna složenost uopće opravdana i složiti popis Regtest provjera koje trebate proći. Nikada ne šaljete privatne ključeve, wallet datoteke, deskriptore, lozinke ni iznose.",
  finalCtaNote:
    "Savjetovanje ne prima, ne pohranjuje i ne rekonstruira vaše tajne niti ikada preuzima kontrolu nad vašim bitcoinom.",
}
