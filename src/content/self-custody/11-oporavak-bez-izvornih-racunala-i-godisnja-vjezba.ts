import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const recoveryDrillSafetyNote =
  "Ovaj vodič objašnjava postupak potpune obnove sustava na zamjenskim računalima, izradu priručnika bez tajni i godišnju vježbu kontinuiteta za Bitcoin Core v32.1. Sve tehničke provjere, naredbe i vježbe s drugim osobama izvodite isključivo nad praznim vježbenim novčanikom ili na Signet odnosno Regtest mreži bez stvarnih sredstava. Savjetovanje nikada ne traži vaš privatni ključ, neomotane .dat sigurnosne kopije, wallet passphrase, GPG lozinku, početne riječi ni pristup uređajima."

export const oporavakBezIzvornihRacunalaIGodisnjaVjezbaGuide: Guide = {
  slug: "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
  title:
    "Oporavak bez izvornih računala, priručnik bez tajni i godišnja vježba",
  eyebrow: "FAZA III · DIO 11 · OPORAVAK I KONTINUITET",
  seoTitle:
    "Oporavak bez izvornih računala, priručnik bez tajni i godišnja vježba",
  ogTitle:
    "Oporavak bez izvornih računala, priručnik bez tajni i godišnja vjezba",
  ogDescription:
    "Najvažniji test otpornosti u Bitcoin Core samostalnoj pohrani: zamjena oba izvorna računala iz nule, priručnik za oporavak bez ijedne tajne, vježba s partnerom bez izlaganja ušteđevine i stvarna godišnja provjera.",
  metaDescription:
    "Kako obnoviti Bitcoin Core v32.1 sustav bez oba izvorna računala, sastaviti obiteljski priručnik bez tajni u četiri dijela, provesti vježbu s drugom osobom na testnim novčićima i odraditi stvarnu godišnju provjeru.",
  excerpt:
    "Sigurnosna kopija koju ste obnovili samo na istom laptopu na kojem ste je stvorili nije dokaz oporavka. Pravi test počinje tek kada nestanu i offline potpisnik i online Node — a priručnik bez ijedne tajne i godišnja vježba odlučuju hoće li vaša obitelj doći do sredstava ili izgubiti sve.",
  category: "Sigurnost i obitelj",
  difficulty: "Srednje",
  freshness: "stabilno",
  theme: "security",
  order: 121,
  readingMinutes: 19,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  securityReviewDate: "08.12.2026.",
  safetyNote: recoveryDrillSafetyNote,
  series: {
    id: "bitcoin-core-self-custody",
    phase: 3,
    phaseTitle: "Faza III · Dva računala, Vault/Node, migracija i oporavak",
    part: 11,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    prevSlug: "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
    nextSlug: "jedan-potpis-ili-multisig-descriptori-i-politike",
  },
  practicalQuestion:
    "Da vam večeras nestanu i offline potpisnik i online Node, bi li osoba kojoj vjerujete mogla sutra na dva posve nova računala — samo uz vaš pisani priručnik i odvojene komponente — obnoviti novčanik i potpisati transakciju bez da vas išta pita?",
  relatedSlugs: [
    "bitcoin-core-standard",
    "bitcoin-core-vault-i-node-sustavi",
    "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
    "jedan-potpis-ili-multisig-descriptori-i-politike",
    "obiteljski-pristup-bitcoinu",
    "sigurnost-ne-smije-ovisiti-samo-o-vama",
  ],
  cover: {
    webpSrc:
      "/images/self-custody/oporavak-bez-izvornih-racunala-i-godisnja-vjezba-cover.webp",
    src: "/images/self-custody/oporavak-bez-izvornih-racunala-i-godisnja-vjezba-cover.jpg",
    alt: "Kameni mediteranski stol s debelim uvezanim priručnikom od krem papira vezanim lanenom vrpcom, mjedenim utegom i dvjema zapečaćenim omotnicama na suprotnim kutovima kao simbol priručnika bez tajni i godišnje provjere",
    position: "50% 50%",
    caption:
      "Priručnik daje točan redoslijed bez ijedne tajne; zapečaćene komponente ostaju odvojene sve do trenutka stvarne obnove.",
    artPrompt:
      "A calm Mediterranean stone table holding a thick cream-paper binder tied with linen ribbon, a brass calendar weight, and two sealed envelopes kept visibly apart on opposite corners of the table, expressing zero-secret recovery runbooks and annual drills. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "safety",
    title: "Četiri stupa stvarnog kontinuiteta",
    zones: [
      {
        label: "1. Zamjena oba računala",
        description:
          "Obnova iz nule na posve svježem offline i online hardveru, bez ijednog starog uređaja.",
      },
      {
        label: "2. Priručnik bez tajni",
        description:
          "Generičke lokacije, točan slijed oporavka, krizne zabrane i desetogodišnji dnevnik — bez lozinki i adresa.",
      },
      {
        label: "3. Vježbeni komplet za drugu osobu",
        description:
          "Partner ili izvršitelj prolazi cijeli oporavak samostalno na bezvrijednim testnim novčićima.",
      },
      {
        label: "4. Godišnja provjera",
        description:
          "Stvarna provjera čitljivosti svakog medija, offline obnova i testni potpis — ne puko gledanje mape.",
      },
    ],
    caption:
      "Sustav nije gotov kad radi danas na vašem stolu. Gotov je kad ga znate ponovno podići bez ijednog današnjeg računala.",
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Najvažniji test otpornosti u cijelom serijalu nije obnova na istom potpisniku, nego potpuna zamjena oba izvorna računala: pokretanje novog offline potpisnika, dešifriranje .gpg kopije standardnim GnuPG-om, Restore Wallet u Coreu, uparivanje s novim watch-only Nodeom i potpisivanje nove transakcije.",
      "Oporavak ne ovisi o tome hoće li postojati Vault ili Node slike za dvadeset godina: standardni GnuPG i uzvodni Bitcoin Core na čistom Linuxu ili bilo kojem podržanom računalu čitaju istu OpenPGP AES-256 i wallet.dat arhitekturu.",
      "Priručnik za oporavak bez tajni (Zero-Secret Recovery Runbook) u četiri dijela — odvojene generičke lokacije, točan slijed oporavka, krizna pravila za obitelj i 10-godišnji dnevnik — daje jasan izlaz bez otkrivanja ijedne lozinke, adrese, ključa ili iznosa.",
      "Partnera ili tehničkog izvršitelja uključujete isključivo preko vježbenog kompleta s bezvrijednim Signet novčićima i testom u kojem šutite dok oni rade prema vašem priručniku.",
      "Godišnja provjera nije klikanje na mapu da vidite stoji li datoteka na USB-u; to je provjera čitljivosti svakog medija, stvarna offline obnova, provjera potpisa i upis u dnevnik — uz jasno odvojeno pravno nasljeđivanje kod odvjetnika.",
    ],
  },
  intro: [
    "Većina ljudi koja napravi sigurnosnu kopiju Bitcoin novčanika živi u istoj tihoj zabludi. Jednom godišnje izvade USB stick iz ladice, ubodu ga u računalo, vide da datoteka stoji u mapi, eventualno je preimenuju ili otvore fascikl da provjere je li papir s lozinkom još na mjestu, i zadovoljno zaključe da je štednja sigurna.",
    "Druga skupina ode korak dalje pa kopiju zaista obnovi — ali na istom laptopu na kojem ju je jučer stvorila, uz isti online Node koji već godinama sjedi u kutu sobe i već ima učitan watch-only novčanik. Osjećaj samopouzdanja nakon toga bude golem. I posve neutemeljen. Jer niste testirali katastrofu. Testirali ste samo radi li datoteka dok su vam oba glavna računala još živa i dok ste vi za tipkovnicom.",
    "Pravi test otpornosti počinje tek kad zamislite najgori mogući tehnički scenarij: požar, poplava ili provala odnijeli su oba vaša izvorna računala — i offline potpisnik i online Node. Ili još tvrđe: odnijeli su i vas, a pred praznim stolom stoji vaš partner ili osoba od povjerenja s dva posve nova računala iz trgovine. Sve što ste izgradili u prethodnih deset dijelova vrijedi točno onoliko koliko taj trenutak može proći bez improvizacije, bez panike i bez izgubljenih satoshija.",
  ],
  sections: [
    {
      heading: "Najvažniji test otpornosti: zamjena oba izvorna računala",
      body: [
        "U svakodnevnom radu dva računala stvaraju dojam trajnosti. Online Node drži sinkronizirani blockchain, prati adrese u watch-only novčaniku i čuva lokalne oznake vaših UTXO-a. Offline potpisnik — bilo kao čisti Debian Stable sustav ili kao Vault v0.9.0 — drži kriptografski potpisni novčanik ili ga podiže iz vaše kopije kad treba potpisati PSBT.",
        "Ali upravo ta podjela skriva jednu zamku ako je nikada ne srušite do kraja: lako je zaboraviti što od svega toga zapravo morate spasiti kad oba stroja nestanu. Ljudi često misle da moraju čuvati isti stari laptop u ormaru ili nekakav egzotični konfiguracijski profil. Ne morate. Online Node ne čuva nijedan privatni ključ za trošenje — on je potrošan hardver koji se u potpunosti može podići iz nule. Čak ni stari offline laptop nije jedinstven predmet; njegovi ključevi žive u vašoj šifriranoj .gpg kopiji.",
        "Zato je završni dokaz Faze III namjerno surov: uzimate dva druga računala — ili brišete vježbene podatke na oba stroja u čistom testnom okruženju — i dokazujete da bez ikakvog preostalog traga izvornih računala možete podići cijeli sustav iz nule. Ne samo pročitati staru adresu. Nego ponovno upariti watch-only praćenje i potpisati novu transakciju koja prolazi mrežnu potvrdu.",
        "Ako taj krug ne prođete barem jednom na vježbenim Signet ili Regtest novčićima prije ozbiljne štednje, vaš plan oporavka nije inženjerski dokaz nego pismeno obećanje samome sebi.",
      ],
      dataCards: [
        {
          value: "2 svježa",
          label: "računala u testu: nijedan izvorni disk ni stari profil ne smiju biti potrebni",
        },
        {
          value: "3 dijela",
          label: "ostaju nužna s jednim GPG slojem: .gpg datoteka + GPG lozinka + Core passphrase",
        },
        {
          value: "0 ovisnosti",
          label: "o izvornim Vault ili Node slikama — standardni GnuPG i Core v32.1 obnavljaju sve",
        },
        {
          value: "1× godišnje",
          label: "stvarna vježba čitljivosti, offline obnove i potpisa s upisom u dnevnik",
        },
      ],
    },
    {
      heading: "Od .gpg datoteke do novog potpisa: kako teče potpuna obnova",
      body: [
        "Kada oba izvorna računala nestanu, redoslijed spašavanja mora biti hladan i mehanički. Nema pogađanja koji je prozor otvoren, nema spajanja USB-a sa šifriranom kopijom u nasumični preglednik i nema žurbe prema online stroju.",
        "Prvi dio posla odvija se isključivo na čistom offline računalu. Možete podići svježi, neovisno provjereni Debian Stable ili verificirani Vault v0.9.0 u Live RAM-u na običnom x86-64 računalu bez mrežne kartice odnosno bez ikakve internetske veze. Budući da je sama .gpg datoteka bezopasna i ne spada u osjetljive podatke, možete je dohvatiti s bilo kojeg mjesta na kojem ste je ostavili — iz oblaka, e-pošte, s NAS-a, rezervnog USB-a ili optičkog CD-R diska — prenijeti na prazan prijenosni medij i unijeti u offline računalo, gdje se jedino i radi njezino dešifriranje lozinkom.",
        "Upravo se ovdje vidi zašto smo od početka inzistirali na zrelim, otvorenim standardima. Vault v0.9.0 za vanjsku zaštitu koristi standardni OpenPGP AES-256 CFB+MDC format i po potrebi GNU TAR pakiranje. To znači da za dvadeset godina uopće ne ovisite o tome hoće li Vault projekt postojati. Bilo koji standardni GnuPG na bilo kojem Linuxu, macOS-u ili Windowsu otvara vašu .gpg datoteku istom naredbom gpg --decrypt. Ako ste koristili više GPG slojeva, otvarate ih strogo obrnutim redom — od najvanjskijeg sloja prema unutarnjem — i po potrebi raspakirate .tar arhivu dok ne dobijete izvornu .dat datoteku novčanika.",
        "Dobivenu .dat datoteku učitavate u Bitcoin Core v32.1 na offline računalu putem File → Restore Wallet (ili RPC naredbe restorewallet), pod novim jasnim lokalnim imenom. Zatim na novom online računalu podižete svježi Bitcoin Core čvor — najkraći lanac povjerenja daje čisti Debian Stable s ručno verificiranim Bitcoin Coreom v32.1 iz potpisa graditelja (guix.sigs). Ako razmatrate namjenski Node v0.1.0-rc.5, morate znati točno stanje prije nego što ga upotrijebite za zamjenu stvarnog sustava: Node RC5 trenutačno ima PGP potpis na čekanju (objavljeni SHA-256 potvrđuje samo podudaranje datoteke sa stranicom izdanja, ne i kriptografski identitet izdavača), a bajt-identična neovisna ponovna izgradnja (reproducible build) za Vault v0.9.0 i Node v0.1.0-rc.5 još nije demonstrirana. Zato za stvarni zamjenski čvor danas birajte čisti Debian Stable ili najprije prođite četverostupanjsku provjeru i upute iz 9. dijela serijala. Kada se čvor sinkronizira, s obnovljenog offline potpisnika izvozite čistu javnu watch-only kopiju (File → Export watch-only wallet na prijenosni USB) i otvarate je na novom Nodeu kroz Restore Wallet. Prije ikakvog slanja uspoređujete cijelu adresu primanja znak po znak na oba računala.",
        "Što ako nemate prethodno sinkronizirani watch-only.dat sa starog online Nodea, nego izvozite watch-only.dat s upravo obnovljenog offline potpisnika — ili imate samo javne deskriptore za uvoz naredbom importdescriptors? Tu leži važna tehnička razlika u scenariju kada su oba izvorna računala nestala: .gpg kopija offline potpisnika u praksi je izrađena prije uplata ili bez kasnije sinkronizirane povijesti online čvora. Zato watch-only.dat izvezen s obnovljenog offline potpisnika nosi samo lokalnu povijest i stari block locator tog offline novčanika, a ne aktualni vrh lanca ni uplate primljene dok je potpisnik bio izvan mreže. Učitate li takav watch-only.dat (ili uvezete deskriptore) na novi obrezani (pruned) Node čiji je pruneheight iznad vremena nastanka ili zadnjeg bloka offline novčanika, Bitcoin Core i dalje zahtijeva povijesne blokove i pada s greškom obrezivanja dok ih ponovno ne dobije. Prepreka nestaje samo uz puni arhivski čvor iz četvrtog dijela serijala — ili uz prethodno sinkronizirani watch-only.dat backup sa starog online Nodea iznad pruneheight granice novog čvora.",
      ],
      orderedItems: [
        "Pripremite i provjerite čisto offline računalo bez mreže (čisti Debian Stable ili verificirani Vault v0.9.0 Live RAM).",
        "Donesite jednu kopiju konačne .gpg datoteke i prvu GPG lozinku te je dešifrirajte standardnim GnuPG-om u odvojenu privremenu mapu (više slojeva obrnutim redom; raspakirajte .tar ako je prisutan).",
        "U Bitcoin Coreu na offline potpisniku odaberite File → Restore Wallet nad dešifriranom .dat datotekom — nikada nad .gpg omotačem.",
        "Iz obnovljenog offline potpisnika izvezite svježu javnu watch-only kopiju na prijenosni USB i učitajte je na novo sinkronizirano online Node računalo (preporučeno puni arhivski čvor ako nemate noviji watch-only.dat backup sa starog Nodea iznad pruneheight granice).",
        "Usporedite punu adresu znak po znak između offline potpisnika i online Nodea, pripremite nepotpisani PSBT na Nodeu i prenesite ga na offline stroj.",
        "Tek na offline potpisniku provjerite primatelja, iznos, change izlaz i naknadu te otključajte ključeve odvojenom Core wallet passphrase za potpisivanje.",
        "Vratite potpisani PSBT na novi Node, finalizirajte i emitirajte transakciju te pričekajte mrežnu potvrdu.",
      ],
      codeBlocks: [
        {
          title:
            "Neovisni oporavak u terminalu i provjera u konzoli (prazni/Signet vježbeni sustav)",
          language: "bash",
          code: `# 1. Na čistom offline sustavu dešifrirajte vježbenu .gpg kopiju standardnim GnuPG-om:
gpg --no-symkey-cache --output restored-practice.dat --decrypt backup.gpg

# (Ako je backup pakiran u .tar arhivu unutar GPG omotača, prvo raspakirajte u čistu mapu:)
# mkdir -p ./restore-tmp && tar -xf restored-archive.tar -C ./restore-tmp

# 2. U Bitcoin Core konzoli (Window -> Console) obnovite i provjerite vježbeni novčanik:
restorewallet "Restored_Signet_Test" "/putanja/do/restored-practice.dat"
getwalletinfo
listdescriptors`,
          warning:
            "Isključivo za prazni vježbeni ili Signet/Regtest sustav bez stvarnog bitcoina i bez stvarnih lozinki. Nikada ne upisujte lozinku kao argument naredbe — GPG i Core traže je interaktivno ili tek pri potpisivanju. U stvarnom oporavku umjesto ručne putanje u konzoli možete jednako pouzdano koristiti File → Restore Wallet.",
        },
      ],
      calloutTitle: "Ne čuvate muzej starog hardvera ni starih ISO slika",
      callout:
        "Jedna od najvećih prednosti ovog dizajna jest što vaša ušteđevina nije talac nijednog specifičnog uređaja niti pojedinačnog projekta. Čak i kada bi Vault i Node nestali sutra, vašu .gpg arhivu otvara standardni GnuPG, a vaš wallet.dat obnavlja i potpisuje službeni Bitcoin Core na bilo kojem čistom Linux računalu.",
      link: {
        before:
          "Prije nego što u stvarnoj zamjeni upotrijebite Vault v0.9.0 ili testni Node v0.1.0-rc.5, prođite točan status potpisa, bajt-po-bajt cmp provjeru i granice ponovljive izgradnje u 9. dijelu serijala:",
        label:
          "Bitcoin Core Vault i Node: namjenski Debian sustavi i kako ih samostalno provjeriti",
        href: "/vodici/bitcoin-core-vault-i-node-sustavi/",
        after: ".",
      },
    },
    {
      heading: "Priručnik za oporavak bez ijedne tajne (Zero-Secret Recovery Runbook)",
      body: [
        "Kad nestanu izvorni uređaji — ili kad vi više niste dostupni — najveći neprijatelj nije kriptografija. Najveći neprijatelj je magla u glavi onoga tko ostaje pred stolom. Gdje stoji rezervni USB? Kojim redom idu omotnice? Zašto se u GPG upisuje jedna lozinka, a u Bitcoin Core druga? Smijem li tu datoteku otvoriti na svom laptopu s kojega čitam poštu?",
        "Ako odgovore na ta pitanja držite samo u vlastitom pamćenju, nemate obiteljski plan nego zagonetku. S druge strane, ako sve odgovore, lozinke i lokacije ispišete na jedan papir, napravili ste kartu s blagom za prvog provalnika ili znatiželjnog gosta.",
        "Rješenje je dokument koji spaja ono što se na prvi pogled čini nespojivim: priručnik za oporavak koji ne sadrži nijednu tajnu (Zero-Secret Recovery Runbook). U njemu ne smije biti nijedne lozinke, nijedne GPG fraze, nijednog privatnog ključa, nijedne adrese primanja, nijednog deskriptora i nijednog iznosa u bitcoinima ili eurima. Umjesto tajni, priručnik sadrži strukturu, redoslijed i pravila ponašanja u četiri precizna bloka.",
        "Takav priručnik može stajati u fasciklu s ostalim obiteljskim dokumentima ili u ispisanoj mapi kod kuće bez stvaranja pojedinačne točke sloma. Lopov koji ukrade samo taj priručnik doznaje kako se sustav općenito održava, ali u rukama nema nijednu datoteku ni nijednu lozinku. Član obitelji u krizi, naprotiv, dobiva jasan zemljovid bez nagađanja.",
      ],
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        src: "/images/self-custody/oporavak-bez-izvornih-racunala-i-godisnja-vjezba-inline.svg",
        title: "Četiri bloka Priručnika za oporavak bez tajni",
        caption:
          "Odvojene generičke lokacije, točan slijed na svježim računalima, krizne zabrane i desetogodišnji dnevnik čine priručnik koji pomaže obitelji, a ne pomaže napadaču.",
        alt: "Urednički dijagram Priručnika za oporavak bez tajni u četiri bloka: odvojene generičke lokacije, slijed obnove na svježim računalima, krizna pravila za obitelj i desetogodišnji dnevnik vježbi",
      },
      cards: [
        {
          title: "1. Odvojene generičke lokacije",
          text: "Popisuje gdje tražiti pojedine dijelove — opisno i bez otkrivanja tajni. Npr. 'Kopija 1: kućni sef', 'Omotnica A1: fascikl u radnoj sobi', 'Omotnica C2: kod pouzdanog izvršitelja'. Nikada adrese, iznosi ni lozinke.",
        },
        {
          title: "2. Točan slijed oporavka",
          text: "Mehanički koraci iz nule: čisto offline računalo → dohvat .gpg kopije → dešifriranje standardnim GnuPG-om (i raspakiravanje .tar arhive ako postoji) → Restore Wallet u Coreu → novi watch-only Node + PSBT.",
        },
        {
          title: "3. Krizna pravila i zabrane",
          text: "Jasno crveno svjetlo prije panike: zabrana unosa ičega na web, u AI chat ili na mobitel; zabrana online otvaranja; odbijanje svake lažne 'Bitcoin podrške'; podsjetnik na smireni rad po redu.",
        },
        {
          title: "4. Desetogodišnji dnevnik vježbi",
          text: "Tablica za razdoblje od deset godina (npr. 2026.–2035.) s datumom provjere, kvadratićima čitljivosti svake pojedine kopije (C1, C2...), potvrdom stvarne offline obnove + potpisa i inicijalima.",
        },
      ],
      table: {
        columns: [
          "Podatak",
          "Smije li u Priručnik bez tajni?",
          "Zašto i gdje zapravo pripada",
        ],
        rows: [
          [
            "Generički opis pohrane (.gpg medij, omotnica A1, omotnica C1)",
            "DA — u Blok 1",
            "Vodi ovlaštenu osobu do fizičkih mjesta bez otkrivanja sadržaja i bez izravnog pristupa",
          ],
          [
            "GPG lozinka i Core wallet passphrase",
            "NIKADA",
            "Svaka pripada vlastitoj odvojenoj papirnatoj omotnici na zasebnoj lokaciji",
          ],
          [
            "Stvarne adrese, deskriptori ili iznosi ušteđevine",
            "NIKADA",
            "Otkrivaju saldo i privatnost; adrese se provjeravaju tek na obnovljenom sustavu",
          ],
          [
            "Verzija softvera, broj GPG slojeva i redoslijed otvaranja",
            "DA — u Blok 1 i Blok 2",
            "Sprječava grešku pri otvaranju višeslojnog GPG-a i olakšava rad s GnuPG-om i Coreom",
          ],
          [
            "Imena kontakta / tehničkog izvršitelja i zabrane u krizi",
            "DA — u Blok 3 (ili u pravnom fasciklu)",
            "Sprječava paniku, prijevare i kontaktiranje lažne podrške u prvim satima krize",
          ],
        ],
      },
      codeBlocks: [
        {
          title:
            "Predložak Priručnika za oporavak bez tajni (Markdown — bez ikakvih stvarnih tajni)",
          language: "markdown",
          code: `# Priručnik za oporavak sustava (BEZ TAJNI)
> UPOZORENJE: Na ovaj dokument NIKADA ne upisuj lozinke, privatne ključeve,
> početne riječi, adrese primanja, deskriptore ni iznose.

Sustav: Odvojeni offline potpisnik + online watch-only Node (Bitcoin Core v32.1)
Vanjska zaštita kopije: 1 sloj simetričnog GnuPG-a (AES-256)
Za potpuni oporavak i trošenje potrebna su 3 neovisna dijela:
1) jedna konačna .gpg datoteka + 2) GPG lozinka A + 3) Core wallet passphrase.

## 1. Odvojene generičke lokacije artefakata
- Šifrirana .gpg kopija (C1): [npr. Oblak / e-pošta / kućni NAS — bezopasna datoteka, može biti bilo gdje]
- Šifrirana .gpg kopija (C2): [npr. Lokalni USB / optički disk — fizička pričuva radi dostupnosti]
- GPG lozinka A (kopija 1 / 2): [npr. Zapečaćena omotnica A1 — fascikl X] / [Omotnica A2 — čuvar]
- Core wallet passphrase (kopija 1 / 2): [npr. Zapečaćena omotnica C1 — lokacija Y] / [Omotnica C2]
- Watch-only Node i oznake: [npr. Online računalo u radnoj sobi + odvojeni watch-only backup]

## 2. Točan slijed oporavka na svježim računalima
1. Pokreni čisto offline računalo (Debian Stable ili provjereni Vault Live RAM) bez mreže.
2. Donesi jednu .gpg kopiju i dešifriraj je standardnim GnuPG-om (lozinkom A).
   Ako je unutar omotača .tar arhiva, raspakiraj je u zasebnu mapu do .dat datoteke.
3. Otvori Bitcoin Core offline -> File -> Restore Wallet -> odaberi dobivenu .dat datoteku.
4. Na čistom online Nodeu učitaj svježi watch-only izvoz za pregled stanja i izradu .psbt-a.
5. Usporedi punu adresu na oba stroja; Core wallet passphrase unesi tek offline pri potpisu.

## 3. Krizna pravila i zabrane za obitelj / izvršitelje
- NIKADA ne upisuj nijednu lozinku na web, u AI chat, u mobitel ni na online računalo.
- NIKADA ne vjeruj nikome tko se javi kao "Bitcoin podrška" ili traži testnu uplatu.
- Ne žuri: Bitcoin ne nestaje preko noći ako pratiš redoslijed iz Dijela 2 na offline stroju.
- Uloga za pomoć / izvršitelja: [Ime iz pravnog fascikla / vježbenog dogovora]

## 4. Desetogodišnji dnevnik godišnjih vježbi
| Godina | Datum | C1 čitljiv | C2 čitljiv | Offline obnova + potpis | Inicijali |
| ------ | ----- | ---------- | ---------- | ----------------------- | --------- |
| 2026   |       | [ ]        | [ ]        | [ ] Prošlo              |           |
| 2027   |       | [ ]        | [ ]        | [ ] Prošlo              |           |`,
          warning:
            "Ovo je čisti kostur dokumenta za vašu pisanu ili ispisnu pripremu i vježbu. U ovaj predložak nikada ne unosite stvarne lozinke, stvarne nazive novčanika ako otkrivaju identitet, adrese ni iznose. Ispunite ga samo opisnim lokacijama i isprobajte prvo na vježbenom Signet kompletu.",
        },
      ],
    },
    {
      heading: "Kako uključiti drugu osobu bez izlaganja prave ušteđevine",
      body: [
        "Najčešća greška kod obiteljskog pristupa ima dva ekstrema. Prvi je potpuna tajnovitost: sve je u vašoj glavi, pa obitelj u slučaju nesreće ne zna ni da sustav postoji. Drugi je prerano predavanje ključeva: posjednete partnera, pokažete mu pravu štednju, ispišete prave lozinke i kažete 'evo, za svaki slučaj'. Time niste povećali sigurnost. Samo ste udvostručili broj ljudi koji u svakom trenutku mogu pogriješiti ili biti meta ucjene.",
        "Ispravan put spaja dvije stvari koje ljudi rijetko spajaju: potpuno odvajanje uloga i vježbeni komplet s bezvrijednim testnim novčićima.",
        "Napravite zaseban vježbeni komplet za partnera ili budućeg tehničkog izvršitelja. Taj komplet koristi Signet mrežu (ili izolirani Regtest) s bezvrijednim testnim novčićima, posve novim testnim lozinkama koje nemaju nikakve veze s vašim stvarnim lozinkama i vježbenom .gpg datotekom spremljenom na običan USB. Uz taj komplet položite kopiju svog Priručnika bez tajni, prilagođenu vježbenim lokacijama.",
        "Zatim dolazi najkorisniji dio cijele godine: test šutnje. Sjednete pokraj te osobe, date joj vježbeni komplet i priručnik — i ne govorite ništa. Nema došaptavanja 'klikni sad gore lijevo', nema 'čekaj, kriva lozinka, to je ona druga'. Ponašajte se kao da niste u sobi.",
        "Svako mjesto na kojem ta osoba zapne zlato je vrijedno dok ste živi. Otkrit ćete da ste u priručniku napisali 'pokreni terminal' nekome tko ne zna što je terminal, ili ste napisali 'uzmi omotnicu A' a niste napisali da se u GPG upisuje lozinka bez razmaka na kraju, ili niste naveli kako se u BIOS-u bira USB za pokretanje Vaulta. Te rupe u uputi nemoguće je vidjeti vlastitim očima jer vaš mozak automatski popunjava ono što već zna.",
        "Jednako je važno razdvojiti dvije uloge kada partner nije tehnički vičan. Partner ne mora sam znati pokrenuti GnuPG iz naredbenog retka ako ste za kriznu situaciju odredili pouzdanog tehničkog izvršitelja. Ali partner mora znati tri stvari napamet: što postoji, gdje su opće upute i što se nikada ne smije napraviti — a tehnički izvršitelj nikada unaprijed ne drži sve tri komponente pravog sustava u svojim rukama.",
      ],
      calloutTitle: "Krizne zabrane spašavaju više nego kriptografija",
      callout:
        "U stvarnim gubicima nasljednici rijetko izgube novac jer nisu znali matematiku. Izgube ga u prvih 48 sati panike — kad netko upiše lozinku u internetski AI chat da ga 'pita što je ovo', kad instalira lažnu aplikaciju s oglasa na tražilici ili kad povjeruje poruci 'službene Bitcoin podrške'. Zato Blok 3 u priručniku stoji masnim slovima ispred svake tehničke upute.",
    },
    {
      heading: "Što godišnja vježba doista jest — i zašto otvaranje mape nije dokaz",
      body: [
        "Stavili ste sve na papir, testirali na svježim računalima i sada mislite da ste mirni idućih dvadeset godina. Nećete biti. Tehnologija i fizički mediji polako trunu dok vi zaboravljate sitnice koje vam se danas čine očite.",
        "USB flash memorije koje godinama leže u ladici bez napajanja mogu postupno gubiti naboj u memorijskim ćelijama; jeftini kontroleri znaju prestati raditi bez najave. Optički mediji poput CD-R diskova izvrsni su jer su nepromjenjivi, ali jeftini primjerci lošeg sloja mogu oksidirati, a računala bez ugrađenog optičkog pogona znače da morate provjeriti radi li vaš vanjski USB čitač. Papir u vlažnom podrumu može izblijedjeti. U međuvremenu promijenite adresu pouzdanog čuvara, nadogradite računalo ili zamijenite lozinku nakon migracije pa stara kopija prestane odgovarati stvarnom stanju.",
        "Zato jednom godišnje — na fiksni datum u kalendaru — provodite stvarnu godišnju vježbu. Pritom budite nemilosrdni prema vlastitoj lijenosti: otvaranje mape na USB-u kako biste vidjeli ikonu backup.gpg nije godišnja vježba. To je provjera zna li operacijski sustav pročitati naziv datoteke u tablici sustava datoteka.",
        "Jednako je važno znati što na godišnjoj vježbi NE radite: ne spajate i ne šaljete cijelu stvarnu ušteđevinu na glavnoj mreži samo zato da biste sebi dokazali da transakcija radi! Nepotrebno premještanje stvarnih sredstava jednom godišnje troši rudarske naknade, izlaže privatne ključeve češćem otključavanju nego što je potrebno i riskira da spajanjem različitih UTXO-a trajno povežete svoju povijest uplata. Stvarnu provjeru potpisa i obnove radite preko kontroliranog vježbenog kompleta (Signet/Regtest) i provjerom čitljivosti te offline obnove stvarne arhive u izoliranom okruženju (do faze obnovljenog novčanika i usporedbe pune adrese, odnosno potpisivanja bezvrijedne testne poruke s neovisne testne adrese ili vježbenog novčanika).",
      ],
      table: {
        columns: [
          "Element provjere",
          "Lažna provjera (daje lažni mir)",
          "Stvarna godišnja vježba (daje dokaz)",
        ],
        rows: [
          [
            "USB i optički mediji (C1, C2...)",
            "Pogled u ladicu stoji li stick na mjestu ili otvaranje mape za prikaz naziva datoteke",
            "Čitanje svake pojedine kopije i provjera integriteta / SHA-256 sažetka ili stvarno dešifriranje svake kopije",
          ],
          [
            "Lozinke na papiru",
            "Otvaranje omotnice na brzinu da se vidi da papir nije prazan",
            "Stvarni ručni unos svake lozinke u offline GnuPG i Core (ili provjera bez greške u čitanju znakova)",
          ],
          [
            "Obnova novčanika",
            "Vjerovanje da 'Core je radio prošle godine, radit će i ove'",
            "Potpuno podizanje čistog offline okruženja, dešifriranje i Restore Wallet na svježoj putanji",
          ],
          [
            "Potpisivanje i uparivanje",
            "Prekidanje vježbe čim se pokaže stanje 0 ili lista transakcija",
            "Usporedba pune adrese i oznake + stvarno potpisivanje testne poruke ili Signet PSBT-a s vježbenim kompletom",
          ],
          [
            "Ljudi, lokacije i priručnik",
            "Pretpostavka da partner i čuvar kopije još znaju gdje je što",
            "Potvrda dostupnosti čuvara, ažuriranje promijenjenih lokacija i potpis u 10-godišnjem dnevniku",
          ],
        ],
      },
      items: [
        "Ako bilo koji medij (npr. USB C2) tijekom vježbe pokaže grešku čitanja, odmah ga izbacujete i izrađujete novu provjerenu kopiju iz zdrave arhive.",
        "Ako ste tijekom godine pokrenuli encryptwallet, promijenili wallet passphrase, uvezli nove deskriptore ili migrirali novčanik, ne čekate godišnji datum — novu .gpg kopiju radite i testirate istoga dana.",
        "Svaku uspješnu godišnju vježbu upisujete u Blok 4 priručnika s datumom, statusom svake pojedine kopije i vlastitim inicijalima.",
      ],
    },
    {
      heading: "Gdje prestaje tehnički priručnik, a počinje pravno nasljeđivanje",
      body: [
        "Na kraju svakog ozbiljnog razgovora o obiteljskom oporavku treba povući jasnu crtu između kriptografije i prava. Vaš Priručnik za oporavak bez tajni rješava tehnički kontinuitet: kako da ovlaštena osoba pronađe odvojene komponente, izbjegne zamke i obnovi Bitcoin Core novčanik bez izvornih računala.",
        "Ali taj priručnik nije oporuka. On ne određuje tko zakonski nasljeđuje imovinu, ne rješava bračnu stečevinu, ne uređuje nužne nasljedne dijelove ni porezne obveze u ostavinskom postupku. Ako ste ostavili tehnički besprijekoran sustav bez uređenog pravnog okvira s odvjetnikom ili javnim bilježnikom, niste spriječili obiteljski sukob — samo ste tehnički pristup predali onome tko prvi dođe do komponenti.",
        "Obrnuta greška jednako je opasna: nikada ne upisujte lozinke, .gpg upute sa svim ključevima ni sirove tajne izravno u tekst oporuke. Oporuka u ostavinskom postupku prolazi kroz ruke više ljudi, sudova i arhiva koje nisu dizajnirane kao kriptografski trezor. Pravno nasljeđivanje rješava tko ima pravo na imovinu i upućuje na postojanje obiteljskog prvog koraka; tehnički sustav s odvojenim dijelovima i priručnikom bez tajni rješava kako se imovini tehnički pristupa.",
      ],
      link: {
        before: "Za širu obiteljsku podjelu uloga i prvi korak bez tajni pročitajte vodič",
        label: "Kako obitelj može pristupiti Bitcoinu ako vam se nešto dogodi?",
        href: "/vodici/obiteljski-pristup-bitcoinu/",
        after: ".",
      },
    },
    {
      heading: "Granice ovog modela i zaključak Faze III",
      body: [
        "Nijedan priručnik i nijedna godišnja vježba ne prkose fizici. Ako se izgube ili izgore sve fizičke kopije .gpg datoteke odjednom, ili ako uništite sve primjerke jedne od potrebnih lozinki, priručnik vam može samo objasniti zašto je novac izgubljen zauvijek. Redundantnost kopija u različitim domenama kvara ostaje temelj bez kojeg nijedna procedura ne pomaže.",
        "Druga granica jest ljudska disciplina. Priručnik koji nitko nije otvorio pet godina ne znači ništa ako u trenutku krize panika nadjača napisano pravilo. A ako vaša stvarna životna ili poslovna situacija zahtijeva da nijedna pojedinačna osoba uopće ne smije moći potrošiti sredstva sama — primjerice u suvlasništvu ili s odvojenim skrbnicima — tada problem ne rješavate dijeljenjem omotnica, nego politikom ovlasti trošenja u Bitcoinu.",
        "Za ozbiljnu osobnu i obiteljsku dugoročnu štednju ovime zatvarate cjelovit krug: razumjeli ste prijetnje, odabrali čisto okruženje na običnom hardveru, odvojili online Node i offline potpisnik, čisto migrirali i dokazali da sustav preživljava nestanak oba izvorna računala. Sve što ostaje u završnom, dvanaestom dijelu jest pitanje kada — i samo kada — ima smisla dodati više potpisa, output descriptore ili vremenski odgođeni oporavak.",
      ],
      link: {
        before: "Širi okvir zašto sustav nikada ne smije ovisiti samo o jednoj osobi pročitajte u vodiču",
        label: "Sigurnost ne smije ovisiti samo o vama",
        href: "/vodici/sigurnost-ne-smije-ovisiti-samo-o-vama/",
        after: ".",
      },
    },
    {
      heading: "Službeni izvori za tehničku provjeru",
      body: [
        "Postupci obnove novčanika, uvoza deskriptora, granica ponovnog skeniranja blokova, rada s PSBT-om, offline potpisivanja te kompatibilnosti Vault v0.9.0 i Node v0.1.0-rc.5 sustava provjereni su prema službenoj dokumentaciji Bitcoin Corea v32.1 i izdanjima projekata.",
        "Status potpisa i ponovljive izgradnje: Vault v0.9.0 ima potpisani SHA256SUMS.asc, dok Node v0.1.0-rc.5 trenutačno ima PGP potpis na čekanju (PGP signature pending — objavljeni SHA-256 potvrđuje samo podudaranje datoteke s objavom na stranici, ne i identitet izdavača). Bajt-identična neovisna ponovna izgradnja (reproducible build) za Vault v0.9.0 i Node v0.1.0-rc.5 još nije demonstrirana; za stvarnu zamjenu čvora s punim PGP potpisom odmah koristite čisti Debian Stable i ručno verificirani Bitcoin Core v32.1 (guix.sigs).",
      ],
      showSecurityReviewDate: true,
      link: {
        before: "Detaljni postupak provjere slika Vault i Node pročitajte u 9. dijelu serijala:",
        label: "Bitcoin Core Vault i Node: namjenski Debian sustavi i kako ih samostalno provjeriti",
        href: "/vodici/bitcoin-core-vault-i-node-sustavi/",
        after: ".",
      },
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "restorewallet — službena obnova novčanika iz backup datoteke",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/restorewallet/",
        },
        {
          label: "importdescriptors — uvoz javnih deskriptora u watch-only novčanik",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/importdescriptors/",
        },
        {
          label: "rescanblockchain — ponovno skeniranje i ograničenja pruned čvora",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/rescanblockchain/",
        },
        {
          label: "getwalletinfo — provjera statusa ključeva i zaključanosti",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/getwalletinfo/",
        },
        {
          label: "listdescriptors — provjera aktivnih deskriptora novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/listdescriptors/",
        },
        {
          label: "Managing Wallets (v32.1) — backup, šifriranje i obnova",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "Offline Signing Tutorial (v32.1) — službeni vodič offline potpisivanja",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
        },
        {
          label: "PSBT (v32.1) — službeni pregled uloga u djelomično potpisanim transakcijama",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/psbt.md",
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
      "Prije nego što sustav smatrate dovršenim — ili prije nego što u Fazi IV uopće razmislite o multisigu i složenijim politikama — potvrdite ovih pet stvari:",
    items: [
      "Proveli ste potpunu vježbu zamjene oba računala na praznim ili Signet testnim podacima: dešifrirali .gpg kopiju, obnovili potpisni novčanik, uparili svježi watch-only Node i potpisali novu testnu transakciju.",
      "Imate napisan Priručnik za oporavak bez tajni u sva četiri bloka (generičke lokacije, slijed oporavka, krizne zabrane i 10-godišnji dnevnik) bez ijedne upisane lozinke, adrese, ključa ili iznosa.",
      "Najmanje jedna druga osoba (partner ili tehnički izvršitelj) prošla je vježbu obnove na bezvrijednom Signet kompletu bez vaših usmenih uputa tijekom testa.",
      "Imate zakazanu godišnju provjeru u kalendaru koja uključuje čitanje svakog medija, stvarnu offline obnovu i provjeru potpisa, a ne puko gledanje naziva datoteka.",
      "Pravno nasljeđivanje uređeno je odvojeno s pravnim stručnjakom, bez upisivanja lozinki i sirovih tajni u tekst oporuke.",
    ],
  },
  faq: [
    {
      question:
        "Moram li sljedećih dvadeset godina čuvati isti Vault v0.9.0 ISO kako bih mogao otvoriti svoj backup?",
      answer:
        "Ne morate. Vault v0.9.0 za vanjsku enkripciju koristi standardni OpenPGP AES-256 format kompatibilan s običnim GnuPG-om (i standardni GNU TAR kada pakira više datoteka), dok je unutar omotača službena Bitcoin Core datoteka novčanika. Svaki svježi Linux, macOS ili Windows sa standardnim GnuPG-om i službenim Bitcoin Coreom može dešifrirati i obnoviti taj novčanik.",
    },
    {
      question:
        "Trebam li na svakoj godišnjoj vježbi poslati stvarni Bitcoin sa štednje na novu adresu da budem siguran?",
      answer:
        "Ne. Nepotrebno pomicanje prave ušteđevine svake godine stvara trošak naknada, češće izlaže otključavanje pravih ključeva i može spojiti odvojene UTXO-e na štetu privatnosti. Na godišnjoj vježbi provjeravate čitljivost svih kopija, provodite stvarnu offline obnovu stvarne kopije u čistom okruženju do prepoznavanja poznate adrese i oznake, a cijeli ciklus potpisivanja i emitiranja dokazujete na odvojenom vježbenom Signet kompletu (ili potpisom testne poruke).",
    },
    {
      question:
        "Ako vjerujem partneru, zašto mu jednostavno ne dam sve tri komponente na jednom papiru?",
      answer:
        "Zato što time spajate ono što čuva vašu obitelj od provale, zlonamjernog softvera, prisile i slučajne pogreške. Partneru u pravilu treba prvi korak, svijest što postoji, krizne zabrane i dogovoreni put do odvojenih dijelova ili tehničkog izvršitelja — a ne trajna pojedinačna točka sloma u jednoj ladici.",
    },
    {
      question:
        "Što ako na novom zamjenskom Nodeu uključim obrezivanje (pruning) radi manjeg diska?",
      answer:
        "Pruned čvor potpuno validira blokove, ali briše stare podatke blokova nakon validacije. Ako na njega učitate svježi watch-only.dat izvoz s obnovljenog offline potpisnika (koji u praksi nosi samo lokalnu povijest i stari block locator prije naknadnih uplata), Bitcoin Core i dalje treba povijesne blokove ispod granice pruneheighta i odbija rescanblockchain dok ih nema. Ta prepreka nestaje jedino uz puni arhivski čvor ili uz prethodno sinkronizirani watch-only.dat backup sa starog online Nodea iznad pruneheight granice novog čvora — zato je za glavni čvor i čisti oporavak preporuka puni arhivski čvor.",
    },
    {
      question:
        "Zamjenjuje li ovaj Priručnik za oporavak bez tajni klasičnu oporuku?",
      answer:
        "Nikako. Priručnik rješava tehnički redoslijed spašavanja i sprječava skupe greške u krizi, ali ne uređuje vlasnička ni nasljedna prava. Zakonsko nasljeđivanje, bračnu stečevinu i ostavinski postupak rješavate s odvjetnikom ili javnim bilježnikom — i to bez unošenja lozinki ili tajni u javno čitljive pravne dokumente.",
    },
  ],
  disclaimer:
    "Ovaj vodič je edukativnog karaktera. Ne daje pravni, porezni ni javnobilježnički savjet i ne zamjenjuje izradu oporuke s ovlaštenim pravnim stručnjakom. Sve vježbe oporavka, GPG dešifriranja i uključivanja druge osobe izvodite najprije na praznom ili Signet vježbenom kompletu bez stvarnih sredstava.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle:
    "Želite provjeriti drži li vaš priručnik bez tajni i plan zamjene računala vodu?",
  finalCtaPrompt:
    "U uvodnom razgovoru možemo zajedno proći kroz strukturu vaših odvojenih lokacija, vježbeni komplet za partnera i protokol godišnje provjere. Nikada ne šaljete i ne pokazujete neomotane .dat datoteke, lozinke, adrese, iznose ni pristup uređajima.",
  finalCtaNote:
    "Savjetovanje ne prima, ne pohranjuje i ne rekonstruira vaše tajne niti ikada preuzima kontrolu nad vašim bitcoinom.",
}
