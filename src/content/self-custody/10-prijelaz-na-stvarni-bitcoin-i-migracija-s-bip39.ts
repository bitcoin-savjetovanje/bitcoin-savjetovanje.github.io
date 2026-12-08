import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const migrationSafetyNote =
  "Ovaj vodič opisuje disciplinirani prijelaz s vježbenog sustava na stvarni Bitcoin te čistu on-chain migraciju s hardverskog novčanika i BIP39 riječi u Bitcoin Core v32.1. Ne objavljuje vaše tajne niti je gotov predložak za slijepo kopiranje. Prije selidbe glavne ušteđevine provedite obnovu praznog stvarnog novčanika i mali dvosmjerni test. Savjetovanje nikada ne traži privatne ključeve, backup datoteke novčanika, GPG lozinke, BIP39 riječi ni pristup uređajima."

export const prijelazNaStvarniBitcoinIMigracijaSBip39Guide: Guide = {
  slug: "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
  title:
    "Prijelaz na stvarni Bitcoin i čista migracija s hardverskog novčanika i BIP39 riječi",
  eyebrow: "FAZA III · DIO 10 · MIGRACIJA",
  seoTitle:
    "Prijelaz na stvarni Bitcoin i čista migracija s hardverskog novčanika i BIP39 riječi",
  ogTitle:
    "Prijelaz na stvarni Bitcoin i čista migracija s hardverskog novčanika i BIP39 riječi",
  ogDescription:
    "Zašto se vježbeni novčanik nikada ne koristi za stvarni Bitcoin, zašto najprije obnavljate prazan novčanik i zašto se s BIP39 riječi migrira isključivo on-chain slanjem u valovima.",
  metaDescription:
    "Praktični vodič za prijelaz sa Signeta na stvarni Bitcoin i migraciju s hardverskog novčanika u Bitcoin Core v32.1: obnova praznog novčanika, dvosmjerni test, UTXO valovi, očuvanje oznaka i sigurno umirovljenje starog uređaja.",
  excerpt:
    "Najveća pogreška pri prelasku na Bitcoin Core nije tehnička pogreška u naredbi. To je pokušaj da uštedite korak tako što ćete u novi sustav uvesti stare 24 riječi ili na vježbeni novčanik poslati prve stvarne satoshije.",
  category: "Sigurnost i obitelj",
  difficulty: "Srednje",
  freshness: "stabilno",
  theme: "security",
  order: 120,
  readingMinutes: 17,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  securityReviewDate: "08.12.2026.",
  safetyNote: migrationSafetyNote,
  series: {
    id: "bitcoin-core-self-custody",
    phase: 3,
    phaseTitle: "Faza III · Dva računala, Vault/Node, migracija i oporavak",
    part: 10,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "bitcoin-core-vault-i-node-sustavi",
    nextSlug: "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
  },
  practicalQuestion:
    "Ako sutra ujutro isključite svoj stari hardverski novčanik i pošaljete prvi test na novi Bitcoin Core sustav, jeste li taj novi novčanik već obnovili iz GPG backupa dok je još bio potpuno prazan — i jeste li sigurni da u njega niste prenijeli nijednu staru BIP39 tajnu?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "bitcoin-core-vault-i-node-sustavi",
    "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
    "bip39-ili-bitcoin-core-wallet-datoteka",
    "samostalna-pohrana-ili-skrbnik",
  ],
  cover: {
    webpSrc: "/images/self-custody/prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39-cover.webp",
    src: "/images/self-custody/prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39-cover.jpg",
    alt: "Kamenite stepenice od bijelog mediteranskog vapnenca preko plitkog mirnog kanala od starog drvenog pristaništa do čvrste kamene terase na toplom poslijepodnevnom svjetlu",
    position: "50% 50%",
    caption:
      "Prijelaz u čistu Bitcoin Core pohranu nije jedan skok niti prenošenje starih tajni, nego disciplinirano prelaženje preko provjerenog praga.",
    artPrompt:
      "Stepping stones of pale Mediterranean limestone crossing a calm shallow water channel from an old weathered wooden dock onto a solid stone terrace, warm late-afternoon light, symbolizing staged migration to clean Bitcoin Core custody. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "sequence",
    title: "Redoslijed čistog prijelaza bez uvoza starog rizika",
    steps: [
      "1. Novi novčanik i nove neovisne lozinke stvorene offline (vježbeni ostaje samo za vježbu)",
      "2. GPG backup i dokazana obnova potpuno PRAZNOG novčanika + provjera adrese na Vaultu i Nodeu",
      "3. Mali test u oba smjera (primanje na novu adresu + potpisano slanje natrag preko Nodea)",
      "4. On-chain migracija u promišljenim UTXO valovima bez spajanja nepovezanih izvora",
      "5. Čuvanje lokalnih oznaka pod GPG zaštitom i nadzor starog uređaja prije umirovljenja",
    ],
    caption:
      "Svaki korak zatvara po jednu klasu pogreške prije nego što veći dio ušteđevine ikada dotakne novi sustav.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Vježbeni Signet ili Regtest novčanik nikada ne postaje vaš stvarni štedni novčanik: za stvarni Bitcoin offline stvarate potpuno novi novčanik, novu Core lozinku i novu neovisnu GPG lozinku.",
      "Prvi GPG backup i stvarna obnova na čistom offline sustavu rade se dok je novi stvarni novčanik još na nuli — tek kad obnovljeni novčanik i watch-only Node pokažu istu adresu na oba ekrana, slijedi mali dvosmjerni test.",
      "Sa starog hardverskog novčanika migrira se isključivo on-chain slanjem na nove adrese, nikada uvozom starih 12 ili 24 BIP39 riječi, jer uvoz seli staru izloženost firmwarea, generatora entropije i fizičkih kopija ravno u novo kućište.",
      "Sredstva selite u promišljenim valovima uz kontrolu izlaza (Coin Control) kako jednim masovnim čišćenjem ne biste zauvijek spojili nepovezane izvore novca na javnom lancu, dok lokalne oznake čuvate pod GPG zaštitom i transakcije emitirate preko vlastitog Nodea.",
      "Stari uređaj i čelične pločice ne brišete isti dan kad saldo padne na nulu: ostavite razdoblje nadzora za zakašnjele uplate, a svakodnevnu potrošnju držite u odvojenom malom operativnom novčaniku.",
    ],
  },
  intro: [
    "Postoji jedan opasan trenutak koji sam vidio kod gotovo svake osobe koja ozbiljno prođe vježbu na Signetu i postavi Vault i Node na dva računala. Sve radi. PSBT prođe preko USB-a, potpis se vrati bez greške, GPG kopija se bez problema otvori na čistom sustavu. I baš tada, iz čiste ljudske želje da se ne ponavlja isti posao dvaput, pojave se dva prečaca.",
    "Prvi prečac kaže: vježbeni novčanik ionako sam upravo testirao, pa zašto ne bih na njega poslao stvarnih deset tisuća satoshija ili cijelu ušteđevinu? Drugi prečac zvuči još razumnije: na starom hardverskom novčaniku već imam 24 riječi, čemu plaćati rudarske naknade za selidbu kad mogu isti taj korijen pretvoriti u deskriptor i uvesti ga u Bitcoin Core?",
    "Oba prečaca poništavaju mjesec dana pažljivog rada u pet minuta. Prvi miješa vježbeni eksperiment u kojem ste možda već otvarali kopije ili mijenjali postavke sa stvarnom štednjom. Drugi uzima svu nepoznatu povijest starog uređaja, njegovog firmwarea, prateće aplikacije i vaših prijašnjih kopija riječi te je bez ikakve filtracije preseljava u novi Linux sustav. Prijelaz na stvarni Bitcoin nije kozmetička promjena mreže. To je svjesno povlačenje nove, čiste granice povjerenja.",
  ],
  sections: [
    {
      heading: "Nikada ne pretvarajte vježbeni novčanik u stvarni novčanik",
      body: [
        "Prvo pravilo prijelaza zvuči banalno dok ne vidite koliko ga ljudi prekrši: novčanik na kojem ste učili nikada ne smije vidjeti stvarni Bitcoin. Nije važno što na njemu nije bilo greške. Nije važno što ste na Signetu sve izveli uredno.",
        "Tijekom učenja radili ste ono što učenje i zahtijeva: isprobavali ste naredbe u konzoli, testirali ste što se događa kad pogriješite lozinku, možda ste snimili zaslon ili ostavili kopiju vježbene datoteke na privremenom mediju dok ste slagali postupak. Upravo zato vježbeni novčanik i postoji — da na njemu možete raditi pokuse bez straha. Onog trena kada ste spremni za stvarni novac, taj novčanik ostaje u svojoj ladici za vježbe i simulacije kvara.",
        "Stvarni štedni novčanik nastaje ispočetka, potpuno offline, na vašem čistom Debian potpisniku ili u svježoj Live RAM sesiji sustava Vault v0.9.0. Pokrećete novo stvaranje novčanika (File → Create Wallet ili createwallet na mainnetu), birate neutralan lokalni naziv i odmah uključujete Encrypt Wallet.",
        "U KeePassXC-u na tom offline sustavu generirate posve novu lozinku za Core novčanik — najmanje osam neovisnih nasumičnih riječi s EFF popisa — i posve odvojenu, jednako snažnu novu lozinku za vanjski simetrični AES-256 GPG omotač. Niti jedna riječ iz vježbe ne smije se ponoviti. Obje nove lozinke uredno zapisujete i spremate na odvojene fizičke lokacije prije nego što stvorite prvu adresu, izradite sigurnosnu kopiju i prije nego što ijedna javna informacija napusti offline računalo.",
      ],
      table: {
        columns: [
          "Element",
          "Vježbeni novčanik (Signet / Regtest)",
          "Stvarni štedni novčanik (Mainnet)",
        ],
        rows: [
          [
            "Privatni ključevi",
            "Generirani tijekom učenja; ostaju samo za testove i simulacije",
            "Generirani iznova potpuno offline nakon provjere svih medija",
          ],
          [
            "Core wallet passphrase",
            "Vježbena KeePassXC fraza; može se pamtiti ili vježbati u skici",
            "Potpuno nova fraza (8+ nasumičnih riječi), nikad upisana online",
          ],
          [
            "Vanjska GPG lozinka",
            "Testna lozinka za vježbu dešifriranja",
            "Neovisna nova lozinka na zasebnom papiru i drugoj lokaciji",
          ],
          [
            "Namjena nakon prijelaza",
            "Trajni poligon za godišnju vježbu i testiranje promjena",
            "Isključivo dugoročna štednja bez svakodnevnih pokusa",
          ],
        ],
      },
      calloutTitle: "Zašto i stara vježbena lozinka mora u mirovinu",
      callout:
        "Ljudi se naviknu na osam riječi koje su tjedan dana upisivali tijekom vježbe pa ih iz navike upotrijebe ponovo na pravom novčaniku ili na GPG sloju. Navika je neprijatelj odvajanja tajni. Stvarni novčanik dobiva svježu entropiju i svježe lozinke od nule.",
    },
    {
      heading: "Obnova praznog novčanika i prvi mali test u oba smjera",
      body: [
        "Prije nego što na novu adresu pošaljete makar i najmanji iznos s burze ili starog uređaja, napravite nešto što na prvu djeluje suvišno: obnovite potpuno prazan stvarni novčanik. Na taj način provjeravate cijeli lanac oporavka dok u igri još nema nijednog jedinog satoshija.",
        "Redoslijed je jednostavan i hladan. Na offline potpisniku u novostvorenom stvarnom novčaniku najprije otvorite karticu Receive, upišite jasnu lokalnu oznaku — primjerice Prvi test provjere — i stvorite prvu adresu za primanje. Zapišite cijelu adresu znak po znak i točan naziv oznake. Tek sada, dok je novčanik potpuno prazan, ali već sadrži taj prvi Receive zahtjev i oznaku, izradite sigurnosnu kopiju putem File → Backup Wallet, šifrirajte je novom GPG lozinkom pod neutralnim nazivom poput arhiva-2026.gpg i spremite kopije na rezervne medije.",
        "Zatim ugasite ili zatvorite izvornu offline sesiju, uzmite svoju novu GPG šifriranu kopiju (arhiva-2026.gpg) s rezervnog medija, pokrenite čisto offline okruženje (svježi Vault u RAM-u ili zaseban profil), dešifrirajte GPG omotač odvojenom GPG lozinkom i učitajte dobivenu .dat datoteku kroz File → Restore Wallet. Otvorite Receive ili Window → Receiving addresses i provjerite prikazuje li obnovljeni novčanik identičnu prvu adresu i vašu oznaku Prvi test provjere. Tek kada ta obnova na nuli prođe, izvezite javni watch-only novčanik (File → Export watch-only wallet) na prijenosni USB, učitajte ga na sinkroniziranom online Nodeu i znak po znak usporedite cijelu prvu adresu na oba ekrana — time ste dokazali da vaša kopija i GPG lozinka zaista obnavljaju stvarni novčanik te da su Node i potpisnik ispravno upareni.",
        "Tek nakon te prazne obnove i uparivanja s Nodeom slijedi mali dvosmjerni test sa stvarnim bitcoinom. Ako sredstva povlačite s burze, odaberite Bitcoin mrežu, unesite novu adresu s Nodea, ali prije konačne potvrde povlačenja na zaslonu burze usporedite CIJELU adresu — od prvog do zadnjeg znaka — s onim što prikazuje vaš offline potpisnik (Vault). Online računalo nikada nije konačni sudac vlastite adrese: kad bi zlonamjerni kod na online sustavu zamijenio adresu u međuspremniku ili na ekranu, jedino usporedba s offline potpisnikom zaustavlja krađu prije emitiranja.",
        "Kada se taj mali testni iznos potvrdi u bloku na vašem vlastitom Nodeu, nemojte odmah slati ostatak ušteđevine. Provedite drugu polovicu testa: iz watch-only novčanika na Nodeu sastavite mali PSBT prema drugoj vlastitoj adresi (bilo na drugu novu adresu istog novčanika ili na vaš mali operativni novčanik), prenesite PSBT na offline Vault, na njemu provjerite primatelja, iznos, povrat (change) i naknadu, otključajte novčanik Core lozinkom, potpišite, vratite potpisani PSBT na Node i emitirajte ga u mrežu. Tek kada se i ta odlazna transakcija potvrdi na lancu, dokazali ste oba smjera: da znate primiti, obnoviti, potpisati i poslati.",
      ],
      orderedItems: [
        "Stvorite stvarni novčanik offline, enkriptirajte ga novom Core lozinkom i zapišite prvu praznu adresu s oznakom.",
        "Izradite GPG backup i obnovite taj još prazan novčanik na čistom offline sustavu kako biste dokazali čitljivost kopije.",
        "Izvezite watch-only kopiju na Node i usporedite cijelu prvu adresu na zaslonu offline potpisnika i Nodea.",
        "Pošaljite mali testni iznos (npr. s burze ili starog novčanika) nakon provjere cijele adrese na offline potpisniku i pričekajte potvrde na vlastitom Nodeu.",
        "Izgradite mali odlazni PSBT na Nodeu, potpišite ga iz obnovljenog offline novčanika i emitirajte preko vlastitog Nodea da dokažete sposobnost trošenja.",
      ],
      codeBlocks: [
        {
          title: "Konzola na Nodeu: provjera uparenog watch-only novčanika prije prvog testa",
          language: "text",
          code: `getwalletinfo
listdescriptors`,
          warning:
            "Pokrećite u Bitcoin Core konzoli (Window → Console) nad watch-only novčanikom. Provjerite da getwalletinfo za online kopiju vraća očekivani walletname i private_keys_enabled: false te da listdescriptors prikazuje odgovarajuće javne deskriptore, a zatim cijelu adresu primanja ipak usporedite izravno s offline potpisnikom.",
        },
      ],
    },
    {
      heading: "Zlatno pravilo migracije: šaljite on-chain, nikada ne uvozite stare 24 riječi",
      body: [
        "Ovdje dolazi točka oko koje se ljudi najčešće cjenkaju sa sobom. Kada već imate 12 ili 24 BIP39 riječi sa starog Trezora, Ledgera ili Coldcarda, netko će vam uvijek predložiti pametnu kraticu: zašto ne biste pomoću konvertera izveli xprv i descriptor iz starih riječi pa ih uvezli u novi Bitcoin Core novčanik naredbom importdescriptors? Ne plaćate rudarsku naknadu, ne čekate potvrde i sve adrese ostaju iste.",
        "To je najgori mogući način da prijeđete na novi sustav.",
        "Razlog nije samo to što Bitcoin Core kao svoj izvorni korisnički standard ne koristi BIP39 riječi za oporavak. Razlog je duboko arhitektonski. Svaki put kada uvezete staru tajnu u novo okruženje, vi ne stvarate čist početak — vi samo selite staru izloženost u novu kutiju. Ne možete znati što je sve dotaknulo te 24 riječi otkako su nastale prije tri, pet ili osam godina. Jesu li generirane u firmwareu kojem je entropija bila sumnjiva, kao što se 2026. potvrdilo na dijelu COLDCARD uređaja? Je li uređaj prošao kroz rizični distributivni kanal? Jeste li riječi jednom upisali na računalu za koje niste bili sto posto sigurni? Je li netko ikada fotografirao čeličnu pločicu ili zapisao riječi na papir koji je ležao u ladici?",
        "Ako uvezete stari korijen, svi ti nepoznati rizici putuju s vama na vaš novi čisti Debian sustav. Napadač koji je nekad došao do starih 24 riječi ne mora ni znati da ste kupili drugi laptop i instalirali Vault — on jednostavno potroši sredstva s istih starih ključeva dok vi mislite da ste u sigurnom trezoru.",
        "Jedini mehanizam koji uistinu prekida vezu sa starim uređajem i starom entropijom jest on-chain transakcija prema potpuno novim ključevima koji nikada nisu postojali izvan vašeg novog offline Bitcoin Core okruženja. Rudarska naknada koju pritom platite nije bačen novac. To je cijena zatvaranja starog modela povjerenja.",
      ],
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39-inline.svg",
        title: "Čista migracija u valovima nasuprot uvozu 24 riječi",
        caption:
          "On-chain prijenos u odvojenim valovima čuva novu granicu povjerenja, lokalne oznake i odvojenost UTXO-a, dok uvoz starog BIP39 seeda nasljeđuje cijelu prethodnu izloženost.",
        alt: "Urednički dijagram čiste migracije s hardverskog novčanika i BIP39 riječi na novi Bitcoin Core v32.1 novčanik u valovima bez uvoza 24 riječi",
      },
      table: {
        columns: [
          "Svojstvo",
          "Uvoz starih 24 BIP39 riječi",
          "Čista on-chain migracija na novi Core novčanik",
        ],
        rows: [
          [
            "Izvor entropije",
            "Stari uređaj / stari RNG i njegova cijela prošlost",
            "Novi offline Bitcoin Core CSPRNG u čistom Debian okruženju",
          ],
          [
            "Izloženost starog zapisa",
            "Stara pločica i dalje otključava sve na novom sustavu",
            "Stara pločica nakon potvrde gubi svu ovlast nad novim saldom",
          ],
          [
            "Struktura backupa",
            "Povratak na BIP39 arheologiju i vanjske konverzije",
            "Cjeloviti šifrirani wallet.dat + AES-256 GPG omotač",
          ],
          [
            "Čistoća UTXO povijesti",
            "Nasljeđuje sve stare adrese i eventualna stara curenja",
            "Svaki val stiže na svježu adresu uz punu kontrolu spajanja",
          ],
          [
            "Trošak selidbe",
            "Nula satoshija danas, ali neograničeno staro opterećenje",
            "Kontrolirana on-chain naknada u trenutku niskog prometa",
          ],
        ],
      },
    },
    {
      heading: "Migracija u valovima: kako ne spaliti privatnost u jednoj transakciji",
      body: [
        "Kad prihvatite da se seli isključivo on-chain transakcijama, sljedeća česta greška je prevelika žurba: otvorite stari hardverski novčanik, kliknete na gumb Pošalji sve (Send Max), zalijepite jednu adresu s Nodea i jednim klikom pometete cijelu ušteđevinu u jednu veliku transakciju.",
        "Na blockchainu ste si time upravo napravili dugoročnu štetu. U analizi lanca postoji temeljna heuristika poznata kao pretpostavka zajedničkog vlasništva ulaza (common-input-ownership heuristic). Ako u jednu transakciju ubacite pet različitih UTXO-a — primjerice dva koja ste kupili preko KYC burze, jedan koji ste dobili kao honorar od klijenta i dva iz stare peer-to-peer kupnje — svaki analitičar i svaki automatizirani alat na mreži od tog trenutka zna da svih pet izlaza pripada istom vlasniku. I kada taj novi, spojeni UTXO za tri godine pošaljete bilo kome, primatelj može vidjeti ukupnu veličinu vaše spojene ušteđevine i rekonstruirati vezu s vašim starim računima.",
        "Zato se ozbiljna migracija radi u promišljenim valovima, koristeći odabir pojedinačnih kovanica (Coin Control) na starom novčaniku ili pratećoj aplikaciji:",
        "Prvi val neka budu kovanice istog, srodnog podrijetla ili jedan konkretan UTXO s kojim ste već proveli kontrolu. Za svaki zaseban kontekst štednje — recimo sredstva povučena s jedne burze, sredstva zarađena poslovno i sredstva iz privatne razmjene — generirajte zasebnu svježu adresu za primanje na svom novom Bitcoin Core sustavu i odmah joj dodajte lokalnu oznaku. Nikada ne šaljite sve valove na istu adresu.",
        "Drugi detalj na koji valja misliti jest veličina budućih UTXO-a. Razdvajanje ne znači da morate seliti sto sitnih mrvica od po petnaest tisuća satoshija u sto zasebnih transakcija. Ako unutar istog izvora (primjerice pet manjih isplata s iste KYC burze koje burza ionako već veže uz vaše ime) imate više manjih UTXO-a, ima smisla u razdoblju nižih naknada konsolidirati baš njih u jedan čist izlaz prema novoj adresi, dok zasebne izvore i dalje držite odvojenima. Time izbjegavate da vam u budućnosti porast mrežnih naknada pretvori sitne UTXO-e u ekonomski neupotrebljivu prašinu, a da pritom niste spojili nepovezane svjetove.",
      ],
      dataCards: [
        {
          value: "0 riječi",
          label: "starih BIP39 zapisa uvezenih u novi Bitcoin Core sustav",
        },
        {
          value: "1 : 1",
          label: "svježa adresa primanja i jasna lokalna oznaka za svaki odvojeni val",
        },
        {
          value: "2 smjera",
          label: "primanja i potpisanog slanja dokazana prije selidbe glavnog salda",
        },
        {
          value: "100 %",
          label: "provjere adresa i emitiranja transakcija preko vlastitog čvora",
        },
      ],
    },
    {
      heading: "Čuvanje lokalnih oznaka i privatnost emitiranja preko vlastitog čvora",
      body: [
        "Dok selite u valovima, javlja se problem na koji u BIP39 svijetu ljudi gotovo nikada ne misle jer ga njihov backup i nema: što je s lokalnim oznakama? U Bitcoin Coreu svaka oznaka (label) koju upišete pri stvaranju adrese za primanje ili slanje živi isključivo u bazi vašeg novčanika. Oznake nikada ne putuju na blockchain.",
        "U dvo-računalnom sustavu upravo vaš online watch-only koordinator (Node) ima najživlju sliku tih oznaka jer preko njega stvarate prijedloge adresa za valove migracije, pratite potvrde i sastavljate buduće PSBT-e. Ali ako netko uzme disk s Nodea ili ako nezaštićeni izvoz watch-only novčanika prenesete bez razmišljanja, taj netko ne dobiva ključeve za trošenje, ali dobiva vaš kompletan financijski dnevnik: svaku adresu, točan iznos i svaku rečenicu kojom ste opisali odakle novac dolazi.",
        "Zato s watch-only novčanikom i njegovim lokalnim oznakama postupate jednako disciplinirano kao s javnim podacima visoke osjetljivosti. Node ostaje namjensko računalo bez preglednika i elektroničke pošte, a kada radite sigurnosnu kopiju svog watch-only novčanika s oznakama (ili izvoza konfiguracije Nodea), tu kopiju obavezno pakirate i šifrirate simetričnim AES-256 GPG omotačem baš kao što ste naučili u sedmom dijelu serijala.",
        "Jednako je važan način na koji migracijske transakcije uopće dolaze do mreže. Ako tijekom migracije gledate novi saldo na javnom web-istraživaču blokova ili preko tuđeg Electrum poslužitelja dok istodobno aplikacija proizvođača vašeg starog hardverskog novčanika emitira odlaznu transakciju, tuđi poslužitelji u istom satu mogu povezati vašu IP adresu i stare adrese s vašim novim adresama. Kada završni prijenos ide prema vašem Bitcoin Core Nodeu, vaš čvor lokalno skenira vlastitu kopiju lanca bez vanjskih upita za adrese, a kada kasnije trošite iz novog sustava, potpisani PSBT emitira izravno svojim Bitcoin peerovima (a na Nodeu po želji i preko WireGuard tunela).",
      ],
      codeBlocks: [
        {
          title: "Vježba u terminalu: GPG zaštita izvoza watch-only kopije s lokalnim oznakama",
          language: "bash",
          code: `# U mapi vježbenog watch-only izvoza (nikada nad stvarnim ključevima bez provjere):
tar -cf watchonly-labels.tar watch-only-practice.dat
gpg --no-symkey-cache --symmetric --cipher-algo AES256 --output pregled-arhiva.gpg watchonly-labels.tar
gpg --no-symkey-cache --output provjera.tar --decrypt pregled-arhiva.gpg`,
          warning:
            "Vježbajte isključivo na vježbenim datotekama bez stvarnih podataka. Neomotani watch-only novčanik sadrži adrese, povijest i vaše privatne oznake, stoga ga takvog ne ostavljate nezaštićenog na mreži; tek jednom kad ga zatvorite u .gpg omotač, ta šifrirana datoteka postaje bezopasna i može ići bilo gdje.",
        },
      ],
      calloutTitle: "Zašto javni web-istraživač blokova ruši smisao vašeg Nodea",
      callout:
        "Ljudi potroše tjedan dana sinkronizirajući vlastiti Bitcoin Core čvor, a zatim iz navike otvore javni block explorer u pregledniku na telefonu kako bi provjerili je li migracijski val prošao. Time ste upravo dobrovoljno predali vezu između svoje nove adrese i svoje IP adrese tuđem poslužitelju. Stanje i potvrde provjeravajte isključivo na svom Nodeu.",
    },
    {
      heading: "Sigurno umirovljenje starog uređaja i čeličnih pločica — bez žurbe",
      body: [
        "Kada posljednji val migracije dobije šest potvrda i stari hardverski novčanik napokon pokaže nulu, poriv da odmah zatvorite poglavlje je jak. Ljudi znaju iste večeri resetirati Trezor ili Ledger na tvorničke postavke i pobrisati ili uništiti papir i čeličnu pločicu s 24 riječi.",
        "Usporite. To je jedna od najčešćih praktičnih zamki kod migracije.",
        "Stari novčanik ne nosi samo prošli saldo; on nosi sve adrese koje ste možda nekome dali prije šest mjeseci, adrese spremljene u adresare poslovnih partnera, adrese povezane sa starim računima za isplate ili povrate. Ako netko dva tjedna nakon vaše migracije pošalje uplatu na staru adresu jer ju je imao spremljenu kao vaš kontakt, a vi ste već poništili stare riječi i resetirali uređaj, taj je bitcoin izgubljen zauvijek — ne zato što vas je netko napao, nego zato što ste prerano zapalili most iza sebe.",
        "Umjesto naglog brisanja, provedite uredno razdoblje prijelaznog nadzora. Stari zapis s 24 riječi i uređaj obavezno zadržite pod ključem u sigurnoj pričuvi dok god postoji ikakva mogućnost zakašnjele uplate, ponavljajuće isplate ili stare adrese na bijeloj listi burze — a uz to možete pratiti javne adrese kroz watch-only pregled (xpub) kako ne biste morali stalno uključivati stari uređaj. Sam xpub ili watch-only pregled bez starog zapisa pokazuje vam samo da je uplata stigla, ali vam ne omogućuje da je potrošite ako ste već obrisali stari uređaj i 24 riječi. Neka prođe dovoljno vremena — nekoliko tjedana ili mjeseci ovisno o tome koliko ste aktivno koristili stare adrese — da budete posve sigurni da na starom sustavu više ništa ne stiže.",
        "Tek kada ste sigurni da je saldo trajno na nuli, da nijedna vanjska usluga više ne čuva staru adresu i da su sve nove uplate preusmjerene na Bitcoin Core, krećete u konačno umirovljenje. Na starom uređaju izvodite tvorničko brisanje (factory reset), provjeravate da je prazan, a stare papirnate i čelične BIP39 zapise trajno uklanjate ili fizički uništavate tako da za pet godina ni vama ni vašoj obitelji ne ostanu u ladici kao lažna kopija koja izgleda važno, a ne vodi ni do čega.",
      ],
      cards: [
        {
          title: "1. Potvrđeni valovi i popis izvora",
          text: "Svi planirani UTXO-i imaju duboke potvrde na vašem Bitcoin Core Nodeu, a svaka stara usluga ili burza ima uklonjenu staru adresu.",
        },
        {
          title: "2. Razdoblje tihog nadzora",
          text: "Stari zapis ostaje sačuvan na sigurnom tijekom prijelaznog razdoblja kako zakašnjela ili slučajna uplata na staru adresu ne bi ostala zarobljena.",
        },
        {
          title: "3. Tvorničko brisanje i uklanjanje pločica",
          text: "Tek nakon potpunog mirovanja uređaj vraćate na tvorničke postavke, a stare BIP39 riječi trajno poništavate da ne stvaraju zbrku nasljednicima.",
        },
      ],
    },
    {
      heading: "Dugoročni trezor nije novčanik za kavu: odvojite operativni saldo",
      body: [
        "Posljednja granica koju trebate povući prije nego što sustav proglasite dovršenim jest psihološka i operativna granica između štednje i svakodnevne potrošnje.",
        "Dvostruki sustav s offline potpisnikom (Vault ili čisti offline Debian) i online Nodeom namjerno ima fizičko trenje. Morate upaliti drugo računalo, pripremiti PSBT, prenijeti USB, provjeriti izlaze i otključati novčanik lozinkom. Za dugoročnu obiteljsku štednju to trenje je osobina sigurnosti, a ne greška.",
        "Ali ako isti taj trezor počnete koristiti za plaćanje računa od trideset eura, sitne kupnje ili svakodnevne sitnice, to trenje će vas ubrzo početi živcirati. A iziritiran korisnik počne tražiti kratice: ostavi USB stalno priključen, zapiše lozinku blizu tipkovnice, prestane provjeravati change adrese ili spoji potpisnik na mrežu samo za ovu jednu brzu uplatu. Tako hladna pohrana propada u praksi — ne zbog kriptografskog sloma, nego zato što ste od teškog sefa tražili da glumi kožni novčanik u stražnjem džepu.",
        "Zato dugoročni Bitcoin Core trezor ostaje isključivo za štednju, veće priljeve i rijetke, promišljene odluke. Za svakodnevnu ili mjesečnu potrošnju držite sasvim odvojen, mali operativni novčanik s iznosom koji bez panike možete nositi kao gotovinu u džepu. Kad taj mali operativni novčanik padne nisko, povremeno ga nadopunite jednim kontroliranim PSBT prijenosom iz štednje — umjesto da svaki tjedan spuštate razinu sigurnosti cijelog svog bogatstva.",
      ],
      items: [
        "hladni Bitcoin Core sustav prima i čuva dugoročnu štednju bez žurbe",
        "mali operativni novčanik pokriva redovnu potrošnju s ograničenim iznosom rizika",
        "dopuna operativnog salda ide rijetko, jednim promišljenim PSBT-om uz provjeru change izlaza",
        "nikakvi mali svakodnevni razlozi ne mijenjaju pravilo da offline potpisnik ne ide na internet",
      ],
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Postupci stvaranja, enkripcije, sigurnosnog kopiranja, obnove praznog novčanika, rada s deskriptorima i PSBT potpisivanja u ovom vodiču provjereni su prema službenoj dokumentaciji Bitcoin Corea v32.1 te izdanjima sustava Vault v0.9.0 i testnog izdanja Node v0.1.0-rc.5.",
        "Status potpisa i ponovljive izgradnje: Vault v0.9.0 ima potpisani SHA256SUMS.asc, dok je Node v0.1.0-rc.5 testno izdanje (release candidate) s PGP potpisom na čekanju (PGP signature pending — objavljeni SHA-256 potvrđuje samo podudaranje datoteke s objavom na stranici, ne i kriptografski identitet izdavača). Bajt-identična neovisna ponovna izgradnja (reproducible build) za Vault v0.9.0 i Node v0.1.0-rc.5 još nije demonstrirana; ako na stvarni Bitcoin prelazite odmah uz puni PGP potpis na online čvoru, za proizvodni čvor koristite čisti Debian Stable i ručno verificirani Bitcoin Core v32.1 (guix.sigs).",
      ],
      showSecurityReviewDate: true,
      link: {
        before:
          "Detaljni postupak provjere slika Vault i Node te razlike prema čistom Debianu pročitajte u 9. dijelu serijala:",
        label:
          "Bitcoin Core Vault i Node: namjenski Debian sustavi i kako ih samostalno provjeriti",
        href: "/vodici/bitcoin-core-vault-i-node-sustavi/",
        after: ".",
      },
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "createwallet — stvaranje novog descriptor novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/createwallet/",
        },
        {
          label: "encryptwallet — šifriranje privatnog ključnog materijala",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/encryptwallet/",
        },
        {
          label: "backupwallet — podrška za čistu sigurnosnu kopiju novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/backupwallet/",
        },
        {
          label: "restorewallet — obnova novčanika dok je još prazan",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/restorewallet/",
        },
        {
          label: "getwalletinfo — provjera statusa ključeva i watch-only kopije",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/getwalletinfo/",
        },
        {
          label: "listdescriptors — pregled javnih deskriptora uparenih novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/listdescriptors/",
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
          label: "finalizepsbt — finalizacija prije emitiranja preko Nodea",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/rawtransactions/finalizepsbt/",
        },
        {
          label: "Managing Wallets (v32.1) — službene smjernice za backup i obnovu",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "Offline Signing Tutorial (v32.1) — službeni tijek offline potpisivanja",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
        },
        {
          label: "PSBT dokumentacija (v32.1) — uloge koordinatora i potpisnika",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/psbt.md",
        },
        {
          label: "Descriptors (v32.1) — kako Core opisuje adrese i politike",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/descriptors.md",
        },
        {
          label: "Bitcoin Core Vault v0.9.0 — izdanje offline potpisnika",
          href: "https://github.com/btcpavao/bitcoin-core-vault-releases/releases/tag/v0.9.0",
        },
        {
          label: "Bitcoin Core Node v0.1.0-rc.5 — testno izdanje online čvora (PGP potpis na čekanju)",
          href: "https://github.com/btcpavao/bitcoin-core-node-releases/releases/tag/v0.1.0-rc.5",
        },
      ],
    },
  ],
  checklist: {
    title: "Provjera prije nastavka",
    intro:
      "Prije nego što nakon migracije zaključite dokumentaciju za obitelj i provedete godišnju vježbu oporavka bez izvornih računala, potvrdite da ste prošli ovih pet točaka:",
    items: [
      "Stvarni novčanik stvoren je potpuno offline kao zaseban novčanik s novim, neovisnim lozinkama za Bitcoin Core i GPG — vježbeni novčanik ostao je samo za vježbe.",
      "Proveli ste GPG dešifriranje i Restore Wallet nad novim stvarnim novčanikom dok je još bio prazan, te znak po znak usporedili prvu adresu na offline potpisniku i watch-only Nodeu.",
      "Proveli ste mali dvosmjerni test sa stvarnim satoshijima (primanje nakon provjere cijele adrese na Vaultu + potpisano slanje i emitiranje preko Nodea) prije većih iznosa.",
      "Sredstva sa starog hardverskog novčanika prebačena su isključivo on-chain slanjem u promišljenim UTXO valovima na svježe adrese, bez uvoza starih 12/24 BIP39 riječi.",
      "Lokalne oznake i watch-only kopije čuvate zaštićeno, stari uređaj je pod tihim nadzorom za zakašnjele uplate, a dnevna potrošnja ostaje u odvojenom malom novčaniku.",
    ],
  },
  faq: [
    {
      question:
        "Zašto jednostavno ne bih uvezao svoje 24 BIP39 riječi u Bitcoin Core kako bih uštedio rudarske naknade?",
      answer:
        "Zato što time ne stvarate čist novi sustav nego u njega selite cjelokupnu nepoznatu prošlost starog korijenskog ključa: kako ga je hardverski uređaj generirao, je li firmware ikada bio rizičan, jeste li pločicu ikada fotografirali i tko je sve mogao doći u doticaj sa zapisom. Osim toga, Bitcoin Core v32.1 ne koristi BIP39 riječi kao svoj izvorni format oporavka. Jedini čist prijelaz jest novi ključ nastao isključivo offline u Bitcoin Coreu i on-chain transakcija prema njemu.",
    },
    {
      question:
        "Zašto moram obnavljati stvarni novčanik dok je još prazan kad sam to već vježbao na Signetu?",
      answer:
        "Na Signetu ste dokazali vježbeni novčanik i vježbenu lozinku. Kada offline stvorite stvarni novčanik, koristite posve novu Core datoteku, novu Core lozinku i novu GPG lozinku. Jedna jedina pogreška pri prepisivanju nove GPG lozinke ili oštećen zapis na USB-u znači da imate neupotrebljiv backup. Prazna obnova na nuli uklanja taj rizik prije prvog stvarnog satoshija.",
    },
    {
      question:
        "Trebam li svaki pojedinačni UTXO sa starog uređaja slati u zasebnoj transakciji?",
      answer:
        "Ne nužno svaki pojedinačni UTXO, nego svaki odvojeni izvor i kontekst podrijetla. Ako imate pet malih UTXO-a s iste KYC burze koje burza ionako već povezuje s vašim imenom, ima smisla spojiti ih u jedan val prema jednoj novoj adresi dok su naknade niske kako ne biste ostali sa sitnim izlazima. Ali nikada nemojte spajati UTXO s KYC burze s privatnim UTXO-om iz nepovezanog izvora u istu transakciju.",
    },
    {
      question:
        "Što ako netko nakon moje migracije ipak pošalje bitcoin na staru adresu hardverskog novčanika?",
      answer:
        "Upravo zato stari uređaj i njegovu sigurnosnu kopiju ne brišete isti dan kada saldo padne na nulu. Zadržite stari zapis na sigurnom — a po želji uz njega pratite javne adrese u watch-only pregledu — dok ne prođe dovoljno vremena i dok ne uklonite stare adrese sa svih servisa i kontakata. Sam watch-only pregled ili xpub bez starog zapisa nije dovoljan jer vam dopušta samo da vidite zakašnjelu uplatu, ali ne i da je potrošite ako ste već obrisali uređaj i 24 riječi. Tek kada ste sigurni da na starim adresama više nema nikakvih očekivanih uplata, brišete uređaj i povlačite stare pločice.",
    },
    {
      question:
        "Koliko je sigurno da na Nodeu ostanu moje lokalne oznake (labels) za svaki UTXO val?",
      answer:
        "Lokalne oznake ne idu na blockchain, ali ostaju u watch-only wallet datoteci na Nodeu. Tko god pročita disk Nodea vidi vaše adrese, saldo i opise transakcija, iako bez offline potpisnika ne može potrošiti sredstva. Zato Node treba biti namjensko računalo bez preglednika i e-pošte, a svaku sigurnosnu kopiju watch-only novčanika s oznakama obavezno zaštitite simetričnim GPG omotačem.",
    },
  ],
  disclaimer:
    "Ovaj tekst je edukativni vodič o prijelazu s vježbenog sustava na stvarni Bitcoin i čistoj migraciji s BIP39 hardverskih novčanika u Bitcoin Core v32.1. Ne predstavlja investicijski, porezni ni pravni savjet. Prije selidbe stvarne ušteđevine provedite potpunu praznu obnovu i mali dvosmjerni test.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Planirate prelazak sa starog hardverskog novčanika i želite provjeriti redoslijed valova?",
  finalCtaPrompt:
    "U kratkom uvodnom razgovoru možemo proći kroz vaš plan podjele UTXO valova, provjeru prazne obnove, zaštitu lokalnih oznaka i pravila za sigurno umirovljenje starog uređaja. Nikada ne šaljete niti pokazujete 24 riječi, neomotane wallet.dat datoteke, lozinke, adrese ni iznose.",
  finalCtaNote:
    "Savjetovanje nikada ne traži pristup vašim tajnama, starim uređajima ni novčaniku.",
}
