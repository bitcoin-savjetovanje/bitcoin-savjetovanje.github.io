export type BlockLayerId = "prev" | "meta" | "merkle" | "nonce"

export type BlockCallout = {
  id: string
  title: string
  tag: string
  detail: string
  anchor: readonly [number, number, number]
  side: "left" | "right"
  slot: 0 | 1
}

export type BlockLayerSpec = {
  id: BlockLayerId
  label: string
  plaque: string
  code: string
  description: string
  callouts: readonly BlockCallout[]
}

export const BLOCK_LAYERS: readonly BlockLayerSpec[] = [
  {
    id: "prev",
    label: "Prethodni pečat",
    plaque: "PREV HASH",
    code: "prevHash: 00000000000000000001a4f9...",
    description:
      "Kriptografski otisak prethodnog bloka. Zbog njega se cijeli lanac drži zajedno — dirnete li stari blok, ovaj otisak više ne vrijedi.",
    callouts: [
      {
        id: "prev-hash-etch",
        title: "Ugravirani SHA-256 otisak",
        tag: "0000...a4f9",
        detail:
          "Svaki novi blok u zaglavlje upisuje točan 256-bitni sažetak prethodnog bloka i tako ga kriptografski zaključava.",
        anchor: [-0.45, 0.21, -0.35],
        side: "left",
        slot: 0,
      },
      {
        id: "prev-chain-seal",
        title: "Pečat karike lanca",
        tag: "#0000",
        detail:
          "Vodeće nule potvrđuju da je i prethodni blok prošao skupi dokaz rada prije nego što se na njega nadovezao sljedeći.",
        anchor: [0.0, 0.24, 0.0],
        side: "right",
        slot: 0,
      },
      {
        id: "prev-brass-rod",
        title: "Mjedena vodilica lanca",
        tag: "Veza blokova",
        detail:
          "Vodilice drže sve slojeve zaglavlja poravnate po osi lanca — promjena jednog znaka u povijesti lomi sve slojeve iznad.",
        anchor: [0.94, 0.04, 0.94],
        side: "right",
        slot: 1,
      },
      {
        id: "prev-header-plaque",
        title: "Polje zaglavlja",
        tag: "PREV HASH",
        detail:
          "32 bajta unutar 80-bajtnog zaglavlja koja izravno povezuju trenutačni blok s jednim jedinim roditeljem.",
        anchor: [0.0, 0.0, 1.15],
        side: "left",
        slot: 1,
      },
    ],
  },
  {
    id: "meta",
    label: "Vrijeme i težina",
    plaque: "TIME · nBITS",
    code: "time + nBits (cilj težine)",
    description:
      "Vremenska oznaka i trenutačni cilj težine koji mreža automatski podešava svakih 2.016 blokova kako bi ritam ostao oko 10 minuta.",
    callouts: [
      {
        id: "meta-dial",
        title: "Urarski brojčanik težine",
        tag: "2016 blokova",
        detail:
          "Svakih 2.016 blokova mreža uspoređuje stvarno utrošeno vrijeme s ciljana 2 tjedna i podešava prag težine.",
        anchor: [-0.38, 0.23, -0.25],
        side: "left",
        slot: 0,
      },
      {
        id: "meta-gnomon",
        title: "Gnomon / pokazivač epohe",
        tag: "~10 min",
        detail:
          "Bez obzira na to raste li ili pada ukupna snaga rudara, cilj težine održava prosječni ritam od jednog bloka svakih ~10 minuta.",
        anchor: [0.22, 0.34, 0.14],
        side: "right",
        slot: 0,
      },
      {
        id: "meta-ntime",
        title: "Vremenska oznaka",
        tag: "nTime",
        detail:
          "Unix vrijeme zapisano u zaglavlje bloka kojim mreža provjerava kronološki slijed i tempo proizvodnje blokova.",
        anchor: [0.82, 0.16, 0.65],
        side: "right",
        slot: 1,
      },
      {
        id: "meta-nbits",
        title: "Ciljna granica težine",
        tag: "nBits",
        detail:
          "Kompaktno kodirani 4-bajtni prag ispod kojeg konačni SHA-256 otisak zaglavlja mora pasti da bi blok bio valjan.",
        anchor: [0.0, 0.0, 1.13],
        side: "left",
        slot: 1,
      },
    ],
  },
  {
    id: "merkle",
    label: "Stablo transakcija",
    plaque: "MERKLE ROOT",
    code: "merkleRoot: 7d92c4e1...f08a",
    description:
      "Jedan sažeti otisak tisuća transakcija u bloku. Promjena samo jednog satoshija u jednoj transakciji mijenja cijeli korijen stabla.",
    callouts: [
      {
        id: "merkle-root-hub",
        title: "Korijen Merkle stabla",
        tag: "merkleRoot",
        detail:
          "Jedan jedini 32-bajtni otisak na vrhu binarnog stabla koji kriptografski obvezuje sve transakcije uključene u blok.",
        anchor: [0.0, 0.32, 0.0],
        side: "right",
        slot: 0,
      },
      {
        id: "merkle-branches",
        title: "Čvorovi i grane transakcija",
        tag: "SHA-256 parovi",
        detail:
          "Svaki par transakcija sažima se u roditeljski čvor sve dok se tisuće zapisa ne svedu na jedan zajednički korijen.",
        anchor: [-0.58, 0.25, -0.48],
        side: "left",
        slot: 0,
      },
      {
        id: "merkle-channel",
        title: "Kanal upakiranih transakcija",
        tag: "Mempool → Blok",
        detail:
          "Odabrane transakcije iz mempoola s najvišom naknadom po vB složene su u tijelo bloka ispod zaglavlja.",
        anchor: [0.92, 0.0, 0.72],
        side: "right",
        slot: 1,
      },
      {
        id: "merkle-plaque",
        title: "Pločica sažetka",
        tag: "MERKLE ROOT",
        detail:
          "Lagani novčanik pomoću ove vrijednosti i kratkog Merkle dokaza može provjeriti transakciju bez preuzimanja cijelog bloka.",
        anchor: [0.0, 0.0, 1.16],
        side: "left",
        slot: 1,
      },
    ],
  },
  {
    id: "nonce",
    label: "Nonce ključ",
    plaque: "NONCE · PoW",
    code: "nonce: 2.841.903.112",
    description:
      "Broj koji rudari mijenjaju milijarde puta u sekundi dok otisak cijelog zaglavlja ne počne traženim brojem nula.",
    callouts: [
      {
        id: "nonce-gear",
        title: "PoW zupčanik i brojač",
        tag: "nonce",
        detail:
          "4-bajtni brojač koji ASIC čipovi mijenjaju ogromnom brzinom dok traže kombinaciju koja zadovoljava cilj težine.",
        anchor: [-0.46, 0.26, -0.18],
        side: "left",
        slot: 0,
      },
      {
        id: "nonce-bitcoin-seal",
        title: "Konačni pečat bloka",
        tag: "₿ · validan hash",
        detail:
          "Kad pronađeni nonce spusti dvostruki SHA-256 otisak ispod cilja nBits, blok se zaključava i širi mrežom čvorova.",
        anchor: [0.0, 0.34, 0.0],
        side: "right",
        slot: 0,
      },
      {
        id: "nonce-dial-scale",
        title: "Heksadecimalna skala",
        tag: "0–F · cilj nula",
        detail:
          "Skala predstavlja heksadecimalni prostor mogućih izlaza u kojem je dopušteno samo usko područje s potrebnim nulama.",
        anchor: [0.64, 0.24, 0.48],
        side: "right",
        slot: 1,
      },
      {
        id: "nonce-plaque",
        title: "Dokaz rada",
        tag: "NONCE · PoW",
        detail:
          "Pronalaženje traje skupo u energiji i vremenu, ali svaki puni čvor na svijetu valjanost provjeri u djeliću milisekunde.",
        anchor: [0.0, 0.0, 1.12],
        side: "left",
        slot: 1,
      },
    ],
  },
] as const
