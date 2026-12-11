import { useEffect, useRef, useState } from "react"
import { Layers, Minimize2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  createBasaltSlateTextures,
  createBrassPlaqueTexture,
  createMerkleCopperTextures,
  createNonceSteelTextures,
  createSealMedallionTexture,
  createTimeDialTextures,
  createTravertineTextures,
  type BlockTextureBundle,
} from "./heroBlockTextures"

type BlockLayerId = "prev" | "meta" | "merkle" | "nonce"

const BLOCK_LAYERS: readonly {
  id: BlockLayerId
  label: string
  plaque: string
  code: string
  description: string
}[] = [
  {
    id: "prev",
    label: "Prethodni pečat",
    plaque: "PREV HASH",
    code: "prevHash: 00000000000000000001a4f9...",
    description:
      "Kriptografski otisak prethodnog bloka. Zbog njega se cijeli lanac drži zajedno — dirnete li stari blok, ovaj otisak više ne vrijedi.",
  },
  {
    id: "meta",
    label: "Vrijeme i težina",
    plaque: "TIME · nBITS",
    code: "time + nBits (cilj težine)",
    description:
      "Vremenska oznaka i trenutačni cilj težine koji mreža automatski podešava svakih 2.016 blokova kako bi ritam ostao oko 10 minuta.",
  },
  {
    id: "merkle",
    label: "Stablo transakcija",
    plaque: "MERKLE ROOT",
    code: "merkleRoot: 7d92c4e1...f08a",
    description:
      "Jedan sažeti otisak tisuća transakcija u bloku. Promjena samo jednog satoshija u jednoj transakciji mijenja cijeli korijen stabla.",
  },
  {
    id: "nonce",
    label: "Nonce ključ",
    plaque: "NONCE · PoW",
    code: "nonce: 2.841.903.112",
    description:
      "Broj koji rudari mijenjaju milijarde puta u sekundi dok otisak cijelog zaglavlja ne počne traženim brojem nula.",
  },
] as const

const ROD_COORDS: readonly [number, number][] = [
  [-0.94, -0.94],
  [0.94, -0.94],
  [-0.94, 0.94],
  [0.94, 0.94],
]

export function HeroBlock3D() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [exploded, setExploded] = useState(true)
  const [selectedLayer, setSelectedLayer] = useState<BlockLayerId>("merkle")
  const [webGLReady, setWebGLReady] = useState(false)
  const explodedRef = useRef(exploded)
  const selectedRef = useRef(selectedLayer)

  useEffect(() => {
    explodedRef.current = exploded
  }, [exploded])

  useEffect(() => {
    selectedRef.current = selectedLayer
  }, [selectedLayer])

  useEffect(() => {
    const container = mountRef.current
    if (!container || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    let disposed = false
    let cleanup: (() => void) | undefined

    async function init() {
      try {
        const [THREE, { RoomEnvironment }, { RoundedBoxGeometry }] =
          await Promise.all([
            import("three"),
            import("three/examples/jsm/environments/RoomEnvironment.js"),
            import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
          ])
        if (disposed || !container) return

        const canvas = document.createElement("canvas")
        canvas.setAttribute("aria-hidden", "true")

        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        })
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.06
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFSoftShadowMap
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        container.innerHTML = ""
        container.appendChild(canvas)

        const scene = new THREE.Scene()
        const pmrem = new THREE.PMREMGenerator(renderer)
        const roomEnv = new RoomEnvironment()
        const envRenderTarget = pmrem.fromScene(roomEnv, 0.04)
        scene.environment = envRenderTarget.texture
        scene.environmentIntensity = 0.72

        const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 45)
        camera.position.set(4.25, 3.4, 5.95)
        camera.lookAt(0, -0.14, 0)

        // Mediterranean golden-hour architectural lighting
        const hemi = new THREE.HemisphereLight(0xfff9ee, 0x687b88, 0.95)
        scene.add(hemi)

        const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.6)
        keyLight.position.set(4.8, 7.2, 5.4)
        keyLight.castShadow = true
        keyLight.shadow.mapSize.set(1024, 1024)
        keyLight.shadow.radius = 3
        keyLight.shadow.camera.near = 1
        keyLight.shadow.camera.far = 22
        keyLight.shadow.camera.left = -3.4
        keyLight.shadow.camera.right = 3.4
        keyLight.shadow.camera.top = 3.6
        keyLight.shadow.camera.bottom = -3.4
        keyLight.shadow.bias = -0.0004
        keyLight.shadow.normalBias = 0.02
        scene.add(keyLight)

        const rimLight = new THREE.DirectionalLight(0x9cc0cf, 0.85)
        rimLight.position.set(-5.5, 2.5, -3.5)
        scene.add(rimLight)

        const warmBounce = new THREE.PointLight(0xc97b32, 1.8, 10, 2)
        warmBounce.position.set(-2.8, -1.2, 2.6)
        scene.add(warmBounce)

        const group = new THREE.Group()
        scene.add(group)

        // Procedural PBR texture bundles
        const travertine = createTravertineTextures(THREE)
        const basalt = createBasaltSlateTextures(THREE)
        const copper = createMerkleCopperTextures(THREE)
        const steel = createNonceSteelTextures(THREE)
        const timeDial = createTimeDialTextures(THREE)
        const btcMedallionTex = createSealMedallionTexture(THREE, "bitcoin")
        const prevMedallionTex = createSealMedallionTexture(THREE, "prev-seal")
        const plaqueTextures = {
          prev: createBrassPlaqueTexture(THREE, "PREV HASH"),
          meta: createBrassPlaqueTexture(THREE, "TIME · nBITS"),
          merkle: createBrassPlaqueTexture(THREE, "MERKLE ROOT"),
          nonce: createBrassPlaqueTexture(THREE, "NONCE · PoW"),
        }

        const textureBundles: BlockTextureBundle[] = [
          travertine,
          basalt,
          copper,
          steel,
          timeDial,
        ]
        const standaloneTextures = [
          btcMedallionTex,
          prevMedallionTex,
          ...Object.values(plaqueTextures),
        ]

        const geometriesToDispose: { dispose: () => void }[] = []
        const materialsToDispose: { dispose: () => void }[] = []

        const trackGeo = <T extends { dispose: () => void }>(g: T): T => {
          geometriesToDispose.push(g)
          return g
        }
        const trackMat = <T extends { dispose: () => void }>(m: T): T => {
          materialsToDispose.push(m)
          return m
        }

        // Shared architectural materials
        const travertineMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: travertine.map,
            bumpMap: travertine.bumpMap,
            bumpScale: 0.032,
            roughnessMap: travertine.roughnessMap,
            roughness: 0.78,
            metalness: 0.04,
          })
        )

        const basaltBodyMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x1c2b3a,
            bumpMap: basalt.bumpMap,
            bumpScale: 0.02,
            roughnessMap: basalt.roughnessMap,
            roughness: 0.72,
            metalness: 0.14,
          })
        )

        const brassMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd0a14c,
            metalness: 0.92,
            roughness: 0.24,
            clearcoat: 0.25,
            clearcoatRoughness: 0.2,
          })
        )

        const darkBronzeMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x2c2218,
            metalness: 0.65,
            roughness: 0.42,
          })
        )

        // Contact-shadow pedestal plinth (Dalmatian travertine)
        const plinthGroup = new THREE.Group()
        plinthGroup.position.set(0, -1.66, 0)
        group.add(plinthGroup)

        const plinthMesh = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(3.15, 0.24, 3.15, 4, 0.045)),
          travertineMat
        )
        plinthMesh.castShadow = true
        plinthMesh.receiveShadow = true
        plinthGroup.add(plinthMesh)

        const plinthShadowGap = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.88, 0.08, 2.88, 3, 0.02)),
          darkBronzeMat
        )
        plinthShadowGap.position.y = -0.14
        plinthGroup.add(plinthShadowGap)

        const socketGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.125, 0.055, 24))
        for (const [rx, rz] of ROD_COORDS) {
          const socket = new THREE.Mesh(socketGeo, brassMat)
          socket.position.set(rx, 0.135, rz)
          socket.castShadow = true
          socket.receiveShadow = true
          plinthGroup.add(socket)
        }

        // 4 vertical machined brass guide rods + acorn finials
        const unitRodGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 1, 20))
        const finialShaftGeo = trackGeo(new THREE.CylinderGeometry(0.068, 0.075, 0.07, 20))
        const finialDomeGeo = trackGeo(new THREE.SphereGeometry(0.056, 20, 14))
        const rods: InstanceType<typeof THREE.Mesh>[] = []
        const finials: InstanceType<typeof THREE.Group>[] = []

        for (const [rx, rz] of ROD_COORDS) {
          const rod = new THREE.Mesh(unitRodGeo, brassMat)
          rod.position.set(rx, 0, rz)
          rod.castShadow = true
          group.add(rod)
          rods.push(rod)

          const finial = new THREE.Group()
          const collar = new THREE.Mesh(finialShaftGeo, brassMat)
          const dome = new THREE.Mesh(finialDomeGeo, brassMat)
          dome.position.y = 0.045
          collar.castShadow = true
          dome.castShadow = true
          finial.add(collar, dome)
          finial.position.set(rx, 1.5, rz)
          group.add(finial)
          finials.push(finial)
        }

        // Helper for shared corner collars + front brass nameplate
        const collarGeo = trackGeo(new THREE.CylinderGeometry(0.082, 0.082, 1, 24))
        const plaqueGeo = trackGeo(new THREE.PlaneGeometry(0.76, 0.15))

        function attachCollarsAndPlaque(
          layerGroup: InstanceType<typeof THREE.Group>,
          slabHeight: number,
          slabDepth: number,
          plaqueTex: InstanceType<typeof THREE.CanvasTexture>,
          extraMat?: InstanceType<typeof THREE.MeshStandardMaterial>
        ) {
          const collarMat = extraMat ?? brassMat
          for (const [rx, rz] of ROD_COORDS) {
            const collar = new THREE.Mesh(collarGeo, collarMat)
            collar.scale.y = slabHeight + 0.04
            collar.position.set(rx, 0, rz)
            collar.castShadow = true
            collar.receiveShadow = true
            layerGroup.add(collar)
          }

          const plaqueMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              map: plaqueTex,
              metalness: 0.78,
              roughness: 0.3,
              clearcoat: 0.25,
            })
          )
          const plaque = new THREE.Mesh(plaqueGeo, plaqueMat)
          plaque.position.set(0, 0, slabDepth / 2 + 0.004)
          layerGroup.add(plaque)
        }

        type LayerEntry = {
          id: BlockLayerId
          group: InstanceType<typeof THREE.Group>
          accentMaterials: { emissive: { setHex: (hex: number) => void } }[]
          baseY: number
          explodedY: number
        }

        const layers: LayerEntry[] = []

        // 1. PREV LAYER (Adriatic dark basalt + etched hex inlay + copper seal)
        const prevGroup = new THREE.Group()
        const prevSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.26, 0.36, 2.26, 4, 0.05)),
          basaltBodyMat
        )
        prevSlab.castShadow = true
        prevSlab.receiveShadow = true
        prevGroup.add(prevSlab)

        const prevDeckMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: basalt.map,
            bumpMap: basalt.bumpMap,
            bumpScale: 0.025,
            roughnessMap: basalt.roughnessMap,
            roughness: 0.64,
            metalness: 0.22,
          })
        )
        const prevDeck = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.62, 0.032, 1.62, 2, 0.01)),
          prevDeckMat
        )
        prevDeck.position.y = 0.175
        prevDeck.receiveShadow = true
        prevGroup.add(prevDeck)

        const prevTrimMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xb87638,
            metalness: 0.85,
            roughness: 0.28,
          })
        )
        const prevMidBand = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.28, 0.042, 2.28, 3, 0.015)),
          prevTrimMat
        )
        prevMidBand.position.y = -0.04
        prevGroup.add(prevMidBand)

        const prevSealBezel = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.29, 0.02, 12, 48)),
          brassMat
        )
        prevSealBezel.rotation.x = Math.PI / 2
        prevSealBezel.position.y = 0.195
        prevGroup.add(prevSealBezel)

        const prevSealCapMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: prevMedallionTex,
            metalness: 0.35,
            roughness: 0.42,
          })
        )
        const prevSealBody = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.036, 40)),
          [darkBronzeMat, prevSealCapMat, darkBronzeMat]
        )
        prevSealBody.position.y = 0.19
        prevSealBody.castShadow = true
        prevGroup.add(prevSealBody)

        attachCollarsAndPlaque(prevGroup, 0.36, 2.26, plaqueTextures.prev)
        group.add(prevGroup)
        layers.push({
          id: "prev",
          group: prevGroup,
          accentMaterials: [prevDeckMat, prevTrimMat],
          baseY: -1.16,
          explodedY: -1.08,
        })

        // 2. META LAYER (Honed Dalmatian travertine + brass horological sundial)
        const metaGroup = new THREE.Group()
        const metaSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.22, 0.38, 2.22, 4, 0.048)),
          travertineMat
        )
        metaSlab.castShadow = true
        metaSlab.receiveShadow = true
        metaGroup.add(metaSlab)

        const metaDialBezelMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd0a14c,
            metalness: 0.9,
            roughness: 0.24,
          })
        )
        const dialBezel = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.63, 0.028, 12, 64)),
          metaDialBezelMat
        )
        dialBezel.rotation.x = Math.PI / 2
        dialBezel.position.y = 0.205
        dialBezel.castShadow = true
        metaGroup.add(dialBezel)

        const timeDialFaceMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: timeDial.map,
            bumpMap: timeDial.bumpMap,
            bumpScale: 0.018,
            roughnessMap: timeDial.roughnessMap,
            metalness: 0.78,
            roughness: 0.28,
            clearcoat: 0.2,
          })
        )
        const dialDisc = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.62, 0.63, 0.038, 64)),
          [brassMat, timeDialFaceMat, brassMat]
        )
        dialDisc.position.y = 0.195
        dialDisc.castShadow = true
        dialDisc.receiveShadow = true
        metaGroup.add(dialDisc)

        const gnomonGroup = new THREE.Group()
        gnomonGroup.position.set(0, 0.22, 0)
        const gnomonHub = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.06, 0.075, 0.045, 24)),
          brassMat
        )
        const gnomonNeedle = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.036, 0.025, 0.48, 2, 0.008)),
          darkBronzeMat
        )
        gnomonNeedle.position.set(0, 0.02, 0.18)
        gnomonNeedle.castShadow = true
        gnomonGroup.add(gnomonHub, gnomonNeedle)
        metaGroup.add(gnomonGroup)

        attachCollarsAndPlaque(metaGroup, 0.38, 2.22, plaqueTextures.meta)
        group.add(metaGroup)
        layers.push({
          id: "meta",
          group: metaGroup,
          accentMaterials: [metaDialBezelMat],
          baseY: -0.76,
          explodedY: -0.32,
        })

        // 3. MERKLE LAYER (Brushed copper-bronze housing + dark obsidian channel + Merkle hub)
        const merkleGroup = new THREE.Group()
        const copperMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: copper.map,
            bumpMap: copper.bumpMap,
            bumpScale: 0.025,
            roughnessMap: copper.roughnessMap,
            roughness: 0.34,
            metalness: 0.82,
            clearcoat: 0.18,
          })
        )

        const merkleLower = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.28, 0.15, 2.28, 4, 0.035)),
          copperMat
        )
        merkleLower.position.y = -0.145
        merkleLower.castShadow = true
        merkleLower.receiveShadow = true

        const merkleChannel = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.21, 0.14, 2.21, 3, 0.025)),
          darkBronzeMat
        )
        merkleChannel.castShadow = true
        merkleChannel.receiveShadow = true

        // Transaction ribs inside dark channel
        const ribGeo = trackGeo(new RoundedBoxGeometry(0.055, 0.13, 2.25, 2, 0.01))
        for (const offset of [-0.62, -0.31, 0, 0.31, 0.62]) {
          const rib = new THREE.Mesh(ribGeo, brassMat)
          rib.position.set(offset, 0, 0)
          merkleGroup.add(rib)
          const crossRib = new THREE.Mesh(ribGeo, brassMat)
          crossRib.rotation.y = Math.PI / 2
          crossRib.position.set(0, 0, offset)
          merkleGroup.add(crossRib)
        }

        const merkleUpper = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.28, 0.15, 2.28, 4, 0.035)),
          copperMat
        )
        merkleUpper.position.y = 0.145
        merkleUpper.castShadow = true
        merkleUpper.receiveShadow = true

        merkleGroup.add(merkleLower, merkleChannel, merkleUpper)

        const merkleDeck = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.62, 0.032, 1.62, 2, 0.01)),
          copperMat
        )
        merkleDeck.position.y = 0.22
        merkleDeck.receiveShadow = true
        merkleGroup.add(merkleDeck)

        // Central Merkle Root boss + radiating brass bars
        const merkleRootMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xdfb15b,
            metalness: 0.92,
            roughness: 0.2,
            clearcoat: 0.3,
          })
        )
        const merkleRootHub = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.24, 0.29, 0.075, 32)),
          merkleRootMat
        )
        merkleRootHub.position.y = 0.255
        merkleRootHub.castShadow = true
        merkleGroup.add(merkleRootHub)

        const merkleRootRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.16, 0.022, 10, 36)),
          darkBronzeMat
        )
        merkleRootRing.rotation.x = Math.PI / 2
        merkleRootRing.position.y = 0.295
        merkleGroup.add(merkleRootRing)

        const barGeo = trackGeo(new RoundedBoxGeometry(0.038, 0.024, 0.72, 2, 0.006))
        for (const angle of [Math.PI / 4, -Math.PI / 4]) {
          const bar = new THREE.Mesh(barGeo, merkleRootMat)
          bar.rotation.y = angle
          bar.position.y = 0.242
          merkleGroup.add(bar)
        }

        attachCollarsAndPlaque(merkleGroup, 0.44, 2.28, plaqueTextures.merkle)
        group.add(merkleGroup)
        layers.push({
          id: "merkle",
          group: merkleGroup,
          accentMaterials: [copperMat, merkleRootMat],
          baseY: -0.32,
          explodedY: 0.44,
        })

        // 4. NONCE LAYER (Travertine base + brushed stainless deck + rotating brass PoW tumbler & ₿ seal)
        const nonceGroup = new THREE.Group()
        const nonceSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.2, 0.34, 2.2, 4, 0.046)),
          travertineMat
        )
        nonceSlab.castShadow = true
        nonceSlab.receiveShadow = true
        nonceGroup.add(nonceSlab)

        const steelDeckMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: steel.map,
            bumpMap: steel.bumpMap,
            bumpScale: 0.022,
            roughnessMap: steel.roughnessMap,
            metalness: 0.86,
            roughness: 0.28,
            clearcoat: 0.2,
          })
        )
        const steelDeck = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.64, 0.05, 1.64, 3, 0.018)),
          steelDeckMat
        )
        steelDeck.position.y = 0.18
        steelDeck.castShadow = true
        steelDeck.receiveShadow = true
        nonceGroup.add(steelDeck)

        const tumblerGroup = new THREE.Group()
        tumblerGroup.position.set(0, 0.215, 0)
        nonceGroup.add(tumblerGroup)

        const tumblerGear = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.52, 0.55, 0.06, 48)),
          brassMat
        )
        tumblerGear.castShadow = true
        tumblerGear.receiveShadow = true
        tumblerGroup.add(tumblerGear)

        const toothGeo = trackGeo(new RoundedBoxGeometry(0.06, 0.055, 0.08, 2, 0.01))
        for (let i = 0; i < 12; i++) {
          const theta = (i / 12) * Math.PI * 2
          const tooth = new THREE.Mesh(toothGeo, brassMat)
          tooth.position.set(Math.cos(theta) * 0.54, 0, Math.sin(theta) * 0.54)
          tooth.rotation.y = -theta
          tooth.castShadow = true
          tumblerGroup.add(tooth)
        }

        const innerRingMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xe3b154,
            metalness: 0.9,
            roughness: 0.22,
            clearcoat: 0.35,
          })
        )
        const innerRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.36, 0.032, 12, 48)),
          innerRingMat
        )
        innerRing.rotation.x = Math.PI / 2
        innerRing.position.y = 0.036
        tumblerGroup.add(innerRing)

        const btcCapFaceMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: btcMedallionTex,
            metalness: 0.55,
            roughness: 0.3,
            clearcoat: 0.45,
          })
        )
        const btcMedallion = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.075, 48)),
          [brassMat, btcCapFaceMat, brassMat]
        )
        btcMedallion.position.y = 0.055
        btcMedallion.castShadow = true
        tumblerGroup.add(btcMedallion)

        attachCollarsAndPlaque(nonceGroup, 0.34, 2.2, plaqueTextures.nonce)
        group.add(nonceGroup)
        layers.push({
          id: "nonce",
          group: nonceGroup,
          accentMaterials: [steelDeckMat, innerRingMat],
          baseY: 0.1,
          explodedY: 1.14,
        })

        // Tag every child mesh with its parent layerId for Raycaster selection
        for (const layer of layers) {
          layer.group.traverse((obj) => {
            obj.userData.layerId = layer.id
          })
        }

        const resize = () => {
          if (!container) return
          const width = container.clientWidth || 400
          const height = container.clientHeight || 400
          renderer.setSize(width, height, false)
          camera.aspect = width / height
          camera.updateProjectionMatrix()
        }
        resize()

        const observer = new ResizeObserver(resize)
        observer.observe(container)

        let isVisible = true
        const visibilityObserver = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true
          },
          { threshold: 0.05 }
        )
        visibilityObserver.observe(container)

        // Direct 3D Raycaster + drag-to-orbit interaction
        const raycaster = new THREE.Raycaster()
        const ndc = new THREE.Vector2()
        let hoveredLayer: BlockLayerId | null = null
        let isDragging = false
        let dragDistance = 0
        let startX = 0
        let startY = 0
        let lastX = 0
        let lastY = 0
        let userYaw = 0
        let userPitch = 0

        const updateNdc = (event: PointerEvent) => {
          const rect = canvas.getBoundingClientRect()
          if (!rect.width || !rect.height) return null
          ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
          ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
          return rect
        }

        const pickLayer = (event: PointerEvent): BlockLayerId | null => {
          if (!updateNdc(event)) return null
          raycaster.setFromCamera(ndc, camera)
          const hits = raycaster.intersectObjects(
            layers.map((entry) => entry.group),
            true
          )
          for (const hit of hits) {
            const id = hit.object.userData.layerId as BlockLayerId | undefined
            if (id) return id
          }
          return null
        }

        const onPointerDown = (event: PointerEvent) => {
          if (event.button !== 0) return
          isDragging = true
          dragDistance = 0
          startX = event.clientX
          startY = event.clientY
          lastX = event.clientX
          lastY = event.clientY
          canvas.setPointerCapture?.(event.pointerId)
        }

        const onPointerMove = (event: PointerEvent) => {
          if (isDragging) {
            const dx = event.clientX - lastX
            const dy = event.clientY - lastY
            dragDistance += Math.hypot(event.clientX - startX, event.clientY - startY)
            lastX = event.clientX
            lastY = event.clientY
            userYaw += dx * 0.0085
            userPitch = Math.max(-0.22, Math.min(0.42, userPitch + dy * 0.006))
            return
          }
          const hit = pickLayer(event)
          hoveredLayer = hit
          canvas.style.cursor = hit ? "pointer" : "grab"
        }

        const onPointerUp = (event: PointerEvent) => {
          if (!isDragging) return
          isDragging = false
          canvas.releasePointerCapture?.(event.pointerId)
          if (dragDistance < 8) {
            const hit = pickLayer(event)
            if (hit) {
              setSelectedLayer(hit)
            }
          }
        }

        const onPointerLeave = () => {
          hoveredLayer = null
          if (!isDragging) canvas.style.cursor = "grab"
        }

        canvas.addEventListener("pointerdown", onPointerDown)
        canvas.addEventListener("pointermove", onPointerMove)
        canvas.addEventListener("pointerup", onPointerUp)
        canvas.addEventListener("pointerleave", onPointerLeave)

        let rafId = 0
        let t = 0
        const tick = () => {
          rafId = requestAnimationFrame(tick)
          if (!isVisible) return

          t += 0.012
          const targetRotY = -0.26 + Math.sin(t * 0.45) * 0.1 + userYaw
          const targetRotX = 0.06 + userPitch
          group.rotation.y += (targetRotY - group.rotation.y) * 0.08
          group.rotation.x += (targetRotX - group.rotation.x) * 0.08

          // Subtle horological & PoW tumbler motion
          gnomonGroup.rotation.y = Math.sin(t * 0.55) * 0.28
          const nonceSelected = selectedRef.current === "nonce"
          tumblerGroup.rotation.y += nonceSelected ? 0.014 : 0.0045
          innerRing.rotation.z -= nonceSelected ? 0.02 : 0.007

          let topCapY = 0
          for (const item of layers) {
            const isSelected = selectedRef.current === item.id
            const isHovered = hoveredLayer === item.id
            const lift = explodedRef.current
              ? (isSelected ? 0.055 : 0) + (isHovered && !isSelected ? 0.025 : 0)
              : 0
            const targetY =
              (explodedRef.current ? item.explodedY : item.baseY) + lift
            item.group.position.y += (targetY - item.group.position.y) * 0.11

            const targetScale = isSelected ? 1.035 : isHovered ? 1.015 : 1
            item.group.scale.x += (targetScale - item.group.scale.x) * 0.12
            item.group.scale.z += (targetScale - item.group.scale.z) * 0.12

            const glowHex = isSelected
              ? 0x2a1707
              : isHovered
                ? 0x160c04
                : 0x000000
            for (const mat of item.accentMaterials) {
              mat.emissive.setHex(glowHex)
            }

            if (item.id === "nonce") {
              topCapY = item.group.position.y + 0.17
            }
          }

          // Telescope brass guide rods smoothly from plinth sockets to above top cap
          const rodBaseY = -1.54
          const rodTopY = topCapY + 0.13
          const rodHeight = Math.max(1.2, rodTopY - rodBaseY)
          const rodMidY = (rodBaseY + rodTopY) / 2
          for (let i = 0; i < rods.length; i++) {
            rods[i].scale.y = rodHeight
            rods[i].position.y = rodMidY
            finials[i].position.y = rodTopY + 0.02
          }

          renderer.render(scene, camera)
        }
        tick()
        setWebGLReady(true)

        cleanup = () => {
          cancelAnimationFrame(rafId)
          observer.disconnect()
          visibilityObserver.disconnect()
          canvas.removeEventListener("pointerdown", onPointerDown)
          canvas.removeEventListener("pointermove", onPointerMove)
          canvas.removeEventListener("pointerup", onPointerUp)
          canvas.removeEventListener("pointerleave", onPointerLeave)

          for (const bundle of textureBundles) bundle.dispose()
          for (const tex of standaloneTextures) tex.dispose()
          for (const g of geometriesToDispose) g.dispose()
          for (const m of materialsToDispose) m.dispose()
          roomEnv.dispose()
          envRenderTarget.dispose()
          pmrem.dispose()
          renderer.dispose()
        }
      } catch {
        setWebGLReady(false)
      }
    }

    void init()

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [])

  const activeLayer =
    BLOCK_LAYERS.find((layer) => layer.id === selectedLayer) ?? BLOCK_LAYERS[2]

  return (
    <div className="hbw-card flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="hbw-eyebrow">Anatomija jednog Bitcoin bloka</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setExploded((prev) => !prev)}
          className="min-h-10 gap-2 rounded-full px-3.5 text-xs"
        >
          {exploded ? (
            <>
              <Minimize2 className="size-3.5" aria-hidden="true" />
              Sastavi blok
            </>
          ) : (
            <>
              <Layers className="size-3.5" aria-hidden="true" />
              Rastavi blok
            </>
          )}
        </Button>
      </div>

      <div className="hbw-stage-3d">
        <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
        {webGLReady ? (
          <div className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-full border border-border/70 bg-background/80 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
            Povucite za rotaciju · kliknite sloj
          </div>
        ) : (
          <svg
            viewBox="0 0 380 310"
            className="relative z-10 h-full w-full p-4"
            role="img"
            aria-label="Slojevi Bitcoin bloka: prethodni pečat, vrijeme i težina, stablo transakcija i nonce ključ"
          >
            <defs>
              <linearGradient id="hbw-trav" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ebe3d2" />
                <stop offset="100%" stopColor="#cfc0a5" />
              </linearGradient>
              <linearGradient id="hbw-basalt" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#263b4e" />
                <stop offset="100%" stopColor="#16232f" />
              </linearGradient>
              <linearGradient id="hbw-copper" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d48a44" />
                <stop offset="100%" stopColor="#97531d" />
              </linearGradient>
              <linearGradient id="hbw-steel" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#dde2e7" />
                <stop offset="100%" stopColor="#aeb6bf" />
              </linearGradient>
            </defs>

            {/* Travertine plinth */}
            <polygon
              points="190,224 328,256 190,288 52,256"
              fill="url(#hbw-trav)"
              stroke="rgba(68,54,38,0.32)"
              strokeWidth="1.2"
            />
            <polygon
              points="52,256 190,288 190,300 52,268"
              fill="#cbbba0"
              stroke="rgba(68,54,38,0.28)"
            />
            <polygon
              points="328,256 190,288 190,300 328,268"
              fill="#b8a68a"
              stroke="rgba(68,54,38,0.28)"
            />

            {/* Vertical brass guide rods */}
            <g stroke="#c89a48" strokeWidth="2.2" opacity="0.72">
              <line x1="94" y1="54" x2="94" y2="255" />
              <line x1="286" y1="54" x2="286" y2="255" />
              <line x1="190" y1="30" x2="190" y2="230" />
            </g>

            {BLOCK_LAYERS.map((layer, index) => {
              const offset = exploded ? index * 49 : index * 24
              const y = 216 - offset
              const active = layer.id === selectedLayer
              const fillId =
                layer.id === "merkle"
                  ? "url(#hbw-copper)"
                  : layer.id === "prev"
                    ? "url(#hbw-basalt)"
                    : layer.id === "nonce"
                      ? "url(#hbw-steel)"
                      : "url(#hbw-trav)"
              const stroke = active ? "#b86b24" : "rgba(40,35,28,0.32)"
              return (
                <g
                  key={layer.id}
                  onClick={() => setSelectedLayer(layer.id)}
                  style={{ cursor: "pointer" }}
                >
                  <polygon
                    points={`190,${y - 26} 298,${y} 190,${y + 26} 82,${y}`}
                    fill={fillId}
                    stroke={stroke}
                    strokeWidth={active ? 2.4 : 1.1}
                    opacity={active ? 1 : 0.9}
                  />
                  <polygon
                    points={`82,${y} 190,${y + 26} 190,${y + 42} 82,${y + 16}`}
                    fill={fillId}
                    opacity={0.82}
                    stroke={stroke}
                    strokeWidth={1}
                  />
                  <polygon
                    points={`298,${y} 190,${y + 26} 190,${y + 42} 298,${y + 16}`}
                    fill={fillId}
                    opacity={0.66}
                    stroke={stroke}
                    strokeWidth={1}
                  />
                </g>
              )
            })}
          </svg>
        )}
      </div>

      <div
        role="group"
        aria-label="Slojevi Bitcoin bloka"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {BLOCK_LAYERS.map((layer) => (
          <button
            key={layer.id}
            type="button"
            aria-pressed={selectedLayer === layer.id}
            onClick={() => setSelectedLayer(layer.id)}
            className={`min-h-11 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
              selectedLayer === layer.id
                ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
            }`}
          >
            {layer.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-border/80 bg-muted/40 p-4" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <strong className="text-sm font-semibold text-foreground">
            {activeLayer.label}
          </strong>
          <code className="hbw-mono text-xs text-[var(--hbw-copper)]">
            {activeLayer.code}
          </code>
        </div>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
          {activeLayer.description}
        </p>
      </div>
    </div>
  )
}
