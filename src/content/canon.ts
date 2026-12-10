import {
  CONVERSATION_PATH,
  EMAIL,
  FAMILY_AUDIENCE_PATH,
  SELF_CUSTODY_SERIES_PATH,
  SITE_URL,
  SUPPORT_WORK_PATH,
} from "@/content/site"
import { socialImages } from "@/content/socialImages"

export const CANON_PATH = "/kanon/"

export const canonSeo = {
  title: "Javni dnevnik provjere i inženjerski kanon | Bitcoin Savjetovanje",
  description:
    "Što trenutačno preporučujem za samostalno skrbništvo, zašto sam promijenio određena tehnička mišljenja, koji su dokazi javni i kako ostajem bez sponzora i affiliate veza.",
  canonical: `${SITE_URL}${CANON_PATH}`,
  ogTitle: "Javni dnevnik provjere i inženjerski kanon",
  ogDescription:
    "Provjereni stog (Bitcoin Core v32.1, Debian 13 Stable, GnuPG AES-256, watch-only deskriptor + offline PSBT, Signet), dnevnik promjena mišljenja i kriptografska disciplina.",
  ogImage: socialImages.custodySecurity.ogImage,
  ogImageWidth: socialImages.custodySecurity.ogImageWidth,
  ogImageHeight: socialImages.custodySecurity.ogImageHeight,
}

export const canonHero = {
  eyebrow: "JAVNI INŽENJERSKI DNEVNIK PROVJERE",
  title: "Javni dnevnik provjere i inženjerski kanon",
  lead: "Ovo je moja živa evidencija alata koje stvarno koristim i preporučujem za dugoročnu pohranu, načela na kojima temeljim savjetovanje te promjena mišljenja kada se pokažu bolji dokazi. Sve što čitate možete provjeriti sami — bez povjerenja na riječ i bez skrivenih komercijalnih interesa.",
  facts: [
    "Bez sponzora i affiliate linkova",
    "Bitcoin Core v32.1 · Debian 13 Stable",
    "Javni dokazi i provjerljivi vodiči",
  ],
} as const

export type CanonStackEntry = {
  readonly id: string
  readonly role: string
  readonly tool: string
  readonly verificationRule: string
  readonly boundary: string
}

export const canonStackSection = {
  id: "provjereni-stog",
  eyebrow: "01 · AKTUALNI PROVJERENI STOG",
  heading: "Alati koje danas stavljam pred svoju obitelj i klijente",
  intro:
    "Ne preporučujem softver zato što je popularan, nego zato što mogu objasniti gdje nastaje tajna, kako se provjerava potpis prije prvog pokretanja i kako se sustav obnavlja nakon više godina. Sponzori, plaćene preporuke i affiliate linkovi trajno su isključeni.",
  noSponsorsRule: {
    title: "Pravilo nultog affiliate interesa",
    copy: "Ne primam provizije od proizvođača hardverskih novčanika, burzi, skrbnika ni edukacijskih platformi. Ako promijenim preporuku, to je zato što su se promijenili tehnički rizici — nikada zato što je istekao partnerski ugovor.",
  },
  entries: [
    {
      id: "bitcoin-core",
      role: "Novčanik i validacija mreže",
      tool: "Bitcoin Core v32.1",
      verificationRule:
        "Binarne pakete preuzimam isključivo sa službenog izvora uz provjeru PGP potpisa graditelja nad SHA256SUMS.asc i usporedbu SHA-256 sažetka bajt po bajt.",
      boundary:
        "Služi za generiranje ključeva, provjeru pravila mreže na vlastitom arhivskom čvoru i upravljanje opisnim novčanicima — nikada bez prethodne vježbe.",
    },
    {
      id: "debian-stable",
      role: "Temeljni operacijski sustav",
      tool: "Debian 13 Stable",
      verificationRule:
        "Čista instalacija na običnom, provjerenom x86-64 računalu bez suvišnih servisa, preglednika i svakodnevne e-pošte.",
      boundary:
        "Opće računalo ne uklanja sve hardverske rizike, ali uklanja ciljanost kripto-opreme i ovisnost o zatvorenom firmwareu.",
    },
    {
      id: "gnupg-aes256",
      role: "Vanjski omotač sigurnosnih kopija",
      tool: "GnuPG AES-256 simetrični omotač",
      verificationRule:
        "Šifrirana Bitcoin Core wallet.dat kopija dodatno se omata neovisnom snažnom lozinkom kako bi dobivena .gpg datoteka bila neutralan kriptografski blok.",
      boundary:
        "Sama .gpg datoteka ne otkriva adrese, stanja ni činjenicu da se radi o Bitcoinu, ali bez odvojeno čuvane wallet passphrase i GPG lozinke ne služi ničemu.",
    },
    {
      id: "watch-only-psbt",
      role: "Odvajanje potpisivanja i mreže",
      tool: "Watch-only deskriptor + offline PSBT",
      verificationRule:
        "Online koordinator vidi samo javne deskriptore i priprema nepotpisani PSBT; offline potpisnik bez mrežne veze provjerava izlaze i dodaje potpis.",
      boundary:
        "Privatni ključevi nikada ne dodiruju računalo spojeno na internet, a svaki potpisani PSBT vraća se na vlastiti čvor radi emitiranja.",
    },
    {
      id: "signet-practice",
      role: "Okruženje za vježbu i dokaz obnove",
      tool: "Vježbena Signet mreža",
      verificationRule:
        "Svaki novi postupak — od stvaranja novčanika i šifriranja do obnove iz .gpg kopije i PSBT potpisivanja — najprije prolazim na Signetu bez stvarnog novca.",
      boundary:
        "Stvarna sredstva ne prelaze u novi sustav dok obnova na praznom uređaju nije uspješno dokazana u praksi.",
    },
  ] satisfies readonly CanonStackEntry[],
} as const

export type CanonProofLink = {
  readonly code: string
  readonly title: string
  readonly description: string
  readonly href: string
  readonly ctaLabel: string
}

export const canonProofSection = {
  id: "dokazni-vodici",
  eyebrow: "02 · PROVJERENA NAČELA I DOKAZNI VODIČI",
  heading: "Svaka preporuka ima javno obrazloženje korak po korak",
  intro:
    "Kanon ne traži da mi vjerujete na riječ. Svaki tehnički i obiteljski stav koji primjenjujem u individualnom radu raspisao sam u otvorenim vodičima koje možete pregledati i testirati sami.",
  guides: [
    {
      code: "DOKAZ 01",
      title: "Bitcoin Core Standard za dugoročnu štednju",
      description:
        "Krovna arhitektura s pet odvojenih uloga: offline potpisnik, online watch-only koordinator, vlastiti arhivski čvor, GPG sigurnosne kopije i obiteljske uloge.",
      href: "/vodici/bitcoin-core-standard/",
      ctaLabel: "Otvorite Bitcoin Core Standard",
    },
    {
      code: "DOKAZ 02",
      title: "Serijal za samostalnu pohranu (12 dijelova)",
      description:
        "Potpuni put u četiri faze — od ekonomije napada i problema 24 riječi do čistog Debiana, Signet vježbe, Vault/Node sustava, migracije i multisiga.",
      href: SELF_CUSTODY_SERIES_PATH,
      ctaLabel: "Pregledajte svih 12 dijelova",
    },
    {
      code: "DOKAZ 03",
      title: "Obiteljski Bitcoin okvir i Test šutnje",
      description:
        "Kako netehnički partner dobiva jasnoću, ulogu i prvi sigurni korak bez izlaganja tajni — uz ispisni 20-minutni test šutnje za kuhinjskim stolom.",
      href: FAMILY_AUDIENCE_PATH,
      ctaLabel: "Otvorite obiteljski okvir",
    },
    {
      code: "DOKAZ 04",
      title: "Oporavak bez izvornih računala i godišnja vježba",
      description:
        "Zašto sigurnosna kopija vrijedi tek kada je dokažete na posve zamjenskom hardveru uz priručnik bez tajni i redovitu godišnju provjeru.",
      href: "/vodici/oporavak-bez-izvornih-racunala-i-godisnja-vjezba/",
      ctaLabel: "Pročitajte vodič za oporavak",
    },
  ] satisfies readonly CanonProofLink[],
} as const

export type ChangelogOfMindEntry = {
  readonly id: string
  readonly period: string
  readonly title: string
  readonly previousView: string
  readonly currentView: string
  readonly reason: string
}

export const canonChangelogSection = {
  id: "dnevnik-promjena",
  eyebrow: "03 · DNEVNIK PROMJENA MIŠLJENJA",
  heading: "Gdje sam promijenio stav — i zašto",
  intro:
    "Smatram nepoštenim skrivati stare preporuke kad se pojave bolji argumenti. Ovdje bilježim tri najvažnije promjene u svom inženjerskom i financijskom pristupu.",
  entries: [
    {
      id: "bip39-to-debian-gpg",
      period: "PROMJENA 01 · SKRBNIŠTVO",
      title:
        "Napuštanje BIP39 riječi na svakodnevnim hardverskim novčanicima u korist čistog Debiana i wallet.dat + GPG omotača",
      previousView:
        "Dugo sam, poput većine industrije, polazio od toga da su specijalizirani hardverski novčanik i 12 ili 24 BIP39 riječi na metalnoj pločici prirodan završni standard za svakoga.",
      currentView:
        "Za ozbiljnu dugoročnu štednju prednost dajem namjenskom običnom računalu s Debian 13 Stable sustavom, Bitcoin Coreom v32.1 i šifriranom wallet.dat kopijom u vanjskom GnuPG AES-256 omotaču, uz strogo odvojene lozinke.",
      reason:
        "Incidenti s generiranjem entropije, zatvoreni sigurnosni elementi, ciljanost kupaca u lancu opskrbe i 'arheologija novčanika' pokazali su da goli korijenski ključ na papiru tjera ljude da čuvaju tajnu bez konteksta, oznaka i deskriptora — dok šifrirani .gpg paket omogućuje sigurnu višestruku pohranu bez odavanja da uopće imate Bitcoin.",
    },
    {
      id: "price-vs-budget-debt",
      period: "PROMJENA 02 · OSOBNE FINANCIJE",
      title: "Cijena Bitcoina sporedna je u odnosu na proračun nulte osnove i dug",
      previousView:
        "Nekada sam smatrao da je dovoljno razumjeti monetarnu teoriju Bitcoina i redovito kupovati, a da će se svakodnevne financije posložiti same od sebe kroz rast kupovne moći.",
      currentView:
        "Prvi uvjet mirnog Bitcoin standarda su proračun u kojem svaki euro ima unaprijed dodijeljenu namjenu, jasan operativni saldo za bliska plaćanja i plansko uklanjanje duga.",
      reason:
        "U radu s ljudima vidio sam isti obrazac: tko nema operativnu rezervu i red u obvezama, svaku jaču volatilnost cijene dočeka pod prisilom i prodaje u najgorem trenutku. Dnevna cijena nije strategija — struktura vaše bilance jest.",
    },
    {
      id: "recovery-without-original-hardware",
      period: "PROMJENA 03 · KONTINUITET",
      title: "Test oporavka vrijedi samo ako se provede bez izvornih računala",
      previousView:
        "Ranije sam smatrao dovoljnim povremeno provjeriti jesu li sigurnosne kopije na broju ili obnoviti novčanik na istom uređaju na kojem je i stvoren.",
      currentView:
        "Jedini valjan dokaz kontinuiteta jest obnova iz nule na posve drugom, čistom računalu — koristeći isključivo .gpg kopiju, odvojene lozinke i pisani priručnik bez tajni, bez pomoći izvornog hardvera i bez mog usmenog navođenja.",
      reason:
        "Prava kriza rijetko briše samo jednu datoteku; češće nestaju ili glavni uređaji ili osoba koja sve drži u glavi. Ako se sustav ne može dići bez izvornih računala, to nije plan oporavka nego nada.",
    },
  ] satisfies readonly ChangelogOfMindEntry[],
} as const

export const canonPgpSection = {
  id: "kriptografska-disciplina",
  eyebrow: "04 · KRIPTOGRAFSKA DISCIPLINA I PGP OBJAVA",
  heading: "Bez izmišljenih otisaka i neprovjerenih obećanja",
  body: [
    "Na mrežnim stranicama često se pojavljuju statični otisci ključeva, adrese ili potvrde koje nitko nije povezao s neovisnim kanalom provjere. Ovdje se držim strogog pravila: javni PGP otisak i potpisana provjera objavljuju se isključivo nakon verifikacije u zasebnom repozitoriju ili izravnom provjerom u kontaktu.",
    "Nikada neću objaviti izmišljeni, zamjenski ili 'primjer' PGP otiska, kripto-adrese ni Lightning identifikatora na produkcijskoj stranici.",
  ],
  unpublishedTitle: "Status objave osobnog PGP otiska",
  unpublishedBody:
    "Osobni PGP otisak trenutačno nije ugrađen izravno u ovaj kod jer se verifikacija i potpisana potvrda razmjenjuju isključivo nakon provjere u zasebnom repozitoriju ili izravnim kontaktom e-poštom.",
  publishedTitle: "Konfigurirani PGP otisak za provjeru",
  contactLabel: "Zatražite provjeru putem e-pošte",
  contactHref: `mailto:${EMAIL}?subject=${encodeURIComponent("PGP provjera i verifikacija")}`,
  footerActions: {
    primaryLabel: "Rezervirajte razgovor",
    primaryHref: CONVERSATION_PATH,
    secondaryLabel: "Podržite otvoreni rad",
    secondaryHref: SUPPORT_WORK_PATH,
  },
} as const
