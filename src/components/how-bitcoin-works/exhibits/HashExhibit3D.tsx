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
  createPaperScrollTexture,
  createSealMedallionTexture,
  createTravertineTextures,
  createWoodOakTextures,
} from "../museumMaterials"

export type HashVisualState = {
  text: string
  hash: string
  bits: readonly boolean[]
  baseBits: readonly boolean[]
  changedBits: number
  startsWithZero: boolean
  pressSeq: number
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "press",
    label: "Preša za otisak",
    badge: "Jednosmjerna funkcija",
    description:
      "Svaki novi znak okreće vijak kamene i maslinove preše koja stvara novi otisak — iz izlaza se nikada ne možete vratiti na izvorne masline.",
    isolatePos: [0, 0.0, 0],
    isolateScale: 1.18,
    inlineIsolateScale: 1.0,
    callouts: [
      {
        id: "press-wheel",
        title: "Mjedeni zamašnjak preše",
        tag: "SHA-256 koraci",
        detail:
          "Funkcija prolazi 64 runde miješanja i bitovnih operacija na svaku vašu poruku u djeliću milisekunde.",
        anchor: [0, 1.05, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "press-ram",
        title: "Bazaltni potisnik",
        tag: "Nepovratnost",
        detail:
          "Sažimanje podatka na fiksnih 256 bitova nepovratno briše izvornu duljinu i strukturu teksta.",
        anchor: [-0.26, 0.38, -0.18],
        side: "left",
        slot: 0,
      },
      {
        id: "press-plaque",
        title: "Preša za sažimanje",
        tag: "PREŠA",
        detail:
          "Metafora preše za masline pokazuje zašto je izračun brz u jednom smjeru, a inverzija matematički nemoguća.",
        anchor: [0, -0.45, 0.56],
        side: "left",
        slot: 1,
      },
      {
        id: "press-frame",
        title: "Maslinov drveni okvir",
        tag: "Stabilna jezgra",
        detail:
          "Isti ulaz uvijek daje apsolutno identičan otisak — bilo danas, bilo za stotinu godina.",
        anchor: [0.54, 0.08, 0.2],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "input",
    label: "Ulazni podatak",
    badge: "Bilo koji tekst",
    description:
      "Kamena pločica sadrži vaš tekst ili transakciju. Promijenite samo jednu točku ili broj u laboratoriju i gledajte reakciju cijele matrice.",
    isolatePos: [0, 0.08, 0],
    isolateScale: 1.35,
    inlineIsolateScale: 1.15,
    callouts: [
      {
        id: "inp-scroll",
        title: "Zapisana poruka",
        tag: "Ulaz u SHA-256",
        detail:
          "Možete unijeti jedno slovo ili cijelu knjigu — izlaz će uvijek imati točno 256 bitova.",
        anchor: [0, 0.16, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "inp-corner",
        title: "Osjetljivost na promjenu",
        tag: "1 bit razlike",
        detail:
          "Ne postoji „bliski” hash za sličan tekst; svaka razlika potpuno resetira izračun.",
        anchor: [-0.46, 0.1, -0.2],
        side: "left",
        slot: 0,
      },
      {
        id: "inp-plaque",
        title: "Oznaka ulaza",
        tag: "ULAZ",
        detail:
          "Pločica predstavlja sirove bajtove prije nego što prođu kroz kriptografsku prešu.",
        anchor: [0, -0.04, 0.45],
        side: "left",
        slot: 1,
      },
      {
        id: "inp-pin",
        title: "Prijenos u matricu",
        tag: "Determinizam",
        detail:
          "Svaki znak kodira se u bajtove UTF-8 formata prije početka prešanja.",
        anchor: [0.46, 0.08, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "matrix",
    label: "256-bitna matrica",
    badge: "16×16 pločica · efekt lavine",
    description:
      "Svaka od 256 fizičkih pločica u bazaltnom okviru predstavlja 1 bit izlaza (bakar = 1, tamni bazalt = 0). Minimalna promjena okreće pola ploče!",
    isolatePos: [0, 0.12, 0],
    isolateScale: 1.08,
    inlineIsolateScale: 0.94,
    callouts: [
      {
        id: "mat-tiles",
        title: "256 okretljivih pločica",
        tag: "2²⁵⁶ kombinacija",
        detail:
          "Ukupno 256 bitova daje toliko mogućih otisaka da je slučajno podudaranje nemoguće.",
        anchor: [-0.36, 0.14, -0.36],
        side: "left",
        slot: 0,
      },
      {
        id: "mat-avalanche",
        title: "Efekt lavine",
        tag: "~50 % okretaja",
        detail:
          "Promjena jedne točke okreće u prosjeku polovicu pločica, pa napadač ne može „pogađati toplije-hladnije”.",
        anchor: [0.22, 0.14, -0.15],
        side: "right",
        slot: 0,
      },
      {
        id: "mat-plaque",
        title: "64 heksadecimalna znaka",
        tag: "SHA-256 MATRICA",
        detail:
          "Svaka četiri bita čine jednu heksadecimalnu znamenku (0–F) koju vidite ispisanu u laboratoriju.",
        anchor: [0, -0.02, 0.98],
        side: "left",
        slot: 1,
      },
      {
        id: "mat-tray",
        title: "Otpornost na kolizije",
        tag: "Kriptografska brana",
        detail:
          "Ne možete namjestiti dva različita zapisa da daju isti raspored bakrenih i tamnih pločica.",
        anchor: [0.65, 0.08, 0.45],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "seal",
    label: "Ciljni pečat (0...)",
    badge: "Dokaz nula na početku",
    description:
      "Mjeden pečat provjerava počinje li dobiveni SHA-256 otisak traženom nulom — upravo tako rudari traže valjane blokove.",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.4,
    inlineIsolateScale: 1.2,
    callouts: [
      {
        id: "seal-med",
        title: "Vodeća nula (0...)",
        tag: "Target provjera",
        detail:
          "Otprilike 1 od 16 slučajnih tekstova počinje heksadecimalnom nulom — za 19 nula potrebni su trilijuni pokušaja.",
        anchor: [0, 0.24, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "seal-bezel",
        title: "Mjerni prsten",
        tag: "Zeleni sjaj",
        detail:
          "Kad pronađete unos čiji otisak počinje nulom, pečat se podiže i zaključava zlatno-zelenim sjajem.",
        anchor: [-0.28, 0.15, -0.15],
        side: "left",
        slot: 0,
      },
      {
        id: "seal-plaque",
        title: "Oznaka izazova",
        tag: "CILJ 0...",
        detail:
          "Isprobajte mijenjati brojač u laboratoriju dok pečat ne zasvijetli.",
        anchor: [0, -0.02, 0.36],
        side: "left",
        slot: 1,
      },
      {
        id: "seal-piston",
        title: "Spoj na rudarenje",
        tag: "Korak 06",
        detail:
          "Upravo ovu mehaniku koristi Proof of Work za osiguranje Bitcoin lanca.",
        anchor: [0.28, 0.06, 0.2],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function HashExhibit3D({ visualState }: { visualState: HashVisualState }) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/02-sha256-presa-za-masline.webp",
      alt: "Kamena preša i mužar s maslinovom grančicom uz bočicu ulja i bakreni pečat na vapnencu",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    const pct = Math.round((visualState.changedBits / 256) * 100)
    return {
      label: `SHA-256: ${visualState.hash.slice(0, 8)}... · Lavina ${pct} %`,
      tone: visualState.startsWithZero ? "valid" : "copper",
    }
  }, [visualState.changedBits, visualState.hash, visualState.startsWithZero])

  return (
    <MuseumStage3D<HashVisualState>
      eyebrow="3D Eksponat 02 · Kriptografski otisak (SHA-256)"
      parts={PARTS}
      defaultSelectedPartId="matrix"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [2.8, 3.1, 5.2], target: [-0.05, -0.15, 0.1] }}
      isolatedCamera={{ pos: [2.45, 2.25, 3.15], target: [0, 0.1, 0], inlineScale: 1.18 }}
      buildScene={(ctx, initialState): MuseumSceneController<HashVisualState> => {
        const { THREE, RoundedBoxGeometry, group, trackGeo, trackMat, trackTex, trackBundle, registerPart } =
          ctx

        buildExhibitionDais(THREE, RoundedBoxGeometry, ctx, group, -0.96, 3.2)

        const travertine = createTravertineTextures(THREE, 2101)
        const basalt = createBasaltSlateTextures(THREE, 2102)
        const oak = createWoodOakTextures(THREE, 2103)
        const sealTex = createSealMedallionTexture(THREE, "prev-seal")
        trackBundle(travertine)
        trackBundle(basalt)
        trackBundle(oak)
        trackTex(sealTex)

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

        // 1. OLIVE-WOOD & BRASS PRESS (Left-Back)
        const pressGroup = new THREE.Group()
        const woodMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: oak.map,
            bumpMap: oak.bumpMap,
            bumpScale: 0.03,
            roughnessMap: oak.roughnessMap,
            roughness: 0.72,
            metalness: 0.04,
          }),
          "press"
        )
        const pressBrass = makeBrassMat("press")
        const pressBasalt = makeBasaltMat("press")

        const pressBed = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.12, 0.22, 1.04, 4, 0.035)),
          woodMat
        )
        pressBed.position.y = -0.52
        pressBed.castShadow = true
        pressBed.receiveShadow = true
        pressGroup.add(pressBed)

        const colGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 1.38, 16))
        for (const px of [-0.42, 0.42]) {
          const col = new THREE.Mesh(colGeo, pressBrass)
          col.position.set(px, 0.22, 0)
          col.castShadow = true
          pressGroup.add(col)
        }

        const crossYoke = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.1, 0.16, 0.34, 3, 0.025)),
          woodMat
        )
        crossYoke.position.set(0, 0.88, 0)
        crossYoke.castShadow = true
        pressGroup.add(crossYoke)

        const pressWheelGroup = new THREE.Group()
        pressWheelGroup.position.set(0, 1.08, 0)
        const wheelRim = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.36, 0.032, 10, 36)),
          pressBrass
        )
        wheelRim.rotation.x = Math.PI / 2
        const spokeGeo = trackGeo(new RoundedBoxGeometry(0.7, 0.024, 0.035, 2, 0.008))
        const sp1 = new THREE.Mesh(spokeGeo, pressBrass)
        const sp2 = new THREE.Mesh(spokeGeo, pressBrass)
        sp2.rotation.y = Math.PI / 2
        wheelRim.castShadow = sp1.castShadow = sp2.castShadow = true
        pressWheelGroup.add(wheelRim, sp1, sp2)
        pressGroup.add(pressWheelGroup)

        const screwSpindle = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.72, 16)),
          pressBrass
        )
        screwSpindle.position.set(0, 0.65, 0)
        pressGroup.add(screwSpindle)

        const pressRam = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.32, 0.36, 0.22, 32)),
          pressBasalt
        )
        pressRam.position.set(0, 0.32, 0)
        pressRam.castShadow = true
        pressGroup.add(pressRam)

        const pressPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "PREŠA"))
        const pressPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: pressPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "press"
        )
        const pressPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.66, 0.14)),
          pressPlaqueMat
        )
        pressPlaque.position.set(0, -0.52, 0.524)
        pressGroup.add(pressPlaque)

        group.add(pressGroup)
        registerPart({
          id: "press",
          group: pressGroup,
          restPosition: [-1.42, -0.22, -0.25],
          awayOffset: [-1.3, 0, -0.4],
          accentMaterials: [pressBrass],
        })

        // 2. INPUT TABLET (Left-Front)
        const inputGroup = new THREE.Group()
        const inputTrav = makeTravMat("input")
        const inputBrass = makeBrassMat("input")
        const inputSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.06, 0.2, 0.86, 4, 0.035)),
          inputTrav
        )
        inputSlab.castShadow = true
        inputSlab.receiveShadow = true
        inputGroup.add(inputSlab)

        let lastRenderedText = initialState.text
        const makeInputTex = (val: string) =>
          createPaperScrollTexture(
            THREE,
            "ULAZNI ZAPIS",
            [val || "(prazno)", `Duljina: ${val.length} zn.`],
            "#b86b24"
          )
        let inputScrollTex = trackTex(makeInputTex(initialState.text))
        const inputFaceMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: inputScrollTex,
            roughness: 0.65,
            metalness: 0.04,
          }),
          "input"
        )
        const inputCard = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.84, 0.03, 0.64, 2, 0.008)),
          inputFaceMat
        )
        inputCard.position.y = 0.108
        inputGroup.add(inputCard)

        const inputPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "ULAZ"))
        const inputPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: inputPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "input"
        )
        const inputPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.58, 0.12)),
          inputPlaqueMat
        )
        inputPlaque.position.set(0, 0, 0.434)
        inputGroup.add(inputPlaque)

        group.add(inputGroup)
        registerPart({
          id: "input",
          group: inputGroup,
          restPosition: [-1.42, -0.74, 0.92],
          awayOffset: [-1.1, -0.5, 0.6],
          accentMaterials: [inputBrass],
        })

        // 3. 256 PHYSICAL 3D FLIP-TILES MATRIX (Right-Center)
        const matrixGroup = new THREE.Group()
        const matrixBasalt = makeBasaltMat("matrix")
        const matrixBrass = makeBrassMat("matrix")

        const tray = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.04, 0.16, 2.04, 4, 0.035)),
          matrixBasalt
        )
        tray.castShadow = true
        tray.receiveShadow = true
        matrixGroup.add(tray)

        const trayRim = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.12, 0.05, 2.12, 3, 0.015)),
          matrixBrass
        )
        trayRim.position.y = 0.04
        matrixGroup.add(trayRim)

        const matPlaqueTex = trackTex(
          createBrassPlaqueTexture(THREE, "SHA-256 MATRICA")
        )
        const matPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: matPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "matrix"
        )
        const matPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.76, 0.13)),
          matPlaqueMat
        )
        matPlaque.position.set(0, -0.01, 1.024)
        matrixGroup.add(matPlaque)

        // 256 shared-geometry 3D tiles (top = copper '1', bottom = dark slate '0')
        const tileGeo = trackGeo(new THREE.BoxGeometry(0.095, 0.026, 0.095))
        const tileSideMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xd0a14c,
            metalness: 0.85,
            roughness: 0.3,
          }),
          "matrix"
        )
        const tileCopperMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd8883e,
            metalness: 0.72,
            roughness: 0.28,
            clearcoat: 0.25,
          }),
          "matrix"
        )
        const tileZeroMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x26394a,
            metalness: 0.25,
            roughness: 0.65,
          }),
          "matrix"
        )
        const tiles: {
          mesh: InstanceType<typeof THREE.Mesh>
          delay: number
        }[] = []

        const tileMats = [
          tileSideMat,
          tileSideMat,
          tileCopperMat,
          tileZeroMat,
          tileSideMat,
          tileSideMat,
        ]
        const step = 0.112
        const originOffset = -(15 * step) / 2
        for (let r = 0; r < 16; r++) {
          for (let c = 0; c < 16; c++) {
            const tile = new THREE.Mesh(tileGeo, tileMats)
            tile.position.set(
              originOffset + c * step,
              0.105,
              originOffset + r * step
            )
            tile.castShadow = true
            matrixGroup.add(tile)
            tiles.push({ mesh: tile, delay: (r + c) * 0.014 })
          }
        }

        group.add(matrixGroup)
        registerPart({
          id: "matrix",
          group: matrixGroup,
          restPosition: [0.78, -0.74, -0.14],
          awayOffset: [1.0, -0.9, 0],
          accentMaterials: [matrixBrass, tileCopperMat],
        })

        // 4. LEADING ZERO SEAL PEDESTAL (Front-Right)
        const sealGroup = new THREE.Group()
        const sealBasalt = makeBasaltMat("seal")
        const sealBrass = makeBrassMat("seal")
        const sealBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.74, 0.18, 0.74, 3, 0.03)),
          sealBasalt
        )
        sealBase.castShadow = true
        sealBase.receiveShadow = true
        sealGroup.add(sealBase)

        const sealStatusMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xc2772e,
            emissive: 0x000000,
            emissiveIntensity: 0.85,
            roughness: 0.28,
          }),
          "seal"
        )
        const sealBezel = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.27, 0.025, 12, 40)),
          sealStatusMat
        )
        sealBezel.rotation.x = Math.PI / 2
        sealBezel.position.y = 0.11
        sealGroup.add(sealBezel)

        const sealFaceMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: sealTex,
            metalness: 0.45,
            roughness: 0.34,
          }),
          "seal"
        )
        const sealDisc = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.25, 0.25, 0.045, 36)),
          [sealBrass, sealFaceMat, sealBrass]
        )
        sealDisc.position.y = 0.12
        sealDisc.castShadow = true
        sealGroup.add(sealDisc)

        const sealPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "CILJ 0..."))
        const sealPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: sealPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "seal"
        )
        const sealPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.5, 0.11)),
          sealPlaqueMat
        )
        sealPlaque.position.set(0, 0, 0.374)
        sealGroup.add(sealPlaque)

        group.add(sealGroup)
        registerPart({
          id: "seal",
          group: sealGroup,
          restPosition: [0.78, -0.74, 1.3],
          awayOffset: [0.8, -0.6, 0.9],
          accentMaterials: [sealBrass],
        })

        let lastPressSeq = initialState.pressSeq
        let pressImpulse = 0

        return {
          update: (dt, t, state) => {
            // Update input parchment texture dynamically on text edit
            if (state.text !== lastRenderedText) {
              lastRenderedText = state.text
              const nextTex = makeInputTex(state.text)
              inputFaceMat.map = nextTex
              inputFaceMat.needsUpdate = true
              inputScrollTex.dispose()
              inputScrollTex = trackTex(nextTex)
              pressImpulse = 1
            }

            if (state.pressSeq !== lastPressSeq) {
              lastPressSeq = state.pressSeq
              pressImpulse = 1
            }

            if (pressImpulse > 0) {
              pressImpulse = Math.max(0, pressImpulse - dt * 2.1)
            }
            const plunge = Math.sin(pressImpulse * Math.PI) * 0.36
            pressRam.position.y = 0.32 - plunge
            screwSpindle.position.y = 0.65 - plunge * 0.55
            pressWheelGroup.rotation.y += pressImpulse * 0.16 + 0.003

            // Animate 256 physical 3D tiles (bit 1 -> 0 rad copper up, bit 0 -> PI rad slate up)
            for (let i = 0; i < tiles.length; i++) {
              const bitOn = state.bits[i] ?? false
              const changed = bitOn !== (state.baseBits[i] ?? false)
              const targetRotX = bitOn ? 0 : Math.PI
              const tTile = tiles[i]
              tTile.mesh.rotation.x += (targetRotX - tTile.mesh.rotation.x) * 0.18
              const popY = changed
                ? 0.105 + Math.max(0, Math.sin(t * 2.2 + tTile.delay)) * 0.025
                : 0.105
              tTile.mesh.position.y += (popY - tTile.mesh.position.y) * 0.2
            }

            // Seal status elevation + emerald-gold glow on leading zero
            const targetDiscY = state.startsWithZero ? 0.22 : 0.12
            sealDisc.position.y += (targetDiscY - sealDisc.position.y) * 0.12
            sealBezel.position.y = sealDisc.position.y - 0.01
            sealStatusMat.color.setHex(state.startsWithZero ? 0x24674d : 0xc2772e)
            sealStatusMat.emissive.setHex(state.startsWithZero ? 0x1b5c3f : 0x000000)
          },
          dispose: () => {
            inputScrollTex.dispose()
          },
        }
      }}
    />
  )
}
