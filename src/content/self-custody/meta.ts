import type { GuideDifficulty } from "../guides"

export const SELF_CUSTODY_SERIES_ID = "bitcoin-core-self-custody" as const
export const SELF_CUSTODY_SERIES_PATH =
  "/vodici/bitcoin-core-samostalna-pohrana/"

export type SelfCustodyPhaseMeta = {
  phase: 1 | 2 | 3 | 4
  roman: "I" | "II" | "III" | "IV"
  title: string
  eyebrow: string
  summary: string
}

export type SelfCustodyArticleManifestItem = {
  part: number
  phase: 1 | 2 | 3 | 4
  slug: string
  title: string
  difficulty: GuideDifficulty
  summary: string
  prevSlug?: string
  nextSlug?: string
}

export type SelfCustodyReadingTrack = {
  id: string
  badge: string
  title: string
  description: string
  slugs: string[]
}

export const selfCustodyPhases: SelfCustodyPhaseMeta[] = [
  {
    phase: 1,
    roman: "I",
    title: "Prvi principi",
    eyebrow: "Faza I · Arhitektura i ekonomija sigurnosti",
    summary:
      "Prije odabira softvera ili uređaja treba razumjeti model prijetnji, ekonomiju napada, problem BIP39 zapisa, nastanak entropije i ulogu vlastitog čvora.",
  },
  {
    phase: 2,
    roman: "II",
    title: "Jedan novčanik i dokazani backup",
    eyebrow: "Faza II · Temelj na jednom računalu (Core v32.1)",
    summary:
      "Čisti Debian Linux, provjera potpisa prije pokretanja, rad u vježbenom novčaniku na Signetu, snaga lozinke, GPG enkripcija backupa i stvarna provjera obnove.",
  },
  {
    phase: 3,
    roman: "III",
    title: "Dva računala, Vault/Node, migracija i oporavak",
    eyebrow: "Faza III · Potpuni sustav za dugoročnu štednju",
    summary:
      "Odvajanje online Nodea i offline potpisnika kroz PSBT, namjenski sustavi Vault i Node uz neovisnu provjeru, čista migracija s BIP39 i priručnik oporavka bez tajni.",
  },
  {
    phase: 4,
    roman: "IV",
    title: "Napredne politike potrošnje",
    eyebrow: "Faza IV · Samo kada stvarni rizik to opravdava",
    summary:
      "Razlika između redundantnosti backupa i politike ovlasti, 2-od-3 multisig u Bitcoin Coreu, output descriptori, Taproot i vremenski odgođeni oporavak.",
  },
]

export const selfCustodySeriesManifest: SelfCustodyArticleManifestItem[] = [
  {
    part: 1,
    phase: 1,
    slug: "model-prijetnji-prije-alata",
    title: "Model prijetnji prije alata: kako razmišljati o Bitcoin sigurnosti iz prvih principa",
    difficulty: "Početno",
    summary:
      "Zašto samostalna pohrana počinje popisom stvarnih prijetnji, vidljivog povjerenja i životnog reda — a ne kupnjom uređaja.",
    nextSlug: "hardverski-novcanici-ekonomija-sigurnosti",
  },
  {
    part: 2,
    phase: 1,
    slug: "hardverski-novcanici-ekonomija-sigurnosti",
    title: "Zašto hardverski novčanici nisu kraj priče: ekonomija napada, ciljanost i lanac opskrbe",
    difficulty: "Srednje",
    summary:
      "Matematika honeypota, ciljanost kupaca i dokumentirani incidenti u lancu opskrbe u usporedbi s namjenskim općim računalom.",
    prevSlug: "model-prijetnji-prije-alata",
    nextSlug: "bip39-ili-bitcoin-core-wallet-datoteka",
  },
  {
    part: 3,
    phase: 1,
    slug: "bip39-ili-bitcoin-core-wallet-datoteka",
    title: "Zašto 24 riječi (BIP39) nisu najbolja sigurnosna kopija — i kako Bitcoin Core stvara ključeve",
    difficulty: "Srednje",
    summary:
      "Arheologija novčanika, phishing API, zašto strojevi trebaju čuvati strojne tajne i kako Bitcoin Core v32.1 miješa entropiju.",
    prevSlug: "hardverski-novcanici-ekonomija-sigurnosti",
    nextSlug: "vlastiti-bitcoin-core-node-provjera",
  },
  {
    part: 4,
    phase: 1,
    slug: "vlastiti-bitcoin-core-node-provjera",
    title: "Vlastiti Bitcoin Core node: zašto provjera pripada u sustav skrbništva",
    difficulty: "Srednje",
    summary:
      "Zašto provjera pravila mreže nije hobi, kompromis laganih novčanika te razlika između arhivskog i pruned čvora.",
    prevSlug: "bip39-ili-bitcoin-core-wallet-datoteka",
    nextSlug: "debian-linux-i-verifikacija-bitcoin-core",
  },
  {
    part: 5,
    phase: 2,
    slug: "debian-linux-i-verifikacija-bitcoin-core",
    title: "Obično računalo, čisti Debian Linux i provjera softvera prije prvog klika",
    difficulty: "Početno",
    summary:
      "Zašto svakodnevni laptop ostaje rizičan, zašto Debian Stable na običnom hardveru i kako provjeriti PGP potpise i SHA-256 za Core v32.1.",
    prevSlug: "vlastiti-bitcoin-core-node-provjera",
    nextSlug: "bitcoin-core-novcanik-u-praksi",
  },
  {
    part: 6,
    phase: 2,
    slug: "bitcoin-core-novcanik-u-praksi",
    title: "Bitcoin Core novčanik u praksi: šifriranje, snaga lozinke i kontrola transakcija",
    difficulty: "Srednje",
    summary:
      "Vježbeni novčanik na Signetu, KeePassXC nasumična lozinka, ekonomija probijanja (6 vs. 8 riječi), Coin Control i change izlazi.",
    prevSlug: "debian-linux-i-verifikacija-bitcoin-core",
    nextSlug: "bitcoin-core-backup-gpg-i-oporavak",
  },
  {
    part: 7,
    phase: 2,
    slug: "bitcoin-core-backup-gpg-i-oporavak",
    title: "Sigurnosne kopije koje ne vrište \"Bitcoin\": GPG slojevi, mediji i dokazana obnova",
    difficulty: "Srednje",
    summary:
      "Simetrični AES-256 GPG oko wallet.dat, model tri neovisna dijela, logika visoke redundantnosti i jedini dokaz koji vrijedi: obnova i potpis.",
    prevSlug: "bitcoin-core-novcanik-u-praksi",
    nextSlug: "offline-potpisivanje-node-i-psbt",
  },
  {
    part: 8,
    phase: 3,
    slug: "offline-potpisivanje-node-i-psbt",
    title: "Dva računala, jedna granica povjerenja: online Node, offline potpisnik i PSBT",
    difficulty: "Napredno",
    summary:
      "Uparivanje watch-only kopije, tijek nepotpisane i potpisane PSBT transakcije preko prijenosnog USB-a, provjere i fizička higijena.",
    prevSlug: "bitcoin-core-backup-gpg-i-oporavak",
    nextSlug: "bitcoin-core-vault-i-node-sustavi",
  },
  {
    part: 9,
    phase: 3,
    slug: "bitcoin-core-vault-i-node-sustavi",
    title: "Bitcoin Core Vault i Node: namjenski Debian sustavi i kako ih samostalno provjeriti",
    difficulty: "Napredno",
    summary:
      "Što donose Vault (Live RAM) i Node, kada odabrati njih a kada čisti Debian, te kako ih provjeriti bajt po bajt bez slijepog povjerenja.",
    prevSlug: "offline-potpisivanje-node-i-psbt",
    nextSlug: "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
  },
  {
    part: 10,
    phase: 3,
    slug: "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
    title: "Prijelaz na stvarni Bitcoin i čista migracija s hardverskog novčanika i BIP39 riječi",
    difficulty: "Srednje",
    summary:
      "Obnova praznog novčanika prije uplate, slanje u valovima bez rušenja privatnosti UTXO-a i sigurno umirovljenje starog uređaja.",
    prevSlug: "bitcoin-core-vault-i-node-sustavi",
    nextSlug: "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
  },
  {
    part: 11,
    phase: 3,
    slug: "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
    title: "Oporavak bez izvornih računala, priručnik bez tajni i godišnja vježba",
    difficulty: "Srednje",
    summary:
      "Zamjena oba računala iz nule, sastavljanje obiteljskog priručnika za oporavak bez ijedne tajne i godišnja provjera koja nije puko gledanje datoteke.",
    prevSlug: "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
    nextSlug: "jedan-potpis-ili-multisig-descriptori-i-politike",
  },
  {
    part: 12,
    phase: 4,
    slug: "jedan-potpis-ili-multisig-descriptori-i-politike",
    title: "Jedan potpis ili multisig: politika ovlasti, descriptori i vremenski odgođen oporavak",
    difficulty: "Napredno",
    summary:
      "Multisig kao politika upravljanja a ne prag iznosa, output descriptori, Taproot i timelock putovi samo kada rješavaju stvarnu prijetnju.",
    prevSlug: "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
  },
]

export const selfCustodyReadingTracks: SelfCustodyReadingTrack[] = [
  {
    id: "first-principles",
    badge: "Staza 01",
    title: "Tek krećete i želite razumjeti sustav",
    description:
      "Prvo odvojite kada samostalna pohrana ima smisla, a zatim prođite prvu fazu od modela prijetnji do vlastitog čvora.",
    slugs: [
      "samostalna-pohrana-ili-skrbnik",
      "model-prijetnji-prije-alata",
      "hardverski-novcanici-ekonomija-sigurnosti",
      "bip39-ili-bitcoin-core-wallet-datoteka",
      "vlastiti-bitcoin-core-node-provjera",
    ],
  },
  {
    id: "hardware-migration",
    badge: "Staza 02",
    title: "Već imate hardverski novčanik i BIP39 riječi",
    description:
      "Shvatite ekonomiju ciljanosti, zašto je wallet datoteka drukčiji model od 24 riječi, kako radi GPG omotač i kako čisto migrirati bez uvoza starog seeda.",
    slugs: [
      "hardverski-novcanici-ekonomija-sigurnosti",
      "bip39-ili-bitcoin-core-wallet-datoteka",
      "bitcoin-core-backup-gpg-i-oporavak",
      "prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39",
    ],
  },
  {
    id: "two-computer-system",
    badge: "Staza 03",
    title: "Želite postaviti dva računala i dokazati oporavak",
    description:
      "Od čistog Debiana i vježbe na Signetu preko GPG backupa i PSBT potpisivanja do zamjene oba računala i godišnje vježbe.",
    slugs: [
      "debian-linux-i-verifikacija-bitcoin-core",
      "bitcoin-core-novcanik-u-praksi",
      "bitcoin-core-backup-gpg-i-oporavak",
      "offline-potpisivanje-node-i-psbt",
      "bitcoin-core-vault-i-node-sustavi",
      "oporavak-bez-izvornih-racunala-i-godisnja-vjezba",
    ],
  },
]
