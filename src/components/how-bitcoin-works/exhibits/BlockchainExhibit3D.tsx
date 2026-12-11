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
} from "../museumMaterials"

export type BlockchainVisualState = {
  validFlags: readonly boolean[]
  firstBrokenIndex: number
  allValid: boolean
  networkBlocksAhead: number
  blockHashes: readonly string[]
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "genesis",
    label: "Blok #1 · Temelj",
    badge: "PrevHash: 0000...",
    description:
      "Prvi klesani blok u nizu sidri cijeli suhozid za nultu točku. Svaki sljedeći blok oslanja se na njegov kriptografski otisak.",
    isolatePos: [0, 0.08, 0],
    isolateScale: 1.28,
    inlineIsolateScale: 1.08,
    callouts: [
      {
        id: "gen-header",
        title: "Bazaltno zaglavlje #1",
        tag: "PrevHash = 0000...",
        detail:
          "Temeljni blok nosi početni otisak i sidri cijeli lanac — bez valjanog temelja nema povjerenja u ostatak niza.",
        anchor: [-0.42, 0.36, 0.12],
        side: "left",
        slot: 0,
      },
      {
        id: "gen-plaque",
        title: "Klesana pločica Bloka #1",
        tag: "BLOK #1",
        detail:
          "U ovom bloku zapisane su početne transakcije. Ako ga ostavite netaknutim, ostaje čvrsto usidren u zelenom.",
        anchor: [-0.22, -0.28, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "gen-body",
        title: "Vapnenačko tijelo bloka",
        tag: "Podaci transakcija",
        detail:
          "Poput teškog kamena u dalmatinskom suhozidu, svaki blok nosi nepromjenjive zapise zaključane svojim otiskom.",
        anchor: [0.42, 0.34, -0.08],
        side: "right",
        slot: 0,
      },
      {
        id: "gen-anchor",
        title: "Brončani nosač temelja",
        tag: "Čvrsta baza",
        detail:
          "Svi blokovi koji dolaze kasnije grade se upravo na ovom prvom otisku.",
        anchor: [0.44, -0.3, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "tamperTarget",
    label: "Blok #2 · Meta izmjene",
    badge: "Bakreni klin prevHash",
    description:
      "Kliknete li „Krivotvorite Blok #2”, mijenja se njegov otisak: bakreni klin puca iz ležišta, a kamen ispada iz ravnoteže.",
    isolatePos: [0, 0.08, 0],
    isolateScale: 1.28,
    inlineIsolateScale: 1.08,
    callouts: [
      {
        id: "tam-dowel",
        title: "Bakreni klin prevHash (#1 → #2)",
        tag: "Kriptografska spona",
        detail:
          "Bakreni klin fizički spaja Blok #2 s otiskom Bloka #1. Kad promijenite Blok #2, klin iskače jer njegov novi otisak više ne pristaje lancu.",
        anchor: [-0.56, 0.08, 0.08],
        side: "left",
        slot: 0,
      },
      {
        id: "tam-plaque",
        title: "Oznaka Bloka #2",
        tag: "BLOK #2",
        detail:
          "Uredite tekst u Bloku #2 ili kliknite „Krivotvorite Blok #2” i gledajte kako blok odmah pocrveni i nagne se.",
        anchor: [-0.14, -0.28, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "tam-header",
        title: "Napuklo zaglavlje izmjene",
        tag: "Efekt lavine",
        detail:
          "Promjena samo jednog slova u podacima mijenja cijeli SHA-256 otisak ovog bloka.",
        anchor: [0.42, 0.38, -0.06],
        side: "right",
        slot: 0,
      },
      {
        id: "tam-seal",
        title: "Statusna traka valjanosti",
        tag: "Zeleno → Crveno",
        detail:
          "Zelena traka znači valjan PoW i vezu; crvena znači da je blok krivotvoren ili neizrudaren.",
        anchor: [0.44, -0.14, 0.34],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "dominoChain",
    label: "Blokovi #3 i #4 · Domino efekt",
    badge: "Kaskadni prekid",
    description:
      "Iako niste taknuli Blokove #3 i #4, oba se ruše čim se izmijeni Blok #2 jer nose njegov stari prevHash.",
    isolatePos: [0, 0.06, 0],
    isolateScale: 1.15,
    inlineIsolateScale: 0.98,
    callouts: [
      {
        id: "dom-dowel23",
        title: "Prekinuta spona #2 → #3",
        tag: "Slomljeni prevHash",
        detail:
          "Blok #3 i dalje čuva stari otisak Bloka #2, koji više ne odgovara izmijenjenom Bloku #2.",
        anchor: [-1.1, 0.14, 0.1],
        side: "left",
        slot: 0,
      },
      {
        id: "dom-b3",
        title: "Kaskadno srušeni Blok #3",
        tag: "Domino učinak",
        detail:
          "Ne možete tiho prepraviti prošlost: jedan lažni kamen ruši svaki sloj suhozida iznad njega.",
        anchor: [-0.56, -0.28, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "dom-dowel34",
        title: "Spona #3 → #4",
        tag: "Lančana reakcija",
        detail:
          "Kaskada se nastavlja do vrha lanca sve dok ne ponovite Proof of Work za svaki pojedini blok.",
        anchor: [0.02, 0.36, -0.04],
        side: "right",
        slot: 0,
      },
      {
        id: "dom-b4",
        title: "Vrh napadačevog niza (#4)",
        tag: "Traži ponovni PoW",
        detail:
          "Kad kliknete „Ponovno izrudarite lanac”, oba se kamena ravnaju, ali to zahtijeva ogroman rad.",
        anchor: [0.62, -0.22, 0.4],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "honestChain",
    label: "Pošteni lanac mreže",
    badge: "Najveći kumulativni rad",
    description:
      "Dok napadač iznova rudari Blokove #2–#4, pošteni rudari svijeta već grade Blokove #5 i #6 naprijed — zato prekrajanje prošlosti propada.",
    isolatePos: [0, 0.06, 0],
    isolateScale: 1.18,
    inlineIsolateScale: 1.0,
    callouts: [
      {
        id: "hon-b5",
        title: "Pošteni Blok #5 mreže",
        tag: "Utrka u stvarnom vremenu",
        detail:
          "Čim ponovno izrudarite svoj niz, poštena globalna mreža već odmiče naprijed s novim blokovima.",
        anchor: [-0.62, 0.4, 0.08],
        side: "left",
        slot: 0,
      },
      {
        id: "hon-rail",
        title: "Kamena tračnica glavnog lanca",
        tag: "Chainwork",
        detail:
          "Čvorovi ne biraju samo dulji niz, nego granu s najvećim kumulativnim Proof of Work radom.",
        anchor: [-0.32, -0.22, 0.36],
        side: "left",
        slot: 1,
      },
      {
        id: "hon-b6",
        title: "Pošteni Blok #6+",
        tag: "6 potvrda = sigurnost",
        detail:
          "Što više poštenih blokova stoji iza vaše transakcije, to bi napadač trebao veću svjetsku energiju da ih dostigne.",
        anchor: [0.62, 0.42, 0.08],
        side: "right",
        slot: 0,
      },
      {
        id: "hon-bridge",
        title: "Bakrena spona prednosti",
        tag: "Nepremostivi zaostatak",
        detail:
          "Bez kontrole većine svjetskog hashratea krivotvoritelj nikad ne može prestići pošteni lanac.",
        anchor: [0.46, -0.18, 0.34],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function BlockchainExhibit3D({
  visualState,
}: {
  visualState: BlockchainVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/07-lanac-suhozid.webp",
      alt: "Precizno isklesani blokovi mediteranskog vapnenca međusobno povezani bakrenim klinovima uz mirno more u pozadini",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    if (visualState.allValid) {
      return visualState.networkBlocksAhead > 0
        ? {
            label: `Lanac izrudaren · Poštena mreža već na #${4 + visualState.networkBlocksAhead}!`,
            tone: "copper",
          }
        : {
            label: "Lanac cjelovit · 4/4 bloka povezana ✓",
            tone: "valid",
          }
    }
    return {
      label: `Prekid od Bloka #${visualState.firstBrokenIndex + 1} · Klinovi izbačeni ✕`,
      tone: "invalid",
    }
  }, [
    visualState.allValid,
    visualState.firstBrokenIndex,
    visualState.networkBlocksAhead,
  ])

  return (
    <MuseumStage3D<BlockchainVisualState>
      eyebrow="3D Eksponat 07 · Lanac blokova i nepromjenjivost"
      parts={PARTS}
      defaultSelectedPartId="tamperTarget"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [3.9, 3.05, 6.25], target: [0.02, -0.12, -0.05] }}
      isolatedCamera={{
        pos: [2.95, 2.25, 3.95],
        target: [0, 0.08, 0],
        inlineScale: 1.16,
      }}
      buildScene={(ctx): MuseumSceneController<BlockchainVisualState> => {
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
          -0.98,
          3.45
        )

        const travertine = createTravertineTextures(THREE, 7101)
        const basalt = createBasaltSlateTextures(THREE, 7102)
        trackBundle(travertine)
        trackBundle(basalt)

        const makeStoneMat = (scope: string, tint = 0xe8ddc6) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: tint,
              map: travertine.map,
              bumpMap: travertine.bumpMap,
              bumpScale: 0.032,
              roughness: 0.84,
              metalness: 0.04,
            }),
            scope
          )

        const makeHeaderMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0x1e2c3a,
              map: basalt.map,
              bumpMap: basalt.bumpMap,
              bumpScale: 0.022,
              roughness: 0.68,
              metalness: 0.16,
            }),
            scope
          )

        const makeCopperMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xc87434,
              emissive: 0x261205,
              metalness: 0.86,
              roughness: 0.25,
              clearcoat: 0.26,
            }),
            scope
          )

        const makeStatusMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0x24674d,
              emissive: 0x0f3b2a,
              emissiveIntensity: 0.65,
              metalness: 0.35,
              roughness: 0.32,
            }),
            scope
          )

        const bodyGeo = trackGeo(new RoundedBoxGeometry(0.84, 0.72, 0.76, 4, 0.045))
        const capGeo = trackGeo(new RoundedBoxGeometry(0.88, 0.16, 0.8, 3, 0.03))
        const stripGeo = trackGeo(new RoundedBoxGeometry(0.86, 0.055, 0.78, 2, 0.015))
        const collarGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20))
        const pinGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.46, 20))
        const pinHeadGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 16))
        const plaqueGeo = trackGeo(new THREE.PlaneGeometry(0.64, 0.14))

        const makeStoneBlock = (scope: string, label: string, tint = 0xeee4ce) => {
          const blockRoot = new THREE.Group()
          const stoneMat = makeStoneMat(scope, tint)
          const headerMat = makeHeaderMat(scope)
          const statusMat = makeStatusMat(scope)

          const body = new THREE.Mesh(bodyGeo, stoneMat)
          body.castShadow = true
          body.receiveShadow = true
          blockRoot.add(body)

          const cap = new THREE.Mesh(capGeo, headerMat)
          cap.position.y = 0.42
          cap.castShadow = true
          cap.receiveShadow = true
          blockRoot.add(cap)

          const strip = new THREE.Mesh(stripGeo, statusMat)
          strip.position.y = 0.325
          blockRoot.add(strip)

          // Brass side port collar where prevHash dowel locks in
          const collarMat = makeCopperMat(scope)
          const collarL = new THREE.Mesh(collarGeo, collarMat)
          collarL.rotation.z = Math.PI / 2
          collarL.position.set(-0.42, 0.08, 0)
          const collarR = new THREE.Mesh(collarGeo, collarMat)
          collarR.rotation.z = Math.PI / 2
          collarR.position.set(0.42, 0.08, 0)
          blockRoot.add(collarL, collarR)

          const plaqueTex = trackTex(createBrassPlaqueTexture(THREE, label))
          const plaqueMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              map: plaqueTex,
              metalness: 0.78,
              roughness: 0.3,
            }),
            scope
          )
          const plaque = new THREE.Mesh(plaqueGeo, plaqueMat)
          plaque.position.set(0, -0.2, 0.386)
          blockRoot.add(plaque)

          return {
            blockRoot,
            stoneMat,
            headerMat,
            statusMat,
            collarMat,
          }
        }

        const makeDowel = (scope: string) => {
          const dGroup = new THREE.Group()
          const copperMat = makeCopperMat(scope)
          const rod = new THREE.Mesh(pinGeo, copperMat)
          rod.rotation.z = Math.PI / 2
          rod.castShadow = true
          dGroup.add(rod)

          const head = new THREE.Mesh(pinHeadGeo, copperMat)
          head.rotation.z = Math.PI / 2
          head.position.x = 0.0
          dGroup.add(head)

          return { dGroup, copperMat }
        }

        const wallY = surfaceTopY + 0.44

        // 1. GENESIS BLOCK #1 (Left)
        const genesisGroup = new THREE.Group()
        const b1 = makeStoneBlock("genesis", "BLOK #1")
        genesisGroup.add(b1.blockRoot)

        const plinthRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.48, 0.032, 12, 36)),
          b1.collarMat
        )
        plinthRing.rotation.x = Math.PI / 2
        plinthRing.position.y = -0.37
        genesisGroup.add(plinthRing)

        group.add(genesisGroup)
        registerPart({
          id: "genesis",
          group: genesisGroup,
          restPosition: [-1.74, wallY, 0.28],
          awayOffset: [-0.8, -0.4, 0.3],
          accentMaterials: [b1.statusMat, b1.collarMat],
        })

        // 2. TAMPER TARGET BLOCK #2 + DOWEL #1->#2
        const tamperGroup = new THREE.Group()
        const b2 = makeStoneBlock("tamperTarget", "BLOK #2")
        tamperGroup.add(b2.blockRoot)

        const dowel12 = makeDowel("tamperTarget")
        dowel12.dGroup.position.set(-0.58, 0.08, 0)
        tamperGroup.add(dowel12.dGroup)

        group.add(tamperGroup)
        registerPart({
          id: "tamperTarget",
          group: tamperGroup,
          restPosition: [-0.58, wallY, 0.28],
          awayOffset: [0, -0.5, 0.5],
          accentMaterials: [b2.statusMat, dowel12.copperMat],
        })

        // 3. DOMINO CHAIN BLOCKS #3 & #4 + DOWELS #2->#3 & #3->#4
        const dominoGroup = new THREE.Group()
        const b3 = makeStoneBlock("dominoChain", "BLOK #3")
        b3.blockRoot.position.set(-0.58, 0, 0)
        dominoGroup.add(b3.blockRoot)

        const b4 = makeStoneBlock("dominoChain", "BLOK #4")
        b4.blockRoot.position.set(0.58, 0, 0)
        dominoGroup.add(b4.blockRoot)

        const dowel23 = makeDowel("dominoChain")
        dowel23.dGroup.position.set(-1.16, 0.08, 0)
        dominoGroup.add(dowel23.dGroup)

        const dowel34 = makeDowel("dominoChain")
        dowel34.dGroup.position.set(0, 0.08, 0)
        dominoGroup.add(dowel34.dGroup)

        group.add(dominoGroup)
        registerPart({
          id: "dominoChain",
          group: dominoGroup,
          restPosition: [1.16, wallY, 0.28],
          awayOffset: [0.9, -0.4, 0.4],
          accentMaterials: [b3.statusMat, b4.statusMat, dowel23.copperMat],
        })

        // 4. HONEST GLOBAL NETWORK CHAIN (#5 & #6 on elevated rear track)
        const honestGroup = new THREE.Group()
        const honestRailMat = makeHeaderMat("honestChain")
        const railMesh = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.5, 0.14, 0.96, 3, 0.03)),
          honestRailMat
        )
        railMesh.position.set(0, -0.38, 0)
        railMesh.receiveShadow = true
        honestGroup.add(railMesh)

        const b5 = makeStoneBlock("honestChain", "MREŽA #5", 0xf2e8cf)
        b5.blockRoot.position.set(-0.6, 0.06, 0)
        b5.statusMat.color.setHex(0xd4963f)
        b5.statusMat.emissive.setHex(0x6b3e0d)
        honestGroup.add(b5.blockRoot)

        const b6 = makeStoneBlock("honestChain", "MREŽA #6", 0xf2e8cf)
        b6.blockRoot.position.set(0.6, 0.06, 0)
        b6.statusMat.color.setHex(0xd4963f)
        b6.statusMat.emissive.setHex(0x6b3e0d)
        honestGroup.add(b6.blockRoot)

        const dowel56 = makeDowel("honestChain")
        dowel56.dGroup.position.set(0, 0.14, 0)
        honestGroup.add(dowel56.dGroup)

        group.add(honestGroup)
        registerPart({
          id: "honestChain",
          group: honestGroup,
          restPosition: [0.46, wallY + 0.12, -1.08],
          awayOffset: [0, -0.5, -0.8],
          accentMaterials: [b5.statusMat, b6.statusMat, dowel56.copperMat],
        })

        // Smooth animation state variables
        const smoothValid = [1, 1, 1, 1]
        let honestRise = 0

        return {
          update(dt, t, state) {
            const flags = state.validFlags
            for (let i = 0; i < 4; i++) {
              const target = flags[i] !== false ? 1 : 0
              smoothValid[i] += (target - smoothValid[i]) * Math.min(1, dt * 8)
            }

            const applyBlockState = (
              block: ReturnType<typeof makeStoneBlock>,
              validAmt: number,
              phaseOffset: number,
              baseX: number,
              baseY = 0
            ) => {
              const invalidAmt = 1 - validAmt
              block.blockRoot.position.x = baseX
              block.blockRoot.position.y =
                baseY + invalidAmt * (0.14 + Math.sin(t * 2.8 + phaseOffset) * 0.025)
              block.blockRoot.position.z = invalidAmt * (0.16 + phaseOffset * 0.04)
              block.blockRoot.rotation.z =
                invalidAmt * (phaseOffset % 2 === 0 ? -0.14 : 0.13)
              block.blockRoot.rotation.x = invalidAmt * 0.11

              // Blend stone tint and status color (valid emerald #24674d -> broken crimson #b83828)
              block.statusMat.color.setRGB(
                0.14 + invalidAmt * 0.58,
                0.4 * validAmt + 0.19 * invalidAmt,
                0.3 * validAmt + 0.16 * invalidAmt
              )
              block.statusMat.emissive.setRGB(
                0.05 * validAmt + 0.35 * invalidAmt,
                0.24 * validAmt + 0.05 * invalidAmt,
                0.16 * validAmt + 0.04 * invalidAmt
              )
              block.statusMat.emissiveIntensity = 0.55 + invalidAmt * 0.55

              block.stoneMat.color.setRGB(
                0.93 * validAmt + 0.96 * invalidAmt,
                0.88 * validAmt + 0.74 * invalidAmt,
                0.8 * validAmt + 0.71 * invalidAmt
              )
            }

            applyBlockState(b1, smoothValid[0], 0, 0)
            applyBlockState(b2, smoothValid[1], 1, 0)
            applyBlockState(b3, smoothValid[2], 2, -0.58)
            applyBlockState(b4, smoothValid[3], 3, 0.58)

            // Retract / snap copper dowels out when downstream block becomes invalid
            const updateDowel = (
              dowel: ReturnType<typeof makeDowel>,
              linkValid: number,
              tiltDir: number
            ) => {
              const broken = 1 - linkValid
              dowel.dGroup.position.z = broken * 0.34
              dowel.dGroup.position.y = 0.08 + broken * 0.18
              dowel.dGroup.rotation.y = broken * 0.45 * tiltDir
              dowel.copperMat.color.setRGB(
                0.78 * linkValid + 0.76 * broken,
                0.45 * linkValid + 0.2 * broken,
                0.2 * linkValid + 0.16 * broken
              )
              dowel.copperMat.emissive.setRGB(
                0.14 * linkValid + 0.42 * broken,
                0.07 * linkValid + 0.04 * broken,
                0.02
              )
            }

            updateDowel(dowel12, Math.min(smoothValid[0], smoothValid[1]), -1)
            updateDowel(dowel23, Math.min(smoothValid[1], smoothValid[2]), 1)
            updateDowel(dowel34, Math.min(smoothValid[2], smoothValid[3]), -1)

            // Honest global network blocks step up proudly when networkBlocksAhead > 0
            const aheadTarget = state.networkBlocksAhead > 0 ? 1 : 0.2
            honestRise += (aheadTarget - honestRise) * Math.min(1, dt * 6)
            const liftY = (honestRise - 0.2) * 0.22
            b5.blockRoot.position.y = liftY
            b6.blockRoot.position.y = liftY
            dowel56.dGroup.position.y = 0.08 + liftY

            const honestGlow = state.networkBlocksAhead > 0 ? 1 : 0.25
            b5.statusMat.emissiveIntensity = 0.3 + honestGlow * 0.65
            b6.statusMat.emissiveIntensity = 0.3 + honestGlow * 0.65
          },
        }
      }}
    />
  )
}
