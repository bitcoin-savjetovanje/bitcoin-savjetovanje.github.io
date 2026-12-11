import { useMemo } from "react"

import { HOW_BITCOIN_CHAPTERS, type SealId } from "@/lib/howBitcoinWorksProgress"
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
  createMerkleCopperTextures,
  createSealMedallionTexture,
  createTravertineTextures,
} from "../museumMaterials"

export type VitrineVisualState = {
  unlockedSeals: readonly SealId[]
  completedQuizzes: readonly SealId[]
  masteryLevel: 1 | 2 | 3 | 4
  masteryTitle: string
  scorePct: number
  hasMinedBlock: boolean
  minedNonce: number | null
  blockLayersUnlocked: readonly [boolean, boolean, boolean, boolean]
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "trophyBlock",
    label: "Vaš izrudareni blok",
    badge: "Osobni Proof of Work",
    description:
      "Četiri arhitektonska sloja vašeg osobnog Bitcoin bloka rastu kako otključavate module — od temelja i potpisa do Merklea i vašeg noncea.",
    isolatePos: [0, 0.02, 0],
    isolateScale: 1.42,
    inlineIsolateScale: 1.18,
    callouts: [
      {
        id: "tb-crown",
        title: "Kraljevski ₿ pečat bloka",
        tag: "Vaš osobni blok",
        detail:
          "Rotirajući mjedeni medaljon zasja punim zlatnim sjajem kad izrudarite vlastiti blok u 6. lekciji.",
        anchor: [0, 0.72, 0.04],
        side: "right",
        slot: 0,
      },
      {
        id: "tb-merkle",
        title: "Bakrena Merkle jezgra (05–06)",
        tag: "Mempool & Rudarenje",
        detail:
          "Povezuje odabrane transakcije iz čekaonice s urezanim dokazom rada (Proof of Work).",
        anchor: [-0.32, 0.14, 0.12],
        side: "left",
        slot: 0,
      },
      {
        id: "tb-foundation",
        title: "Temelj i UTXO slojevi (01–04)",
        tag: "SHA-256 · Potpis · UTXO",
        detail:
          "Donje kamene i mjedene ploče čuvaju kriptografski otisak, vaš potpis i model neiskorištenih izlaza.",
        anchor: [-0.34, -0.22, 0.24],
        side: "left",
        slot: 1,
      },
      {
        id: "tb-header",
        title: "Bazaltno zaglavlje konsenzusa (07–09)",
        tag: "Lanac · 21M · Čvorovi",
        detail:
          "Završni sloj zaključava blok u nepromjenjivi lanac pod nadzorom punih čvorova.",
        anchor: [0.34, 0.34, 0.12],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "glassCase",
    label: "Staklena muzejska vitrina",
    badge: "Mjedeni okvir · Zaštitna kupola",
    description:
      "Muzejsko kućište od brušenog mjedi i puhanog stakla uokviruje vaš dovršeni blok i svijetli zlatno-smaragdnim sjajem kad osvojite svih devet pečata.",
    isolatePos: [0, 0.02, 0],
    isolateScale: 1.24,
    inlineIsolateScale: 1.04,
    callouts: [
      {
        id: "gc-cornice",
        title: "Gornji mjedeni vijenac",
        tag: "Završna kruna",
        detail:
          "Kad otključate svih 9 modula, cijeli mjedeni okvir vitrine zasja punim sjajem potvrde.",
        anchor: [0.46, 0.62, -0.18],
        side: "right",
        slot: 0,
      },
      {
        id: "gc-pillar",
        title: "Stupovi muzejske vitrine",
        tag: "Zaštitni okvir",
        detail:
          "Četiri tokarena mjedena stupa nose kristalnu staklenu kupolu bez vizualnog zaklanjanja bloka.",
        anchor: [-0.68, 0.14, 0.28],
        side: "left",
        slot: 0,
      },
      {
        id: "gc-plaque",
        title: "Postolje vitrine",
        tag: "VITRINA BLOKA",
        detail:
          "Čvrsta bazaltna baza sidri vitrinu u središte muzejskog postolja.",
        anchor: [-0.14, -0.58, 0.78],
        side: "left",
        slot: 1,
      },
      {
        id: "gc-glass",
        title: "Staklena zaštitna stijenka",
        tag: "Prozirnost i uvid",
        detail:
          "Poput otvorenog koda Bitcoina, staklo štiti cjelinu dok svaki sloj ostaje potpuno vidljiv za provjeru.",
        anchor: [0.68, -0.12, 0.42],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "sealRing",
    label: "Prsten 9 pečata protokola",
    badge: "01 Problem → 09 Čvorovi",
    description:
      "Devet fizičkih medaljona oko vitrine prati vaš napredak kroz sve lekcije: riješeni laboratorij podiže zlatni pečat, a riješen kviz pali smaragdni prsten.",
    isolatePos: [0, 0.06, 0.08],
    isolateScale: 1.12,
    inlineIsolateScale: 0.96,
    callouts: [
      {
        id: "sr-early",
        title: "Početni pečati (01–03)",
        tag: "Problem · Otisak · Potpis",
        detail:
          "Kriptografski temelji na lijevoj strani polukruga — svaki riješeni laboratorij uzdiže zlatni medaljon.",
        anchor: [-1.42, 0.14, 0.88],
        side: "left",
        slot: 0,
      },
      {
        id: "sr-mid",
        title: "Središnji pečati (04–06)",
        tag: "UTXO · Mempool · Rudarenje",
        detail:
          "Mehanika transakcija, naknada i ulaganja stvarne energije duž stražnjeg luka prstena.",
        anchor: [-0.22, 0.16, -1.68],
        side: "left",
        slot: 1,
      },
      {
        id: "sr-bezel",
        title: "Smaragdni okvir kviza",
        tag: "Provjera intuicije",
        detail:
          "Svaki modul s riješenim kvizom pali smaragdnim prstenom ispod zlatnog pečata.",
        anchor: [0.88, 0.18, -1.42],
        side: "right",
        slot: 0,
      },
      {
        id: "sr-late",
        title: "Završni pečati (07–09)",
        tag: "Lanac · 21M · Čvorovi",
        detail:
          "Pravila konsenzusa, raspored ponude i suverenitet punog čvora zaokružuju svih devet karika.",
        anchor: [1.44, 0.14, 0.86],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "plaque",
    label: "Ploča suverenog verifikatora",
    badge: "Razina 1–4 · Potvrda",
    description:
      "Prednja klesana ploča prikazuje vašu dosegnutu razinu majstorstva kroz četiri svijetleće razinske prečke.",
    isolatePos: [0, 0.04, 0],
    isolateScale: 1.38,
    inlineIsolateScale: 1.16,
    callouts: [
      {
        id: "pl-crest",
        title: "Grb završne potvrde",
        tag: "Bitcoin Savjetovanje",
        detail:
          "Urezani pečat potvrđuje da ste osobno testirali svaki sloj Bitcoin protokola.",
        anchor: [0, 0.34, 0.04],
        side: "right",
        slot: 0,
      },
      {
        id: "pl-bars-top",
        title: "Četiri stupnja majstorstva",
        tag: "Razina 1 → 4",
        detail:
          "Što više laboratorija i kvizova riješite, više se mjedenih i smaragdnih polja pali na ploči.",
        anchor: [-0.42, 0.1, 0.08],
        side: "left",
        slot: 0,
      },
      {
        id: "pl-nameplate",
        title: "Ugravirana potvrda znanja",
        tag: "POTVRDA ZNANJA",
        detail:
          "Preuzmite svoj osobni PNG certifikat s vašom transakcijom i izrudarenim noncem odmah ispod vitrine.",
        anchor: [-0.14, -0.26, 0.2],
        side: "left",
        slot: 1,
      },
      {
        id: "pl-sovereign",
        title: "Status Suvereni verifikator",
        tag: "9/9 pečata + 9/9 kvizova",
        detail:
          "Puna smaragdna rasvjeta na četvrtoj razini označava 100 % dovršeni tečaj.",
        anchor: [0.42, -0.06, 0.14],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function VitrineExhibit3D({
  visualState,
}: {
  visualState: VitrineVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/07-lanac-suhozid.webp",
      alt: "Staklena i mjedena muzejska vitrina s osobnim izrudarenim blokom i devet kriptografskih pečata",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(
    () => ({
      label: `Razina ${visualState.masteryLevel}: ${visualState.masteryTitle} · ${visualState.unlockedSeals.length}/9 pečata (${visualState.scorePct} %)`,
      tone: visualState.unlockedSeals.length === 9 ? "valid" : "copper",
    }),
    [
      visualState.masteryLevel,
      visualState.masteryTitle,
      visualState.scorePct,
      visualState.unlockedSeals.length,
    ]
  )

  return (
    <MuseumStage3D<VitrineVisualState>
      eyebrow="3D Eksponat 10 · Muzejska vitrina vašeg bloka"
      parts={PARTS}
      defaultSelectedPartId="trophyBlock"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [3.85, 3.05, 5.85], target: [0, 0.06, 0.04] }}
      isolatedCamera={{
        pos: [2.85, 2.2, 3.85],
        target: [0, 0.12, 0],
        inlineScale: 1.15,
      }}
      buildScene={(ctx): MuseumSceneController<VitrineVisualState> => {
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
          -1.04,
          3.45
        )

        const travertine = createTravertineTextures(THREE, 10101)
        const basalt = createBasaltSlateTextures(THREE, 10102)
        const merkle = createMerkleCopperTextures(THREE, 10103)
        trackBundle(travertine)
        trackBundle(basalt)
        trackBundle(merkle)

        const makeStoneMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0xefe5ce,
              map: travertine.map,
              bumpMap: travertine.bumpMap,
              bumpScale: 0.028,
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

        // 1. STACKED PERSONAL TROPHY BLOCK (Centered inside glass vitrine)
        const trophyGroup = new THREE.Group()
        const tbBrass = makeBrassMat("trophyBlock")
        const tbTurntable = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.56, 0.62, 0.1, 36)),
          tbBrass
        )
        tbTurntable.position.y = -0.44
        tbTurntable.castShadow = true
        tbTurntable.receiveShadow = true
        trophyGroup.add(tbTurntable)

        const stackGroup = new THREE.Group()
        trophyGroup.add(stackGroup)

        const layerMats = [
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0xefe5ce,
              map: travertine.map,
              bumpMap: travertine.bumpMap,
              bumpScale: 0.025,
              emissive: 0x1a1308,
              emissiveIntensity: 0.15,
              roughness: 0.82,
            }),
            "trophyBlock"
          ),
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xd4a44e,
              emissive: 0x3b2406,
              emissiveIntensity: 0.25,
              metalness: 0.88,
              roughness: 0.24,
            }),
            "trophyBlock"
          ),
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xc87434,
              map: merkle.map,
              bumpMap: merkle.bumpMap,
              bumpScale: 0.02,
              emissive: 0x381905,
              emissiveIntensity: 0.25,
              metalness: 0.82,
              roughness: 0.26,
            }),
            "trophyBlock"
          ),
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0x1a2836,
              map: basalt.map,
              bumpMap: basalt.bumpMap,
              bumpScale: 0.022,
              emissive: 0x0b241a,
              emissiveIntensity: 0.2,
              roughness: 0.62,
              metalness: 0.22,
            }),
            "trophyBlock"
          ),
        ]

        const layerConfigs = [
          { w: 0.82, h: 0.18, y: -0.28 },
          { w: 0.76, h: 0.16, y: -0.09 },
          { w: 0.7, h: 0.18, y: 0.1 },
          { w: 0.78, h: 0.18, y: 0.3 },
        ]
        const layerMeshes: InstanceType<typeof THREE.Mesh>[] = []
        for (let i = 0; i < layerConfigs.length; i++) {
          const cfg = layerConfigs[i]
          const mesh = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(cfg.w, cfg.h, cfg.w, 4, 0.03)),
            layerMats[i]
          )
          mesh.position.y = cfg.y
          mesh.castShadow = true
          mesh.receiveShadow = true
          stackGroup.add(mesh)
          layerMeshes.push(mesh)
        }

        const btcCoinTex = trackTex(createSealMedallionTexture(THREE, "bitcoin"))
        const btcCoinMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: btcCoinTex,
            emissive: 0x422607,
            emissiveIntensity: 0.45,
            metalness: 0.78,
            roughness: 0.22,
            clearcoat: 0.35,
          }),
          "trophyBlock"
        )
        const coinGroup = new THREE.Group()
        coinGroup.position.y = 0.62
        const coinRim = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.045, 32)),
          tbBrass
        )
        coinRim.rotation.x = Math.PI / 2
        coinRim.castShadow = true
        coinGroup.add(coinRim)

        const coinFaceGeo = trackGeo(new THREE.CircleGeometry(0.2, 32))
        const coinFront = new THREE.Mesh(coinFaceGeo, btcCoinMat)
        coinFront.position.z = 0.025
        const coinBack = new THREE.Mesh(coinFaceGeo, btcCoinMat)
        coinBack.rotation.y = Math.PI
        coinBack.position.z = -0.025
        coinGroup.add(coinFront, coinBack)
        stackGroup.add(coinGroup)

        group.add(trophyGroup)
        registerPart({
          id: "trophyBlock",
          group: trophyGroup,
          restPosition: [0, surfaceTopY + 0.62, -0.08],
          awayOffset: [0, 0.45, -0.4],
          accentMaterials: [tbBrass, btcCoinMat],
        })

        // 2. GLASS & BRASS MUSEUM DISPLAY VITRINE ENCLOSURE
        const caseGroup = new THREE.Group()
        const gcBasalt = makeBasaltMat("glassCase")
        const gcBrass = makeBrassMat("glassCase")

        const gcBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.62, 0.18, 1.62, 4, 0.04)),
          gcBasalt
        )
        gcBase.position.y = -0.64
        gcBase.castShadow = true
        gcBase.receiveShadow = true
        caseGroup.add(gcBase)

        const gcTrimBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.5, 0.055, 1.5, 3, 0.02)),
          gcBrass
        )
        gcTrimBase.position.y = -0.525
        caseGroup.add(gcTrimBase)

        const postGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 1.24, 16))
        for (const px of [-0.7, 0.7]) {
          for (const pz of [-0.7, 0.7]) {
            const post = new THREE.Mesh(postGeo, gcBrass)
            post.position.set(px, 0.1, pz)
            post.castShadow = true
            caseGroup.add(post)
          }
        }

        const topCornice = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.54, 0.085, 1.54, 3, 0.025)),
          gcBrass
        )
        topCornice.position.y = 0.72
        topCornice.castShadow = true
        caseGroup.add(topCornice)

        const topCap = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.22, 0.075, 1.22, 3, 0.02)),
          gcBasalt
        )
        topCap.position.y = 0.79
        caseGroup.add(topCap)

        const finial = new THREE.Mesh(
          trackGeo(new THREE.ConeGeometry(0.11, 0.16, 4)),
          gcBrass
        )
        finial.rotation.y = Math.PI / 4
        finial.position.y = 0.9
        caseGroup.add(finial)

        // Blown glass enclosure — skip raycast so user clicks pass straight through to the inner trophyBlock!
        const glassMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xecf5f2,
            transparent: true,
            opacity: 0.19,
            roughness: 0.06,
            metalness: 0.04,
            transmission: 0.52,
            depthWrite: false,
          }),
          "glassCase"
        )
        const glassCube = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.38, 1.18, 1.38, 2, 0.02)),
          glassMat
        )
        glassCube.position.y = 0.1
        glassCube.raycast = () => {}
        caseGroup.add(glassCube)

        const gcPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "VITRINA BLOKA"))
        const gcPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: gcPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "glassCase"
        )
        const gcPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.76, 0.13)),
          gcPlaqueMat
        )
        gcPlaque.position.set(0, -0.64, 0.816)
        caseGroup.add(gcPlaque)

        group.add(caseGroup)
        registerPart({
          id: "glassCase",
          group: caseGroup,
          restPosition: [0, surfaceTopY + 0.73, -0.08],
          awayOffset: [0, -0.55, -0.65],
          accentMaterials: [gcBrass],
        })

        // 3. RING OF 9 PROTOCOL SEALS (01 Problem -> 09 Čvorovi around the vitrine)
        const ringGroup = new THREE.Group()
        const srStone = makeStoneMat("sealRing")
        const srBrass = makeBrassMat("sealRing")

        const trackRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(1.74, 0.16, 12, 72)),
          srStone
        )
        trackRing.rotation.x = Math.PI / 2
        trackRing.scale.z = 0.45
        trackRing.receiveShadow = true
        ringGroup.add(trackRing)

        const brassRail = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(1.74, 0.025, 10, 72)),
          srBrass
        )
        brassRail.rotation.x = Math.PI / 2
        brassRail.position.y = 0.075
        ringGroup.add(brassRail)

        const bezelGeo = trackGeo(new THREE.TorusGeometry(0.145, 0.024, 10, 28))
        const sealDiscGeo = trackGeo(new THREE.CylinderGeometry(0.125, 0.13, 0.045, 24))
        const medalGeo = trackGeo(new THREE.CircleGeometry(0.112, 24))
        const prevSealTex = trackTex(createSealMedallionTexture(THREE, "prev-seal"))

        const sealVisuals: {
          sealId: SealId
          disc: InstanceType<typeof THREE.Group>
          discMat: InstanceType<typeof THREE.MeshPhysicalMaterial>
          bezelMat: InstanceType<typeof THREE.MeshPhysicalMaterial>
          smoothLift: number
        }[] = []

        const startAngle = Math.PI * 0.72 // Front-left (01)
        const endAngle = Math.PI * 2.28 // Sweeps behind vitrine around to front-right (09)

        HOW_BITCOIN_CHAPTERS.forEach((chapter, idx) => {
          const frac = idx / (HOW_BITCOIN_CHAPTERS.length - 1)
          const angle = startAngle + frac * (endAngle - startAngle)
          const sx = Math.sin(angle) * 1.74
          const sz = Math.cos(angle) * 1.74

          const bezelMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0x5c5347,
              emissive: 0x000000,
              emissiveIntensity: 0.4,
              metalness: 0.72,
              roughness: 0.34,
            }),
            "sealRing"
          )
          const bezel = new THREE.Mesh(bezelGeo, bezelMat)
          bezel.rotation.x = Math.PI / 2
          bezel.position.set(sx, 0.085, sz)
          ringGroup.add(bezel)

          const discHolder = new THREE.Group()
          discHolder.position.set(sx, 0.095, sz)

          const discMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0x535e69,
              emissive: 0x000000,
              emissiveIntensity: 0.45,
              metalness: 0.78,
              roughness: 0.32,
            }),
            "sealRing"
          )
          const discMesh = new THREE.Mesh(sealDiscGeo, discMat)
          discMesh.castShadow = true
          discHolder.add(discMesh)

          const topFaceMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              map: idx === 8 ? btcCoinTex : prevSealTex,
              metalness: 0.65,
              roughness: 0.28,
            }),
            "sealRing"
          )
          const topFace = new THREE.Mesh(medalGeo, topFaceMat)
          topFace.rotation.x = -Math.PI / 2
          topFace.position.y = 0.024
          discHolder.add(topFace)

          ringGroup.add(discHolder)
          sealVisuals.push({
            sealId: chapter.id,
            disc: discHolder,
            discMat,
            bezelMat,
            smoothLift: 0,
          })
        })

        group.add(ringGroup)
        registerPart({
          id: "sealRing",
          group: ringGroup,
          restPosition: [0, surfaceTopY + 0.06, -0.08],
          awayOffset: [0, -0.5, -0.35],
          accentMaterials: [srBrass],
        })

        // 4. FRONT SOVEREIGN VERIFIER MASTERY PLAQUE EASEL
        const plaqueGroup = new THREE.Group()
        const plStone = makeStoneMat("plaque")
        const plBasalt = makeBasaltMat("plaque")
        const plBrass = makeBrassMat("plaque")

        const easelPivot = new THREE.Group()
        easelPivot.rotation.x = -0.26
        plaqueGroup.add(easelPivot)

        const tablet = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.26, 0.66, 0.16, 4, 0.035)),
          plStone
        )
        tablet.castShadow = true
        tablet.receiveShadow = true
        easelPivot.add(tablet)

        const plRim = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.3, 0.065, 0.2, 2, 0.02)),
          plBrass
        )
        plRim.position.y = 0.34
        easelPivot.add(plRim)

        const plCrestMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: btcCoinTex,
            emissive: 0x422607,
            emissiveIntensity: 0.45,
            metalness: 0.78,
            roughness: 0.22,
            clearcoat: 0.35,
          }),
          "plaque"
        )
        const crestDisc = new THREE.Mesh(
          trackGeo(new THREE.CircleGeometry(0.115, 28)),
          plCrestMat
        )
        crestDisc.position.set(0, 0.21, 0.086)
        easelPivot.add(crestDisc)

        // 4 Horizontal mastery rank bars
        const masteryBarMats: InstanceType<typeof THREE.MeshPhysicalMaterial>[] = []
        const tierBarGeo = trackGeo(new RoundedBoxGeometry(0.22, 0.095, 0.045, 2, 0.015))
        for (let i = 0; i < 4; i++) {
          const bx = -0.375 + i * 0.25
          const housing = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.24, 0.115, 0.03, 2, 0.01)),
            plBasalt
          )
          housing.position.set(bx, 0.02, 0.082)
          easelPivot.add(housing)

          const barMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0x45505a,
              emissive: 0x000000,
              emissiveIntensity: 0.6,
              metalness: 0.72,
              roughness: 0.25,
            }),
            "plaque"
          )
          const bar = new THREE.Mesh(tierBarGeo, barMat)
          bar.position.set(bx, 0.02, 0.096)
          easelPivot.add(bar)
          masteryBarMats.push(barMat)
        }

        const plPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "POTVRDA ZNANJA"))
        const plPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: plPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "plaque"
        )
        const plPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.84, 0.14)),
          plPlaqueMat
        )
        plPlaque.position.set(0, -0.18, 0.086)
        easelPivot.add(plPlaque)

        group.add(plaqueGroup)
        registerPart({
          id: "plaque",
          group: plaqueGroup,
          restPosition: [0, surfaceTopY + 0.3, 1.62],
          awayOffset: [0, -0.5, 0.9],
          accentMaterials: [plBrass, ...masteryBarMats],
        })

        return {
          update(dt, t, state) {
            const sealSet = new Set(state.unlockedSeals)
            const quizSet = new Set(state.completedQuizzes)
            const allComplete = sealSet.size >= HOW_BITCOIN_CHAPTERS.length

            // 1. Stacked block turntable + coin hover
            stackGroup.rotation.y += dt * (allComplete || state.hasMinedBlock ? 0.34 : 0.14)
            coinGroup.rotation.y = t * 1.15
            coinGroup.position.y = 0.62 + Math.sin(t * 2.1) * 0.035

            for (let i = 0; i < layerMeshes.length; i++) {
              const unlocked = state.blockLayersUnlocked[i] || allComplete
              const baseY = layerConfigs[i].y
              const targetY = baseY + (unlocked ? 0.018 * (i + 1) : 0)
              layerMeshes[i].position.y +=
                (targetY - layerMeshes[i].position.y) * Math.min(1, dt * 6)
              layerMats[i].emissiveIntensity = unlocked ? 0.48 : 0.1
            }

            btcCoinMat.emissiveIntensity =
              state.hasMinedBlock || allComplete ? 0.85 : 0.35

            // 2. Vitrine cornice accent when fully completed
            gcBrass.emissive.setHex(allComplete ? 0x3b2407 : 0x1a1002)

            // 3. 9 Seal medallions rise & illuminate individually
            for (let i = 0; i < sealVisuals.length; i++) {
              const item = sealVisuals[i]
              const isSealOpen = sealSet.has(item.sealId)
              const isQuizOpen = quizSet.has(item.sealId)

              const targetLift = isSealOpen ? 1 : 0
              item.smoothLift +=
                (targetLift - item.smoothLift) * Math.min(1, dt * 8)
              item.disc.position.y = 0.095 + item.smoothLift * 0.085
              item.disc.rotation.y = isSealOpen ? t * 0.4 + i * 0.5 : 0

              if (isSealOpen) {
                item.discMat.color.setHex(0xe0a944)
                item.discMat.emissive.setHex(0x633b09)
                item.discMat.emissiveIntensity = 0.65
              } else {
                item.discMat.color.setHex(0x4b5661)
                item.discMat.emissive.setHex(0x000000)
                item.discMat.emissiveIntensity = 0.2
              }

              if (isQuizOpen) {
                item.bezelMat.color.setHex(0x287854)
                item.bezelMat.emissive.setHex(0x0f472d)
                item.bezelMat.emissiveIntensity = 0.9
              } else if (isSealOpen) {
                item.bezelMat.color.setHex(0xc87434)
                item.bezelMat.emissive.setHex(0x301604)
                item.bezelMat.emissiveIntensity = 0.45
              } else {
                item.bezelMat.color.setHex(0x4a4339)
                item.bezelMat.emissive.setHex(0x000000)
                item.bezelMat.emissiveIntensity = 0.1
              }
            }

            // 4. Mastery Plaque 4 rank bars
            for (let i = 0; i < masteryBarMats.length; i++) {
              const active = state.masteryLevel > i
              const mat = masteryBarMats[i]
              if (active) {
                if (state.masteryLevel === 4) {
                  mat.color.setHex(0x2d8a60)
                  mat.emissive.setHex(0x114c32)
                  mat.emissiveIntensity = 1.0
                } else {
                  mat.color.setHex(0xd4963f)
                  mat.emissive.setHex(0x5c3408)
                  mat.emissiveIntensity = 0.75
                }
              } else {
                mat.color.setHex(0x3f4954)
                mat.emissive.setHex(0x000000)
                mat.emissiveIntensity = 0.15
              }
            }
          },
        }
      }}
    />
  )
}
