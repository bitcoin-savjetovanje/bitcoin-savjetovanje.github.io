import { slugifyHeading } from "@/utils/readingTime"
import type { Guide } from "./guides"

export const BIP110_GUIDE_SLUG =
  "zasto-ne-podrzavam-bip-110-prostor-u-bloku-i-buducnost-bitcoina-kao-novca"

const bip110TocHeadings = [
  "Što je BIP-110?",
  "Zašto je BIP-110 uopće nastao?",
  "Najjača moguća verzija argumenta za BIP-110",
  "Gdje se slažem sa zagovornicima BIP-110",
  "Bitcoin se ne može skalirati tako da svako plaćanje ide na osnovni sloj",
  "Lekcija 2017. nije da se osnovni sloj ne smije koristiti, nego da se ne smije beskonačno povećavati",
  "Hal Finney i Bitcoin kao novac visoke snage",
  "Spektar mogućih slojeva Bitcoinova monetarnog sustava",
  "Zašto prostor za podatke može Bitcoin učiniti boljim novcem",
  "Bitcoin trezorske kompanije kao drugi oblik monetarnog širenja",
  "Bitcoinova kupovna moć, rudari i energetski razvoj",
  "Kako bi mogao izgledati puni Bitcoin standard nakon 2140.",
  "Osnovni konsenzus ostaje jednostavan i tvrd",
  "Iznad njega postojat će različiti sustavi",
  "Umjetna inteligencija i roboti vjerojatno će koristiti Bitcoin u naše ime",
  "Zašto takav sustav može biti kulturno i civilizacijski dobar",
  "Zašto ne podržavam BIP-110",
  "Tko na kraju određuje pravila?",
  "Kako razmišljati o ovakvim raspravama",
  "Zaključak",
  "Napomena za čitatelja",
] as const

export const bip110Guide: Guide = {
  slug: BIP110_GUIDE_SLUG,
  title:
    "Zašto ne podržavam BIP-110: prostor u bloku i budućnost Bitcoina kao novca",
  eyebrow: "Napredni vodič · Protokol",
  seoTitle:
    "Zašto ne podržavam BIP-110: prostor u bloku i budućnost Bitcoina kao novca",
  ogTitle:
    "Zašto ne podržavam BIP-110: prostor u bloku i budućnost Bitcoina kao novca",
  ogDescription:
    "Bitcoin prije svega jest novac, ali upravo zato mislim da je dobro da njegov ograničeni prostor u blokovima mogu koristiti i protokoli koji omogućuju sigurnije, decentraliziranije i raznovrsnije korištenje tog novca.",
  metaDescription:
    "Bitcoin prije svega jest novac, ali upravo zato mislim da je dobro da njegov ograničeni prostor u blokovima mogu koristiti i protokoli koji omogućuju sigurnije, decentraliziranije i raznovrsnije korištenje tog novca.",
  excerpt:
    "Moj odgovor je da Bitcoin prije svega jest novac, ali upravo zato mislim da je dobro da njegov ograničeni prostor u blokovima mogu koristiti i protokoli koji omogućuju sigurnije, decentraliziranije i raznovrsnije korištenje tog novca.",
  category: "Bitcoin kao novac",
  difficulty: "Napredno",
  freshness: "često se mijenja",
  editorialReview: { status: "review-needed" },
  theme: "bitcoin",
  cover: {
    src: "/images/guide-bip110/01-naslovna-slika-mediteranski.webp",
    webpSrc: "/images/guide-bip110/01-naslovna-slika-mediteranski.webp",
    alt: "Kameni Bitcoinov temelj u precizno ograničenom okviru iz kojeg se otvaraju putovi prema Lightningu, samoskrbništvu i drugim monetarnim slojevima",
    position: "50% 50%",
    caption:
      "Ograničeni Bitcoinov temelj ostaje čvrst, dok se iznad njega otvaraju različiti putevi za plaćanja, samoskrbništvo i nove monetarne slojeve.",
  },
  order: 999,
  readingMinutes: 25,
  publishedAt: "2026-07-23",
  updatedAt: "2026-07-24",
  practicalQuestion: "",
  relatedSlugs: [
    "bitcoin-kao-novac",
    "vlastiti-bitcoin-core-node-provjera",
    "nadogradnja-bitcoin-kriptografije",
  ],
  tocExtraLinks: bip110TocHeadings.map((heading) => ({
    heading,
    id: slugifyHeading(heading),
  })),
  sections: [],
  finalCta:
    "Za objašnjenje ove teme, procjenu vlastitog Bitcoin standarda ili postavljanje sigurnog dugoročnog okvira uvijek mi se možete javiti kroz Bitcoin savjetovanje.",
}
