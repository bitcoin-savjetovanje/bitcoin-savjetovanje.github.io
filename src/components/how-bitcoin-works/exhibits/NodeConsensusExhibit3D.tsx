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
  createTravertineTextures,
} from "../museumMaterials"

export type NodeConsensusVisualState = {
  lastWave: "accept" | "reject" | null
  lastCorrect: boolean | null
  lastBlockId: string | null
  solvedCount: number
  totalCandidates: number
  allSolved: boolean
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "userNode",
    label: "Vaš puni čvor",
    badge: "Bitcoin Core · Don't trust, verify",
    description:
      "Vaš vlastiti puni čvor stoji u krugu kao ravnopravan sudac bez središnjeg šefa: svaku transakciju i svaku subvenciju provjerava sam.",
    isolatePos: [0, 0.04, 0],
    isolateScale: 1.38,
    inlineIsolateScale: 1.14,
    callouts: [
      {
        id: "un-caliper",
        title: "Mjedeni šubler provjere",
        tag: "Vlastita verifikacija",
        detail:
          "Poput urarskog šublera, čvor samostalno mjeri zadovoljava li pristigli blok svako pravilo protokola.",
        anchor: [-0.24, 0.24, -0.02],
        side: "left",
        slot: 0,
      },
      {
        id: "un-plaque",
        title: "Postolje korisnikovog čvora",
        tag: "VAŠ PUNI ČVOR",
        detail:
          "Kad pokrenete Bitcoin Core, ne pitate tuđi poslužitelj koliko imate bitcoina ni jesu li pravila poštovana.",
        anchor: [-0.14, -0.26, 0.32],
        side: "left",
        slot: 1,
      },
      {
        id: "un-lens",
        title: "Statusna leća presude",
        tag: "Prihvaća / Odbija",
        detail:
          "Svijetli zeleno kad prosljeđuje valjan blok susjedima, a crveno čim zaustavi krivotvorinu.",
        anchor: [0.22, 0.36, 0.04],
        side: "right",
        slot: 0,
      },
      {
        id: "un-base",
        title: "Veza prema ravnopravnoj mreži",
        tag: "Peer-to-peer",
        detail:
          "Čak ni 99 % snage rudara ne može natjerati vaš čvor da prihvati blok s viškom kovanica.",
        anchor: [0.34, -0.14, 0.18],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "peerRing",
    label: "Krug 5 neovisnih čvorova",
    badge: "Zagreb · Zurich · Tokyo · Austin · Reykjavik",
    description:
      "Tisuće punih čvorova diljem svijeta čine ravnopravnu mrežu bez središnjeg prijestolja — valjani blokovi putuju kroz krug, a nevaljani staju na rubu.",
    isolatePos: [0, 0.02, 0.08],
    isolateScale: 1.12,
    inlineIsolateScale: 0.96,
    callouts: [
      {
        id: "pr-zagreb",
        title: "Neovisni čvorovi u regiji",
        tag: "Zagreb / Europa",
        detail:
          "Svaki čvor na drugom kraju svijeta vrti ista otvorena pravila konsenzusa bez potrebe za međusobnim povjerenjem.",
        anchor: [-1.24, 0.24, 0.56],
        side: "left",
        slot: 0,
      },
      {
        id: "pr-reykjavik",
        title: "Ravnopravni prsten bez vrha",
        tag: "Bez središnjeg servera",
        detail:
          "U sredini kruga nema središnje baze podataka ni „glavnog” čvora — svi sudionici jednako štite knjigu.",
        anchor: [-1.18, -0.14, -0.68],
        side: "left",
        slot: 1,
      },
      {
        id: "pr-tokyo",
        title: "Globalna otpornost",
        tag: "Tokyo / Amerika / Arktik",
        detail:
          "Isključite li bilo koji čvor, ostatak P2P prstena nastavlja bez ikakvog zastoja.",
        anchor: [0.16, 0.34, -1.38],
        side: "right",
        slot: 0,
      },
      {
        id: "pr-mesh",
        title: "Bakreni P2P kanali razmjene",
        tag: "Gossip protokol",
        detail:
          "Valjan blok širi se zelenim valom od susjeda do susjeda; nevaljan blok nitko ne prosljeđuje.",
        anchor: [1.22, 0.08, 0.52],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "candidate",
    label: "Pristigli blok kandidat",
    badge: "Rudar predlaže · Čvor sudi",
    description:
      "Rudar predlaže blok u središte kruga. Kliknete li „Prihvati” spušta se u knjigu, a na „Odbaci” biva fizički izbačen iznad crvene barijere.",
    isolatePos: [0, 0.04, 0],
    isolateScale: 1.32,
    inlineIsolateScale: 1.1,
    callouts: [
      {
        id: "cand-header",
        title: "Predloženi blok rudara",
        tag: "Kandidat A / B / C",
        detail:
          "Rudari samo predlažu kandidate za sljedeću stranicu knjige — nikada nemaju pravo mijenjati pravila.",
        anchor: [-0.32, 0.28, 0.06],
        side: "left",
        slot: 0,
      },
      {
        id: "cand-socket",
        title: "Oktogonalno ležište knjige",
        tag: "Mjesto potvrde",
        detail:
          "U knjigu ulazi isključivo blok koji prođe sva tri testa vašeg punog čvora.",
        anchor: [-0.46, -0.44, 0.26],
        side: "left",
        slot: 1,
      },
      {
        id: "cand-crown",
        title: "Coinbase i UTXO pečat",
        tag: "Strogi nadzor",
        detail:
          "Pokušaj izdavanja 50 BTC umjesto 3,125 BTC ili dvostrukog trošenja odmah ruši prijedlog.",
        anchor: [0.32, 0.42, -0.04],
        side: "right",
        slot: 0,
      },
      {
        id: "cand-shield",
        title: "Zaštitni obruč odbijanja",
        tag: "Nevažeći blok stoji vani",
        detail:
          "Kliknite „Odbaci” na Kand. B ili C i gledajte kako blok odskače iznad crvene barijere.",
        anchor: [0.5, -0.34, 0.28],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "rules",
    label: "Ploča pravila konsenzusa",
    badge: "PoW · 21M · UTXO",
    description:
      "Kamena stela s tri indikatora bilježi svaku vašu točnu presudu nad pristiglim blokovima (Kandidati A, B i C).",
    isolatePos: [0, 0.04, 0],
    isolateScale: 1.34,
    inlineIsolateScale: 1.12,
    callouts: [
      {
        id: "rul-pow",
        title: "1. Proof of Work prag",
        tag: "Uložena energija",
        detail:
          "Blok mora imati valjan SHA-256 otisak manji od trenutačnog cilja težine.",
        anchor: [-0.26, 0.34, 0.08],
        side: "left",
        slot: 0,
      },
      {
        id: "rul-plaque",
        title: "Klesana oznaka protokola",
        tag: "PRAVILA MREŽE",
        detail:
          "Kad točno procijenite sva tri kandidata, sva tri indikatora na steli svijetle zeleno.",
        anchor: [-0.14, -0.42, 0.16],
        side: "left",
        slot: 1,
      },
      {
        id: "rul-coinbase",
        title: "2. Dozvoljena subvencija",
        tag: "≤ 3,125 BTC",
        detail:
          "Nagrada rudaru ne smije premašiti trenutačni halving limit — inače cijeli blok ne vrijedi.",
        anchor: [0.3, 0.14, 0.08],
        side: "right",
        slot: 0,
      },
      {
        id: "rul-utxo",
        title: "3. Jedinstveni UTXO",
        tag: "Bez dvostrukog trošenja",
        detail:
          "Nijedna već potrošena kovanica ne smije se pojaviti ponovno u novom bloku.",
        anchor: [0.28, -0.14, 0.14],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function NodeConsensusExhibit3D({
  visualState,
}: {
  visualState: NodeConsensusVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/09-puni-cvor-suci.webp",
      alt: "Šest jednakih mjedenih šublera i utega raspoređenih u krug oko prazne bilježnice na mediteranskom vapnencu",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    if (visualState.allSolved) {
      return {
        label: "3/3 bloka točno presuđena · Konsenzus obranjen ✓",
        tone: "valid",
      }
    }
    if (visualState.lastWave === "reject") {
      return {
        label: `Blok odbačen na rubu (${visualState.solvedCount}/3 riješeno)`,
        tone: "invalid",
      }
    }
    if (visualState.lastWave === "accept") {
      return {
        label: `Blok prihvaćen u knjigu (${visualState.solvedCount}/3 riješeno) ✓`,
        tone: "valid",
      }
    }
    return {
      label: `Čeka presudu punog čvora (${visualState.solvedCount}/3 riješeno)`,
      tone: "copper",
    }
  }, [visualState.allSolved, visualState.lastWave, visualState.solvedCount])

  return (
    <MuseumStage3D<NodeConsensusVisualState>
      eyebrow="3D Eksponat 09 · Puni čvorovi i konsenzus"
      parts={PARTS}
      defaultSelectedPartId="candidate"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [3.95, 3.2, 5.75], target: [0.18, -0.02, 0.04] }}
      isolatedCamera={{
        pos: [2.85, 2.25, 3.85],
        target: [0, 0.1, 0],
        inlineScale: 1.15,
      }}
      buildScene={(ctx): MuseumSceneController<NodeConsensusVisualState> => {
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
          -1.0,
          3.45
        )

        const travertine = createTravertineTextures(THREE, 9101)
        const basalt = createBasaltSlateTextures(THREE, 9102)
        trackBundle(travertine)
        trackBundle(basalt)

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
              clearcoat: 0.26,
            }),
            scope
          )

        const makeCopperMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xc57432,
              emissive: 0x241004,
              metalness: 0.86,
              roughness: 0.26,
              clearcoat: 0.22,
            }),
            scope
          )

        // Reusable node caliper builder
        const baseCylGeo = trackGeo(new THREE.CylinderGeometry(0.28, 0.32, 0.16, 28))
        const spireGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.075, 0.44, 16))
        const armGeo = trackGeo(new RoundedBoxGeometry(0.42, 0.065, 0.09, 2, 0.015))
        const jawGeo = trackGeo(new RoundedBoxGeometry(0.065, 0.22, 0.09, 2, 0.015))
        const lensGeo = trackGeo(new THREE.OctahedronGeometry(0.11, 1))

        // 1. USER FULL NODE (Front-center of circle as an equal verifier)
        const userGroup = new THREE.Group()
        const uBasalt = makeBasaltMat("userNode")
        const uBrass = makeBrassMat("userNode")
        const uLensMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd4963f,
            emissive: 0x6b3e0d,
            emissiveIntensity: 0.75,
            metalness: 0.55,
            roughness: 0.2,
          }),
          "userNode"
        )

        const uBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.84, 0.18, 0.62, 4, 0.04)),
          uBasalt
        )
        uBase.position.y = -0.26
        uBase.castShadow = true
        uBase.receiveShadow = true
        userGroup.add(uBase)

        const uPlinth = new THREE.Mesh(baseCylGeo, uBrass)
        uPlinth.position.y = -0.1
        uPlinth.castShadow = true
        userGroup.add(uPlinth)

        const uSpire = new THREE.Mesh(spireGeo, uBrass)
        uSpire.position.y = 0.14
        uSpire.castShadow = true
        userGroup.add(uSpire)

        const uArm = new THREE.Mesh(armGeo, uBrass)
        uArm.position.y = 0.34
        uArm.castShadow = true
        userGroup.add(uArm)

        for (const jx of [-0.18, 0.18]) {
          const jaw = new THREE.Mesh(jawGeo, uBrass)
          jaw.position.set(jx, 0.22, 0)
          userGroup.add(jaw)
        }

        const userLens = new THREE.Mesh(lensGeo, uLensMat)
        userLens.position.y = 0.42
        userGroup.add(userLens)

        const uPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "VAŠ PUNI ČVOR"))
        const uPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: uPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "userNode"
        )
        const uPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.68, 0.12)),
          uPlaqueMat
        )
        uPlaque.position.set(0, -0.26, 0.316)
        userGroup.add(uPlaque)

        group.add(userGroup)
        registerPart({
          id: "userNode",
          group: userGroup,
          restPosition: [0, surfaceTopY + 0.35, 1.32],
          awayOffset: [0, -0.5, 0.9],
          accentMaterials: [uBrass, uLensMat],
        })

        // 2. RING OF 5 EQUAL PEER FULL NODES (Symmetrical P2P perimeter, no central king)
        const peerGroup = new THREE.Group()
        const pBasalt = makeBasaltMat("peerRing")
        const pBrass = makeBrassMat("peerRing")
        const pCopper = makeCopperMat("peerRing")
        const pPulseMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xc87434,
            emissive: 0x3b1f09,
            emissiveIntensity: 0.55,
            metalness: 0.85,
            roughness: 0.22,
          }),
          "peerRing"
        )

        const meshRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(1.42, 0.032, 12, 72)),
          pPulseMat
        )
        meshRing.rotation.x = Math.PI / 2
        meshRing.position.y = -0.22
        peerGroup.add(meshRing)

        const peerPositions: [number, number][] = [
          [1.23, 0.71], // Zurich (60 deg)
          [1.23, -0.71], // Austin (120 deg)
          [0, -1.42], // Tokyo (180 deg)
          [-1.23, -0.71], // Reykjavik (240 deg)
          [-1.23, 0.71], // Zagreb (300 deg)
        ]

        const peerJewels: InstanceType<typeof THREE.Mesh>[] = []
        const peerJewelMats: InstanceType<typeof THREE.MeshPhysicalMaterial>[] = []

        for (let i = 0; i < peerPositions.length; i++) {
          const [px, pz] = peerPositions[i]
          const node = new THREE.Group()
          node.position.set(px, -0.18, pz)
          // Face subtly toward center arena without forming hierarchy
          node.rotation.y = Math.atan2(-px, -pz)

          const base = new THREE.Mesh(baseCylGeo, pBasalt)
          base.position.y = -0.08
          base.castShadow = true
          base.receiveShadow = true
          node.add(base)

          const spire = new THREE.Mesh(spireGeo, pBrass)
          spire.position.y = 0.14
          spire.scale.setScalar(0.88)
          spire.castShadow = true
          node.add(spire)

          const arm = new THREE.Mesh(armGeo, pCopper)
          arm.position.y = 0.3
          arm.scale.setScalar(0.84)
          node.add(arm)

          const jewelMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xc57432,
              emissive: 0x381905,
              emissiveIntensity: 0.65,
              metalness: 0.65,
              roughness: 0.2,
            }),
            "peerRing"
          )
          const jewel = new THREE.Mesh(lensGeo, jewelMat)
          jewel.position.y = 0.39
          jewel.scale.setScalar(0.82)
          node.add(jewel)

          peerJewels.push(jewel)
          peerJewelMats.push(jewelMat)
          peerGroup.add(node)
        }

        group.add(peerGroup)
        registerPart({
          id: "peerRing",
          group: peerGroup,
          restPosition: [0, surfaceTopY + 0.34, -0.1],
          awayOffset: [0, -0.5, -0.8],
          accentMaterials: [pBrass, pPulseMat],
        })

        // 3. CANDIDATE BLOCK & REJECTION BARRIER ARENA (Center of circle)
        const candGroup = new THREE.Group()
        const cStone = makeStoneMat("candidate")
        const cBasalt = makeBasaltMat("candidate")
        const cBrass = makeBrassMat("candidate")

        // Octagonal floor socket in middle of ring
        const floorSocket = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.68, 0.74, 0.1, 8)),
          cStone
        )
        floorSocket.position.y = -0.46
        floorSocket.receiveShadow = true
        candGroup.add(floorSocket)

        const shieldMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xc57432,
            emissive: 0x261205,
            emissiveIntensity: 0.35,
            metalness: 0.72,
            roughness: 0.26,
          }),
          "candidate"
        )
        const shieldRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.62, 0.036, 12, 48)),
          shieldMat
        )
        shieldRing.rotation.x = Math.PI / 2
        shieldRing.position.y = -0.39
        candGroup.add(shieldRing)

        // Incoming Candidate Block mesh
        const blockWrap = new THREE.Group()
        const blockBody = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.66, 0.56, 0.66, 4, 0.045)),
          cBasalt
        )
        blockBody.castShadow = true
        blockBody.receiveShadow = true
        blockWrap.add(blockBody)

        const blockBandMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd4963f,
            emissive: 0x422508,
            emissiveIntensity: 0.6,
            metalness: 0.8,
            roughness: 0.24,
          }),
          "candidate"
        )
        const bandMesh = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.7, 0.08, 0.7, 2, 0.02)),
          blockBandMat
        )
        bandMesh.position.y = 0.22
        blockWrap.add(bandMesh)

        const candSealTex = trackTex(createSealMedallionTexture(THREE, "prev-seal"))
        const candSealMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: candSealTex,
            metalness: 0.65,
            roughness: 0.3,
          }),
          "candidate"
        )
        const candDisc = new THREE.Mesh(
          trackGeo(new THREE.CircleGeometry(0.16, 28)),
          candSealMat
        )
        candDisc.position.set(0, 0.0, 0.336)
        blockWrap.add(candDisc)

        const candPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "BLOK KANDIDAT"))
        const candPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: candPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "candidate"
        )
        const candPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.56, 0.11)),
          candPlaqueMat
        )
        candPlaque.position.set(0, -0.2, 0.336)
        blockWrap.add(candPlaque)

        candGroup.add(blockWrap)

        group.add(candGroup)
        registerPart({
          id: "candidate",
          group: candGroup,
          restPosition: [0, surfaceTopY + 0.52, -0.1],
          awayOffset: [0, 0.55, 0],
          accentMaterials: [cBrass, blockBandMat, shieldMat],
        })

        // 4. CONSENSUS RULES STELE WITH 3 PROGRESS JEWELS (Right Flank)
        const rulesGroup = new THREE.Group()
        const rStone = makeStoneMat("rules")
        const rBasalt = makeBasaltMat("rules")
        const rBrass = makeBrassMat("rules")

        const rStele = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.78, 0.98, 0.22, 4, 0.035)),
          rStone
        )
        rStele.castShadow = true
        rStele.receiveShadow = true
        rulesGroup.add(rStele)

        const rFrame = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.82, 0.08, 0.26, 2, 0.02)),
          rBrass
        )
        rFrame.position.y = 0.5
        rulesGroup.add(rFrame)

        const ruleJewelMats: InstanceType<typeof THREE.MeshPhysicalMaterial>[] = []
        const barGeo = trackGeo(new RoundedBoxGeometry(0.54, 0.14, 0.05, 2, 0.015))
        const bulbGeo = trackGeo(new THREE.SphereGeometry(0.052, 16, 16))
        for (let i = 0; i < 3; i++) {
          const ry = 0.28 - i * 0.21
          const bar = new THREE.Mesh(barGeo, rBasalt)
          bar.position.set(0, ry, 0.11)
          rulesGroup.add(bar)

          const bulbMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xc57432,
              emissive: 0x3b1e06,
              emissiveIntensity: 0.45,
              metalness: 0.45,
              roughness: 0.22,
            }),
            "rules"
          )
          const bulb = new THREE.Mesh(bulbGeo, bulbMat)
          bulb.position.set(0.19, ry, 0.145)
          rulesGroup.add(bulb)
          ruleJewelMats.push(bulbMat)
        }

        const rPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "PRAVILA MREŽE"))
        const rPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: rPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "rules"
        )
        const rPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.62, 0.12)),
          rPlaqueMat
        )
        rPlaque.position.set(0, -0.36, 0.115)
        rulesGroup.add(rPlaque)

        rulesGroup.rotation.y = -0.45
        group.add(rulesGroup)
        registerPart({
          id: "rules",
          group: rulesGroup,
          restPosition: [2.04, surfaceTopY + 0.52, 0.62],
          awayOffset: [1.0, -0.4, 0.4],
          accentMaterials: [rBrass, ...ruleJewelMats],
        })

        let smoothBlockY = 0.12
        let smoothRejectTilt = 0

        return {
          update(dt, t, state) {
            const wave = state.lastWave

            // 1. User node lens spin + color feedback
            userLens.rotation.y += dt * (wave ? 1.4 : 0.7)
            if (wave === "accept") {
              uLensMat.color.setHex(0x287854)
              uLensMat.emissive.setHex(0x0f472d)
              uLensMat.emissiveIntensity = 1.05
            } else if (wave === "reject") {
              uLensMat.color.setHex(0xb83828)
              uLensMat.emissive.setHex(0x63160d)
              uLensMat.emissiveIntensity = 1.15
            } else {
              uLensMat.color.setHex(0xd4963f)
              uLensMat.emissive.setHex(0x522e09)
              uLensMat.emissiveIntensity = 0.65
            }

            // 2. Peer ring P2P gossip wave vs rejection firewall
            if (wave === "accept") {
              pPulseMat.color.setHex(0x287854)
              pPulseMat.emissive.setHex(0x10472e)
              pPulseMat.emissiveIntensity = 0.85 + Math.sin(t * 4) * 0.2
            } else if (wave === "reject") {
              pPulseMat.color.setHex(0xb83828)
              pPulseMat.emissive.setHex(0x58140c)
              pPulseMat.emissiveIntensity = 0.7 + Math.sin(t * 5) * 0.25
            } else {
              pPulseMat.color.setHex(0xc87434)
              pPulseMat.emissive.setHex(0x3b1f09)
              pPulseMat.emissiveIntensity = 0.5
            }

            for (let i = 0; i < peerJewels.length; i++) {
              peerJewels[i].rotation.y = t * 0.8 + i * 0.7
              const mat = peerJewelMats[i]
              if (wave === "accept") {
                const wavePulse = 0.7 + Math.sin(t * 5 - i * 0.8) * 0.3
                mat.color.setHex(0x2d8a60)
                mat.emissive.setHex(0x124c32)
                mat.emissiveIntensity = wavePulse
              } else if (wave === "reject") {
                mat.color.setHex(0x2d7856)
                mat.emissive.setHex(0x0f3b27)
                mat.emissiveIntensity = 0.55
              } else {
                mat.color.setHex(0xc57432)
                mat.emissive.setHex(0x381905)
                mat.emissiveIntensity = 0.5
              }
            }

            // 3. Candidate block: settles cleanly into socket on accept, recoils upward on reject
            const targetY =
              wave === "accept"
                ? -0.14
                : wave === "reject"
                  ? 0.42 + Math.sin(t * 3.4) * 0.04
                  : 0.1 + Math.sin(t * 1.8) * 0.04
            const targetTilt = wave === "reject" ? 1 : 0
            smoothBlockY += (targetY - smoothBlockY) * Math.min(1, dt * 7)
            smoothRejectTilt +=
              (targetTilt - smoothRejectTilt) * Math.min(1, dt * 7)

            blockWrap.position.y = smoothBlockY
            blockWrap.rotation.z = smoothRejectTilt * 0.26
            blockWrap.rotation.x = smoothRejectTilt * -0.18
            blockWrap.rotation.y =
              wave === "accept" ? 0 : Math.sin(t * 0.7) * 0.18

            if (wave === "accept") {
              blockBandMat.color.setHex(0x287854)
              blockBandMat.emissive.setHex(0x0f472d)
              shieldMat.color.setHex(0x287854)
              shieldMat.emissive.setHex(0x0f472d)
              shieldMat.emissiveIntensity = 0.8
            } else if (wave === "reject") {
              blockBandMat.color.setHex(0xb83828)
              blockBandMat.emissive.setHex(0x63160d)
              shieldMat.color.setHex(0xb83828)
              shieldMat.emissive.setHex(0x6e150b)
              shieldMat.emissiveIntensity = 1.05
            } else {
              blockBandMat.color.setHex(0xd4963f)
              blockBandMat.emissive.setHex(0x422508)
              shieldMat.color.setHex(0xc57432)
              shieldMat.emissive.setHex(0x261205)
              shieldMat.emissiveIntensity = 0.35
            }

            // 4. Stele rules 3 status bulbs light up as solvedCount reaches 3
            for (let i = 0; i < 3; i++) {
              const lit = state.solvedCount > i
              const mat = ruleJewelMats[i]
              if (lit) {
                mat.color.setHex(0x2d8a60)
                mat.emissive.setHex(0x134e34)
                mat.emissiveIntensity = state.allSolved ? 1.15 : 0.85
              } else {
                mat.color.setHex(0xc57432)
                mat.emissive.setHex(0x3b1e06)
                mat.emissiveIntensity = 0.4
              }
            }
          },
        }
      }}
    />
  )
}
