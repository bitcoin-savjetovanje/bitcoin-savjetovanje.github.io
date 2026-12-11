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
  createSealMedallionTexture,
  createTimeDialTextures,
  createTravertineTextures,
} from "../museumMaterials"

export type DifficultyHalvingVisualState = {
  hashrateFactor: number
  preRetargetBlockMinutes: number
  postRetargetBlockMinutes: number
  adjustmentPercent: number
  selectedEpoch: number
  subsidyBtc: number
  percentOfCap: number
  approxYear: number
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "thermostat",
    label: "Termostat težine",
    badge: "Svakih 2.016 blokova",
    description:
      "Mjedeni regulator i njihalo reagiraju na šok računalne snage: kad rudari ubrzaju, korekcija podiže težinu da vrati ritam od 10 minuta.",
    isolatePos: [0, 0.04, 0],
    isolateScale: 1.16,
    inlineIsolateScale: 0.98,
    callouts: [
      {
        id: "th-dial",
        title: "Horološki sat težine",
        tag: "Cilj: 10 min / blok",
        detail:
          "Svakih 2.016 blokova (~14 dana) protokol uspoređuje stvarno vrijeme sa željenih 20.160 minuta.",
        anchor: [0, 0.56, 0.08],
        side: "right",
        slot: 0,
      },
      {
        id: "th-collar",
        title: "Klizni uteg korekcije",
        tag: "−75 % do +300 %",
        detail:
          "Pritisnite +100 % ili +200 % u laboratoriju i gledajte kako se mjedeni uteg automatski diže.",
        anchor: [-0.48, 0.14, 0.04],
        side: "left",
        slot: 0,
      },
      {
        id: "th-plaque",
        title: "Postolje regulatora",
        tag: "TERMOSTAT 2.016",
        detail:
          "Težina se samostalno prilagođava i kad rudari dođu i kad napuste mrežu.",
        anchor: [-0.14, -0.74, 0.42],
        side: "left",
        slot: 1,
      },
      {
        id: "th-pendulum",
        title: "Mjedeno njihalo ritma",
        tag: "Hashrate šok",
        detail:
          "Veća računalna snaga privremeno ubrza njihalo dok prilagodba ne vrati stabilan ritam.",
        anchor: [0.36, -0.26, 0.16],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "staircase",
    label: "Stube prepolavljanja",
    badge: "50 → 25 → 12,5 → 6,25 → 3,125",
    description:
      "Svaka kamena stuba točno je upola niža od prethodne — svakih 210.000 blokova nagrada rudarima se prepolovi.",
    isolatePos: [0, 0.02, 0],
    isolateScale: 1.2,
    inlineIsolateScale: 1.02,
    callouts: [
      {
        id: "st-h0",
        title: "Prva stuba (50 BTC)",
        tag: "Epoha H0 · 2009.",
        detail:
          "U prve četiri godine svaki je blok izdavao 50 novih bitcoina kako bi mreža pošteno krenula.",
        anchor: [-0.82, 0.88, -0.04],
        side: "left",
        slot: 0,
      },
      {
        id: "st-plaque",
        title: "Postolje stubišta",
        tag: "STUBE HALVINGA",
        detail:
          "Pomičite halving klizač od H0 do H12 i pratite kako svjetleći mjedeni prsten klizi niz geometrijski niz.",
        anchor: [-0.28, -0.14, 0.46],
        side: "left",
        slot: 1,
      },
      {
        id: "st-beacon",
        title: "Svjetleći prsten epohe",
        tag: "Odabrani halving",
        detail:
          "Označava trenutačnu odabranu epohu subvencije u interaktivnom simulatoru.",
        anchor: [0.46, 0.34, 0.04],
        side: "right",
        slot: 0,
      },
      {
        id: "st-tail",
        title: "Asimptotski prag (≤ 1,56 BTC)",
        tag: "Prema 2140. godini",
        detail:
          "Kako nove stube postaju sve niže, inflacija pada prema nuli i sigurnost prelazi na naknade.",
        anchor: [0.84, 0.04, 0.24],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "vessel",
    label: "Staklena posuda 21M ponude",
    badge: "Asimptotska granica",
    description:
      "Graduirani stakleni valjak pokazuje koliko je ukupne ponude od 21 milijun već izdano u odabranoj halving epohi.",
    isolatePos: [0, 0.02, 0],
    isolateScale: 1.24,
    inlineIsolateScale: 1.04,
    callouts: [
      {
        id: "ves-rim",
        title: "Gornji mjedeni obruč (100 %)",
        tag: "21.000.000 BTC plafon",
        detail:
          "Bez obzira na cijenu ili snagu rudara, zlatni stupac nikada ne može probiti gornji obruč posude.",
        anchor: [0, 0.72, -0.04],
        side: "right",
        slot: 0,
      },
      {
        id: "ves-ticks",
        title: "Etikete punjenja (50–99 %)",
        tag: "Mjedeni prstenovi",
        detail:
          "Već u prvoj epohi izdano je 50 % svih bitcoina, a iznad 93 % do danas — krivulja se približava rubu.",
        anchor: [-0.36, 0.26, 0.06],
        side: "left",
        slot: 0,
      },
      {
        id: "ves-plaque",
        title: "Baza mjerne posude",
        tag: "PONUDA 21M",
        detail:
          "Na H10+ posuda je iznad 99 % puna i preostali priljev bitcoina mjeri se promilima.",
        anchor: [-0.14, -0.74, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "ves-column",
        title: "Stupac izdanih kovanica",
        tag: "Kumulativna emisija",
        detail:
          "Visina zlatno-bakrenog stupca uživo prati halving klizač u laboratoriju.",
        anchor: [0.34, -0.18, 0.24],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "cap",
    label: "Pečat 21.000.000 BTC",
    badge: "Nepromjenjivi limit",
    description:
      "Monumentalna vapnenačka stela s mjedenim ₿ medaljonom i zakovanim kopčama potvrđuje da nijedna sila ne može stvoriti 21.000.001 bitcoin.",
    isolatePos: [0, 0.06, 0],
    isolateScale: 1.38,
    inlineIsolateScale: 1.15,
    callouts: [
      {
        id: "cap-seal",
        title: "Kraljevski ₿ pečat",
        tag: "Apsolutna oskudnost",
        detail:
          "Za razliku od zlata ili fiat novca, Bitcoinova krajnja ponuda ne raste kad potražnja skoči.",
        anchor: [0, 0.24, 0.14],
        side: "right",
        slot: 0,
      },
      {
        id: "cap-clamp-l",
        title: "Lijeva zakovana spona",
        tag: "Konsenzusna brava",
        detail:
          "Ovu granicu ne brane rudari nego tisuće punih čvorova korisnika koji odbacuju višak emisije.",
        anchor: [-0.52, 0.02, 0.04],
        side: "left",
        slot: 0,
      },
      {
        id: "cap-plaque",
        title: "Ugravirani limit protokola",
        tag: "21.000.000 MAX",
        detail:
          "Predvidljiva emisija najčvršće je monetarno sidro bez središnjeg odbora guvernera.",
        anchor: [-0.1, -0.22, 0.34],
        side: "left",
        slot: 1,
      },
      {
        id: "cap-clamp-r",
        title: "Desna mjerna brava",
        tag: "Fiksni raspored",
        detail:
          "Više struje povećava samo sigurnost (težinu), nikada broj novih novčića.",
        anchor: [0.52, -0.02, 0.12],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function DifficultyHalvingExhibit3D({
  visualState,
}: {
  visualState: DifficultyHalvingVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/08-termostat-sat-21m.webp",
      alt: "Mjedeni sunčani sat i njihalo uz četiri kamene stube od kojih je svaka upola niža od prethodne",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(
    () => ({
      label: `Snaga ${visualState.hashrateFactor}× · H${visualState.selectedEpoch} (~${visualState.approxYear}.) · ${visualState.percentOfCap.toLocaleString("hr-HR", { maximumFractionDigits: 2 })} % od 21M`,
      tone: visualState.percentOfCap >= 99 ? "valid" : "copper",
    }),
    [
      visualState.approxYear,
      visualState.hashrateFactor,
      visualState.percentOfCap,
      visualState.selectedEpoch,
    ]
  )

  return (
    <MuseumStage3D<DifficultyHalvingVisualState>
      eyebrow="3D Eksponat 08 · Termostat težine i 21 milijun"
      parts={PARTS}
      defaultSelectedPartId="vessel"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [3.85, 3.05, 5.9], target: [0.04, 0.04, 0.08] }}
      isolatedCamera={{
        pos: [2.95, 2.2, 3.9],
        target: [0, 0.12, 0],
        inlineScale: 1.15,
      }}
      buildScene={(ctx): MuseumSceneController<DifficultyHalvingVisualState> => {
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

        const { surfaceTopY } = buildExhibitionDais(
          THREE,
          RoundedBoxGeometry,
          ctx,
          group,
          -1.02,
          3.35
        )

        const travertine = createTravertineTextures(THREE, 8101)
        const basalt = createBasaltSlateTextures(THREE, 8102)
        const dialTex = createTimeDialTextures(THREE, 8103)
        trackBundle(travertine)
        trackBundle(basalt)
        trackBundle(dialTex)

        const makeStoneMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0xefe5ce,
              map: travertine.map,
              bumpMap: travertine.bumpMap,
              bumpScale: 0.03,
              roughness: 0.84,
              metalness: 0.04,
            }),
            scope
          )

        const makeBasaltMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0x1a2836,
              map: basalt.map,
              bumpMap: basalt.bumpMap,
              bumpScale: 0.022,
              roughness: 0.68,
              metalness: 0.16,
            }),
            scope
          )

        const makeBrassMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xd4a44e,
              emissive: 0x1a1002,
              metalness: 0.9,
              roughness: 0.24,
              clearcoat: 0.28,
            }),
            scope
          )

        const makeCopperMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xc57432,
              emissive: 0x241004,
              metalness: 0.85,
              roughness: 0.26,
              clearcoat: 0.24,
            }),
            scope
          )

        // 1. DIFFICULTY THERMOSTAT & HOROLOGICAL PENDULUM (Left)
        const thermoGroup = new THREE.Group()
        const thBasalt = makeBasaltMat("thermostat")
        const thBrass = makeBrassMat("thermostat")
        const thCopper = makeCopperMat("thermostat")

        const thBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.06, 0.2, 0.82, 4, 0.04)),
          thBasalt
        )
        thBase.position.y = -0.76
        thBase.castShadow = true
        thBase.receiveShadow = true
        thermoGroup.add(thBase)

        const colGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.065, 1.38, 18))
        for (const cx of [-0.42, 0.42]) {
          const col = new THREE.Mesh(colGeo, thBrass)
          col.position.set(cx, -0.02, 0)
          col.castShadow = true
          thermoGroup.add(col)
        }

        const thCrown = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.08, 0.14, 0.36, 3, 0.03)),
          thBasalt
        )
        thCrown.position.y = 0.66
        thCrown.castShadow = true
        thermoGroup.add(thCrown)

        // Top dial medallion facing viewer
        const dialBody = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.09, 32)),
          thBrass
        )
        dialBody.rotation.x = Math.PI / 2
        dialBody.position.set(0, 0.54, 0.1)
        dialBody.castShadow = true
        thermoGroup.add(dialBody)

        const dialFaceMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: dialTex.map,
            bumpMap: dialTex.bumpMap,
            bumpScale: 0.015,
            roughnessMap: dialTex.roughnessMap,
            metalness: 0.72,
            roughness: 0.32,
          }),
          "thermostat"
        )
        const dialFace = new THREE.Mesh(
          trackGeo(new THREE.CircleGeometry(0.28, 32)),
          dialFaceMat
        )
        dialFace.position.set(0, 0.54, 0.148)
        thermoGroup.add(dialFace)

        // Swinging pendulum arm pivoted below top dial
        const pendulumPivot = new THREE.Group()
        pendulumPivot.position.set(0, 0.36, 0.05)
        const pendRod = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.86, 12)),
          thBrass
        )
        pendRod.position.y = -0.43
        pendulumPivot.add(pendRod)
        const pendBob = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.15, 0.15, 0.075, 24)),
          thCopper
        )
        pendBob.rotation.x = Math.PI / 2
        pendBob.position.y = -0.84
        pendBob.castShadow = true
        pendulumPivot.add(pendBob)
        thermoGroup.add(pendulumPivot)

        // Sliding governor collar on left column (moves up/down with adjustmentPercent)
        const collarMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd4963f,
            emissive: 0x3b2207,
            emissiveIntensity: 0.65,
            metalness: 0.82,
            roughness: 0.24,
          }),
          "thermostat"
        )
        const governorCollar = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.125, 0.125, 0.14, 24)),
          collarMat
        )
        governorCollar.position.set(-0.42, 0.05, 0)
        governorCollar.castShadow = true
        thermoGroup.add(governorCollar)

        const thPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "TERMOSTAT 2.016"))
        const thPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: thPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "thermostat"
        )
        const thPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.76, 0.14)),
          thPlaqueMat
        )
        thPlaque.position.set(0, -0.76, 0.415)
        thermoGroup.add(thPlaque)

        group.add(thermoGroup)
        registerPart({
          id: "thermostat",
          group: thermoGroup,
          restPosition: [-1.62, surfaceTopY + 0.86, -0.08],
          awayOffset: [-0.95, -0.45, 0.3],
          accentMaterials: [thBrass, collarMat],
        })

        // 2. HALVING STAIRCASE (Center — 6 geometrically halved limestone & copper steps)
        const stairGroup = new THREE.Group()
        const stStone = makeStoneMat("staircase")
        const stBasalt = makeBasaltMat("staircase")
        const stCopper = makeCopperMat("staircase")

        const stairPlinth = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.08, 0.16, 0.9, 4, 0.035)),
          stBasalt
        )
        stairPlinth.position.y = -0.08
        stairPlinth.receiveShadow = true
        stairPlinth.castShadow = true
        stairGroup.add(stairPlinth)

        const stepHeights = [1.28, 0.64, 0.32, 0.16, 0.08, 0.045]
        const stepPositionsX = [-0.82, -0.5, -0.18, 0.14, 0.46, 0.78]

        for (let i = 0; i < stepHeights.length; i++) {
          const h = stepHeights[i]
          const sx = stepPositionsX[i]
          const stepBody = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.28, h, 0.56, 3, 0.02)),
            stStone
          )
          stepBody.position.set(sx, h / 2, 0)
          stepBody.castShadow = true
          stepBody.receiveShadow = true
          stairGroup.add(stepBody)

          const stepCap = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.3, 0.045, 0.58, 2, 0.012)),
            stCopper
          )
          stepCap.position.set(sx, h + 0.022, 0)
          stepCap.castShadow = true
          stairGroup.add(stepCap)
        }

        // Glowing epoch cursor halo that glides across the steps
        const beaconMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xe6a83a,
            emissive: 0x995312,
            emissiveIntensity: 0.95,
            metalness: 0.85,
            roughness: 0.18,
          }),
          "staircase"
        )
        const epochBeacon = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.14, 0.028, 12, 28)),
          beaconMat
        )
        epochBeacon.rotation.x = Math.PI / 2
        epochBeacon.position.set(stepPositionsX[4], stepHeights[4] + 0.12, 0)
        stairGroup.add(epochBeacon)

        const stPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "STUBE HALVINGA"))
        const stPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: stPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "staircase"
        )
        const stPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.84, 0.13)),
          stPlaqueMat
        )
        stPlaque.position.set(0, -0.08, 0.456)
        stairGroup.add(stPlaque)

        group.add(stairGroup)
        registerPart({
          id: "staircase",
          group: stairGroup,
          restPosition: [-0.04, surfaceTopY + 0.16, -0.14],
          awayOffset: [0, -0.7, -0.6],
          accentMaterials: [stCopper, beaconMat],
        })

        // 3. GRADUATED GLASS & BRASS 21M SUPPLY VESSEL (Right)
        const vesselGroup = new THREE.Group()
        const vesBasalt = makeBasaltMat("vessel")
        const vesBrass = makeBrassMat("vessel")

        const vesBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.02, 0.2, 0.86, 4, 0.04)),
          vesBasalt
        )
        vesBase.position.y = -0.74
        vesBase.castShadow = true
        vesBase.receiveShadow = true
        vesselGroup.add(vesBase)

        const vesPedestalRing = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.4, 0.43, 0.08, 32)),
          vesBrass
        )
        vesPedestalRing.position.y = -0.6
        vesPedestalRing.castShadow = true
        vesselGroup.add(vesPedestalRing)

        // 3 brass guard rods + top brass limit ring (100% = 21M BTC)
        const rodGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 1.32, 12))
        for (let i = 0; i < 3; i++) {
          const theta = (i / 3) * Math.PI * 2 + Math.PI / 6
          const rod = new THREE.Mesh(rodGeo, vesBrass)
          rod.position.set(Math.cos(theta) * 0.39, 0.08, Math.sin(theta) * 0.39)
          rod.castShadow = true
          vesselGroup.add(rod)
        }

        const vesTopCollar = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.41, 0.41, 0.09, 32)),
          vesBrass
        )
        vesTopCollar.position.y = 0.74
        vesTopCollar.castShadow = true
        vesselGroup.add(vesTopCollar)

        // Graduation rings (50%, 75%, 93.75%)
        const tickMat = makeCopperMat("vessel")
        for (const frac of [0.5, 0.75, 0.9375]) {
          const ring = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.355, 0.011, 8, 36)),
            tickMat
          )
          ring.rotation.x = Math.PI / 2
          ring.position.y = -0.56 + frac * 1.24
          vesselGroup.add(ring)
        }

        // Translucent blown-glass cylinder
        const glassMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xeaf4f2,
            transparent: true,
            opacity: 0.32,
            roughness: 0.08,
            metalness: 0.04,
            transmission: 0.46,
            depthWrite: false,
          }),
          "vessel"
        )
        const glassCylinder = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.34, 0.34, 1.26, 32, 1, false)),
          glassMat
        )
        glassCylinder.position.y = 0.08
        vesselGroup.add(glassCylinder)

        // Inner glowing golden-copper coin column (scaled to percentOfCap/100)
        const coinColMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xde9e3b,
            emissive: 0x7c4a0d,
            emissiveIntensity: 0.55,
            metalness: 0.86,
            roughness: 0.22,
          }),
          "vessel"
        )
        const maxFillHeight = 1.24
        const coinColumn = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 1, 28)),
          coinColMat
        )
        coinColumn.position.y = -0.54 + (maxFillHeight * 0.9) / 2
        coinColumn.scale.y = maxFillHeight * 0.9
        vesselGroup.add(coinColumn)

        const vesPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "PONUDA 21M"))
        const vesPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: vesPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "vessel"
        )
        const vesPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.72, 0.13)),
          vesPlaqueMat
        )
        vesPlaque.position.set(0, -0.74, 0.436)
        vesselGroup.add(vesPlaque)

        group.add(vesselGroup)
        registerPart({
          id: "vessel",
          group: vesselGroup,
          restPosition: [1.66, surfaceTopY + 0.84, -0.08],
          awayOffset: [0.95, -0.45, 0.3],
          accentMaterials: [vesBrass, coinColMat],
        })

        // 4. IMMUTABLE 21M CAP SEAL MONUMENT (Front-Center)
        const capGroup = new THREE.Group()
        const capStone = makeStoneMat("cap")
        const capBasalt = makeBasaltMat("cap")
        const capBrass = makeBrassMat("cap")
        const capCopper = makeCopperMat("cap")

        const capPlinth = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.18, 0.24, 0.64, 4, 0.04)),
          capStone
        )
        capPlinth.position.y = -0.18
        capPlinth.castShadow = true
        capPlinth.receiveShadow = true
        capGroup.add(capPlinth)

        const capStele = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.78, 0.36, 0.26, 3, 0.03)),
          capBasalt
        )
        capStele.position.y = 0.09
        capStele.castShadow = true
        capGroup.add(capStele)

        // Flanking forged copper lock clamps
        const clampGeo = trackGeo(new RoundedBoxGeometry(0.14, 0.34, 0.32, 2, 0.02))
        for (const cx of [-0.48, 0.48]) {
          const clamp = new THREE.Mesh(clampGeo, capCopper)
          clamp.position.set(cx, 0.02, 0)
          clamp.castShadow = true
          capGroup.add(clamp)
        }

        const btcSealTex = trackTex(createSealMedallionTexture(THREE, "bitcoin"))
        const btcSealMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: btcSealTex,
            metalness: 0.72,
            roughness: 0.28,
            clearcoat: 0.3,
          }),
          "cap"
        )
        const sealDisc = new THREE.Mesh(
          trackGeo(new THREE.CircleGeometry(0.145, 32)),
          btcSealMat
        )
        sealDisc.position.set(0, 0.14, 0.136)
        capGroup.add(sealDisc)

        const capPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "21.000.000 MAX"))
        const capPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: capPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "cap"
        )
        const capPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.76, 0.13)),
          capPlaqueMat
        )
        capPlaque.position.set(0, -0.18, 0.326)
        capGroup.add(capPlaque)

        group.add(capGroup)
        registerPart({
          id: "cap",
          group: capGroup,
          restPosition: [0.02, surfaceTopY + 0.3, 1.18],
          awayOffset: [0, -0.6, 0.9],
          accentMaterials: [capBrass, capCopper],
        })

        let smoothHashrate = visualState.hashrateFactor
        let smoothAdjY = 0
        let smoothBeaconIdx = visualState.selectedEpoch
        let smoothFill = visualState.percentOfCap / 100
        let pendPhase = 0

        return {
          update(dt, t, state) {
            // 1. Thermostat pendulum & governor collar
            smoothHashrate +=
              (state.hashrateFactor - smoothHashrate) * Math.min(1, dt * 6)
            const freq = 1.9 + smoothHashrate * 1.45
            pendPhase += dt * freq
            pendulumPivot.rotation.z = Math.sin(pendPhase) * 0.28

            const adjNorm = Math.max(-0.5, Math.min(1.5, state.adjustmentPercent / 200))
            const targetCollarY = 0.02 + adjNorm * 0.32
            smoothAdjY += (targetCollarY - smoothAdjY) * Math.min(1, dt * 6)
            governorCollar.position.y = smoothAdjY

            const isShock = Math.abs(state.adjustmentPercent) > 1
            collarMat.color.setHex(isShock ? 0xc86428 : 0x24674d)
            collarMat.emissive.setHex(isShock ? 0x5c2208 : 0x0d3b27)

            // 2. Staircase cursor glides to selectedEpoch
            const clampedStep = Math.min(state.selectedEpoch, stepHeights.length - 1)
            smoothBeaconIdx +=
              (clampedStep - smoothBeaconIdx) * Math.min(1, dt * 8)
            const lo = Math.floor(smoothBeaconIdx)
            const hi = Math.min(stepHeights.length - 1, lo + 1)
            const f = smoothBeaconIdx - lo
            const bx = stepPositionsX[lo] * (1 - f) + stepPositionsX[hi] * f
            const by = stepHeights[lo] * (1 - f) + stepHeights[hi] * f + 0.14
            epochBeacon.position.set(bx, by + Math.sin(t * 2.6) * 0.025, 0)
            beaconMat.emissiveIntensity =
              state.percentOfCap >= 99 ? 1.15 : 0.75

            // 3. Glass 21M supply column rises smoothly to percentOfCap
            const targetFill = Math.max(0.08, Math.min(0.996, state.percentOfCap / 100))
            smoothFill += (targetFill - smoothFill) * Math.min(1, dt * 7)
            const h = maxFillHeight * smoothFill
            coinColumn.scale.y = h
            coinColumn.position.y = -0.54 + h / 2

            if (state.percentOfCap >= 99) {
              coinColMat.emissive.setHex(0x286b42)
              coinColMat.emissiveIntensity = 0.65
            } else {
              coinColMat.emissive.setHex(0x7c4a0d)
              coinColMat.emissiveIntensity = 0.45
            }
          },
        }
      }}
    />
  )
}
