import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const debianVerificationSafetyNote =
  "Ovaj vodič objašnjava pripremu namjenskog računala s čistim Debian Linuxom i provjeru autentičnosti softvera prije prvog pokretanja. Sve prikazane naredbe namijenjene su isključivo praznom vježbenom okruženju i testnoj mreži Signet bez stvarnih sredstava. Savjetovanje nikada ne traži privatni ključ, wallet backup datoteku, wallet passphrase ni pristup vašim uređajima."

export const debianLinuxIVerifikacijaBitcoinCoreGuide: Guide = {
  slug: "debian-linux-i-verifikacija-bitcoin-core",
  title:
    "Obično računalo, čisti Debian Linux i provjera softvera prije prvog klika",
  eyebrow: "FAZA II · DIO 05 · JEDAN NOVČANIK",
  seoTitle:
    "Obično računalo, čisti Debian Linux i provjera softvera prije prvog klika",
  ogTitle:
    "Obično računalo, čisti Debian Linux i provjera softvera prije prvog klika",
  ogDescription:
    "Zašto svakodnevni laptop nije siguran ni kad antivirus kaže da je čist, zašto običan x86-64 hardver i Debian Stable te kako provjeriti SHA-256 i PGP potpise za Bitcoin Core v32.1.",
  metaDescription:
    "Priprema namjenskog x86-64 računala s čistim Debian Stable sustavom, razumijevanje PGP potpisa i SHA-256 sažetaka za Bitcoin Core v32.1, uloga AI učitelja i početak vježbe na Signetu.",
  excerpt:
    "Ozbiljna štednja ne počinje kupnjom specijaliziranog uređaja, nego čistim operacijskim sustavom na običnom računalu i kriptografskom provjerom svakog paketa prije nego što mu povjerite i jedan ključ.",
  category: "Sigurnost i obitelj",
  difficulty: "Početno",
  freshness: "stabilno",
  theme: "security",
  safetyNote: debianVerificationSafetyNote,
  securityReviewDate: "08.12.2026.",
  order: 115,
  readingMinutes: 16,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  series: {
    id: "bitcoin-core-self-custody",
    phase: 2,
    phaseTitle: "Faza II · Jedan novčanik i dokazani backup",
    part: 5,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "vlastiti-bitcoin-core-node-provjera",
    nextSlug: "bitcoin-core-novcanik-u-praksi",
  },
  practicalQuestion:
    "Kako znate da binarna datoteka koju ste upravo preuzeli s interneta doista pripada izvornom izdanju Bitcoin Corea v32.1 — i zašto je to besmisleno ako je pokrećete na svakodnevnom laptopu?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "vlastiti-bitcoin-core-node-provjera",
    "bitcoin-core-novcanik-u-praksi",
    "hardverski-novcanici-ekonomija-sigurnosti",
  ],
  cover: {
    webpSrc: "/images/self-custody/debian-linux-i-verifikacija-bitcoin-core-cover.webp",
    src: "/images/self-custody/debian-linux-i-verifikacija-bitcoin-core-cover.jpg",
    alt: "Čisto tamnosivo prijenosno računalo uz mjedeni voštani pečat i lanenu tkaninu na toplom mediteranskom vapnencu u jutarnjem svjetlu",
    position: "50% 50%",
    caption:
      "Namjensko obično računalo, čist operacijski sustav i provjereni potpisi prije nego što uopće stvorite prvi novčanik.",
    artPrompt:
      "A clean, unadorned dark slate notebook computer resting beside a brass wax stamp and a plain linen cloth on a warm Mediterranean limestone table, bright coastal morning light, symbolizing starting with a clean dedicated computer and verified tools. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "sequence",
    title: "Redoslijed čistog početka prije prvog satoshija",
    steps: [
      "Odvojeno x86-64 računalo",
      "Provjereni Debian Stable",
      "Uvoz PGP ključeva graditelja",
      "Potpis SHA256SUMS.asc i hash",
      "Prazan novčanik na Signetu",
    ],
    caption:
      "Nijedna lozinka ne može spasiti kompromitiran sustav niti neprovjerenu datoteku. Zato redoslijed počinje okruženjem i provjerom, a ne stvaranjem ključeva.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Svakodnevno računalo nosi stalnu površinu napada kroz preglednike, ekstenzije, privitke i pozadinske servise — oznaka antivirusa da je sustav čist ne jamči sigurnost za ozbiljnu štednju.",
      "Obično x86-64 (amd64) računalo s čistim Debian Stable sustavom uklanja ciljanost kripto-opreme i ovisnost o specijaliziranom lancu opskrbe, ali samo ako je namjenski podešeno i bez suvišnih programa.",
      "Riječ Linux nije čarolija: stvarnu zaštitu daje operativni model — čista instalacija, minimalni softver, kontrolirano umrežavanje i promišljena politika ažuriranja.",
      "SHA-256 sažetak bez PGP potpisa je nezaštićena otpremnica; tek gpg --verify nad SHA256SUMS.asc s potvrđenim otiskom ključa graditelja i naknadna provjera paketa bajt po bajt zatvaraju lanac povjerenja.",
      "Prva vježba uvijek ide na odvojenom računu ili računalu, s praznim vježbenim novčanikom i na mreži Signet bez stvarnog bitcoina — uz AI isključivo kao učitelja za naredbe, nikada kao mjesto za tajne.",
    ],
  },
  intro: [
    "Većina ljudi pred prijenosom prvog ozbiljnijeg iznosa u samostalnu pohranu napravi istu provjeru. Pokrenu antivirusni program na svom svakodnevnom laptopu, pričekaju pet minuta da se zavrti traka napretka i odahnu kad se na ekranu pojavi zelena poruka: nula pronađenih prijetnji.",
    "U tom trenutku čovjek misli da je pripremio teren. Samo što to nije provjera sigurnosti za Bitcoin novčanik. To je tek potvrda da današnja baza potpisa tog antivirusa nije prepoznala ništa sumnjivo na računalu na kojem već godinama čitate e-poštu, instalirate dodatke za preglednik, otvarate PDF račune i klikate poveznice.",
    "Faza II ovog serijala zato ne počinje klikom na Create Wallet. Počinje mnogo prizemnije: odlukom na kakvom računalu uopće smiju živjeti vaši ključevi, zašto koristimo obično računalo i čisti Debian Stable te kako matematički provjeriti softver prije nego što ga prvi put pokrenete.",
  ],
  sections: [
    {
      heading:
        "Zašto svakodnevno računalo nije sigurno — ni kad antivirus kaže „čisto“",
      body: [
        "Svakodnevno računalo projektirano je za suprotan cilj od čuvanja dugoročne štednje. Njegov je posao biti povezano na sve, otvarati nepoznate datoteke, izvršavati tuđi JavaScript u desetak otvorenih kartica i stalno primati ažuriranja za desetke programa koji vam olakšavaju život.",
        "Svaki od tih slojeva širi površinu napada. Preglednik i njegove ekstenzije imaju pristup međuspremniku i mrežnom prometu. Privici e-pošte, preuzeti dokumenti, alati za komunikaciju, sinkronizacija u oblaku i stari upravljački programi stvaraju tisuće ulaznih točaka u kojima napadač ne mora probiti enkripciju vašeg novčanika. Dovoljno je da tiho zabilježi lozinku u trenutku kad je tipkate ili zamijeni datoteku koju ste upravo preuzeli.",
        "Antivirusni program u tom okruženju ne može dati dokaz sigurnosti. On traži poznate uzorke zlonamjernog koda ili očita sumnjiva ponašanja. Ne vidi novu ranjivost, ne vidi zlonamjerno ažuriranje legitimne ekstenzije preglednika i ne može jamčiti da nitko već ranije nije ostavio tihi trag u sustavu. Čak i nakon „čišćenja“, preostali rizik na svakodnevnom računalu prevelik je za ozbiljnu štednju.",
        "Zato u ovom sustavu povlačimo jasnu crtu. Za prvu vježbu s praznim novčanikom i beznačajnim testnim kovanicama možete koristiti postojeće računalo na odvojenom korisničkom računu kako biste bez troška naučili korake. Za stvarnu dugoročnu štednju to računalo nije prihvatljivo.",
      ],
      dataCards: [
        {
          value: "0 dokaza",
          label: "zeleni status antivirusa ne dokazuje da je svakodnevni laptop siguran za tajne",
        },
        {
          value: "1 namjena",
          label: "računalo za skrbništvo radi samo svoj posao — bez preglednika, pošte i ekstenzija",
        },
        {
          value: "100 % prazno",
          label: "svaka prva vježba počinje bez stvarnog bitcoina i na odvojenom računu",
        },
      ],
      calloutTitle: "Enkripcija ne liječi zaraženo računalo",
      callout:
        "Lozinka na Bitcoin Core novčaniku štiti privatne ključeve dok je novčanik zaključan u mirovanju. Ako tipkate tu lozinku na kompromitiranom svakodnevnom računalu, sama enkripcija vas ne spašava.",
    },
    {
      heading: "Obično x86-64 računalo i čisti Debian Stable",
      body: [
        "Kad kažem da ne preporučujem specijalizirane hardverske novčanike kao središte dugoročne štednje, ljudi često pomisle da predlažem kupnju nekog skupog posebnog uređaja. Upravo suprotno. Temelj ovog pristupa je potpuno obično x86-64 računalo — procesorska arhitektura koju u Linux svijetu nazivamo i amd64.",
        "Zašto baš običan prijenosnik ili stolno računalo bez ikakve Bitcoin oznake na kutiji? Zato što takav uređaj možete kupiti u lokalnoj trgovini, preuzeti osobno za gotovinu ili prenamijeniti postojeće pouzdano računalo iz kuće. Ne ostavljate adresu dostave u bazi kupaca specijaliziranog kripto-proizvođača, ne stvarate paket koji na carini ili u pošti viče što je unutra i ne ovisite o malom dobavljaču ako se za sedam godina uređaj pokvari.",
        "Netko će ovdje opravdano prigovoriti: zar i obično računalo nema vlastiti lanac opskrbe, BIOS ili UEFI firmware i čipove koje krajnji korisnik ne može osobno revidirati? Ima. Bilo bi nepošteno tvrditi suprotno. Razlika je u ciljanosti i širini ekosustava. Napadač koji presretne pošiljku proizvođača specijaliziranog hardverskog novčanika zna točno što kupac namjerava čuvati. Kupac običnog prijenosnika stapa se s milijunima ljudi koji na istom hardveru pišu tablice ili gledaju filmove.",
        "Na taj obični hardver ide čisti Debian Stable. Debian ne juri za najnovijim eksperimentima i ne mijenja temeljne komponente svaki tjedan. Njegov stabilni ogranak prolazi duga razdoblja testiranja, prima ciljane sigurnosne zakrpe bez naglih lomova sučelja i ima jedan od najčišćih sustava upravljanja paketima i potpisanim repozitorijima u Linux svijetu. Upravo zato je Debian Stable temelj kako za potpunu samostalnu instalaciju iz nule, tako i za naše namjenske sustave Vault i Node.",
      ],
      table: {
        columns: [
          "Kriterij",
          "Svakodnevno računalo",
          "Namjensko x86-64 + Debian Stable",
        ],
        rows: [
          [
            "Namjena sustava",
            "Posao, web, pošta, komunikacija, zabava",
            "Isključivo Bitcoin Core i provjereni prateći alati",
          ],
          [
            "Površina napada",
            "Deseci programa, ekstenzije, privici, kolačići",
            "Minimalna instalacija bez preglednika i pošte na potpisniku",
          ],
          [
            "Ciljanost kupnje i posjedovanja",
            "Niska, ali kompromitacija dolazi iz svakodnevnog rada",
            "Niska (opći hardver) uz strogo odvojen operativni rad",
          ],
          [
            "Zamjenjivost hardvera",
            "Jednostavna, ali je sustav pretrpan poviješću",
            "Bilo koje ispravno amd64 računalo uz čistu instalaciju",
          ],
          [
            "Prikladnost za ozbiljnu štednju",
            "Neprikladno — dobro samo za praznu vježbu",
            "Temeljni standard za dugoročnu samostalnu pohranu",
          ],
        ],
      },
    },
    {
      heading: "Linux nije čarolija: operativni model koji čini razliku",
      body: [
        "U raspravama o sigurnosti često se čuje lijena rečenica: pređi na Linux, tamo nema virusa i sve je otvorenog koda. To je opasna bajka. Linux može biti jednako ranjiv ako ga zatrpate neprovjerenim skriptama s interneta, ako na njemu otvarate sumnjive dokumente ili ako s istog sustava surfate dok u pozadini držite otključani novčanik.",
        "Ne preporučujem Debian zato što bi riječ Linux sama po sebi imala zaštitnu moć. Preporučujem ga zato što vam dopušta uspostaviti čist, predvidljiv operativni model u kojem svaka komponenta ima razlog postojanja.",
        "Taj operativni model počiva na pet jednostavnih pravila. Bez njih je Debian samo još jedno računalo. S njima postaje disciplinirana radna okolina koju razumijete i kontrolirate.",
      ],
      cards: [
        {
          title: "1. Namjenska svrha",
          text: "Računalo za Bitcoin Core služi isključivo tome. Na njemu nema društvenih mreža, privatne pošte, igara ni testiranja nasumičnih alata.",
        },
        {
          title: "2. Čista instalacija",
          text: "Sustav se instalira ispočetka s provjerenog službenog Debian medija na čisti disk, bez naslijeđenih datoteka prijašnjeg vlasnika ili starog sustava.",
        },
        {
          title: "3. Minimalni softver",
          text: "Što je manje instaliranih programa i pozadinskih servisa, to je manje mjesta za kvar ili proboj. Na offline potpisniku ostaju samo Bitcoin Core i osnovni alati poput GnuPG-a i KeePassXC-a.",
        },
        {
          title: "4. Kontrolirano umrežavanje",
          text: "Online Node razgovara s Bitcoin mrežom i preuzima provjerena ažuriranja. Offline potpisnik tijekom stvaranja ključeva i potpisivanja nema mrežnu vezu.",
        },
        {
          title: "5. Promišljeno ažuriranje",
          text: "Ažuriranja se povlače iz službenih potpisanih Debian repozitorija svjesno i kontrolirano, a nova izdanja Bitcoin Corea provjeravaju se potpisom prije zamjene.",
        },
      ],
      calloutTitle: "Budite pošteni prema hardveru",
      callout:
        "Stariji prijenosnik za potpisivanje je sasvim dovoljan jer potpisivanje nije računalno zahtjevno. No „obično i pristupačno“ ne znači „neispravno“: disk, memorija, tipkovnica, baterija i punjač moraju raditi pouzdano prije nego što im povjerite sustav.",
    },
    {
      heading: "Što zapravo znače SHA-256 i PGP potpis",
      body: [
        "Gotovo svaka uputa na internetu završava istom suhoparnom naredbom: provjerite hash i PGP potpis. Većina početnika ili preskoči taj korak jer ne razumije čemu služi, ili prekopira naredbu i ne pogleda što mu terminal uopće vraća.",
        "Najlakše je to zamisliti kao dostavu osjetljive pošiljke. Preuzeta arhiva Bitcoin Corea je zatvorena kutija. Datoteka SHA256SUMS koja stoji pokraj nje na stranici za preuzimanje je otpremnica: popis točnih digitalnih otisaka (64-znakovnih SHA-256 sažetaka) svake datoteke koja je trebala biti u tom izdanju. Ako se i jedan jedini bajt u paketu promijenio — bilo zbog greške pri preuzimanju ili zbog podmetnutog koda — izračunati SHA-256 sažetak više se neće podudarati s otpremnicom.",
        "Samo što postoji kvaka koju ljudi stalno previđaju. Ako ste kutiju i otpremnicu preuzeli s iste web-stranice, a napadač je uspio kompromitirati taj poslužitelj ili presresti vašu vezu, što ga sprječava da promijeni i kutiju i otpremnicu? Ništa. Provjeriti samo SHA-256 bez potpisa znači vjerovati papiru koji je možda napisao sam lopov.",
        "Zato u igru ulazi datoteka SHA256SUMS.asc. To je kriptografski voštani pečat graditelja Bitcoin Corea. Više neovisnih održavatelja i graditelja koji deterministički grade isto izdanje kroz Guix sustav potpisuju taj isti popis svojim osobnim PGP privatnim ključevima. Kad lokalno uvezete njihove javne ključeve i provjerite otisak prsta ključnog potpisa, naredba gpg --verify dokazuje da je otpremnica autentična i netaknuta. Tek tada usporedba bajt po bajt ima punu težinu.",
      ],
      visualPosition: "top",
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/debian-linux-i-verifikacija-bitcoin-core-inline.svg",
        title: "Lanac provjere softvera za Bitcoin Core v32.1",
        caption:
          "Javni ključevi graditelja potvrđuju potpis u SHA256SUMS.asc, čime otpremnica SHA256SUMS postaje vjerodostojna za usporedbu preuzetog paketa prije prvog pokretanja na Signetu.",
        alt: "Dijagram u pet koraka od uvoza PGP ključeva graditelja i provjere potpisa SHA256SUMS.asc do usporedbe SHA256SUMS sažetka paketa i sigurnog pokretanja Bitcoin Corea v32.1 na Signetu",
      },
      items: [
        "Isti princip vrijedi već za instalaciju Debiana: prije izrade instalacijskog USB štapića provjerite Debianov potpisani kontrolni zbroj ISO slike.",
        "SHA-256 bez PGP potpisa štiti vas od oštećenog preuzimanja, ali vas ne štiti od podmetnutog paketa.",
        "Poruka u GnuPG-u da ključ nije lokalno označen kao „trusted“ normalna je dok ne provjerite da se otisak ključa (fingerprint) podudara s očekivanim ključem graditelja.",
        "Ako gpg --verify vrati BAD signature ili sha256sum vrati FAILED, brišite preuzetu datoteku i ne pokrećite ništa.",
      ],
    },
    {
      heading: "Praktične naredbe za provjeru Bitcoin Corea v32.1",
      body: [
        "Sljedeće naredbe preuzete su i provjerene prema službenim uputama za izdanje Bitcoin Core v32.1. Namijenjene su vježbenoj mapi u kojoj ste preuzeli instalacijsku arhivu (primjerice bitcoin-32.1-x86_64-linux-gnu.tar.gz na x86-64 Linuxu ili odgovarajuću .zip/.tar.gz arhivu na macOS-u), uz pripadajuće datoteke SHA256SUMS i SHA256SUMS.asc.",
        "Prije nego što pokrenete provjeru potpisa, preuzmite javne ključeve graditelja iz službenog repozitorija bitcoin-core/guix.sigs (primjerice pojedinačni ključ iz mape builder-keys ili cijeli direktorij kloniranjem repozitorija) i uvijek usporedite ispisani Primary key fingerprint.",
      ],
      codeBlocks: [
        {
          title:
            "1. Uvoz ključeva graditelja i PGP provjera popisa sažetaka (v32.1)",
          language: "bash",
          code: `git clone https://github.com/bitcoin-core/guix.sigs
gpg --import guix.sigs/builder-keys/*
gpg --verify SHA256SUMS.asc SHA256SUMS`,
          warning:
            "Samo za vježbeno ili pripremno okruženje bez stvarnih tajni. U ispisu tražite 'gpg: Good signature' i provjerite puni otisak ključa graditelja (npr. E777 299F C265 DD04 7930 70EB 944D 35F9 AC3D B76A), a ne samo kratko ime.",
        },
        {
          title:
            "2. Provjera preuzetog paketa bajt po bajt — Debian Linux i macOS",
          language: "bash",
          code: `# Na Debian Linuxu (x86-64):
sha256sum --ignore-missing --check SHA256SUMS

# Na macOS-u (Intel ili Apple Silicon):
shasum -a 256 --ignore-missing --check SHA256SUMS`,
          warning:
            "Izvodite u mapi s preuzetim vježbenim paketom prije raspakiravanja. Ispis pokraj imena vaše arhive mora glasiti točno ': OK'. Ako vidite FAILED ili upozorenje o nepodudaranju, odmah stanite.",
        },
        {
          title:
            "3. Pokretanje provjerenog Bitcoin Corea v32.1 isključivo na testnoj mreži Signet",
          language: "bash",
          code: `# Grafičko sučelje na Signetu (preporučeno za prvu vježbu):
./bitcoin-32.1/bin/bitcoin-qt -signet

# Ili pozadinski daemon čvora na Signetu:
./bitcoin-32.1/bin/bitcoind -signet`,
          warning:
            "Vježbeno okruženje bez stvarnih sredstava. Zastavica -signet odvaja podatkovnu mapu i pokreće bezvrijednu testnu mrežu Signet kako nikada ne biste miješali vježbu s glavnom mrežom.",
        },
      ],
      table: {
        columns: ["Ispis u terminalu", "Što točno znači", "Vaš sljedeći potez"],
        rows: [
          [
            "gpg: Good signature ... + točan otisak prsta",
            "Potpis na SHA256SUMS odgovara potvrđenom ključu graditelja",
            "Nastavite na sha256sum / shasum provjeru samog paketa",
          ],
          [
            "WARNING: This key is not certified with a trusted signature!",
            "GnuPG kaže da ključ niste lokalno označili kao osobno pouzdan",
            "Normalno; ručno provjerite da se cijeli otisak prsta podudara",
          ],
          [
            "gpg: BAD signature",
            "Otpremnica ili potpis su oštećeni ili izmijenjeni",
            "Odmah prekinite i obrišite preuzete datoteke",
          ],
          [
            "bitcoin-32.1-...tar.gz: OK",
            "Preuzeta arhiva u bajt odgovara ovjerenoj otpremnici",
            "Sigurno možete raspakirati arhivu i pokrenuti Signet vježbu",
          ],
        ],
      },
    },
    {
      heading: "AI kao učitelj za Linux — nikada kao izvor povjerenja",
      body: [
        "Najveća prepreka zbog koje pametni ljudi odustaju od čistog Debiana nije cijena računala. Strah je od praznog terminala. Boje se da će upisati pogrešnu naredbu, nešto pokvariti i ostati bez pristupa sustavu.",
        "Upravo tu moderni jezični modeli (AI) imaju izvanrednu, poštenu ulogu: kao strpljiv privatni učitelj za Linux. Možete ga pitati što radi zastavica --ignore-missing, kako provjeriti na kojem disku je Debian instaliran pomoću lsblk, zašto vam terminal javlja grešku o dozvolama ili kako raspakirati .tar.gz arhivu u mapi /opt.",
        "Ali ta uloga završava točno na granici vaše privatnosti i kriptografskog povjerenja. AI model može samouvjereno izmisliti nepostojeći otisak PGP ključa, zastarjelu opciju naredbe ili pogrešnu putanju. On nije korijen povjerenja i ne zamjenjuje službenu dokumentaciju Bitcoin Corea.",
        "Još važnije: AI prozor nije vaš sef. Nikada, ni pod izlikom rješavanja greške, u AI alat ne lijepite privatne ključeve, datoteku wallet.dat, izlazne deskriptore (output descriptors), svoju wallet ili GPG lozinku, stvarne adrese ni stanja računa. Učite sintaksu s AI-jem; tajne i stvarnu provjeru uvijek zadržavate za sebe.",
      ],
      items: [
        "Pitajte AI da vam objasni značenje svake pojedine zastavice prije nego što pokrenete naredbu u terminalu.",
        "Svaku naredbu i svaki otisak ključa vezan uz Bitcoin Core provjerite izravno na bitcoincore.org.",
        "Nikada ne unosite tajne, lozinke, deskriptore, adrese novčanika ni sadržaj mapa novčanika u internetski AI razgovor.",
        "Kad vježbate s AI pomoći, radite isključivo na praznom vježbenom sustavu bez ikakvog pravog novca.",
      ],
    },
    {
      heading:
        "Zašto prva vježba uvijek počinje jednako: odvojen račun, prazan novčanik i Signet",
      body: [
        "Ljudi često žele preskočiti vježbu jer im se čini da gube vrijeme na „lažne“ kovanice. Kupili su računalo, instalirali Debian, provjerili potpise i sad bi odmah htjeli poslati ušteđevinu da vide pravi saldo.",
        "To je najkraći put prema skupoj pogrešci. Učenje operativnog sustava, šifriranja novčanika, rada s lozinkama i obnove iz sigurnosne kopije pod pritiskom stvarnog novca stvara žurbu i paniku, a panika je najveći neprijatelj čiste procedure.",
        "Zato prva praktična vježba u ovom programu uvijek ima ista tri osigurača. Prvo, vježba se na zasebnom vježbenom računalu ili na posve odvojenom korisničkom računu operacijskog sustava, daleko od bilo kakvih postojećih mapa novčanika. Drugo, prvi novčanik ostaje potpuno prazan dok ne uvježbate stvaranje, šifriranje i obnovu. Treće, čim krenete slati i primati prve testne transakcije, pokrećete Bitcoin Core na mreži Signet.",
        "Signet vam daje stvarne Bitcoin adrese drukčijeg prefiksa (tb1...), stvarne blokove, stvarne naknade i stvarno potpisivanje transakcija — bez ijednog eura rizika. Kad na Signetu bez oklijevanja stvorite, zaključate, sigurnosno kopirate i obnovite novčanik iz nule, tek tada ste spremni razgovarati o ozbiljnim koracima koji slijede u drugom dijelu Faze II.",
      ],
      calloutTitle: "Vlastiti čvor u pozadini, vježba odmah",
      callout:
        "Sinkronizacija Signet mreže traje tek nekoliko minuta. To znači da vježbu stvaranja i obnove novčanika možete završiti već danas, čak i dok se vaš glavni čvor u pozadini još sinkronizira za budući rad.",
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Sve naredbe, nazivi datoteka, upute za provjeru PGP potpisa te poveznice na distribuciju Debian Stable i prateće alate provjereni su prema službenim dokumentima za Bitcoin Core v32.1 i aktualnim izdanjima Vault i Node sustava.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "Bitcoin Core Download — službene upute za provjeru potpisa",
          href: "https://bitcoincore.org/en/download/",
        },
        {
          label: "bitcoin-core/guix.sigs — javni PGP ključevi graditelja",
          href: "https://github.com/bitcoin-core/guix.sigs/tree/main/builder-keys",
        },
        {
          label: "Debian Stable — službene informacije o stabilnom izdanju",
          href: "https://www.debian.org/releases/stable/",
        },
        {
          label: "Debian CD/ISO Verify — provjera autentičnosti instalacijskog medija",
          href: "https://www.debian.org/CD/verify",
        },
        {
          label: "GnuPG — službena stranica za preuzimanje",
          href: "https://gnupg.org/download/",
        },
        {
          label: "KeePassXC — službeni generator nasumičnih lozinki",
          href: "https://keepassxc.org/download/",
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
      "Prije nego što u sljedećem vodiču stvorite, zaključate i testirate svoj prvi vježbeni Bitcoin Core novčanik, potvrdite ovih pet koraka.",
    items: [
      "Odvojili ste zasebno x86-64 računalo (ili za prvu suhu vježbu posve odvojen korisnički račun) na kojem nema stvarnih sredstava.",
      "Razumijete zašto čisti Debian Stable čini stabilan temelj tek uz namjenski operativni model, a ne kao čarobna riječ.",
      "Preuzeli ste Bitcoin Core v32.1 uz SHA256SUMS i SHA256SUMS.asc te ručno potvrdili Good signature s provjerenim otiskom ključa graditelja.",
      "Usporedba naredbom sha256sum ili shasum vratila je točno ': OK' za preuzetu arhivu.",
      "Završili ste prvo pokretanje u Signet načinu (-signet) i znate da nikada ne upisujete tajne u internetske AI alate.",
    ],
  },
  faq: [
    {
      question:
        "Je li dovoljno provjeriti samo SHA-256 sažetak ako sam datoteku preuzeo s bitcoincore.org preko HTTPS-a?",
      answer:
        "HTTPS štiti vezu u prijenosu do vašeg računala, ali sam SHA-256 bez PGP potpisa i dalje znači da vjerujete istoj stranici s koje ste skinuli paket. Provjera potpisa u SHA256SUMS.asc pomoću uvezenih ključeva više graditelja dokazuje da su sadržaj potvrdili stvarni graditelji izdanja, neovisno o poslužitelju za preuzimanje.",
    },
    {
      question:
        "Mogu li preskočiti kupnju drugog računala i vježbati na svom Macu ili Windows laptopu?",
      answer:
        "Za prvu vježbu s praznim novčanikom i bezvrijednim Signet kovanicama — da, pod uvjetom da otvorite odvojeni korisnički račun i držite sve postojeće podatke podalje. No prije nego što u sustav stavite ozbiljnu štednju, svakodnevno računalo treba zamijeniti namjenskim računalom s čistim Debian Linuxom.",
    },
    {
      question:
        "Zašto Debian Stable, a ne Ubuntu, Linux Mint ili neka distribucija s najnovijim paketima?",
      answer:
        "Debian Stable mijenja temelje rijetko i konzervativno, ima minimalnu količinu suvišnih servisa ako ga instalirate čisto te prima dugoročne sigurnosne zakrpe bez komercijalnih dodataka i čestih promjena sučelja. Upravo je zbog te predvidljivosti i osnova naših Vault i Node sustava.",
    },
    {
      question:
        "Što ako GnuPG prilikom provjere ispiše upozorenje da ključ nije certificiran pouzdanim potpisom?",
      answer:
        "To upozorenje ne znači da je potpis lažan. Znači samo da svom lokalnom GnuPG-u još niste ručno rekli da osobno vjerujete tom ključu. Ključni je korak provjeriti da stoji 'Good signature' i ručno usporediti ispisani Primary key fingerprint s javno potvrđenim otiskom graditelja.",
    },
    {
      question:
        "Smijem li koristiti AI asistenta dok postavljam Debian i Bitcoin Core?",
      answer:
        "Smijete za učenje Linux naredbi, tumačenje grešaka sustava i razumijevanje zastavica u terminalu. Nikada ga ne smijete koristiti kao izvor istine za kriptografske otiske i nikada u njega ne smijete unositi datoteku novčanika, lozinke, deskriptore ni adrese.",
    },
  ],
  disclaimer:
    "Ovaj vodič je edukativan i odnosi se na pripremu čistog vježbenog okruženja i provjeru softvera prije rada s testnim novčanikom na mreži Signet. Ne jamči sigurnost kompromitiranog hardvera i ne zamjenjuje osobnu procjenu prijetnji prije prijenosa stvarnih sredstava.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Želite provjeriti svoj hardver i plan prije instalacije Debiana?",
  finalCtaPrompt:
    "U individualnom razgovoru (Value for Value, bez plaćanja unaprijed) možemo proći izbor postojećeg ili rabljenog računala, dilemu između čistog Debiana i Vault/Node sustava te plan za prvu sigurnu vježbu. Nikada ne šaljete privatne ključeve, lozinke, datoteke novčanika ni iznose.",
  finalCtaNote:
    "Savjetovanje radi po Value for Value principu i nikada ne preuzima kontrolu nad vašim uređajima niti traži pristup tajnama.",
}
