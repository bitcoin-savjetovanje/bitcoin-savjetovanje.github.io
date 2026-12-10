import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const vaultNodeSafetyNote =
  "Ovaj vodič objašnjava namjenske Debian sustave Bitcoin Core Vault (v0.9.0) i Bitcoin Core Node (v0.1.0-rc.5) te postupke neovisne provjere prije pokretanja. Sve prikazane naredbe izvršavaju se u čistom pripremnom ili vježbenom okruženju bez privatnih ključeva, wallet datoteka i stvarnih sredstava. Savjetovanje nikada ne traži privatni ključ, Bitcoin Core wallet backup datoteku, wallet passphrase, početne riječi ni pristup uređaju."

export const bitcoinCoreVaultINodeSustaviGuide: Guide = {
  slug: "bitcoin-core-vault-i-node-sustavi",
  title:
    "Bitcoin Core Vault i Node: namjenski Debian sustavi i kako ih samostalno provjeriti",
  eyebrow: "FAZA III · DIO 09 · VAULT I NODE",
  seoTitle:
    "Bitcoin Core Vault i Node: namjenski Debian sustavi i neovisna provjera",
  ogTitle:
    "Bitcoin Core Vault i Node: namjenski Debian sustavi i kako ih samostalno provjeriti",
  ogDescription:
    "Što donose Vault v0.9.0 (offline Live RAM) i Node v0.1.0-rc.5, kada odabrati njih a kada čisti Debian Stable te kako provjeriti potpise, SquashFS binare i izvorni kod bez slijepog povjerenja.",
  metaDescription:
    "Tehnički vodič za namjenske Debian 13 sustave Bitcoin Core Vault v0.9.0 i Node v0.1.0-rc.5: usporedba s čistim Debianom, hardverski uvjeti i četverostupanjska provjera bez povjerenja u autora.",
  excerpt:
    "Namjenske ISO slike Vault i Node uklanjaju najčešće greške ručne pripreme dvaju računala, ali njihov smisao nije da vjerujete autoru na riječ — nego da svaku datoteku, potpis i liniju koda možete provjeriti sami.",
  category: "Sigurnost i obitelj",
  difficulty: "Napredno",
  freshness: "stabilno",
  theme: "security",
  safetyNote: vaultNodeSafetyNote,
  securityReviewDate: "08.12.2026.",
  order: 119,
  readingMinutes: 18,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  series: {
    id: "bitcoin-core-self-custody",
    phase: 3,
    phaseTitle: "Faza III · Dva računala, Vault/Node, migracija i oporavak",
    part: 9,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "offline-potpisivanje-node-i-psbt",
    nextSlug: "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
  },
  practicalQuestion:
    "Kako znate da izvršne datoteke unutar preuzete ISO slike doista odgovaraju izvornom Bitcoin Coreu 32.1 i KeePassXC-u 2.8.0 — i što točno u dodanom kodu autora dodiruje vaš novčanik ili USB?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "offline-potpisivanje-node-i-psbt",
    "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
    "debian-linux-i-verifikacija-bitcoin-core",
  ],
  cover: {
    webpSrc: "/images/self-custody/bitcoin-core-vault-i-node-sustavi-cover.webp",
    src: "/images/self-custody/bitcoin-core-vault-i-node-sustavi-cover.jpg",
    alt: "Dvije ručno izrađene kutije za alat od maslinova drva na toplom mediteranskom vapnencu: manja zaključana kutija za offline potpisnik i otvorena arhivska kutija za online čvor, uz povećalo i mjedeno pomično mjerilo",
    position: "50% 50%",
    caption:
      "Namjenski sustavi Vault i Node olakšavaju odvajanje uloga na dva računala, ali vrijede samo onoliko koliko ih sami znate provjeriti prije prvog pokretanja.",
    artPrompt:
      "Two custom-fitted olive-wood tool chests resting side by side on a warm Mediterranean limestone bench: one compact locked chest (offline Live RAM Vault), one sturdy open archival chest (online Node), beside a magnifying glass and brass calipers for independent verification. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "split",
    title: "Dva namjenska Debian 13 sustava oko Bitcoin Corea 32.1",
    leftLabel: "Bitcoin Core Vault (v0.9.0 · Offline)",
    leftItems: [
      "Live RAM sesija — radni novčanik nestaje gašenjem",
      "Mreža isključena, vatrozid blokira sav promet",
      "Bez preglednika weba i uredskih paketa",
      "Core 32.1 + KeePassXC 2.8.0 + GnuPG + TAR + Brasero",
      "Provjereni izvoz watch-only kopije i PSBT potpisivanje",
    ],
    rightLabel: "Bitcoin Core Node (v0.1.0-rc.5 · Online)",
    rightItems: [
      "Instalirani online validator na zasebnom disku",
      "Ethernet, Wi-Fi ili WireGuard — bez preglednika i pošte",
      "Watch-only praćenje, priprema i emitiranje PSBT-a",
      "RAM Private Workspace za privremene PSBT datoteke",
      "Izvoz blocks/chainstate i postavki na drugi Node",
    ],
    caption:
      "Oba sustava dijele istu osnovu — minimalni Debian 13 (amd64) i Bitcoin Core 32.1 — ali imaju strogo odvojene uloge i potpuno različite granice zapisivanja na disk.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Bitcoin Core Vault (v0.9.0) je offline sustav koji radi u radnoj memoriji (Live RAM) s isključenom mrežom i blokiranim vatrozidom, namijenjen stvaranju novčanika, GPG enkripciji backupa i potpisivanju PSBT-a.",
      "Bitcoin Core Node (v0.1.0-rc.5) je namjenski instalirani online validator bez preglednika i e-pošte, s podrškom za WireGuard, RAM prostorom Private Workspace za PSBT-ove i alatom za prijenos blocks/chainstate baze na drugi čvor.",
      "Oba sustava rade isključivo na 64-bitnim x86-64 (amd64) računalima; Apple Silicon nije podržan za pokretanje ISO slika, a T2 Macovi i Secure Boot traže provjeru hardverske kompatibilnosti.",
      "Cilj nije zamijeniti povjerenje u proizvođača hardverskog novčanika povjerenjem u autora ovih slika: Vault v0.9.0 potpisuje SHA256SUMS.asc, Node RC5 trenutno nudi samo SHA-256 (PGP potpis na čekanju), a svaki ključni program unutar ISO-a možete usporediti bajt po bajt s izvornim izdanjem.",
      "Poštena granica danas: neovisna bajt-identična ponovna izgradnja (reproducible build) za Vault v0.9.0 i Node v0.1.0-rc.5 još nije demonstrirana; stare potvrde vrijede samo za svoja ranija izdanja.",
    ],
  },
  intro: [
    "Ako već mjesecima slušate da ne trebate slijepo vjerovati proizvođačima hardverskih novčanika, njihovom firmwareu i zatvorenim sigurnosnim elementima, onda biste mi u ovom trenutku morali postaviti jedno vrlo neugodno pitanje.",
    "Zašto bi itko tko zagovara smanjivanje povjerenja sada preuzeo ISO sliku operacijskog sustava koju je složio jedan čovjek na internetu — pa makar taj čovjek bio autor ovog serijala?",
    "To je jedino pošteno pitanje s kojim ovaj tekst smije početi. Jer ako je moj odgovor „zato što sam je složio ja i možete mi vjerovati“, onda nismo promijenili sigurnosnu arhitekturu. Samo smo premjestili kutiju u kojoj živi vaše slijepo povjerenje. Namjenski Debian sustavi Vault i Node napravljeni su po suprotnom načelu: njihov je posao da vam uštede najčešće pogreške ručnog postavljanja dvaju računala, a da vam pritom ostave otvoren put kako biste ih provjerili od potpisa do zadnjeg bajta izvršnog koda.",
  ],
  sections: [
    {
      heading: "Čemu uopće gotove slike ako već imamo čisti Debian Stable",
      body: [
        "U prethodnom koraku vidjeli ste kako izgleda arhitektura dvaju računala u svojoj najčišćoj osnovi: običan online čvor i odvojeni offline potpisnik koji međusobno razgovaraju jedino preko PSBT datoteka na prijenosnom USB-u. Taj se model bez problema može složiti od nule na čistom Debian Stable sustavu i službenom paketu Bitcoin Corea 32.1.",
        "Problem nije u tome da čisti Debian to ne može. Problem je u tome koliko sitnih, dosadnih i lako previdljivih pogrešaka stoji između teorije i uredno zatvorenog offline sustava.",
        "Kad sami instalirate standardnu desktop distribuciju na offline računalo, često na njoj ostane web preglednik, mrežni upravitelj koji rado traži poznate mreže, swap particija na disku u koju memorija može preliti osjetljive podatke, trajni zapisi sustava ili nedostatak čistog alata koji će prije pisanja na USB provjeriti izvozite li stvarno samo javnu watch-only kopiju bez privatnih ključeva.",
        "Zato sam oko Bitcoin Corea 32.1 i minimalnog Debiana 13 (amd64) zapakirao dvije strogo odvojene uloge: Bitcoin Core Vault i Bitcoin Core Node. Zamislite ih kao prilagođenu kutiju s alatom. Debian, Bitcoin Core i KeePassXC isporučuju same alate. Moj recept bira verzije, izbacuje suvišne programe, zatvara mrežu ondje gdje je ne smije biti, dodaje alate za GPG backup i prijenos te objavljuje cijeli kod tih dodataka na javni uvid.",
      ],
      dataCards: [
        {
          value: "Core 32.1",
          label: "referentno izdanje Bitcoin Corea ugrađeno u oba sustava",
        },
        {
          value: "0 preglednika",
          label: "nema web preglednika ni klijenta e-pošte ni na Vaultu ni na Nodeu",
        },
        {
          value: "Debian 13",
          label: "minimalna 64-bitna x86-64 (amd64) osnova s dugoročnim održavanjem",
        },
      ],
      calloutTitle: "Otvoreni kod nije isto što i provjerena slika",
      callout:
        "Rečenica „sve je open source“ sama po sebi ne štiti nikoga. Korisnik pokreće binarnu ISO datoteku koju je preuzeo, a ne tekstualnu datoteku na GitHubu. Zato se vrijednost Vaulta i Nodea ne mjeri time koliko lijepo zvuči opis projekta, nego time koliko je jednostavno povezati preuzeti ISO s izvornim paketima i pročitati kod između njih.",
    },
    {
      heading: "Bitcoin Core Vault (v0.9.0): offline radna soba u radnoj memoriji",
      body: [
        "Bitcoin Core Vault je minimalni Debian 13 sustav od 1,13 GB (datoteka bitcoin-core-vault-v0.9.0-amd64.iso) projektiran za jednu jedinu zadaću: stvaranje novčanika, šifriranje sigurnosnih kopija i offline potpisivanje PSBT transakcija.",
        "Čim podignete sustav s USB-a u načinu Start Bitcoin Core Vault (Live RAM), mrežni su servisi onemogućeni, a vatrozid blokira promet prema drugim računalima i od njih. Na radnoj površini nema web preglednika ni uredskog paketa. Nema potrebe da na računalu koje drži ključeve uopće postoji program koji zna otvoriti PDF s interneta ili pokrenuti JavaScript.",
        "Unutra se nalaze isključivo alati za posao potpisnika i sigurnosne kopije: Bitcoin Core 32.1 (bitcoin-qt i bitcoin-cli), KeePassXC 2.8.0 za generiranje jakih nasumičnih lozinki i fraza, GnuPG za simetrično OpenPGP šifriranje (zadano AES-256 CFB+MDC, potpuno čitljivo standardnim GnuPG-om i izvan Vaulta), GNU TAR za spajanje više datoteka prije enkripcije, prilagođeni upravitelj datoteka Thunar s opcijama Quick Delete i Secure Delete, Mousepad za bilješke i lokalne upute, Brasero za snimanje na CD/DVD medije te CUPS za lokalni ispis uputa.",
        "Sustav možete koristiti izravno s USB-a u radnoj memoriji ili ga instalirati na unutarnji disk putem prilagođenog instalacijskog programa Calamares. No i u instaliranom načinu korisnička mapa i privatni radni prostor ostaju isključivo u RAM-u — instalacija samo čuva sam Debian i aplikacije na disku kako ne biste svaki put podizali sustav s USB-a.",
      ],
      cards: [
        {
          title: "Što znači Live RAM sesija",
          text: "Swap, hibernacija i trajni zapisi rušenja (crash dumps) su isključeni, a zapisi sesije su hlapljivi. Radni novčanik, baze lozinki i privremene datoteke žive u memoriji i nestaju gašenjem računala.",
        },
        {
          title: "Što „stateless“ NE pokriva",
          text: "Izvezeni šifrirani backupi ostaju na vašem USB-u ili disku. Ako u alatu Decrypt Backup ili u Thunaru sami odaberete USB umjesto Private Workspacea, dešifrirana datoteka ostaje na tom USB-u bez vanjske zaštite. Gašenje također ne briše stari sadržaj unutarnjeg diska niti kriptografski jamči fizičko pražnjenje svakog bita RAM-a.",
        },
        {
          title: "Finish Private Session nije dokaz",
          text: "Gumb za završetak sesije upozorit će vas prije odbacivanja radne memorije, ali vam ne može dokazati da je sigurnosna kopija na vašem USB-u čitljiva i obnovljiva. Taj dokaz daje tek stvarna obnova u svježoj offline sesiji.",
        },
        {
          title: "Kontrolirani izvoz javne kopije",
          text: "Kada u Coreu odaberete File → Export watch-only wallet, Vaultov alat u memoriji provjerava da su privatni ključevi isključeni, odbija neočekivane zapise, pita Core sadrži li ijedan deskriptor privatni ključ i traži vašu potvrdu prije pisanja adresara ili povijesti na USB.",
        },
      ],
      calloutTitle: "Zašto je Vault namjerno nemilosrdan pri gašenju",
      callout:
        "Ako stvorite vježbeni ili pravi novčanik u Private Workspaceu i ugasite računalo bez izvoza šifrirane sigurnosne kopije na vanjski medij, taj je novčanik izgubljen zauvijek. To nije greška nego mehanizam koji sprječava da zaboravljeni tragovi ključeva ostanu po disku — pod uvjetom da nikada ne uplaćujete sredstva prije nego što ste u novoj sesiji dokazali obnovu iz spremljenog .gpg zapisa.",
    },
    {
      heading: "Bitcoin Core Node (v0.1.0-rc.5): online validator bez svakodnevnog šuma",
      body: [
        "Bitcoin Core Node (datoteka bitcoin-core-node-v0.1.0-rc.5-core32.1-amd64.iso, 1,80 GB, trenutačno u testnom release candidate izdanju) druga je polovica sustava. Za razliku od Vaulta koji živi od sesije do sesije, Node se instalira na zasebno računalo jer mora čuvati validirani blockchain, pratiti vaš watch-only novčanik, pripremati nepotpisane PSBT datoteke i emitirati potpisane transakcije izravno mrežnim čvorovima.",
        "I ovdje je sve suvišno izrezano. Na Nodeu postoje Debian GNU/Linux, Bitcoin Core 32.1, KeePassXC, GnuPG, Thunar, Mousepad, mrežne postavke (Ethernet, Wi-Fi i mogućnost uvoza WireGuard VPN konfiguracije), status čvora, ugrađeni Node Guide i alat Backup and Restore. Nema općeg web preglednika i nema klijenta e-pošte. Mreža služi validaciji blokova i održavanju sustava, ne pregledavanju portala.",
        "Važno je precizno razlikovati što na Nodeu ostaje trajno, a što je prolazno. Podaci blockchaina (blocks i chainstate), watch-only novčanik i postavke Nodea ostaju zapisani na disku nakon ponovnog pokretanja. Nasuprot tome, Private Workspace je odvojeni prostor isključivo u RAM-u u koji spremate privremene datoteke tijekom rada — uključujući nepotpisane i potpisane PSBT datoteke — i sve iz njega nestaje čim ugasite računalo.",
        "Alat Backup and Restore omogućuje da već sinkronizirani blockchain, watch-only novčanik i prenosive postavke prenesete na novo računalo bez višetjednog ponovnog preuzimanja svega od prvog bloka. Pritom vrijedi zabilježiti tehnički detalj iz same dokumentacije izdanja: u sve četiri kategorije tog alata izvoz završava nakon zapisivanja i pražnjenja međuspremnika na medij (flush), bez naknadnog čitanja natrag radi usporedbe. Provjere pri obnovi ostaju uključene, što znači da valjanost izvezene kopije periodično provjeravate sami.",
      ],
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/bitcoin-core-vault-i-node-sustavi-inline.svg",
        title: "Neovisna provjera ISO slika bez slijepog povjerenja u autora",
        caption:
          "Usporedba potpisanih izvornih izdanja (Debian, Bitcoin Core 32.1, KeePassXC 2.8.0) s raspakiranim SquashFS sadržajem i pregled dodanih skripti na točnoj reviziji koda.",
        alt: "Urednički dijagram neovisne provjere Vault v0.9.0 i Node v0.1.0-rc.5 ISO slika: upstream izvori, raspakiranje SquashFS-a putem xorriso i unsquashfs, bajt-po-bajt cmp usporedba te pregled koda public_export.py i chain_backup.py",
      },
    },
    {
      heading: "Čisti Debian Stable ili Vault i Node: kada odabrati koji put",
      body: [
        "Gotova slika nikada ne smije postati izgovor za gubitak kontrole. Ako već znate instalirati minimalni Debian Stable, isključiti mrežu na potpisniku, onemogućiti swap, provjeriti Bitcoin Core 32.1 izravno s potpisima graditelja iz guix.sigs i ručno sastaviti GPG i PSBT tijek, tada imate najkraći lanac povjerenja — oslanjate se isključivo na Debian i Bitcoin Core bez ikakvog posredničkog ISO recepta.",
        "Vault i Node postoje za ljude koji žele tu istu disciplinu u ponovljivom, unaprijed pročišćenom paketu: da se ne dogodi da na offline računalu slučajno ostane uključen Wi-Fi, da radna mapa ostane trajno na disku bez brisanja ili da greškom na prijenosni USB izvezete pogrešnu datoteku novčanika umjesto watch-only kopije.",
        "Prije nego što uopće krenete u preuzimanje, provjerite i tvrde hardverske granice. Oba sustava pokreću se isključivo na kompatibilnim 64-bitnim Intel i AMD računalima (x86-64 / amd64). Ako imate Apple Silicon Mac (M1, M2, M3, M4 ili noviji), na njemu možete pripremiti USB stick i provjeriti kontrolne zbrojeve, ali ISO slike ne mogu se pokrenuti na njegovom ARM procesoru. Ako koristite stariji Intel Mac s T2 sigurnosnim čipom, računalo sa strogim Secure Boot postavkama ili egzotičnu Wi-Fi karticu, najprije pročitajte hardverske bilješke izdanja — za neke modele trebat će vam običan mrežni kabel ili prilagodba pokretanja, a pojedini Wi-Fi upravljački programi u firmwareu postoje samo u kompajliranom obliku što je izričito zabilježeno u izvorima izdanja.",
        "Također pazite pri instalaciji Nodea na disk: opcija Install to disk briše cijeli odabrani fizički disk. Ako na računalu želite sačuvati postojeće particije, upotrijebite napredno particioniranje nad unaprijed pripremljenom particijom — instalacijski program neće sam smanjivati niti pomicati postojeće particije — i svakako odspojite sve diskove sa sigurnosnim kopijama prije pokretanja.",
      ],
      table: {
        columns: [
          "Kriterij",
          "Čisti Debian Stable + Core (DIY)",
          "Vault v0.9.0 + Node v0.1.0-rc.5",
        ],
        rows: [
          [
            "Lanac povjerenja",
            "Izravno Debian projekt + Bitcoin Core graditelji (guix.sigs)",
            "Debian + Core + KeePassXC + autorov ISO recept i dodane skripte",
          ],
          [
            "Rizik pogrešne konfiguracije",
            "Veći — sami gasite mrežu, swap i pazite na privremene datoteke",
            "Manji — vatrozid, Live RAM, Private Workspace i provjera izvoza su ugrađeni",
          ],
          [
            "Trenutni status potpisa",
            "Potpuni PGP potpisi Debiana i Bitcoin Corea v32.1 odmah dostupni",
            "Vault v0.9.0 PGP potpisan; Node v0.1.0-rc.5 PGP potpis na čekanju",
          ],
          [
            "Arhitektura hardvera",
            "Šira podrška (uključujući i druge arhitekture koje Debian održava)",
            "Isključivo kompatibilni 64-bitni x86-64 (amd64) Intel/AMD sustavi",
          ],
          [
            "Kada je bolji izbor",
            "Kad već znate Linux ili trebate odmah potpisan online Node",
            "Kad želite odvojene uloge bez ručnog podešavanja uz punu naknadnu provjeru",
          ],
        ],
      },
    },
    {
      heading: "Kako provjeriti Vault i Node bez slijepog povjerenja u autora",
      body: [
        "Ovdje se cijela priča lomi na konkretne korake. Ne tražim da mi vjerujete jer pišem uvjerljive tekstove. Ako želite koristiti sustave koje sam složio — ili ako ih želite proslijediti prijatelju sistem-inženjeru — postoje četiri neovisne razine provjere koje zajedno svode slijepo povjerenje na minimum.",
      ],
      subsections: [
        {
          heading: "1. PGP otisak ključa, SHA256SUMS.asc i iskren status Nodea RC5",
          body: [
            "Prva je provjera kriptografska veza između preuzetog ISO-a i objavljenog izdanja. Za Vault v0.9.0 postoje potpisani popis SHA256SUMS, odvojeni potpis SHA256SUMS.asc i javni ključ btcpavao-pgp.asc. Ključno pravilo: nikada ne prihvaćajte otisak prsta ključa samo zato što piše na istoj stranici s koje skidate ISO. Potvrdite svih 40 znakova Pavlovog potpisnog ključa (787A 2AAF B0D1 19CA 0522 B2A5 B9C9 9AF8 5788 96D0) kroz drugi, neovisni kanal kojem već vjerujete.",
            "Za Node v0.1.0-rc.5 ovdje ne smije biti nikakvog uljepšavanja: PGP potpis za to testno release candidate izdanje trenutačno je na čekanju. Objavljen je SHA-256 kontrolni zbroj za ISO i za pripadajuću izvornu arhivu. Što točno dokazuje usporedba tog SHA-256 zbroja? Dokazuje jedino to da se datoteka na vašem disku u svakom bitu podudara s datotekom navedenom na toj stranici izdanja. To NE dokazuje kriptografski identitet izdavača ako je sama stranica ili poslužitelj kompromitiran. Ako vam za online čvor već danas treba puni PGP potpis izdavača, pričekajte potpisano Node izdanje ili postavite čisti Debian Stable i ručno verificirajte Bitcoin Core 32.1.",
          ],
          codeBlocks: [
            {
              title:
                "Provjera PGP potpisa i SHA-256 za Vault v0.9.0 te kontrolnog zbroja za Node v0.1.0-rc.5 (Debian / Linux)",
              language: "bash",
              code: `# 1. VAULT v0.9.0 — u mapi s preuzetim Vault datotekama:
#    bitcoin-core-vault-v0.9.0-amd64.iso, SHA256SUMS, SHA256SUMS.asc, btcpavao-pgp.asc
mkdir -p -m 700 release-keys
gpg --no-options --batch --homedir ./release-keys --yes --dearmor --output ./release-keys/publisher.gpg btcpavao-pgp.asc
gpg --no-options --batch --homedir ./release-keys --no-default-keyring --keyring publisher.gpg \\
  --no-auto-key-retrieve --assert-signer 787A2AAFB0D119CA0522B2A5B9C99AF8578896D0 \\
  --verify SHA256SUMS.asc SHA256SUMS
sha256sum --ignore-missing --check SHA256SUMS

# 2. NODE v0.1.0-rc.5 — samo provjera podudaranja SHA-256 (PGP potpis na čekanju!)
echo '57986619b80e490311e770a23fe761f8193f41fafc2a8f875620c2b826804f58  bitcoin-core-node-v0.1.0-rc.5-core32.1-amd64.iso' | sha256sum --check -`,
              warning:
                "Pokrećite isključivo u čistom pripremnom ili vježbenom okruženju na računalu bez stvarnih ključeva i bez novčanika. Naredba --assert-signer sprječava da GnuPG prihvati bilo koji drugi ključ osim navedenog 40-znakovnog otiska koji ste prethodno potvrdili neovisnim putem.",
            },
          ],
        },
        {
          heading: "2. Bajt-po-bajt usporedba izvršnih datoteka unutar ISO-a (cmp)",
          body: [
            "Oznaka verzije u prozoru About unutar Bitcoin Corea samo je tekstualni niz. Može ga napisati bilo tko. Pravi dokaz da se unutar ISO slike zaista nalaze netaknuti programi izravnih autora jest vađenje komprimiranog sustava datoteka (/live/filesystem.squashfs) iz ISO slike dok ona miruje na disku i usporedba svakog pojedinog bajta naredbom cmp.",
            "Na zasebnom Debian 13 računalu najprije preuzmete i samostalno verificirate izvorna izdanja izravno s bitcoincore.org (arhiva bitcoin-32.1-x86_64-linux-gnu.tar.gz i potpisi graditelja iz guix.sigs) te KeePassXC 2.8.0 (AppImage i njegov PGP potpis ključa BF5A 669F 2272 CF43 24C1 FDA8 CFB4 C216 6397 D0D2). Zatim pomoću alata xorriso i unsquashfs otvorite Vault ISO bez ikakvog pokretanja sustava i usporedite binarne datoteke bitcoin-qt, bitcoin-cli i keepassxc s tim ovjerenim izvornicima.",
            "Isti princip vrijedi i za pojedine skripte u Nodeu v0.1.0-rc.5 — primjerice, iz SquashFS putanje usr/lib/bitcoin-core-node/chain_backup.py možete izvući skriptu i usporediti je naredbom cmp s datotekom app/chain_backup.py iz provjerene izvorne arhive Nodea.",
          ],
          codeBlocks: [
            {
              title:
                "Raspakiranje SquashFS-a iz Vault v0.9.0 ISO-a i bajt-po-bajt usporedba (cmp) s izvornim paketima",
              language: "bash",
              code: `# Preduvjet na Debianu 13: sudo apt update && sudo apt install xorriso squashfs-tools
# U ~/Downloads nalaze se prethodno verificirane datoteke:
# - bitcoin-core-vault-v0.9.0-amd64.iso
# - bitcoin-32.1-x86_64-linux-gnu.tar.gz (provjeren protiv potpisa graditelja)
# - KeePassXC-2.8.0-1-x86_64.AppImage (provjeren protiv potpisa KeePassXC ključa)
(
  set -eu
  downloads="$HOME/Downloads"
  cd "$downloads"

  iso="bitcoin-core-vault-v0.9.0-amd64.iso"
  core="bitcoin-32.1-x86_64-linux-gnu.tar.gz"
  keepass="KeePassXC-2.8.0-1-x86_64.AppImage"

  printf '%s  %s\\n' \\
    615067c09f573a4476c7039adc90e58f75a46bdf20a028fd3c58f3e300c832fe "$iso" \\
    61545c17c3120fb7412f896d248b11993af04ec8817aad3649c55b2afb044963 "$core" \\
    3ab1bfbb422272334b48057e6bfc984c839375d9a1cd9350c4ea62ca0b55ca5f "$keepass" | sha256sum --check

  work=$(mktemp -d "$HOME/iso-compare.XXXXXX")
  cd "$work"

  xorriso -osirrox on -indev "$downloads/$iso" -extract /live/filesystem.squashfs payload.squashfs
  tar -xzf "$downloads/$core" bitcoin-32.1/bin/bitcoin-qt bitcoin-32.1/bin/bitcoin-cli

  for app in bitcoin-qt bitcoin-cli; do
    unsquashfs -cat payload.squashfs "usr/local/bin/$app" > "$app.from-iso"
    cmp "bitcoin-32.1/bin/$app" "$app.from-iso"
    echo "MATCH $app"
  done

  install -m 700 "$downloads/$keepass" verified.AppImage
  ./verified.AppImage --appimage-extract usr/bin/keepassxc > /dev/null
  unsquashfs -cat payload.squashfs opt/keepassxc/2.8.0-3ab1bfbb42227233/usr/bin/keepassxc > keepassxc.from-iso
  cmp squashfs-root/usr/bin/keepassxc keepassxc.from-iso
  echo "MATCH keepassxc"
)`,
              warning:
                "Skripta se pokreće na čistom, odvojenom Debian 13 (amd64) pripremnom ili vježbenom računalu bez tajni i zahtijeva oko 2 GiB privremenog prostora na disku. Ako cmp pronađe ijedan različit bajt, izvršavanje odmah staje bez poruke MATCH.",
            },
          ],
        },
        {
          heading: "3. Neovisni recenzent i praćenje točnog koda vlastitim AI alatom",
          body: [
            "Kad usporedba bajt po bajt potvrdi da su bitcoin-qt, bitcoin-cli i keepassxc izvorni, ostaje pitanje što radi kod koji je dodao autor slike. Upravo tome služi uloga neovisnog recenzenta („Give this to my reviewer“) i ciljani pregled otvorene arhive koda.",
            "Ako zamolite osobu koja razumije sigurnost Linuxa i Bitcoin Core novčanike da pregleda izdanje, nemojte joj reći „pogledaj je li ovo sigurno“. Dajte joj konkretan zadatak vezan uz točan SHA-256 preuzetog ISO-a i točnu reviziju koda (58f873fa727054f262b2f99bf742aff251cc5672 za Vault v0.9.0; f6d66307bbe46a95886168f6e1c636d3fcbb1d97 uz SOURCE-PROVENANCE.json za Node v0.1.0-rc.5): neka popiše što se pokreće pri dizanju sustava, koji programi smiju čitati mapu novčanika, kamo smiju pisati te neka na rezervnom računalu s praznim vježbenim novčanikom prati mrežni i diskovni promet.",
            "Isti pristup možete primijeniti i sami koristeći vlastiti AI alat za čitanje koda, pod strogim uvjetom da u njega nikada ne unosite datoteke novčanika, adrese ni lozinke, nego isključivo javnu arhivu koda. Umjesto općih pitanja, pratite jednu konkretnu radnju od klika do diska: na Vaultu pratite export_view.py i public_export.py kako biste vidjeli na koji način provjeravaju zastavice novčanika i deskriptore u memoriji prije nego što išta dodirne USB; na Nodeu pratite app/chain_backup.py kako biste vidjeli koje točno mape kopira (jesu li među njima tajni zapisi), što se događa s Bitcoin Coreom tijekom kopiranja i kako se alat ponaša ako se USB napuni. Zatim svaku liniju koju vam AI navede otvorite sami u datoteci.",
          ],
          calloutTitle: "Nova verzija briše stari potpis recenzenta",
          callout:
            "Izvještaj recenzenta vrijedi isključivo za točan SHA-256 one verzije koju je pregledao. Kad iziđe novo izdanje, stari pregled ne vrijedi automatski — isto kao što ni skripta inspect_payload.py za mapiranje 162 datoteke u Vaultu v0.8.0 nije automatski dokaz za v0.9.0.",
        },
        {
          heading: "4. Iskren status ponovljivih izgradnji (reproducible builds)",
          body: [
            "Najviši stupanj neovisne provjere jedne ISO slike jest ponovljiva izgradnja: druga osoba uzme objavljeni recept i točno navedene ulazne pakete, pokrene postupak izgradnje na svom računalu i dobije novu ISO datoteku koja se s objavljenom podudara u svakom pojedinom bajtu.",
            "Ovdje moramo biti potpuno izravni jer svako uljepšavanje ruši vjerodostojnost sustava: neovisna bajt-identična ponovna izgradnja za Vault v0.9.0 i Node v0.1.0-rc.5 još nije demonstrirana.",
            "Ranije potvrde — poput potpunog podudaranja dviju izgradnji zabilježenog za stariji Node v0.1.0-rc.3 na commitu dc82242379bc9c6f8c7d7c60d94a0dbb69bdd1e0 — pripadaju isključivo tim ranijim izdanjima i nikada se ne smiju lijepiti kao dokaz na današnje slike. Dok za aktualnu verziju ne postoji potvrđena neovisna ponovna izgradnja, najjača praktična kombinacija koju imate na stolu jest: provjera potpisa/kontrolnog zbroja, bajt-po-bajt cmp usporedba ključnih binara (Bitcoin Core 32.1, KeePassXC 2.8.0 i Debian paketi), pregled koda dodanih alata na točnoj reviziji te testiranje cijelog tijeka s praznim novčanikom na mreži Signet ili Regtest.",
          ],
        },
      ],
    },
    {
      heading: "Što svaka od provjera zaista dokazuje — a što ostaje na vama",
      body: [
        "Najopasnija pogreška u sigurnosnom inženjeringu jest pomiješati što jedan test pokriva s onim što ne pokriva. Zeleni izlaz sha256sum ne znači da je dodani kod bez greške. Zeleni izlaz cmp nad bitcoin-qt ne znači da su hardver vašeg prijenosnika i njegova matična ploča čisti. A ni savršeno provjerena slika sustava neće vas spasiti ako sami napravite loš backup ili ako potpišete PSBT bez usporedbe pune adrese primatelja i povratne adrese na zaslonu offline Vaulta.",
        "Zato u ovom serijalu nikada ne preskačemo vježbu prije stvarnog bitcoina. Prvi krug u Vaultu i Nodeu uvijek počinje s praznim vježbenim novčanikom i bezvrijednim testnim kovanicama: izradite novčanik u Live RAM-u, spremite šifrirani .gpg backup na odvojeni USB, ugasite računalo, u svježoj offline sesiji dešifrirajte i obnovite novčanik, provjerite prepoznaje li istu adresu i oznaku, izvezite watch-only kopiju na Node i provedite jednu cijelu PSBT transakciju do kraja.",
      ],
      table: {
        columns: ["Provjera", "Što dokazuje", "Što NE dokazuje"],
        rows: [
          [
            "PGP potpis + SHA-256 (Vault v0.9.0)",
            "Da preuzeti ISO odgovara datoteci koju je potpisao potvrđeni ključ autora",
            "Da u autorovom receptu nema programerske pogreške",
          ],
          [
            "Samo SHA-256 (Node v0.1.0-rc.5)",
            "Da se datoteka podudara s objavljenim nizom na stranici izdanja",
            "Kriptografski identitet izdavača (PGP potpis je na čekanju)",
          ],
          [
            "cmp nad SquashFS binarim datotekama",
            "Da su bitcoin-qt, bitcoin-cli i keepassxc bajt-identični izvornim projektima",
            "Ponašanje autorovih skripti, servisa pri dizanju sustava ni firmwarea hardvera",
          ],
          [
            "Pregled public_export.py i chain_backup.py",
            "Što dodani alati čitaju, provjeravaju u memoriji i zapisuju na USB",
            "Da se ista skripta nije promijenila u sljedećoj verziji bez nove provjere",
          ],
          [
            "Obnova i PSBT vježba na Signetu/Regtestu",
            "Da stvarno znate obnoviti ključ, provjeriti adresu, potpisati i emitirati",
            "Da možete preskočiti oprez kada na red dođe stvarna ušteđevina",
          ],
        ],
      },
      calloutTitle: "Za ozbiljnu štednju vrijedi jedno pravilo",
      callout:
        "Namjenske slike Vault i Node vrijedne su točno onoliko koliko smanjuju vaše operativne greške bez gašenja vaše kritičnosti. Ako niste spremni provjeriti potpis, razumjeti razliku između RAM sesije i vanjskog USB-a te odraditi punu obnovu praznog novčanika prije prvog satoshija, ostanite u fazi vježbe dok taj postupak ne postane rutinski.",
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Sve tvrdnje o Bitcoin Coreu v32.1, PSBT protokolu, deskriptorima, radu s novčanikom izvan mreže te izdanjima Vault v0.9.0 i Node v0.1.0-rc.5 provjerene su prema navedenim primarnim izvorima i bilješkama izdanja.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "Bitcoin Core Download — službene upute za preuzimanje i provjeru potpisa",
          href: "https://bitcoincore.org/en/download/",
        },
        {
          label: "Bitcoin Core Vault v0.9.0 — izdanje, datoteke i potpisi",
          href: "https://github.com/btcpavao/bitcoin-core-vault-releases/releases/tag/v0.9.0",
        },
        {
          label: "Bitcoin Core Node v0.1.0-rc.5 — testno izdanje i evidencija izvora",
          href: "https://github.com/btcpavao/bitcoin-core-node-releases/releases/tag/v0.1.0-rc.5",
        },
        {
          label: "Offline Signing Tutorial (v32.1) — službeni postupak s dva računala",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
        },
        {
          label: "PSBT (v32.1) — uloge i tijek djelomično potpisanih transakcija",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/psbt.md",
        },
        {
          label: "Output Descriptors (v32.1) — dokumentacija deskriptora i backup obveze",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/descriptors.md",
        },
        {
          label: "Managing Wallets (v32.1) — enkripcija i sigurnosne kopije",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "createwallet — RPC dokumentacija stvaranja descriptor i watch-only novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/createwallet/",
        },
        {
          label: "backupwallet / restorewallet / getwalletinfo — ključne wallet RPC naredbe",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/restorewallet/",
        },
      ],
    },
  ],
  checklist: {
    title: "Provjera prije nastavka",
    intro:
      "Prije nego što s praznog vježbenog sustava prijeđete na stvarnu migraciju i rad sa stvarnim sredstvima u sljedećem dijelu serijala, potvrdite ovih pet točaka:",
    items: [
      "Provjerili ste kompatibilnost hardvera (64-bitni x86-64 Intel/AMD; bez pokušaja pokretanja na Apple Siliconu) i znate ponašanje Secure Boota ili mrežnog adaptera na svojem računalu.",
      "Za Vault v0.9.0 potvrdili ste otisak potpisnog ključa kroz neovisni kanal, verificirali SHA256SUMS.asc i dobili točan SHA-256 podudarni rezultat.",
      "Razumijete trenutnu razliku statusa Nodea v0.1.0-rc.5 (objavljen SHA-256 bez PGP potpisa na čekanju) i svjesno ste odabrali hoćete li čekati potpisani Node ili složiti čisti Debian Stable.",
      "Razlikujete Live RAM sesiju Vaulta od trajnog zapisa na vanjski USB i nikada ne oslanjate sigurnost na upozorenje gumba Finish Private Session bez dokazane obnove .gpg kopije.",
      "Na odvojenom Debian 13 računalu razumijete kako xorriso, unsquashfs i cmp potvrđuju izvorne binare te kako pregledati public_export.py ili chain_backup.py bez izlaganja tajni.",
    ],
  },
  faq: [
    {
      question:
        "Mogu li pokrenuti Bitcoin Core Vault ili Node na MacBooku s M1, M2 ili M3 čipom?",
      answer:
        "Ne možete. Obje ISO slike izrađene su isključivo za 64-bitnu x86-64 (amd64) arhitekturu Intel i AMD računala. Na Apple Silicon Macu možete jedino preuzeti slike, provjeriti kontrolne zbrojeve i zapisati USB stick u balenaEtcheru, ali sam sustav morate podići na kompatibilnom x86-64 računalu.",
    },
    {
      question:
        "Zašto bih uopće koristio Node v0.1.0-rc.5 ako mu je PGP potpis trenutačno na čekanju?",
      answer:
        "Ako vam je za online čvor već danas nužan puni PGP potpis izdavača, nemojte koristiti nepotpisani release candidate na stvarnom sustavu — postavite čisti Debian Stable i ručno verificirajte Bitcoin Core 32.1 iz potpisa graditelja, ili pričekajte potpisano Node izdanje. Testni RC5 služi za učenje, pregled priložene izvorne arhive i testiranje bez stvarnih sredstava.",
    },
    {
      question:
        "Ako ugasim Vault u Live RAM načinu, je li baš sve što sam radio nestalo zauvijek?",
      answer:
        "Sve što je ostalo isključivo u radnoj memoriji (Private Workspace, radni novčanik, bilješke u Mousepadu koje niste spremili na vanjski medij) nestaje pri gašenju. Ali sve što ste sami izvezli na USB ili optički disk — poput šifrirane .gpg sigurnosne kopije, izvezenog watch-only zapisa ili potpisanog PSBT-a — ostaje na tom vanjskom mediju. Također, gašenje ne briše podatke koji su od ranije postojali na unutarnjem disku računala.",
    },
    {
      question:
        "Ako za Vault v0.9.0 i Node v0.1.0-rc.5 još nije demonstrirana ponovljiva izgradnja, znači li to da su nesigurni?",
      answer:
        "Ne znači automatski da su nesigurni, ali znači da postoji jasna granica dokaza koju ne smijemo skrivati. Dok se ne potvrdi neovisna bajt-identična ponovna izgradnja, možete se osloniti na kriptografski potpis (za Vault), bajt-po-bajt cmp provjeru ugrađenih izvršnih datoteka protiv izvornog Bitcoin Corea 32.1 i KeePassXC-a 2.8.0 te na izravno čitanje dodanih skripti u točnoj reviziji koda — ili odabrati čisti Debian Stable od nule.",
    },
    {
      question:
        "Je li sigurno dati ChatGPT-u ili lokalnom AI asistentu da provjeri kod Vaulta ili Nodea?",
      answer:
        "Da, za čitanje i praćenje točnih putanja u javnoj arhivi koda (npr. export_view.py, public_export.py ili app/chain_backup.py), uz uvjet da svaku navedenu liniju sami otvorite i provjerite. Nikada u AI alat ne smijete unositi svoju datoteku novčanika, lozinke, deskriptore, adrese ni privatne bilješke oporavka.",
    },
  ],
  disclaimer:
    "Ovaj vodič je edukativan i opisuje namjenske Debian 13 sustave Bitcoin Core Vault v0.9.0 i Node v0.1.0-rc.5 te metode njihove neovisne tehničke provjere. Ne jamči sigurnost kompromitiranog hardvera i ne zamjenjuje osobnu provjeru potpisa, kontrolnih zbrojeva, prazne obnove i procjene prijetnji prije prijenosa stvarnih sredstava.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Želite proći odabir između čistog Debiana i Vault/Node sustava prije prvih koraka?",
  finalCtaPrompt:
    "U individualnom razgovoru (Value for Value, bez plaćanja unaprijed) možemo zajedno provjeriti vaš hardver, granice povjerenja i plan neovisne provjere prije nego što uopće napravite prvi stvarni novčanik. Nikada ne šaljete privatne ključeve, wallet datoteke, lozinke ni iznose.",
  finalCtaNote:
    "Savjetovanje radi po Value for Value načelu i nikada ne traži pristup uređajima niti prima vaše tajne.",
}
