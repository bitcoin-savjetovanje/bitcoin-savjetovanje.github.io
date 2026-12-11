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

export type UtxoVisualState = {
  selectedAmountsBtc: readonly number[]
  inputBtc: number
  recipientBtc: number
  changeBtc: number
  feeSats: number
  includeChange: boolean
  status: "no-inputs" | "insufficient" | "missing-change-warning" | "dust-change" | "valid"
  recipientLabel: string
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "scale",
    label: "Mjedena vaga",
    badge: "Ravnoteža ulaza i izlaza",
    description:
      "Središnji nosač mjeri ukupnu težinu odabranih UTXO pločica s lijeve strane naspram isplate primatelju i vašeg kusura s desne strane.",
    isolatePos: [0, -0.05, 0],
    isolateScale: 1.2,
    inlineIsolateScale: 1.05,
    callouts: [
      {
        id: "scale-fulcrum",
        title: "Dragulj ravnoteže",
        tag: "Valjano / Nedovoljno",
        detail:
          "Zeleni vrh potvrđuje valjanu transakciju; crveni upozorava na izostanak kusura, a jantarni traži još ulaza.",
        anchor: [0, 1.06, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "scale-beam",
        title: "Pokretna poluga vage",
        tag: "Ulazi = Izlazi",
        detail:
          "Poluga se fizički naginje prema težoj strani sve dok ulazi ne pokriju isplatu primatelju i naknadu.",
        anchor: [-0.56, 0.9, -0.05],
        side: "left",
        slot: 0,
      },
      {
        id: "scale-plaque",
        title: "Stup mjedenog oslonca",
        tag: "UTXO VAGA",
        detail:
          "Bitcoin ne zbraja ime i saldo — prati točnu ravnotežu svake potrošene i stvorene pločice.",
        anchor: [0, -0.14, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "scale-pillar",
        title: "Zakon očuvanja vrijednosti",
        tag: "0 stvorenog BTC-a",
        detail:
          "Nijedna transakcija ne može stvoriti više satoshija nego što ih je ušlo kroz otključane UTXO ulaze.",
        anchor: [0.35, 0.35, 0.15],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "inputs",
    label: "Ulazne pločice",
    badge: "Cijeli UTXO ulazi",
    description:
      "Lijeva zdjelica nosi odabrane UTXO pločice iz vašeg novčanika. Svaka pločica troši se u cijelosti — ne može se prepoloviti škarama.",
    isolatePos: [0, 0.08, 0],
    isolateScale: 1.32,
    inlineIsolateScale: 1.12,
    callouts: [
      {
        id: "inp-ingots",
        title: "Bakrene UTXO pločice",
        tag: "Potrošeni ulazi",
        detail:
          "Klikom u laboratoriju dodajete ili skidate cijele pločice različitih vrijednosti ravno na lijevu zdjelicu.",
        anchor: [-0.15, 0.28, -0.1],
        side: "left",
        slot: 0,
      },
      {
        id: "inp-pan",
        title: "Mjedena zdjelica ulaza",
        tag: "Potpisani izlazi",
        detail:
          "Svaka ubačena pločica zahtijeva vlastiti potpis vlasnika i povećava veličinu transakcije u bajtovima.",
        anchor: [0.36, 0.12, -0.25],
        side: "right",
        slot: 0,
      },
      {
        id: "inp-plaque",
        title: "Oznaka ulaza",
        tag: "ULAZNI UTXO",
        detail:
          "Stari UTXO-i se pri trošenju trajno uništavaju i pretvaraju u nove izlaze.",
        anchor: [0, -0.14, 0.48],
        side: "left",
        slot: 1,
      },
      {
        id: "inp-stack",
        title: "Coin control higijena",
        tag: "Manje pločica = niža naknada",
        detail:
          "Puno sitnih ulaza povećava vB težinu transakcije pa je skuplje pri zagušenju mreže.",
        anchor: [0.38, 0.14, 0.22],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "outputs",
    label: "Izlazi (Primatelj + Kusur)",
    badge: "Nove pločice",
    description:
      "Desna zdjelica prikazuje nove UTXO pločice koje nastaju transakcijom: bazaltnu isplatu primatelju i vašu zeleno-travertinsku pločicu kusura.",
    isolatePos: [0, 0.08, 0],
    isolateScale: 1.32,
    inlineIsolateScale: 1.12,
    callouts: [
      {
        id: "out-rec",
        title: "Isplata primatelju",
        tag: "Bazaltna pločica",
        detail:
          "Točan iznos zaključen na adresu primatelja kao njegov novi slobodni UTXO.",
        anchor: [-0.16, 0.28, -0.1],
        side: "left",
        slot: 0,
      },
      {
        id: "out-change",
        title: "Vaš novi kusur (Change)",
        tag: "Travertin + zeleni rub",
        detail:
          "Razlika između ulaza i isplate vraća se na vašu svježu adresu za kusur — isključite li ga, sve odlazi rudaru!",
        anchor: [0.22, 0.28, 0.1],
        side: "right",
        slot: 0,
      },
      {
        id: "out-plaque",
        title: "Novi izlazi transakcije",
        tag: "IZLAZI",
        detail:
          "Ovi izlazi od ovog trenutka ulaze u globalni UTXO set svih punih čvorova.",
        anchor: [0, -0.14, 0.48],
        side: "left",
        slot: 1,
      },
      {
        id: "out-pan",
        title: "Privatnost kusura",
        tag: "Nova adresa",
        detail:
          "Moderni novčanici vraćaju kusur na potpuno novu adresu kako ne bi miješali vašu povijest.",
        anchor: [0.42, 0.08, 0.2],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "fee",
    label: "Naknada rudaru",
    badge: "Neizraženi ostatak",
    description:
      "Prednja mjedena posuda hvata sve satoshije koji nisu dodijeljeni nijednom izlazu. Ako zaboravite kusur, posuda se preplavljuje!",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.4,
    inlineIsolateScale: 1.18,
    callouts: [
      {
        id: "fee-discs",
        title: "Implicitna naknada u satoshijima",
        tag: "Ulazi − Izlazi",
        detail:
          "Naknada se ne upisuje kao posebno polje; ona je čista razlika ukupnih ulaza i ukupnih izlaza.",
        anchor: [0, 0.22, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "fee-rim",
        title: "Opasnost bez kusura",
        tag: "Preplaćena naknada!",
        detail:
          "Isključite li kvačicu kusura u laboratoriju, cijeli višak prelijeva se rudaru u ovu posudu.",
        anchor: [-0.34, 0.14, -0.12],
        side: "left",
        slot: 0,
      },
      {
        id: "fee-plaque",
        title: "Mjera za rudara",
        tag: "NAKNADA RUDARU",
        detail:
          "Rudari u sljedeći blok najradije uvrštavaju transakcije s najvećom naknadom po zauzetom bajtu.",
        anchor: [0, -0.04, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "fee-base",
        title: "Poticaj sigurnosti",
        tag: "sat/vB",
        detail:
          "Kako subvencija blokova pada kroz halvinge, upravo ova naknada dugoročno financira sigurnost mreže.",
        anchor: [0.36, 0.05, 0.18],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function UtxoExhibit3D({ visualState }: { visualState: UtxoVisualState }) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/04-utxo-plocice-kusur.webp",
      alt: "Mjedena vaga na vapnencu s većim bakrenim utegom na jednoj strani i dva manja kamena utega na drugoj",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    if (visualState.status === "valid") {
      return {
        label: `Ulazi ${visualState.inputBtc.toLocaleString("hr-HR")} BTC → Kusur + ${visualState.feeSats.toLocaleString("hr-HR")} sat ✓`,
        tone: "valid",
      }
    }
    if (visualState.status === "missing-change-warning") {
      return {
        label: `Bez kusura: rudaru odlazi ${visualState.feeSats.toLocaleString("hr-HR")} sat!`,
        tone: "invalid",
      }
    }
    return {
      label: `Odabrano ${visualState.inputBtc.toLocaleString("hr-HR")} BTC (cilj ${visualState.recipientBtc.toLocaleString("hr-HR")} BTC)`,
      tone: "copper",
    }
  }, [
    visualState.feeSats,
    visualState.inputBtc,
    visualState.recipientBtc,
    visualState.status,
  ])

  return (
    <MuseumStage3D<UtxoVisualState>
      eyebrow="3D Eksponat 04 · Transakcije i kusur (UTXO)"
      parts={PARTS}
      defaultSelectedPartId="scale"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [0.4, 2.95, 5.8], target: [0, -0.22, 0.1] }}
      isolatedCamera={{ pos: [2.45, 2.05, 3.3], target: [0, 0.12, 0], inlineScale: 1.18 }}
      buildScene={(ctx): MuseumSceneController<UtxoVisualState> => {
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

        const travertine = createTravertineTextures(THREE, 4101)
        const basalt = createBasaltSlateTextures(THREE, 4102)
        trackBundle(travertine)
        trackBundle(basalt)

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
        const makeCopperMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xc27232,
              metalness: 0.85,
              roughness: 0.28,
              clearcoat: 0.22,
            }),
            scope
          )

        // 1. CENTRAL BRASS BALANCE SCALE (Scale Pillar + Fulcrum + Tilting Beam)
        const scaleGroup = new THREE.Group()
        const scaleBasalt = makeBasaltMat("scale")
        const scaleBrass = makeBrassMat("scale")

        const scaleBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.92, 0.24, 0.86, 4, 0.04)),
          scaleBasalt
        )
        scaleBase.position.y = -0.14
        scaleBase.castShadow = true
        scaleBase.receiveShadow = true
        scaleGroup.add(scaleBase)

        const pillar = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.075, 0.11, 1.2, 24)),
          scaleBrass
        )
        pillar.position.y = 0.52
        pillar.castShadow = true
        scaleGroup.add(pillar)

        const fulcrumMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x24674d,
            emissive: 0x1b5c3f,
            emissiveIntensity: 0.85,
            roughness: 0.25,
          }),
          "scale"
        )
        const fulcrumJewel = new THREE.Mesh(
          trackGeo(new THREE.OctahedronGeometry(0.11, 1)),
          fulcrumMat
        )
        fulcrumJewel.position.y = 1.14
        scaleGroup.add(fulcrumJewel)

        const beamGroup = new THREE.Group()
        beamGroup.position.set(0, 0.98, 0)
        const beamBar = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.6, 0.07, 0.08, 3, 0.02)),
          scaleBrass
        )
        beamBar.castShadow = true
        beamGroup.add(beamBar)
        const capGeo = trackGeo(new THREE.SphereGeometry(0.065, 16, 12))
        for (const bx of [-1.32, 1.32]) {
          const cap = new THREE.Mesh(capGeo, scaleBrass)
          cap.position.x = bx
          beamGroup.add(cap)
        }
        scaleGroup.add(beamGroup)

        const scalePlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "UTXO VAGA"))
        const scalePlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: scalePlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "scale"
        )
        const scalePlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.64, 0.13)),
          scalePlaqueMat
        )
        scalePlaque.position.set(0, -0.14, 0.434)
        scaleGroup.add(scalePlaque)

        group.add(scaleGroup)
        registerPart({
          id: "scale",
          group: scaleGroup,
          restPosition: [0, -0.62, -0.18],
          awayOffset: [0, -1.0, -0.8],
          accentMaterials: [scaleBrass],
        })

        // 2. INPUTS PAN & UP TO 4 UTXO COPPER INGOTS (Left)
        const inputsGroup = new THREE.Group()
        const inpTrav = makeTravMat("inputs")
        const inpBrass = makeBrassMat("inputs")
        const inpCopper = makeCopperMat("inputs")

        const inpPedestal = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.96, 0.22, 0.94, 4, 0.035)),
          inpTrav
        )
        inpPedestal.position.y = -0.14
        inpPedestal.castShadow = true
        inpPedestal.receiveShadow = true
        inputsGroup.add(inpPedestal)

        const inpPan = new THREE.Group()
        inpPan.position.set(0, 0.06, 0)
        const inpDisc = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.46, 0.4, 0.05, 36)),
          inpBrass
        )
        inpDisc.castShadow = true
        inpPan.add(inpDisc)

        const ingotGeo = trackGeo(new RoundedBoxGeometry(0.32, 0.14, 0.26, 3, 0.02))
        const ingotSlots: InstanceType<typeof THREE.Mesh>[] = []
        for (const [ix, iz] of [
          [-0.18, -0.14],
          [0.18, -0.14],
          [-0.18, 0.16],
          [0.18, 0.16],
        ] as const) {
          const ingot = new THREE.Mesh(ingotGeo, inpCopper)
          ingot.position.set(ix, 0.095, iz)
          ingot.castShadow = true
          inpPan.add(ingot)
          ingotSlots.push(ingot)
        }
        inputsGroup.add(inpPan)

        const inpPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "ULAZNI UTXO"))
        const inpPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: inpPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "inputs"
        )
        const inpPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.66, 0.13)),
          inpPlaqueMat
        )
        inpPlaque.position.set(0, -0.14, 0.474)
        inputsGroup.add(inpPlaque)

        group.add(inputsGroup)
        registerPart({
          id: "inputs",
          group: inputsGroup,
          restPosition: [-1.42, -0.62, -0.05],
          awayOffset: [-1.2, -0.5, 0],
          accentMaterials: [inpBrass],
        })

        // 3. OUTPUTS PAN (Recipient Basalt Ingot + Travertine Change Ingot) (Right)
        const outputsGroup = new THREE.Group()
        const outTrav = makeTravMat("outputs")
        const outBasalt = makeBasaltMat("outputs")
        const outBrass = makeBrassMat("outputs")

        const outPedestal = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.96, 0.22, 0.94, 4, 0.035)),
          outTrav
        )
        outPedestal.position.y = -0.14
        outPedestal.castShadow = true
        outPedestal.receiveShadow = true
        outputsGroup.add(outPedestal)

        const outPan = new THREE.Group()
        outPan.position.set(0, 0.06, 0)
        const outDisc = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.46, 0.4, 0.05, 36)),
          outBrass
        )
        outDisc.castShadow = true
        outPan.add(outDisc)

        const recIngot = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.34, 0.22, 0.42, 3, 0.025)),
          outBasalt
        )
        recIngot.position.set(-0.19, 0.13, 0)
        recIngot.castShadow = true
        outPan.add(recIngot)

        const changeIngotMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: travertine.map,
            color: 0xcbe8d6,
            emissive: 0x164a34,
            emissiveIntensity: 0.35,
            roughness: 0.55,
          }),
          "outputs"
        )
        const changeIngot = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.32, 0.18, 0.38, 3, 0.025)),
          changeIngotMat
        )
        changeIngot.position.set(0.2, 0.11, 0)
        changeIngot.castShadow = true
        outPan.add(changeIngot)
        outputsGroup.add(outPan)

        const outPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "IZLAZI"))
        const outPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: outPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "outputs"
        )
        const outPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.58, 0.13)),
          outPlaqueMat
        )
        outPlaque.position.set(0, -0.14, 0.474)
        outputsGroup.add(outPlaque)

        group.add(outputsGroup)
        registerPart({
          id: "outputs",
          group: outputsGroup,
          restPosition: [1.42, -0.62, -0.05],
          awayOffset: [1.2, -0.5, 0],
          accentMaterials: [outBrass],
        })

        // 4. FRONT MINER FEE CRUCIBLE
        const feeGroup = new THREE.Group()
        const feeBasalt = makeBasaltMat("fee")
        const feeBrass = makeBrassMat("fee")

        const feeBowl = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.38, 0.44, 0.22, 32)),
          feeBasalt
        )
        feeBowl.castShadow = true
        feeBowl.receiveShadow = true
        feeGroup.add(feeBowl)

        const feeRim = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.37, 0.026, 12, 40)),
          feeBrass
        )
        feeRim.rotation.x = Math.PI / 2
        feeRim.position.y = 0.11
        feeGroup.add(feeRim)

        const feeCoreMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xd08338,
            emissive: 0x000000,
            emissiveIntensity: 0.9,
            roughness: 0.28,
            metalness: 0.72,
          }),
          "fee"
        )
        const feeStack = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.28, 0.29, 0.18, 32)),
          feeCoreMat
        )
        feeStack.position.y = 0.12
        feeStack.castShadow = true
        feeGroup.add(feeStack)

        const feePlaqueTex = trackTex(
          createBrassPlaqueTexture(THREE, "NAKNADA RUDARU")
        )
        const feePlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: feePlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "fee"
        )
        const feePlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.7, 0.12)),
          feePlaqueMat
        )
        feePlaque.position.set(0, -0.01, 0.43)
        feeGroup.add(feePlaque)

        group.add(feeGroup)
        registerPart({
          id: "fee",
          group: feeGroup,
          restPosition: [0, -0.76, 1.14],
          awayOffset: [0, -0.7, 1.0],
          accentMaterials: [feeBrass],
        })

        return {
          update: (_dt, t, state, isolatedId) => {
            // 1. Scale beam tilt based on input vs target sufficiency
            let targetTilt = 0
            if (state.status === "no-inputs") {
              targetTilt = -0.24
            } else if (state.status === "insufficient") {
              targetTilt = -0.15
            } else if (state.status === "missing-change-warning") {
              targetTilt = 0.12
            } else {
              targetTilt = Math.sin(t * 1.4) * 0.015
            }
            beamGroup.rotation.z += (targetTilt - beamGroup.rotation.z) * 0.1

            // Fulcrum beacon color
            if (state.status === "valid") {
              fulcrumMat.color.setHex(0x287856)
              fulcrumMat.emissive.setHex(0x1b5c3f)
            } else if (state.status === "missing-change-warning") {
              fulcrumMat.color.setHex(0xd93829)
              fulcrumMat.emissive.setHex(0x9e2114)
            } else {
              fulcrumMat.color.setHex(0xc97b32)
              fulcrumMat.emissive.setHex(0x7a4212)
            }
            fulcrumJewel.rotation.y = t * 0.8

            // Sync pans height gently with tilt when not isolated
            if (!isolatedId) {
              const panDelta = beamGroup.rotation.z * 0.35
              inpPan.position.y = 0.06 - panDelta
              outPan.position.y = 0.06 + panDelta
            }

            // 2. Render selected UTXO ingots proportionally
            for (let i = 0; i < ingotSlots.length; i++) {
              const amt = state.selectedAmountsBtc[i]
              if (typeof amt === "number" && amt > 0) {
                ingotSlots[i].visible = true
                const hScale = 0.65 + Math.min(2.0, amt * 2.2)
                ingotSlots[i].scale.set(1, hScale, 1)
                ingotSlots[i].position.y = 0.025 + hScale * 0.07
              } else {
                ingotSlots[i].visible = false
              }
            }

            // 3. Recipient + Change ingots on output pan
            const hasValidOuts =
              state.status === "valid" || state.status === "missing-change-warning"
            recIngot.visible = hasValidOuts
            const recScale = 0.65 + Math.min(1.6, state.recipientBtc * 1.6)
            recIngot.scale.set(1, recScale, 1)
            recIngot.position.y = 0.025 + recScale * 0.1

            const showChange =
              state.includeChange && state.changeBtc > 0 && state.status === "valid"
            changeIngot.visible = showChange
            if (showChange) {
              const chScale = 0.55 + Math.min(1.6, state.changeBtc * 2.0)
              changeIngot.scale.set(1, chScale, 1)
              changeIngot.position.y = 0.025 + chScale * 0.09
            }

            // 4. Fee crucible stack height & crimson overflow warning
            const isOverflow =
              state.status === "missing-change-warning" ||
              state.status === "dust-change"
            const feeHeightScale = isOverflow
              ? 2.2
              : state.status === "valid"
                ? 0.45 + Math.min(1.1, state.feeSats / 12_000)
                : 0.15
            feeStack.scale.y += (feeHeightScale - feeStack.scale.y) * 0.12
            feeStack.position.y = 0.04 + feeStack.scale.y * 0.09
            feeCoreMat.color.setHex(isOverflow ? 0xd93829 : 0xd08338)
            feeCoreMat.emissive.setHex(isOverflow ? 0xa62619 : 0x452208)
          },
        }
      }}
    />
  )
}
