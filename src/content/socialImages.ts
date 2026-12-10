import { SITE_URL } from "./site"

export type SocialImageMeta = {
  ogImage: string
  ogImageWidth: number
  ogImageHeight: number
}

type SocialImageAsset = {
  path: string
  width: number
  height: number
}

function socialImage({
  path,
  width,
  height,
}: SocialImageAsset): SocialImageMeta {
  return {
    ogImage: `${SITE_URL}${path}`,
    ogImageWidth: width,
    ogImageHeight: height,
  }
}

export const socialImages = {
  default: socialImage({
    path: "/images/home-hero-20260521.jpg",
    width: 1536,
    height: 1024,
  }),
  home: socialImage({
    path: "/images/bitcoin-savjetovanje-system-og-20260723.webp",
    width: 1200,
    height: 630,
  }),
  pavaoPahljina: socialImage({
    path: "/images/social/pavao-pahljina-og-2026.jpg",
    width: 1200,
    height: 630,
  }),
  guidesIndex: socialImage({
    path: "/images/social/vodici-og-20260623.jpg",
    width: 1200,
    height: 630,
  }),
  budget: socialImage({
    path: "/images/proracun-hero-20260521.jpg",
    width: 1672,
    height: 941,
  }),
  debt: socialImage({
    path: "/images/dug-hero-20260521.jpg",
    width: 1672,
    height: 941,
  }),
  giving: socialImage({
    path: "/images/davanje-hero-20260521.jpg",
    width: 1672,
    height: 941,
  }),
  bitcoinMoney: socialImage({
    path: "/images/bitcoin-primary-money-flow-og-20260724.webp",
    width: 1200,
    height: 630,
  }),
  netWorth: socialImage({
    path: "/images/neto-imovina-hero-20260521.jpg",
    width: 1672,
    height: 941,
  }),
  timeVolatility: socialImage({
    path: "/images/vrijeme-volatilnost-hero-20260521.jpg",
    width: 1672,
    height: 941,
  }),
  longTermTrendGuide: socialImage({
    path: "/images/dugorocni-trend-vodic-hero-v1.webp",
    width: 1536,
    height: 1024,
  }),
  howBitcoinWorks: socialImage({
    path: "/images/how-bitcoin-works/07-lanac-suhozid.webp",
    width: 1200,
    height: 800,
  }),
  custodySecurity: socialImage({
    path: "/images/custody/bitcoin-skrbnistvo-oporavak-og-20260724.webp",
    width: 1200,
    height: 630,
  }),
  bitcoinAdvice: socialImage({
    path: "/images/bitcoin-savjetovanje-hero-20260601.jpg",
    width: 1672,
    height: 941,
  }),
  missedBitcoin: socialImage({
    path: "/images/niste-zakasnili-u-bitcoin-cover-20260625.jpg",
    width: 1774,
    height: 887,
  }),
  businessBitcoin: socialImage({
    path: "/images/guide-sections/bitcoin-etfovi-riznice-tri-odluke-20260701.webp",
    width: 1200,
    height: 675,
  }),
  conversation: socialImage({
    path: "/images/razgovor-hero-20260601.jpg",
    width: 1672,
    height: 941,
  }),
  bitcoinConsultation: socialImage({
    path: "/images/consultation/bitcoin-konzultacija-og-20260723.webp",
    width: 1200,
    height: 630,
  }),
  personalBitcoinStandard: socialImage({
    path: "/images/program/personal-standard-og-20260723.webp",
    width: 1200,
    height: 630,
  }),
  samplePersonalBitcoinStandard: socialImage({
    path: "/images/sample-standard/ogledni-standard-og.webp",
    width: 1200,
    height: 630,
  }),
  bitcoinStandardCheck: socialImage({
    path: "/images/provjera-bitcoin-standarda-og-20260722.webp",
    width: 1200,
    height: 630,
  }),
  security: socialImage({
    path: "/images/security/bitcoin-sigurnost-ravnoteza-og-20260724.webp",
    width: 1200,
    height: 630,
  }),
  privacy: socialImage({
    path: "/images/povjerljivost-hero-20260601.jpg",
    width: 1672,
    height: 941,
  }),
  audiences: {
    osobno: socialImage({
      path: "/images/audiences/osobno-hero.jpg",
      width: 1672,
      height: 941,
    }),
    obitelj: socialImage({
      path: "/images/audiences/obitelj-og-20260724.webp",
      width: 1200,
      height: 630,
    }),
    poduzetnici: socialImage({
      path: "/images/audiences/poduzetnici-slojevi-hero-20260724.jpg",
      width: 1672,
      height: 941,
    }),
  },
} as const

const guideCoverDimensionsByPath: Record<
  string,
  { width: number; height: number }
> = {
  "/images/proracun-hero.jpg": { width: 1672, height: 941 },
  "/images/dug-hero.jpg": { width: 1672, height: 941 },
  "/images/davanje-hero.jpg": { width: 1672, height: 941 },
  "/images/hero-bitcoin-savjetovanje-realistic.jpg": {
    width: 1536,
    height: 1024,
  },
  "/images/neto-imovina-hero.jpg": { width: 1672, height: 941 },
  "/images/vrijeme-volatilnost-hero.jpg": { width: 1672, height: 941 },
  "/images/skrbnistvo-sigurnost-hero.jpg": { width: 1672, height: 941 },
  "/images/guide-svaki-euro-ima-namjenu-cover.jpg": {
    width: 1536,
    height: 1024,
  },
  "/images/stvarni-visak-cover-20260625.jpg": { width: 1774, height: 887 },
  "/images/stvarni-visak-cover-20260625.png": { width: 1774, height: 887 },
  "/images/dca-nije-dovoljan-cover-20260625.jpg": { width: 1774, height: 887 },
  "/images/dca-nije-dovoljan-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/dug-je-buduci-novac-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/dug-je-buduci-novac-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/dug-ili-bitcoin-cover-20260625.jpg": { width: 1774, height: 887 },
  "/images/ne-zaduzujte-se-za-bitcoin-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/ne-zaduzujte-se-za-bitcoin-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/prihod-nije-slobodan-novac-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/prihod-nije-slobodan-novac-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/starost-novca-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/starost-novca-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/bitcoin-etfovi-i-riznicke-kompanije-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/bitcoin-etfovi-i-riznicke-kompanije-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/od-duga-prema-vlasnistvu-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/od-duga-prema-vlasnistvu-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/davanje-u-proracunu-nulte-osnove-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/davanje-bez-duga-cover-20260625.jpg": { width: 1774, height: 887 },
  "/images/novac-dolazi-od-ljudi-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/niste-zakasnili-u-bitcoin-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/bitcoin-nije-kripto-portfelj-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/bitcoin-kao-novac-cover-20260625.jpg": { width: 1774, height: 887 },
  "/images/pozitivni-neto-priljev-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/digitalni-kredit-nije-bitcoin-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/digitalni-kredit-bitcoin-saylor-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/prihvacanje-bitcoina-u-poslovanju-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/uskladivanje-kupovne-moci-bitcoina-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/cijena-kao-mjera-vremena-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/saylor-bitcoin-ciklus-ponuda-potraznja-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/novac-kapital-potrosnja-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/bitcoin-u-neto-imovini-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/pravilo-trecina-cover-20260625.jpg": { width: 1774, height: 887 },
  "/images/bitcoin-kao-stopa-prepreke-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/sigurnost-ne-smije-ovisiti-samo-o-vama-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/samostalna-pohrana-ili-skrbnik-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/obiteljski-pristup-bitcoinu-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/poslovni-bitcoin-nije-privatni-bitcoin-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/zaba-bitcoin-etf-certifikat-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/zaba-bitcoin-etf-certifikat-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/kada-bitcoin-postane-distrakcija-cover-20260625.jpg": {
    width: 1774,
    height: 887,
  },
  "/images/kada-bitcoin-postane-distrakcija-cover-20260625.png": {
    width: 1774,
    height: 887,
  },
  "/images/bitcoin-core-standard-cover-20261208.jpg": {
    width: 1600,
    height: 800,
  },
  "/images/ne-cekajte-savrseno-dno-bitcoina-cover-20261208.jpg": {
    width: 1600,
    height: 800,
  },
  "/images/guide-kriptografija/01-naslovna-trezor.jpg": {
    width: 1376,
    height: 768,
  },
  "/images/stvarni-visak-hero.png": { width: 1774, height: 887 },
  "/images/dca-nije-dovoljan-hero.png": { width: 1774, height: 887 },
  "/images/dug-je-buduci-novac-hero.png": { width: 1774, height: 887 },
  "/images/dug-ili-bitcoin-hero.png": { width: 1774, height: 887 },
  "/images/ne-zaduzujte-se-za-bitcoin-hero.png": {
    width: 1774,
    height: 887,
  },
  "/images/prihod-nije-slobodan-novac-hero-20260603.jpg": {
    width: 1672,
    height: 941,
  },
  "/images/starost-novca-hero-20260603.jpg": {
    width: 1672,
    height: 941,
  },
  "/images/bitcoin-etfovi-riznicke-kompanije-hero-20260603.jpg": {
    width: 1672,
    height: 941,
  },
  "/images/bitcoin-bilanca-pojacana-izlozenost-hero-20260603.jpg": {
    width: 1672,
    height: 941,
  },
  "/images/od-duga-prema-vlasnistvu-hero-20260603.jpg": {
    width: 1672,
    height: 941,
  },
  "/images/guide-bip110/01-naslovna-slika-mediteranski.webp": {
    width: 1672,
    height: 941,
  },
  "/images/vrijeme-volatilnost-hero-20260521.jpg": {
    width: 1672,
    height: 941,
  },
  "/images/self-custody/model-prijetnji-prije-alata-cover.jpg": {
    width: 1600,
    height: 800,
  },
  "/images/self-custody/hardverski-novcanici-ekonomija-sigurnosti-cover.jpg": {
    width: 1600,
    height: 800,
  },
  "/images/self-custody/bip39-ili-bitcoin-core-wallet-datoteka-cover.jpg": {
    width: 1600,
    height: 800,
  },
  "/images/self-custody/vlastiti-bitcoin-core-node-provjera-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/debian-linux-i-verifikacija-bitcoin-core-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/bitcoin-core-novcanik-u-praksi-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/bitcoin-core-backup-gpg-i-oporavak-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/offline-potpisivanje-node-i-psbt-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/bitcoin-core-vault-i-node-sustavi-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/prijelaz-na-stvarni-bitcoin-i-migracija-s-bip39-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/oporavak-bez-izvornih-racunala-i-godisnja-vjezba-cover.jpg": { width: 1264, height: 848 },
  "/images/self-custody/jedan-potpis-ili-multisig-descriptori-i-politike-cover.jpg": {
    width: 1600,
    height: 800,
  },
}

export function guideCoverSocialImage(path: string): SocialImageMeta {
  const dimensions =
    guideCoverDimensionsByPath[path] ??
    (/^\/images\/[^/]+-cover-20260625\.(jpg|png)$/i.test(path)
      ? { width: 1774, height: 887 }
      : { width: 1200, height: 630 })

  return socialImage({
    path,
    width: dimensions.width,
    height: dimensions.height,
  })
}
