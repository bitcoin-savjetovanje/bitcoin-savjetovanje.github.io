import { useMemo } from "react"

import {
  MuseumStage3D,
  type MuseumPartSpec,
  type MuseumSceneController,
  type MuseumStatusBadge,
} from "../MuseumStage3D"
import {
  buildExhibitionDais,
  createBasaltSlateTextures,
  createBrassPlaqueTexture,
  createTravertineTextures,
  createWoodOakTextures,
} from "../museumMaterials"

export type MempoolVisualState = {
  userFeeRateSatVb: number
  userVbytes: number
  userBlockNumber: number
  minRateForBlock1: number
  block1FillRatio: number
  block2FillRatio: number
  txAmountBtc: string
  block1Count: number
  block2Count: number
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "ferry1",
    label: "Trajekt Blok #1",
    badge: "4 MWU · sljedeći blok",
    description:
      "Drveno-mjedeni jadranski trajekt predstavlja ograničeni prostor sljedećeg bloka (~10 minuta). Primaju se isključivo karte s najvišom cijenom po bajtu (sat/vB).",
    isolatePos: [0, 0.05, 0],
    isolateScale: 1.25,
    inlineIsolateScale: 1.06,
    callouts: [
      {
        id: "f1-cabin",
        title: "Kapetanija bloka",
        tag: "Rudarski odabir",
        detail:
          "Rudari uvijek maksimalno popunjavaju palubu transakcijama koje daju najveću naknadu po jedinici težine.",
        anchor: [-0.45, 0.42, 0],
        side: "left",
        slot: 0,
      },
      {
        id: "f1-cargo",
        title: "Ukrcane transakcije",
        tag: "Najviši sat/vB",
        detail:
          "Zeleni sanduci predstavljaju konkurentske transakcije koje su ponudile dovoljnu naknadu za ukrcaj.",
        anchor: [0.24, 0.2, -0.15],
        side: "right",
        slot: 0,
      },
      {
        id: "f1-plaque",
        title: "Ograničena paluba",
        tag: "BLOK #1",
        detail:
          "Kada se paluba od 4 milijuna jedinica težine ispuni, preostali čekaju idući polazak.",
        anchor: [0, -0.08, 0.46],
        side: "left",
        slot: 1,
      },
      {
        id: "f1-hull",
        title: "Ritmično isplovljavanje",
        tag: "Svakih ~10 min",
        detail:
          "Čim se pronađe valjani nonce, ovaj blok se zaključava u lanac, a čekaonica oslobađa mjesto.",
        anchor: [0.55, 0.04, 0.2],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "userTx",
    label: "Vaša transakcija",
    badge: "Bakreni teret · sat/vB",
    description:
      "Vaš osvijetljeni bakreni sanduk fizički mijenja položaj čim pomaknete klizač naknade: s niske ponude na rivi uskače izravno na palubu Bloka #1.",
    isolatePos: [0, 0.14, 0],
    isolateScale: 1.48,
    inlineIsolateScale: 1.24,
    callouts: [
      {
        id: "utx-beacon",
        title: "Visina ponude (sat/vB)",
        tag: "Cijena po vB",
        detail:
          "Mjedeni stup na vrhu raste kako podižete naknadu po virtualnom bajtu — iznos u BTC-u ne mijenja veličinu sanduka.",
        anchor: [0, 0.38, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "utx-size",
        title: "Prostor na palubi (vB)",
        tag: "Fizičke dimenzije",
        detail:
          "Težina u virtualnim bajtovima ovisi o broju ulaza i izlaza (UTXO), a nikako o eurima ili BTC-u unutra.",
        anchor: [-0.22, 0.16, -0.14],
        side: "left",
        slot: 0,
      },
      {
        id: "utx-plaque",
        title: "Položaj na redu čekanja",
        tag: "VAŠA TX",
        detail:
          "Zeleni vrh označava siguran ukrcaj u Blok #1; jantarni znači da čekate u Bloku #2 ili na rivi.",
        anchor: [0, -0.02, 0.28],
        side: "left",
        slot: 1,
      },
      {
        id: "utx-rbf",
        title: "Naknadno ubrzanje (RBF)",
        tag: "Zamjena naknade",
        detail:
          "Ako transakcija zapne na rivi, možete je zamijeniti novom verzijom s višom naknadom po vB.",
        anchor: [0.22, 0.1, 0.15],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "queue",
    label: "Blok #2 i čekaonica",
    badge: "Sljedeći u redu",
    description:
      "Bazaltna teglenica za Blok #2 i sanduci u čekaonici primaju transakcije s nižom naknadom dok se mrežni promet ne smiri.",
    isolatePos: [0, 0.08, 0],
    isolateScale: 1.28,
    inlineIsolateScale: 1.08,
    callouts: [
      {
        id: "q-barge",
        title: "Drugi blok na čekanju",
        tag: "Blok #2",
        detail:
          "Ako ne žurite, niža naknada često uđe već u drugom ili trećem bloku uz znatnu uštedu.",
        anchor: [-0.25, 0.22, -0.12],
        side: "left",
        slot: 0,
      },
      {
        id: "q-crates",
        title: "Ostatak mempoola",
        tag: "Lokalna memorija",
        detail:
          "Svaki puni čvor drži vlastitu kopiju nepotvrđenih transakcija u RAM memoriji (Memory Pool).",
        anchor: [0.35, 0.2, -0.1],
        side: "right",
        slot: 0,
      },
      {
        id: "q-plaque",
        title: "Redoslijed po naknadi",
        tag: "ČEKAONICA",
        detail:
          "Transakcije ispod praga naknade mogu čekati satima ili danima tijekom velikih tržišnih valova.",
        anchor: [0, -0.06, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "q-fee",
        title: "Ravnopravno tržište",
        tag: "Bez privilegija",
        detail:
          "Sustav ne gleda tko šalje ni koliko bogatstva šalje — vrijedi samo javna ponuda sat/vB.",
        anchor: [0.38, 0.04, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "pier",
    label: "Kamena riva luke",
    badge: "Tržište prostora",
    description:
      "Travertinska obala luke i jadransko more drže poredak svih brodova i tereta — jasno pokazujući razliku između reda za ukrcaj i polaska.",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.18,
    inlineIsolateScale: 1.0,
    callouts: [
      {
        id: "pier-bollard",
        title: "Mjedene bitve veza",
        tag: "Pravila pristupa",
        detail:
          "Samo transakcije s valjanim UTXO ulazima i potpisom uopće smiju stati na rivu mempoola.",
        anchor: [-0.68, 0.16, 0.05],
        side: "left",
        slot: 0,
      },
      {
        id: "pier-water",
        title: "Vrijednost u BTC-u ≠ težina",
        tag: "0,01 vs 50 BTC",
        detail:
          "Isprobajte promijeniti iznos s 0,01 BTC na 50 BTC u laboratoriju — veličina karte za ukrcaj ostaje ista!",
        anchor: [0.25, 0.04, -0.25],
        side: "right",
        slot: 0,
      },
      {
        id: "pier-plaque",
        title: "Jadranska luka",
        tag: "RIVA · PROSTOR",
        detail:
          "Prostor u bloku je ograničen prirodan resurs Bitcoina koji osigurava da svatko može vrtjeti puni čvor.",
        anchor: [0, -0.08, 0.34],
        side: "left",
        slot: 1,
      },
      {
        id: "pier-crates",
        title: "Čekanje na obali",
        tag: "Blok #3+",
        detail:
          "Najjeftinije transakcije čekaju na rivi dok se jače ponude ne očiste.",
        anchor: [0.72, 0.12, 0.12],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function MempoolExhibit3D({
  visualState,
}: {
  visualState: MempoolVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/05-mempool-trajekt.webp",
      alt: "Mirna jadranska kamena luka s manjim drveno-bijelim trajektom ograničene palube i uredno složenim sanducima na rivi",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    if (visualState.userBlockNumber === 1) {
      return {
        label: `${visualState.userFeeRateSatVb} sat/vB · Ukrcano u Blok #1 ✓`,
        tone: "valid",
      }
    }
    return {
      label: `${visualState.userFeeRateSatVb} sat/vB · Čeka Blok #${visualState.userBlockNumber} (prag #1: ${visualState.minRateForBlock1} sat/vB)`,
      tone: "copper",
    }
  }, [
    visualState.minRateForBlock1,
    visualState.userBlockNumber,
    visualState.userFeeRateSatVb,
  ])

  return (
    <MuseumStage3D<MempoolVisualState>
      eyebrow="3D Eksponat 05 · Čekaonica (Mempool) i naknade"
      parts={PARTS}
      defaultSelectedPartId="userTx"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [0.35, 3.0, 5.75], target: [0, -0.2, 0.08] }}
      isolatedCamera={{ pos: [2.35, 2.0, 3.25], target: [0, 0.1, 0], inlineScale: 1.18 }}
      buildScene={(ctx): MuseumSceneController<MempoolVisualState> => {
        const {
          THREE,
          RoundedBoxGeometry,
          group,
          trackGeo,
          trackMat,
          trackTex,
          trackBundle,
          registerPart,
        } = ctx

        buildExhibitionDais(THREE, RoundedBoxGeometry, ctx, group, -0.98, 3.2)

        const travertine = createTravertineTextures(THREE, 5101)
        const basalt = createBasaltSlateTextures(THREE, 5102)
        const oak = createWoodOakTextures(THREE, 5103)
        trackBundle(travertine)
        trackBundle(basalt)
        trackBundle(oak)

        const makeTravMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              map: travertine.map,
              bumpMap: travertine.bumpMap,
              bumpScale: 0.03,
              roughnessMap: travertine.roughnessMap,
              roughness: 0.78,
              metalness: 0.04,
            }),
            scope
          )
        const makeBasaltMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0x1a2836,
              bumpMap: basalt.bumpMap,
              bumpScale: 0.02,
              roughness: 0.72,
              metalness: 0.16,
            }),
            scope
          )
        const makeWoodMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              map: oak.map,
              bumpMap: oak.bumpMap,
              bumpScale: 0.025,
              roughness: 0.74,
              metalness: 0.04,
            }),
            scope
          )
        const makeBrassMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xd0a14c,
              metalness: 0.9,
              roughness: 0.24,
              clearcoat: 0.25,
            }),
            scope
          )

        // Subtle calm Adriatic water lagoon plane across back of dais
        const waterMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0x2c6473,
            roughness: 0.16,
            metalness: 0.1,
            clearcoat: 0.75,
            transparent: true,
            opacity: 0.78,
          }),
          "context"
        )
        const waterMesh = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(2.68, 2.68, 0.03, 48, 1, false, -Math.PI * 0.55, Math.PI * 1.1)),
          waterMat
        )
        waterMesh.position.set(0, -0.84, -0.22)
        waterMesh.rotation.y = Math.PI
        waterMesh.receiveShadow = true
        group.add(waterMesh)

        // 1. FERRY #1 (Back-Left in harbor water)
        const f1Group = new THREE.Group()
        const f1Wood = makeWoodMat("ferry1")
        const f1Trav = makeTravMat("ferry1")
        const f1Brass = makeBrassMat("ferry1")
        const f1CargoMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x287856,
            roughness: 0.55,
            metalness: 0.18,
          }),
          "ferry1"
        )

        const f1Hull = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.56, 0.22, 0.88, 4, 0.045)),
          f1Wood
        )
        f1Hull.castShadow = true
        f1Hull.receiveShadow = true
        f1Group.add(f1Hull)

        const f1Deck = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.42, 0.05, 0.74, 2, 0.015)),
          f1Trav
        )
        f1Deck.position.y = 0.125
        f1Deck.receiveShadow = true
        f1Group.add(f1Deck)

        const f1Cabin = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.36, 0.34, 0.56, 3, 0.025)),
          f1Trav
        )
        f1Cabin.position.set(-0.46, 0.3, 0)
        f1Cabin.castShadow = true
        f1Group.add(f1Cabin)

        const cabinRoof = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.4, 0.05, 0.6, 2, 0.01)),
          f1Brass
        )
        cabinRoof.position.set(-0.46, 0.48, 0)
        f1Group.add(cabinRoof)

        const crateGeo = trackGeo(new RoundedBoxGeometry(0.18, 0.15, 0.18, 2, 0.015))
        for (const [cx, cz] of [
          [-0.08, -0.18],
          [-0.08, 0.16],
          [0.2, -0.18],
          [0.2, 0.16],
          [0.46, -0.18],
        ] as const) {
          const crate = new THREE.Mesh(crateGeo, f1CargoMat)
          crate.position.set(cx, 0.22, cz)
          crate.castShadow = true
          f1Group.add(crate)
        }

        const f1PlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "BLOK #1"))
        const f1PlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: f1PlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "ferry1"
        )
        const f1Plaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.62, 0.13)),
          f1PlaqueMat
        )
        f1Plaque.position.set(0, -0.02, 0.445)
        f1Group.add(f1Plaque)

        group.add(f1Group)
        registerPart({
          id: "ferry1",
          group: f1Group,
          restPosition: [-0.96, -0.7, -0.45],
          awayOffset: [-1.1, 0, -0.6],
          accentMaterials: [f1Brass],
        })

        // 2. USER HERO TRANSACTION CRATE (Glides across Ferry #1 / Block #2 / Pier)
        const userGroup = new THREE.Group()
        const userCopperMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd07d34,
            metalness: 0.85,
            roughness: 0.24,
            clearcoat: 0.3,
          }),
          "userTx"
        )
        const userBrass = makeBrassMat("userTx")
        const userCrate = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.36, 0.26, 0.36, 3, 0.03)),
          userCopperMat
        )
        userCrate.castShadow = true
        userCrate.receiveShadow = true
        userGroup.add(userCrate)

        const beaconMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x287856,
            emissive: 0x1b5c3f,
            emissiveIntensity: 0.9,
            roughness: 0.24,
          }),
          "userTx"
        )
        const userPillar = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.06, 0.07, 0.22, 20)),
          userBrass
        )
        userPillar.position.y = 0.22
        userGroup.add(userPillar)

        const userOrb = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(0.065, 16, 12)),
          beaconMat
        )
        userOrb.position.y = 0.36
        userGroup.add(userOrb)

        const userPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "VAŠA TX"))
        const userPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: userPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "userTx"
        )
        const userPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.32, 0.09)),
          userPlaqueMat
        )
        userPlaque.position.set(0, 0, 0.184)
        userGroup.add(userPlaque)

        group.add(userGroup)
        registerPart({
          id: "userTx",
          group: userGroup,
          restPosition: [-0.52, -0.4, -0.3],
          awayOffset: [0, 0.9, 0],
          accentMaterials: [userCopperMat, userBrass],
        })

        // 3. BLOCK #2 BARGE + WAITING QUEUE (Right-Back)
        const qGroup = new THREE.Group()
        const qBasalt = makeBasaltMat("queue")
        const qBrass = makeBrassMat("queue")
        const qCrateMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x6f757c,
            roughness: 0.65,
            metalness: 0.2,
          }),
          "queue"
        )

        const qBarge = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.36, 0.2, 0.84, 4, 0.04)),
          qBasalt
        )
        qBarge.castShadow = true
        qBarge.receiveShadow = true
        qGroup.add(qBarge)

        for (const [qx, qz] of [
          [-0.4, -0.15],
          [-0.1, 0.16],
          [0.24, -0.14],
          [0.44, 0.14],
        ] as const) {
          const qc = new THREE.Mesh(crateGeo, qCrateMat)
          qc.position.set(qx, 0.18, qz)
          qc.castShadow = true
          qGroup.add(qc)
        }

        const qPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "ČEKAONICA"))
        const qPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: qPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "queue"
        )
        const qPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.62, 0.13)),
          qPlaqueMat
        )
        qPlaque.position.set(0, -0.02, 0.424)
        qGroup.add(qPlaque)

        group.add(qGroup)
        registerPart({
          id: "queue",
          group: qGroup,
          restPosition: [1.14, -0.72, -0.4],
          awayOffset: [1.1, 0, -0.5],
          accentMaterials: [qBrass],
        })

        // 4. TRAVERTINE HARBOR PIER + BOLLARDS (Front)
        const pierGroup = new THREE.Group()
        const pTrav = makeTravMat("pier")
        const pBrass = makeBrassMat("pier")
        const pCrateMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x8a8275,
            roughness: 0.72,
          }),
          "pier"
        )

        const pierDeck = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.6, 0.22, 0.68, 4, 0.035)),
          pTrav
        )
        pierDeck.castShadow = true
        pierDeck.receiveShadow = true
        pierGroup.add(pierDeck)

        const bollardGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.07, 0.14, 16))
        for (const bx of [-0.95, 0.0, 0.95]) {
          const bollard = new THREE.Mesh(bollardGeo, pBrass)
          bollard.position.set(bx, 0.16, -0.22)
          bollard.castShadow = true
          pierGroup.add(bollard)
        }

        for (const wx of [0.58, 0.88]) {
          const wc = new THREE.Mesh(crateGeo, pCrateMat)
          wc.position.set(wx, 0.18, 0.08)
          wc.castShadow = true
          pierGroup.add(wc)
        }

        const pPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "RIVA · PROSTOR"))
        const pPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: pPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "pier"
        )
        const pPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.7, 0.13)),
          pPlaqueMat
        )
        pPlaque.position.set(0, -0.02, 0.344)
        pierGroup.add(pPlaque)

        group.add(pierGroup)
        registerPart({
          id: "pier",
          group: pierGroup,
          restPosition: [0.05, -0.76, 0.92],
          awayOffset: [0, -0.6, 0.9],
          accentMaterials: [pBrass],
        })

        return {
          update: (_dt, t, state, isolatedId) => {
            // Gentle harbor bobbing on Ferry #1 and Block #2 barge when in overview
            if (!isolatedId) {
              f1Group.position.y = -0.7 + Math.sin(t * 1.3) * 0.025
              qGroup.position.y = -0.72 + Math.cos(t * 1.1) * 0.022
            }

            // User TX crate height reflects fee rate; position glides to assigned Block #1 / #2 / Pier!
            const feeHeight = 0.12 + Math.min(0.45, state.userFeeRateSatVb * 0.013)
            userPillar.scale.y += ((feeHeight / 0.22) - userPillar.scale.y) * 0.14
            userPillar.position.y = 0.13 + feeHeight * 0.5
            userOrb.position.y = 0.16 + feeHeight

            const inBlock1 = state.userBlockNumber === 1
            beaconMat.color.setHex(inBlock1 ? 0x287856 : 0xd07d34)
            beaconMat.emissive.setHex(inBlock1 ? 0x1b5c3f : 0x70390a)

            if (!isolatedId) {
              let ux = -0.5
              let uy = -0.4
              let uz = -0.28
              if (state.userBlockNumber === 1) {
                ux = -0.52
                uy = -0.44 + Math.sin(t * 1.3) * 0.025
                uz = -0.28
              } else if (state.userBlockNumber === 2) {
                ux = 1.08
                uy = -0.48 + Math.cos(t * 1.1) * 0.022
                uz = -0.26
              } else {
                ux = -0.5
                uy = -0.5
                uz = 0.9
              }
              userGroup.position.x += (ux - userGroup.position.x) * 0.1
              userGroup.position.y += (uy - userGroup.position.y) * 0.1
              userGroup.position.z += (uz - userGroup.position.z) * 0.1
            }
          },
        }
      }}
    />
  )
}
