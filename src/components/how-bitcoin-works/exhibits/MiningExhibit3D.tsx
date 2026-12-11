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

export type MiningVisualState = {
  difficulty: 2 | 3 | 4
  nonce: number
  attempts: number
  mining: boolean
  isValid: boolean
  verifiedValid: boolean | null
  currentHashPrefix: string
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "drum",
    label: "Nonce bubanj",
    badge: "Milijarde pokušaja / s",
    description:
      "Četiri koncentrična mjedena prstena okreću vrijednost noncea dok SHA-256 izlaz ne padne ispod cilja mreže i prstenovi ne kliknu u sklad.",
    isolatePos: [0, 0.02, 0],
    isolateScale: 1.18,
    inlineIsolateScale: 1.0,
    callouts: [
      {
        id: "drum-rings",
        title: "Rotirajući nonce prstenovi",
        tag: "Brute-force pretraga",
        detail:
          "Rudari ne računaju složene jednadžbe unatrag — mijenjaju nonce broj i vrte dvostruki SHA-256 iz početka.",
        anchor: [0, 0.72, -0.1],
        side: "right",
        slot: 0,
      },
      {
        id: "drum-stanchion",
        title: "80-bajtno zaglavlje",
        tag: "Ulaz u PoW",
        detail:
          "Bubanj spaja prethodni hash, Merkle root, vrijeme, nBits i promjenjivi nonce u jedno zaglavlje.",
        anchor: [-0.62, 0.38, -0.1],
        side: "left",
        slot: 0,
      },
      {
        id: "drum-plaque",
        title: "Mehanički brojač",
        tag: "NONCE BUBANJ",
        detail:
          "Kada pronađe rješenje, bubanj se zaustavlja i zaključava zelenim sjajem pronađenog pečata.",
        anchor: [0, -0.3, 0.54],
        side: "left",
        slot: 1,
      },
      {
        id: "drum-core",
        title: "Zupčana osovina",
        tag: "Nasumičnost",
        detail:
          "Svaka nova vrijednost noncea daje potpuno nepredvidljiv novi SHA-256 izlaz.",
        anchor: [0.58, 0.2, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "target",
    label: "Cilj težine (nBits)",
    badge: "00... / 000... / 0000...",
    description:
      "Bazaltne čeljusti kalibra fizički se sužavaju sa svakom dodatnom nulom — svaka nova nula povećava potreban broj pokušaja 16 puta!",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.35,
    inlineIsolateScale: 1.14,
    callouts: [
      {
        id: "tgt-jaws",
        title: "Sužavajući prorez težine",
        tag: "Eksponencijalno teže",
        detail:
          "Svaka dodatna heksadecimalna nula smanjuje dopušteni prostor 16 puta — s 00... (1/256) na 0000... (1/65.536).",
        anchor: [0, 0.22, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "tgt-jaw-l",
        title: "Lijeva čeljust granice",
        tag: "Target prag",
        detail:
          "Promijenite gumb 00... / 000... / 0000... u laboratoriju i gledajte kako se prolaz sužava.",
        anchor: [-0.45, 0.12, -0.1],
        side: "left",
        slot: 0,
      },
      {
        id: "tgt-plaque",
        title: "Prag valjanosti",
        tag: "CILJ TEŽINE",
        detail:
          "Otisak mora pasti točno unutar suženog otvora — inače ga svi puni čvorovi odbacuju.",
        anchor: [0, -0.05, 0.36],
        side: "left",
        slot: 1,
      },
      {
        id: "tgt-jaw-r",
        title: "Prilagodba mreže",
        tag: "Svakih 2.016 blokova",
        detail:
          "Protokol otvara ili zatvara ovaj prorez ovisno o tome dolaze li blokovi brže ili sporije od 10 minuta.",
        anchor: [0.44, 0.12, 0.15],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "energy",
    label: "Utrošena energija",
    badge: "Termodinamičko sidro",
    description:
      "Stakleni i mjedeni pješčani sat predstavlja stvarnu električnu energiju i vrijeme uloženo u pogađanje valjanog otiska.",
    isolatePos: [0, 0.0, 0],
    isolateScale: 1.24,
    inlineIsolateScale: 1.06,
    callouts: [
      {
        id: "en-glass",
        title: "Mjera rada u vremenu",
        tag: "Proof of Work",
        detail:
          "Ne možete „glumiti” utrošenu energiju: jedini način stvaranja valjanog bloka jest stvaran fizički rad ASIC čipova.",
        anchor: [0, 0.56, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "en-sand",
        title: "Strujanje pokušaja",
        tag: "Hashrate",
        detail:
          "Dok je rudarenje pokrenuto, zlatni pijesak ubrzano teče trošeći računalne cikluse.",
        anchor: [-0.28, 0.18, -0.12],
        side: "left",
        slot: 0,
      },
      {
        id: "en-plaque",
        title: "Cijena sigurnosti",
        tag: "ENERGIJA · PoW",
        detail:
          "Upravo taj fizički trošak čini naknadnu krivotvorinu starih blokova ekonomski neisplativom.",
        anchor: [0, -0.45, 0.38],
        side: "left",
        slot: 1,
      },
      {
        id: "en-rods",
        title: "Most prema stvarnom svijetu",
        tag: "Fizika → Digitalno",
        detail:
          "Proof of Work veže digitalnu rijetkost Bitcoina za neprevarljive zakone fizike i termodinamike.",
        anchor: [0.32, 0.12, 0.18],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "verifier",
    label: "Trenutačna provjera",
    badge: "< 1 ms jednim klikom",
    description:
      "Prizma na desnoj strani pokazuje temeljnu asimetriju Bitcoina: pronalazak traži tisuće pokušaja, a provjera jednog klikom traje djelić milisekunde.",
    isolatePos: [0, 0.06, 0],
    isolateScale: 1.32,
    inlineIsolateScale: 1.12,
    callouts: [
      {
        id: "ver-prism",
        title: "Optička prizma potvrde",
        tag: "1 hash provjera",
        detail:
          "Kliknite „Provjerite blok jednim klikom” nakon rudarenja i gledajte prolazak zelene zrake potvrde.",
        anchor: [0, 0.58, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "ver-asym",
        title: "Asimetrija rada i provjere",
        tag: "N vs 1 operacija",
        detail:
          "Svaki skromni čvor kod kuće može za milisekundu provjeriti je li najveći rudarski centar igrao po pravilima.",
        anchor: [-0.34, 0.32, -0.15],
        side: "left",
        slot: 0,
      },
      {
        id: "ver-plaque",
        title: "Oznaka suca",
        tag: "PROVJERA < 1ms",
        detail:
          "Rudar predlaže rješenje, ali puni čvorovi ga tek ovom provjerom primaju u lanac.",
        anchor: [0, -0.24, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "ver-pedestal",
        title: "Svatko može provjeriti",
        tag: "Decentralizacija",
        detail:
          "Za provjeru ne trebate superračunalo — dovoljno je jedno jedino SHA-256 računanje.",
        anchor: [0.36, 0.08, 0.2],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function MiningExhibit3D({
  visualState,
}: {
  visualState: MiningVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/06-rudarenje-kockice-slagalica.webp",
      alt: "Isklesane drvene i kamene kockice uz geometrijsku slagalicu od vapnenca i bakra te pješčani sat",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    if (visualState.mining) {
      return {
        label: `Rudarenje... Nonce #${visualState.nonce.toLocaleString("hr-HR")} (${visualState.attempts.toLocaleString("hr-HR")} pok.)`,
        tone: "copper",
      }
    }
    if (visualState.isValid) {
      return {
        label: `Valjan PoW! Nonce #${visualState.nonce.toLocaleString("hr-HR")} · ${visualState.currentHashPrefix}... ✓`,
        tone: "valid",
      }
    }
    return {
      label: `Cilj: ${"0".repeat(visualState.difficulty)}... · Nonce #${visualState.nonce.toLocaleString("hr-HR")}`,
      tone: "neutral",
    }
  }, [
    visualState.attempts,
    visualState.currentHashPrefix,
    visualState.difficulty,
    visualState.isValid,
    visualState.mining,
    visualState.nonce,
  ])

  return (
    <MuseumStage3D<MiningVisualState>
      eyebrow="3D Eksponat 06 · Rudarenje i Proof of Work"
      parts={PARTS}
      defaultSelectedPartId="drum"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [0.35, 3.05, 5.85], target: [0, -0.18, 0.1] }}
      isolatedCamera={{ pos: [2.45, 2.05, 3.3], target: [0, 0.14, 0], inlineScale: 1.18 }}
      buildScene={(ctx): MuseumSceneController<MiningVisualState> => {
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

        const travertine = createTravertineTextures(THREE, 6101)
        const basalt = createBasaltSlateTextures(THREE, 6102)
        trackBundle(travertine)
        trackBundle(basalt)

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
              metalness: 0.84,
              roughness: 0.28,
              clearcoat: 0.22,
            }),
            scope
          )

        // 1. CRYPTOGRAPHIC NONCE TUMBLER DRUM (Center)
        const drumGroup = new THREE.Group()
        const drumBasalt = makeBasaltMat("drum")
        const drumBrass = makeBrassMat("drum")
        const drumCopper = makeCopperMat("drum")

        const drumBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.36, 0.22, 1.06, 4, 0.04)),
          drumBasalt
        )
        drumBase.position.y = -0.34
        drumBase.castShadow = true
        drumBase.receiveShadow = true
        drumGroup.add(drumBase)

        const stanchionGeo = trackGeo(new RoundedBoxGeometry(0.14, 0.86, 0.28, 3, 0.025))
        for (const sx of [-0.58, 0.58]) {
          const st = new THREE.Mesh(stanchionGeo, drumBrass)
          st.position.set(sx, 0.18, 0)
          st.castShadow = true
          drumGroup.add(st)
        }

        const axle = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 1.32, 20)),
          drumBrass
        )
        axle.rotation.z = Math.PI / 2
        axle.position.y = 0.36
        axle.castShadow = true
        drumGroup.add(axle)

        const drumRingMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd8a64c,
            emissive: 0x000000,
            metalness: 0.9,
            roughness: 0.22,
            clearcoat: 0.3,
          }),
          "drum"
        )
        const ringGeo = trackGeo(new THREE.CylinderGeometry(0.36, 0.36, 0.17, 32))
        const rings: InstanceType<typeof THREE.Group>[] = []
        for (let i = 0; i < 4; i++) {
          const rg = new THREE.Group()
          rg.position.set(-0.33 + i * 0.22, 0.36, 0)
          const cyl = new THREE.Mesh(ringGeo, i % 2 === 0 ? drumRingMat : drumCopper)
          cyl.rotation.z = Math.PI / 2
          cyl.castShadow = true
          rg.add(cyl)

          // Small hex teeth notch marks so spin is super visible
          const notchGeo = trackGeo(new RoundedBoxGeometry(0.18, 0.06, 0.04, 1, 0.005))
          for (let k = 0; k < 6; k++) {
            const theta = (k / 6) * Math.PI * 2
            const notch = new THREE.Mesh(notchGeo, drumBasalt)
            notch.position.set(0, Math.cos(theta) * 0.36, Math.sin(theta) * 0.36)
            notch.rotation.x = -theta
            rg.add(notch)
          }
          drumGroup.add(rg)
          rings.push(rg)
        }

        const drumPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "NONCE BUBANJ"))
        const drumPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: drumPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "drum"
        )
        const drumPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.7, 0.13)),
          drumPlaqueMat
        )
        drumPlaque.position.set(0, -0.34, 0.534)
        drumGroup.add(drumPlaque)

        group.add(drumGroup)
        registerPart({
          id: "drum",
          group: drumGroup,
          restPosition: [-0.08, -0.44, -0.14],
          awayOffset: [0, -1.0, -0.6],
          accentMaterials: [drumBrass, drumRingMat],
        })

        // 2. TARGET APERTURE CALIPER (Front-Center)
        const tgtGroup = new THREE.Group()
        const tgtBasalt = makeBasaltMat("target")
        const tgtBrass = makeBrassMat("target")

        const tgtTrack = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.18, 0.16, 0.68, 3, 0.03)),
          tgtBasalt
        )
        tgtTrack.castShadow = true
        tgtTrack.receiveShadow = true
        tgtGroup.add(tgtTrack)

        const leftJaw = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.4, 0.24, 0.42, 3, 0.025)),
          tgtBrass
        )
        leftJaw.position.set(-0.32, 0.16, 0)
        leftJaw.castShadow = true
        const rightJaw = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.4, 0.24, 0.42, 3, 0.025)),
          tgtBrass
        )
        rightJaw.position.set(0.32, 0.16, 0)
        rightJaw.castShadow = true
        tgtGroup.add(leftJaw, rightJaw)

        const tgtPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "CILJ TEŽINE"))
        const tgtPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: tgtPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "target"
        )
        const tgtPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.66, 0.12)),
          tgtPlaqueMat
        )
        tgtPlaque.position.set(0, -0.01, 0.344)
        tgtGroup.add(tgtPlaque)

        group.add(tgtGroup)
        registerPart({
          id: "target",
          group: tgtGroup,
          restPosition: [-0.08, -0.78, 0.96],
          awayOffset: [0, -0.7, 0.9],
          accentMaterials: [tgtBrass],
        })

        // 3. THERMODYNAMIC GLASS & BRASS HOURGLASS (Left)
        const enGroup = new THREE.Group()
        const enBrass = makeBrassMat("energy")
        const enBasalt = makeBasaltMat("energy")
        const glassMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xe6f0ee,
            transparent: true,
            opacity: 0.38,
            roughness: 0.08,
            metalness: 0.05,
            transmission: 0.45,
          }),
          "energy"
        )

        const enCapGeo = trackGeo(new THREE.CylinderGeometry(0.38, 0.42, 0.1, 28))
        const enBottom = new THREE.Mesh(enCapGeo, enBasalt)
        enBottom.position.y = -0.52
        const enTop = new THREE.Mesh(enCapGeo, enBrass)
        enTop.position.y = 0.56
        enBottom.castShadow = enTop.castShadow = true
        enGroup.add(enBottom, enTop)

        const rodGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 1.08, 12))
        for (let i = 0; i < 3; i++) {
          const theta = (i / 3) * Math.PI * 2 + Math.PI / 6
          const rod = new THREE.Mesh(rodGeo, enBrass)
          rod.position.set(Math.cos(theta) * 0.34, 0.02, Math.sin(theta) * 0.34)
          rod.castShadow = true
          enGroup.add(rod)
        }

        const bulbGeo = trackGeo(new THREE.ConeGeometry(0.28, 0.48, 28, 1, false))
        const topBulb = new THREE.Mesh(bulbGeo, glassMat)
        topBulb.rotation.x = Math.PI
        topBulb.position.y = 0.27
        const botBulb = new THREE.Mesh(bulbGeo, glassMat)
        botBulb.position.y = -0.23
        enGroup.add(topBulb, botBulb)

        const sandMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xe5a13d,
            emissive: 0x8f5210,
            emissiveIntensity: 0.4,
            roughness: 0.45,
          }),
          "energy"
        )
        const sandCone = new THREE.Mesh(
          trackGeo(new THREE.ConeGeometry(0.2, 0.3, 20)),
          sandMat
        )
        sandCone.position.y = -0.31
        enGroup.add(sandCone)

        const enPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "ENERGIJA · PoW"))
        const enPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: enPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "energy"
        )
        const enPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.58, 0.11)),
          enPlaqueMat
        )
        enPlaque.position.set(0, -0.52, 0.415)
        enGroup.add(enPlaque)

        group.add(enGroup)
        registerPart({
          id: "energy",
          group: enGroup,
          restPosition: [-1.54, -0.28, 0.05],
          awayOffset: [-1.2, 0, -0.4],
          accentMaterials: [enBrass],
        })

        // 4. OPTICAL VERIFIER PRISM & BEAM (Right)
        const verGroup = new THREE.Group()
        const verBasalt = makeBasaltMat("verifier")
        const verBrass = makeBrassMat("verifier")

        const verPed = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.42, 0.48, 0.46, 32)),
          verBasalt
        )
        verPed.position.y = -0.14
        verPed.castShadow = true
        verGroup.add(verPed)

        const verLensMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x8a8275,
            emissive: 0x000000,
            emissiveIntensity: 0.9,
            roughness: 0.22,
          }),
          "verifier"
        )
        const verLensRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.28, 0.028, 12, 36)),
          verBrass
        )
        verLensRing.position.y = 0.44
        verGroup.add(verLensRing)

        const verOrb = new THREE.Mesh(
          trackGeo(new THREE.OctahedronGeometry(0.15, 1)),
          verLensMat
        )
        verOrb.position.y = 0.44
        verGroup.add(verOrb)

        const verPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "PROVJERA < 1ms"))
        const verPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: verPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "verifier"
        )
        const verPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.62, 0.12)),
          verPlaqueMat
        )
        verPlaque.position.set(0, -0.2, 0.465)
        verGroup.add(verPlaque)

        group.add(verGroup)
        registerPart({
          id: "verifier",
          group: verGroup,
          restPosition: [1.54, -0.5, -0.05],
          awayOffset: [1.2, -0.3, 0],
          accentMaterials: [verBrass],
        })

        // Emerald optical verification beam spanning verifier -> drum when verified!
        const beamMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x2ea06f,
            emissive: 0x24674d,
            emissiveIntensity: 1.5,
            transparent: true,
            opacity: 0.85,
          }),
          "context"
        )
        const verifyBeam = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 1.55, 12)),
          beamMat
        )
        verifyBeam.rotation.z = Math.PI / 2
        verifyBeam.position.set(0.75, -0.08, -0.08)
        verifyBeam.visible = false
        group.add(verifyBeam)

        let lastNonce = -1

        return {
          update: (dt, t, state, isolatedId) => {
            // Nonce drum rotation: fast spin while mining, step turn on manual nonce, steady lock when valid
            if (state.mining) {
              for (let i = 0; i < rings.length; i++) {
                rings[i].rotation.x += dt * (4.5 + i * 1.4)
              }
              sandMat.emissiveIntensity = 0.7 + Math.sin(t * 10) * 0.3
            } else {
              if (state.nonce !== lastNonce) {
                lastNonce = state.nonce
                for (let i = 0; i < rings.length; i++) {
                  rings[i].rotation.x = (state.nonce * 0.45) + i * 0.35
                }
              }
              if (state.isValid) {
                for (let i = 0; i < rings.length; i++) {
                  rings[i].rotation.x += (0 - rings[i].rotation.x) * 0.14
                }
              }
              sandMat.emissiveIntensity = 0.25
            }

            if (state.isValid) {
              drumRingMat.color.setHex(0x2ea06f)
              drumRingMat.emissive.setHex(0x164a34)
            } else {
              drumRingMat.color.setHex(0xd8a64c)
              drumRingMat.emissive.setHex(0x000000)
            }

            // Target difficulty jaws narrow exponentially as zeros go 2 -> 3 -> 4
            const jawX = state.difficulty === 2 ? 0.38 : state.difficulty === 3 ? 0.28 : 0.215
            leftJaw.position.x += (-jawX - leftJaw.position.x) * 0.14
            rightJaw.position.x += (jawX - rightJaw.position.x) * 0.14

            // Verifier prism spin & emerald verification beam
            verOrb.rotation.y = t * 1.1
            verLensRing.rotation.y = -t * 0.5
            const isVerified = state.verifiedValid === true
            const isRejected = state.verifiedValid === false
            if (isVerified) {
              verLensMat.color.setHex(0x2ea06f)
              verLensMat.emissive.setHex(0x24674d)
            } else if (isRejected) {
              verLensMat.color.setHex(0xd93829)
              verLensMat.emissive.setHex(0x9e2114)
            } else {
              verLensMat.color.setHex(0x8a8275)
              verLensMat.emissive.setHex(0x000000)
            }
            verifyBeam.visible = isVerified && !isolatedId
          },
        }
      }}
    />
  )
}
