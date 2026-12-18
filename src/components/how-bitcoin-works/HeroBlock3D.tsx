import { useEffect, useRef, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Focus,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { BLOCK_LAYERS, type BlockLayerId } from "./heroBlockData"
import {
  createBasaltSlateTextures,
  createBrassPlaqueTexture,
  createMerkleCopperTextures,
  createNonceSteelTextures,
  createSealMedallionTexture,
  createTabletopTextures,
  createTimeDialTextures,
  createTravertineTextures,
  type BlockTextureBundle,
} from "./heroBlockTextures"

const ROD_COORDS: readonly [number, number][] = [
  [-0.94, -0.94],
  [0.94, -0.94],
  [-0.94, 0.94],
  [0.94, 0.94],
]

type ControlsApi = {
  zoomIn: () => void
  zoomOut: () => void
  resetView: () => void
}

type OpacityRecord = {
  mat: {
    opacity: number
    transparent: boolean
    depthWrite: boolean
    envMapIntensity?: number
    needsUpdate: boolean
  }
  scope: BlockLayerId | "context"
}

export function HeroBlock3D() {
  const stageRef = useRef<HTMLDivElement>(null)
  const mountRef = useRef<HTMLDivElement>(null)
  const overlaySvgRef = useRef<SVGSVGElement>(null)
  const leaderLineRefs = useRef<(SVGPolylineElement | null)[]>([])
  const leaderPinRefs = useRef<(SVGCircleElement | null)[]>([])
  const leaderHaloRefs = useRef<(SVGCircleElement | null)[]>([])
  const calloutCardRefs = useRef<(HTMLDivElement | null)[]>([])

  const [exploded, setExploded] = useState(true)
  const [selectedLayer, setSelectedLayer] = useState<BlockLayerId>("merkle")
  const [isolatedLayer, setIsolatedLayer] = useState<BlockLayerId | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [webGLReady, setWebGLReady] = useState(false)
  const [isCoarsePointer, setIsCoarsePointer] = useState(false)
  const [touchOrbitActive, setTouchOrbitActive] = useState(false)

  const explodedRef = useRef(exploded)
  const selectedRef = useRef(selectedLayer)
  const isolatedRef = useRef(isolatedLayer)
  const isFullscreenRef = useRef(isFullscreen)
  const triggerCameraGoalRef = useRef<
    ((isolated: BlockLayerId | null) => void) | null
  >(null)
  const syncZoomRef = useRef<((enabled: boolean) => void) | null>(null)
  const controlsApiRef = useRef<ControlsApi | null>(null)

  useEffect(() => {
    explodedRef.current = exploded
  }, [exploded])

  useEffect(() => {
    selectedRef.current = selectedLayer
  }, [selectedLayer])

  useEffect(() => {
    isolatedRef.current = isolatedLayer
    triggerCameraGoalRef.current?.(isolatedLayer)
  }, [isolatedLayer])

  useEffect(() => {
    isFullscreenRef.current = isFullscreen
    syncZoomRef.current?.(isFullscreen)
    if (isolatedRef.current !== null) {
      triggerCameraGoalRef.current?.(isolatedRef.current)
    }

    if (typeof document === "undefined") return
    const prevOverflow = document.body.style.overflow
    if (isFullscreen) {
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isFullscreen])

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return
    }
    const coarseQuery = window.matchMedia("(pointer: coarse), (max-width: 1023px)")
    const syncCoarse = () => setIsCoarsePointer(coarseQuery.matches)
    syncCoarse()
    coarseQuery.addEventListener("change", syncCoarse)
    return () => coarseQuery.removeEventListener("change", syncCoarse)
  }, [])

  useEffect(() => {
    const stageEl = stageRef.current
    if (
      !stageEl ||
      !touchOrbitActive ||
      typeof IntersectionObserver === "undefined"
    ) {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0] && !entries[0].isIntersecting) {
          setTouchOrbitActive(false)
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(stageEl)
    return () => observer.disconnect()
  }, [touchOrbitActive])

  useEffect(() => {
    if (typeof window === "undefined") return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (isFullscreenRef.current) {
        setIsFullscreen(false)
      } else if (isolatedRef.current !== null) {
        setIsolatedLayer(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    const container = mountRef.current
    if (!container || typeof window === "undefined") return
    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false

    let disposed = false
    let cleanup: (() => void) | undefined

    async function init() {
      try {
        const [
          THREE,
          { OrbitControls },
          { RoomEnvironment },
          { RoundedBoxGeometry },
        ] = await Promise.all([
          import("three"),
          import("three/examples/jsm/controls/OrbitControls.js"),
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

        const overviewPos = new THREE.Vector3(4.35, 3.45, 6.25)
        const overviewTarget = new THREE.Vector3(0, -0.22, 0)

        const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 55)
        camera.position.copy(overviewPos)

        const controls = new OrbitControls(camera, canvas)
        controls.target.copy(overviewTarget)
        controls.enableDamping = true
        controls.dampingFactor = 0.07
        controls.enablePan = false
        controls.enableZoom = isFullscreenRef.current
        controls.minDistance = 2.6
        controls.maxDistance = 10.5
        controls.minPolarAngle = 0.22
        controls.maxPolarAngle = Math.PI * 0.485
        controls.autoRotate = !prefersReducedMotion
        controls.autoRotateSpeed = 0.45
        controls.update()

        const camGoalPos = overviewPos.clone()
        const camGoalTarget = overviewTarget.clone()
        let cameraLerpActive = false

        const applyCameraGoal = (isolated: BlockLayerId | null) => {
          if (isolated) {
            const dist = isFullscreenRef.current ? 1.0 : 1.24
            camGoalPos.set(3.65 * dist, 2.55 * dist, 4.35 * dist)
            camGoalTarget.set(0, 0.12, 0)
          } else {
            camGoalPos.copy(overviewPos)
            camGoalTarget.copy(overviewTarget)
          }
          cameraLerpActive = true
        }

        triggerCameraGoalRef.current = applyCameraGoal
        syncZoomRef.current = (enabled: boolean) => {
          controls.enableZoom = enabled
        }

        controls.addEventListener("start", () => {
          cameraLerpActive = false
        })

        controlsApiRef.current = {
          zoomIn: () => {
            cameraLerpActive = false
            const offset = camera.position.clone().sub(controls.target)
            offset.multiplyScalar(0.82)
            offset.clampLength(controls.minDistance, controls.maxDistance)
            camera.position.copy(controls.target).add(offset)
            controls.update()
          },
          zoomOut: () => {
            cameraLerpActive = false
            const offset = camera.position.clone().sub(controls.target)
            offset.multiplyScalar(1.22)
            offset.clampLength(controls.minDistance, controls.maxDistance)
            camera.position.copy(controls.target).add(offset)
            controls.update()
          },
          resetView: () => {
            applyCameraGoal(isolatedRef.current)
          },
        }

        // Mediterranean golden-hour architectural lighting
        const hemi = new THREE.HemisphereLight(0xfff9ee, 0x687b88, 0.95)
        scene.add(hemi)

        const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.65)
        keyLight.position.set(4.8, 7.4, 5.4)
        keyLight.castShadow = true
        keyLight.shadow.mapSize.set(1024, 1024)
        keyLight.shadow.radius = 3
        keyLight.shadow.camera.near = 1
        keyLight.shadow.camera.far = 24
        keyLight.shadow.camera.left = -4.2
        keyLight.shadow.camera.right = 4.2
        keyLight.shadow.camera.top = 4.2
        keyLight.shadow.camera.bottom = -4.2
        keyLight.shadow.bias = -0.0004
        keyLight.shadow.normalBias = 0.02
        scene.add(keyLight)

        const rimLight = new THREE.DirectionalLight(0x9cc0cf, 0.85)
        rimLight.position.set(-5.5, 2.5, -3.5)
        scene.add(rimLight)

        const warmBounce = new THREE.PointLight(0xc97b32, 1.85, 11, 2)
        warmBounce.position.set(-2.8, -1.0, 2.8)
        scene.add(warmBounce)

        const group = new THREE.Group()
        scene.add(group)

        // Procedural PBR texture bundles
        const tabletopTex = createTabletopTextures(THREE)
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
          tabletopTex,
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
        const opacityRecords: OpacityRecord[] = []

        const trackGeo = <T extends { dispose: () => void }>(g: T): T => {
          geometriesToDispose.push(g)
          return g
        }
        const trackMat = <
          T extends {
            dispose: () => void
            opacity: number
            transparent: boolean
            depthWrite: boolean
            envMapIntensity?: number
            needsUpdate: boolean
          },
        >(
          m: T,
          scope: BlockLayerId | "context"
        ): T => {
          materialsToDispose.push(m)
          opacityRecords.push({ mat: m, scope })
          return m
        }

        const makeTravertineMat = (scope: BlockLayerId | "context") =>
          trackMat(
            new THREE.MeshStandardMaterial({
              map: travertine.map,
              bumpMap: travertine.bumpMap,
              bumpScale: 0.032,
              roughnessMap: travertine.roughnessMap,
              roughness: 0.78,
              metalness: 0.04,
            }),
            scope
          )

        const makeBrassMat = (scope: BlockLayerId | "context") =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xd0a14c,
              metalness: 0.92,
              roughness: 0.24,
              clearcoat: 0.25,
              clearcoatRoughness: 0.2,
            }),
            scope
          )

        const makeDarkBronzeMat = (scope: BlockLayerId | "context") =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0x2c2218,
              metalness: 0.65,
              roughness: 0.42,
            }),
            scope
          )

        const contextTravertineMat = makeTravertineMat("context")
        const contextBrassMat = makeBrassMat("context")
        const contextBronzeMat = makeDarkBronzeMat("context")

        // Sculpted Travertine Exhibition Dais / Tabletop
        const daisGroup = new THREE.Group()
        daisGroup.position.set(0, -1.94, 0)
        group.add(daisGroup)

        const daisTopMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: tabletopTex.map,
            bumpMap: tabletopTex.bumpMap,
            bumpScale: 0.025,
            roughnessMap: tabletopTex.roughnessMap,
            roughness: 0.8,
            metalness: 0.04,
          }),
          "context"
        )
        const daisSideMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: travertine.map,
            bumpMap: travertine.bumpMap,
            bumpScale: 0.03,
            roughness: 0.82,
            metalness: 0.04,
          }),
          "context"
        )
        const daisMesh = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(3.45, 3.62, 0.24, 64)),
          [daisSideMat, daisTopMat, daisSideMat]
        )
        daisMesh.receiveShadow = true
        daisMesh.castShadow = true
        daisGroup.add(daisMesh)

        const daisSkirt = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(3.22, 3.22, 0.1, 64)),
          contextBronzeMat
        )
        daisSkirt.position.y = -0.15
        daisGroup.add(daisSkirt)

        const compassRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(2.38, 0.016, 10, 96)),
          contextBrassMat
        )
        compassRing.rotation.x = Math.PI / 2
        compassRing.position.y = 0.125
        daisGroup.add(compassRing)

        const azimuthStudGeo = trackGeo(
          new THREE.CylinderGeometry(0.045, 0.055, 0.03, 16)
        )
        for (const [ax, az] of [
          [0, 2.38],
          [0, -2.38],
          [2.38, 0],
          [-2.38, 0],
        ] as const) {
          const stud = new THREE.Mesh(azimuthStudGeo, contextBrassMat)
          stud.position.set(ax, 0.13, az)
          stud.castShadow = true
          daisGroup.add(stud)
        }

        // Square honed travertine pedestal plinth + mounting bolts + sockets
        const plinthGroup = new THREE.Group()
        plinthGroup.position.set(0, -1.7, 0)
        group.add(plinthGroup)

        const plinthMesh = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(3.0, 0.22, 3.0, 4, 0.045)),
          contextTravertineMat
        )
        plinthMesh.castShadow = true
        plinthMesh.receiveShadow = true
        plinthGroup.add(plinthMesh)

        const plinthShadowGap = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.74, 0.06, 2.74, 3, 0.02)),
          contextBronzeMat
        )
        plinthShadowGap.position.y = -0.13
        plinthGroup.add(plinthShadowGap)

        const socketGeo = trackGeo(
          new THREE.CylinderGeometry(0.11, 0.125, 0.055, 24)
        )
        const boltGeo = trackGeo(
          new THREE.CylinderGeometry(0.032, 0.032, 0.025, 6)
        )
        for (const [rx, rz] of ROD_COORDS) {
          const socket = new THREE.Mesh(socketGeo, contextBrassMat)
          socket.position.set(rx, 0.125, rz)
          socket.castShadow = true
          socket.receiveShadow = true
          plinthGroup.add(socket)
        }
        for (const [bx, bz] of [
          [-1.32, -1.32],
          [1.32, -1.32],
          [-1.32, 1.32],
          [1.32, 1.32],
        ] as const) {
          const bolt = new THREE.Mesh(boltGeo, contextBrassMat)
          bolt.position.set(bx, 0.118, bz)
          bolt.castShadow = true
          plinthGroup.add(bolt)
        }

        // 4 vertical machined brass guide rods + acorn finials
        const unitRodGeo = trackGeo(
          new THREE.CylinderGeometry(0.036, 0.036, 1, 20)
        )
        const finialShaftGeo = trackGeo(
          new THREE.CylinderGeometry(0.068, 0.075, 0.07, 20)
        )
        const finialDomeGeo = trackGeo(new THREE.SphereGeometry(0.056, 20, 14))
        const rods: InstanceType<typeof THREE.Mesh>[] = []
        const finials: InstanceType<typeof THREE.Group>[] = []

        for (const [rx, rz] of ROD_COORDS) {
          const rod = new THREE.Mesh(unitRodGeo, contextBrassMat)
          rod.position.set(rx, 0, rz)
          rod.castShadow = true
          group.add(rod)
          rods.push(rod)

          const finial = new THREE.Group()
          const collar = new THREE.Mesh(finialShaftGeo, contextBrassMat)
          const dome = new THREE.Mesh(finialDomeGeo, contextBrassMat)
          dome.position.y = 0.045
          collar.castShadow = true
          dome.castShadow = true
          finial.add(collar, dome)
          finial.position.set(rx, 1.5, rz)
          group.add(finial)
          finials.push(finial)
        }

        // Shared corner collar, flange, screw & plaque geometries
        const collarGeo = trackGeo(
          new THREE.CylinderGeometry(0.078, 0.078, 1, 24)
        )
        const flangeGeo = trackGeo(
          new THREE.CylinderGeometry(0.102, 0.102, 0.045, 24)
        )
        const screwGeo = trackGeo(
          new THREE.CylinderGeometry(0.022, 0.022, 0.018, 12)
        )
        const plaqueGeo = trackGeo(new THREE.PlaneGeometry(0.76, 0.15))

        function attachCollarsScrewsAndPlaque(
          layerGroup: InstanceType<typeof THREE.Group>,
          scope: BlockLayerId,
          slabHeight: number,
          slabDepth: number,
          plaqueTex: InstanceType<typeof THREE.CanvasTexture>,
          deckTopY: number
        ) {
          const brass = makeBrassMat(scope)
          for (const [rx, rz] of ROD_COORDS) {
            const collar = new THREE.Mesh(collarGeo, brass)
            collar.scale.y = slabHeight + 0.04
            collar.position.set(rx, 0, rz)
            collar.castShadow = true
            collar.receiveShadow = true
            layerGroup.add(collar)

            const topFlange = new THREE.Mesh(flangeGeo, brass)
            topFlange.position.set(rx, slabHeight / 2 + 0.01, rz)
            layerGroup.add(topFlange)
          }

          for (const [sx, sz] of [
            [-0.72, -0.72],
            [0.72, -0.72],
            [-0.72, 0.72],
            [0.72, 0.72],
          ] as const) {
            const screw = new THREE.Mesh(screwGeo, brass)
            screw.position.set(sx, deckTopY + 0.008, sz)
            layerGroup.add(screw)
          }

          const plaqueMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              map: plaqueTex,
              metalness: 0.78,
              roughness: 0.3,
              clearcoat: 0.25,
            }),
            scope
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
          currentOpacity: number
        }

        const layers: LayerEntry[] = []

        // 1. PREV LAYER (Adriatic dark basalt + etched hex inlay + copper seal + amber jewel)
        const prevGroup = new THREE.Group()
        const prevBodyMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x1c2b3a,
            bumpMap: basalt.bumpMap,
            bumpScale: 0.02,
            roughnessMap: basalt.roughnessMap,
            roughness: 0.72,
            metalness: 0.14,
          }),
          "prev"
        )
        const prevSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.26, 0.36, 2.26, 4, 0.05)),
          prevBodyMat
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
          }),
          "prev"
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
          }),
          "prev"
        )
        const prevMidBand = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.28, 0.042, 2.28, 3, 0.015)),
          prevTrimMat
        )
        prevMidBand.position.y = -0.04
        prevGroup.add(prevMidBand)

        // Side chain-anchor bar
        const prevBrass = makeBrassMat("prev")
        const prevBronze = makeDarkBronzeMat("prev")
        const chainAnchor = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.12, 0.16, 0.78, 2, 0.02)),
          prevBrass
        )
        chainAnchor.position.set(-1.14, 0.0, 0)
        chainAnchor.castShadow = true
        prevGroup.add(chainAnchor)

        // Glowing amber verification jewel beside front plaque
        const jewelMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xe58d2e,
            emissive: 0xc26512,
            emissiveIntensity: 0.85,
            roughness: 0.2,
            metalness: 0.1,
          }),
          "prev"
        )
        const verifyJewel = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 16)),
          jewelMat
        )
        verifyJewel.rotation.x = Math.PI / 2
        verifyJewel.position.set(0.49, 0.0, 1.132)
        prevGroup.add(verifyJewel)

        const prevSealBezel = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.29, 0.02, 12, 48)),
          prevBrass
        )
        prevSealBezel.rotation.x = Math.PI / 2
        prevSealBezel.position.y = 0.195
        prevGroup.add(prevSealBezel)

        const prevSealCapMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: prevMedallionTex,
            metalness: 0.35,
            roughness: 0.42,
          }),
          "prev"
        )
        const prevSealBody = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.036, 40)),
          [prevBronze, prevSealCapMat, prevBronze]
        )
        prevSealBody.position.y = 0.19
        prevSealBody.castShadow = true
        prevGroup.add(prevSealBody)

        attachCollarsScrewsAndPlaque(
          prevGroup,
          "prev",
          0.36,
          2.26,
          plaqueTextures.prev,
          0.19
        )
        group.add(prevGroup)
        layers.push({
          id: "prev",
          group: prevGroup,
          accentMaterials: [prevDeckMat, prevTrimMat],
          baseY: -1.39,
          explodedY: -1.16,
          currentOpacity: 1,
        })

        // 2. META LAYER (Honed travertine + brass horological sundial + 12 studs + escapement ring)
        const metaGroup = new THREE.Group()
        const metaTrav = makeTravertineMat("meta")
        const metaBrass = makeBrassMat("meta")
        const metaBronze = makeDarkBronzeMat("meta")

        const metaSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.22, 0.38, 2.22, 4, 0.048)),
          metaTrav
        )
        metaSlab.castShadow = true
        metaSlab.receiveShadow = true
        metaGroup.add(metaSlab)

        const metaDialBezelMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd0a14c,
            metalness: 0.9,
            roughness: 0.24,
          }),
          "meta"
        )
        const dialBezel = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.63, 0.028, 12, 64)),
          metaDialBezelMat
        )
        dialBezel.rotation.x = Math.PI / 2
        dialBezel.position.y = 0.205
        dialBezel.castShadow = true
        metaGroup.add(dialBezel)

        // 12 raised epoch hour studs around dial rim
        const studGeo = trackGeo(new THREE.SphereGeometry(0.02, 10, 8))
        for (let i = 0; i < 12; i++) {
          const theta = (i / 12) * Math.PI * 2
          const stud = new THREE.Mesh(studGeo, metaBrass)
          stud.position.set(Math.cos(theta) * 0.63, 0.228, Math.sin(theta) * 0.63)
          metaGroup.add(stud)
        }

        const timeDialFaceMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: timeDial.map,
            bumpMap: timeDial.bumpMap,
            bumpScale: 0.018,
            roughnessMap: timeDial.roughnessMap,
            metalness: 0.78,
            roughness: 0.28,
            clearcoat: 0.2,
          }),
          "meta"
        )
        const dialDisc = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.62, 0.63, 0.038, 64)),
          [metaBrass, timeDialFaceMat, metaBrass]
        )
        dialDisc.position.y = 0.195
        dialDisc.castShadow = true
        dialDisc.receiveShadow = true
        metaGroup.add(dialDisc)

        const escapementRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.24, 0.012, 8, 36)),
          metaBronze
        )
        escapementRing.rotation.x = Math.PI / 2
        escapementRing.position.y = 0.22
        metaGroup.add(escapementRing)

        // 3D triangular brass sundial gnomon fin + counter-hand
        const gnomonGroup = new THREE.Group()
        gnomonGroup.position.set(0, 0.22, 0)
        const gnomonHub = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.06, 0.075, 0.05, 24)),
          metaBrass
        )
        const gnomonShape = new THREE.Shape()
        gnomonShape.moveTo(-0.04, 0)
        gnomonShape.lineTo(0.46, 0)
        gnomonShape.lineTo(0.06, 0.16)
        gnomonShape.closePath()
        const gnomonFinGeo = trackGeo(
          new THREE.ExtrudeGeometry(gnomonShape, {
            depth: 0.022,
            bevelEnabled: true,
            bevelSize: 0.004,
            bevelThickness: 0.004,
            bevelSegments: 2,
          })
        )
        gnomonFinGeo.translate(0, 0, -0.011)
        const gnomonFin = new THREE.Mesh(gnomonFinGeo, metaBrass)
        gnomonFin.rotation.y = Math.PI / 2
        gnomonFin.castShadow = true
        gnomonGroup.add(gnomonHub, gnomonFin)
        metaGroup.add(gnomonGroup)

        attachCollarsScrewsAndPlaque(
          metaGroup,
          "meta",
          0.38,
          2.22,
          plaqueTextures.meta,
          0.19
        )
        group.add(metaGroup)
        layers.push({
          id: "meta",
          group: metaGroup,
          accentMaterials: [metaDialBezelMat],
          baseY: -0.99,
          explodedY: -0.36,
          currentOpacity: 1,
        })

        // 3. MERKLE LAYER (Brushed copper-bronze + obsidian channel + leaf nodes + live amber pulse beads)
        const merkleGroup = new THREE.Group()
        const merkleBrass = makeBrassMat("merkle")
        const merkleBronze = makeDarkBronzeMat("merkle")
        const copperMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: copper.map,
            bumpMap: copper.bumpMap,
            bumpScale: 0.025,
            roughnessMap: copper.roughnessMap,
            roughness: 0.34,
            metalness: 0.82,
            clearcoat: 0.18,
          }),
          "merkle"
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
          merkleBronze
        )
        merkleChannel.castShadow = true
        merkleChannel.receiveShadow = true

        const ribGeo = trackGeo(new RoundedBoxGeometry(0.055, 0.13, 2.25, 2, 0.01))
        for (const offset of [-0.62, -0.31, 0, 0.31, 0.62]) {
          const rib = new THREE.Mesh(ribGeo, merkleBrass)
          rib.position.set(offset, 0, 0)
          merkleGroup.add(rib)
          const crossRib = new THREE.Mesh(ribGeo, merkleBrass)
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

        const merkleRootMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xdfb15b,
            metalness: 0.92,
            roughness: 0.2,
            clearcoat: 0.3,
          }),
          "merkle"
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
          merkleBronze
        )
        merkleRootRing.rotation.x = Math.PI / 2
        merkleRootRing.position.y = 0.295
        merkleGroup.add(merkleRootRing)

        // 8 raised miniature copper-gold transaction leaf nodes on deck
        const leafNodeGeo = trackGeo(
          new THREE.CylinderGeometry(0.036, 0.042, 0.028, 16)
        )
        for (const [lx, lz] of [
          [-0.58, -0.58],
          [0.58, -0.58],
          [-0.58, 0.58],
          [0.58, 0.58],
          [-0.58, 0],
          [0.58, 0],
          [0, -0.58],
          [0, 0.58],
        ] as const) {
          const leaf = new THREE.Mesh(leafNodeGeo, merkleRootMat)
          leaf.position.set(lx, 0.246, lz)
          leaf.castShadow = true
          merkleGroup.add(leaf)
        }

        const barGeo = trackGeo(new RoundedBoxGeometry(0.038, 0.024, 0.96, 2, 0.006))
        for (const angle of [Math.PI / 4, -Math.PI / 4, 0, Math.PI / 2]) {
          const bar = new THREE.Mesh(barGeo, merkleRootMat)
          bar.rotation.y = angle
          bar.position.y = 0.242
          merkleGroup.add(bar)
        }

        // 4 live glowing amber data-pulse beads traveling inward toward root hub
        const pulseMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xffc86b,
            emissive: 0xe68419,
            emissiveIntensity: 1.4,
            roughness: 0.2,
          }),
          "merkle"
        )
        const pulseGeo = trackGeo(new THREE.SphereGeometry(0.032, 14, 10))
        const merklePulses: {
          mesh: InstanceType<typeof THREE.Mesh>
          dx: number
          dz: number
          phase: number
        }[] = []
        for (const [idx, [dx, dz]] of (
          [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ] as const
        ).entries()) {
          const bead = new THREE.Mesh(pulseGeo, pulseMat)
          bead.position.set(dx * 0.58, 0.268, dz * 0.58)
          merkleGroup.add(bead)
          merklePulses.push({ mesh: bead, dx, dz, phase: idx * 0.25 })
        }

        attachCollarsScrewsAndPlaque(
          merkleGroup,
          "merkle",
          0.44,
          2.28,
          plaqueTextures.merkle,
          0.236
        )
        group.add(merkleGroup)
        layers.push({
          id: "merkle",
          group: merkleGroup,
          accentMaterials: [copperMat, merkleRootMat],
          baseY: -0.55,
          explodedY: 0.44,
          currentOpacity: 1,
        })

        // 4. NONCE LAYER (Travertine base + brushed steel deck + vernier caliper arm + rotating brass tumbler & ₿)
        const nonceGroup = new THREE.Group()
        const nonceTrav = makeTravertineMat("nonce")
        const nonceBrass = makeBrassMat("nonce")
        const nonceBronze = makeDarkBronzeMat("nonce")

        const nonceSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(2.2, 0.34, 2.2, 4, 0.046)),
          nonceTrav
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
          }),
          "nonce"
        )
        const steelDeck = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.64, 0.05, 1.64, 3, 0.018)),
          steelDeckMat
        )
        steelDeck.position.y = 0.18
        steelDeck.castShadow = true
        steelDeck.receiveShadow = true
        nonceGroup.add(steelDeck)

        // Mounted vernier index pointer arm pointing at tumbler gear
        const caliperArm = new THREE.Group()
        caliperArm.position.set(-0.62, 0.235, 0.48)
        const caliperBase = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.055, 0.065, 0.06, 20)),
          nonceBronze
        )
        const caliperNeedle = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.24, 0.022, 0.036, 2, 0.006)),
          nonceBrass
        )
        caliperNeedle.position.set(0.11, 0.028, -0.08)
        caliperNeedle.rotation.y = Math.PI * 0.22
        caliperNeedle.castShadow = true
        caliperArm.add(caliperBase, caliperNeedle)
        nonceGroup.add(caliperArm)

        const tumblerGroup = new THREE.Group()
        tumblerGroup.position.set(0, 0.215, 0)
        nonceGroup.add(tumblerGroup)

        const tumblerGear = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.52, 0.55, 0.06, 48)),
          nonceBrass
        )
        tumblerGear.castShadow = true
        tumblerGear.receiveShadow = true
        tumblerGroup.add(tumblerGear)

        const toothGeo = trackGeo(new RoundedBoxGeometry(0.06, 0.055, 0.08, 2, 0.01))
        for (let i = 0; i < 12; i++) {
          const theta = (i / 12) * Math.PI * 2
          const tooth = new THREE.Mesh(toothGeo, nonceBrass)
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
          }),
          "nonce"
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
          }),
          "nonce"
        )
        const btcMedallion = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.075, 48)),
          [nonceBrass, btcCapFaceMat, nonceBrass]
        )
        btcMedallion.position.y = 0.055
        btcMedallion.castShadow = true
        tumblerGroup.add(btcMedallion)

        attachCollarsScrewsAndPlaque(
          nonceGroup,
          "nonce",
          0.34,
          2.2,
          plaqueTextures.nonce,
          0.205
        )
        group.add(nonceGroup)
        layers.push({
          id: "nonce",
          group: nonceGroup,
          accentMaterials: [steelDeckMat, innerRingMat],
          baseY: -0.13,
          explodedY: 1.18,
          currentOpacity: 1,
        })

        // Tag all meshes with parent layerId for Raycaster picking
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

        // Raycaster click-to-isolate & hover feedback (paired with OrbitControls)
        const raycaster = new THREE.Raycaster()
        const ndc = new THREE.Vector2()
        let hoveredLayer: BlockLayerId | null = null
        let downX = 0
        let downY = 0
        let pointerDown = false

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
            if (!id) continue
            // When isolated, prefer picking the isolated layer cleanly
            if (isolatedRef.current && id !== isolatedRef.current) continue
            return id
          }
          return null
        }

        const onPointerDown = (event: PointerEvent) => {
          if (event.button !== 0) return
          pointerDown = true
          downX = event.clientX
          downY = event.clientY
        }

        const onPointerMove = (event: PointerEvent) => {
          if (pointerDown) return
          const hit = pickLayer(event)
          hoveredLayer = hit
          canvas.style.cursor = hit ? "pointer" : "grab"
        }

        const onPointerUp = (event: PointerEvent) => {
          if (!pointerDown) return
          pointerDown = false
          const moved = Math.hypot(event.clientX - downX, event.clientY - downY)
          if (moved < 7) {
            const hit = pickLayer(event)
            if (hit) {
              setSelectedLayer(hit)
              setIsolatedLayer(hit)
            } else if (isolatedRef.current !== null) {
              setIsolatedLayer(null)
            }
          }
        }

        const onPointerLeave = () => {
          hoveredLayer = null
          pointerDown = false
          canvas.style.cursor = "grab"
        }

        canvas.addEventListener("pointerdown", onPointerDown)
        canvas.addEventListener("pointermove", onPointerMove)
        canvas.addEventListener("pointerup", onPointerUp)
        canvas.addEventListener("pointerleave", onPointerLeave)

        const tempVec = new THREE.Vector3()
        let contextOpacity = 1
        let rafId = 0
        let t = 0

        const layerOrder: Record<BlockLayerId, number> = {
          prev: 0,
          meta: 1,
          merkle: 2,
          nonce: 3,
        }

        const tick = () => {
          rafId = requestAnimationFrame(tick)
          if (!isVisible) return

          t += 0.012
          const activeIsolated = isolatedRef.current

          // OrbitControls damping + gentle idle turntable motion
          if (!prefersReducedMotion) {
            controls.autoRotateSpeed = activeIsolated ? 0.14 : 0.45
          }
          if (cameraLerpActive) {
            camera.position.lerp(camGoalPos, 0.08)
            controls.target.lerp(camGoalTarget, 0.08)
            if (
              camera.position.distanceTo(camGoalPos) < 0.02 &&
              controls.target.distanceTo(camGoalTarget) < 0.02
            ) {
              cameraLerpActive = false
            }
          }
          controls.update()

          // Mechanical & data-pulse animations
          jewelMat.emissiveIntensity = 0.72 + Math.sin(t * 2.4) * 0.28
          gnomonGroup.rotation.y = Math.sin(t * 0.55) * 0.28
          escapementRing.rotation.z = Math.sin(t * 1.6) * 0.14
          const nonceFocus =
            activeIsolated === "nonce" || selectedRef.current === "nonce"
          tumblerGroup.rotation.y += nonceFocus ? 0.015 : 0.005
          innerRing.rotation.z -= nonceFocus ? 0.022 : 0.007
          caliperNeedle.rotation.y =
            Math.PI * 0.22 + Math.sin(tumblerGroup.rotation.y * 12) * 0.035

          for (const pulse of merklePulses) {
            const p = (t * 0.35 + pulse.phase) % 1
            const dist = (1 - p) * 0.58 + p * 0.14
            pulse.mesh.position.set(pulse.dx * dist, 0.268, pulse.dz * dist)
          }

          // Smooth layer vertical targets, isolation spacing, scales & opacities
          const isolatedOrder = activeIsolated ? layerOrder[activeIsolated] : -1
          let topCapY = 0

          for (const item of layers) {
            const isSelected = selectedRef.current === item.id
            const isHovered = hoveredLayer === item.id

            let targetY: number
            let targetScale: number
            let targetOpacity: number

            if (activeIsolated) {
              const ord = layerOrder[item.id]
              if (item.id === activeIsolated) {
                targetY = 0.08
                targetScale = isFullscreenRef.current ? 1.12 : 1.02
                targetOpacity = 1
              } else {
                const offsetDir = ord < isolatedOrder ? -1.75 : 1.75
                targetY = item.explodedY + offsetDir
                targetScale = 0.94
                targetOpacity = 0.06
              }
            } else {
              const lift = explodedRef.current
                ? (isSelected ? 0.055 : 0) + (isHovered && !isSelected ? 0.025 : 0)
                : 0
              targetY = (explodedRef.current ? item.explodedY : item.baseY) + lift
              targetScale = isSelected ? 1.035 : isHovered ? 1.015 : 1
              targetOpacity = 1
            }

            item.group.position.y += (targetY - item.group.position.y) * 0.11
            item.group.scale.x += (targetScale - item.group.scale.x) * 0.12
            item.group.scale.y +=
              ((activeIsolated === item.id
                ? isFullscreenRef.current
                  ? 1.12
                  : 1.02
                : 1) -
                item.group.scale.y) *
              0.12
            item.group.scale.z += (targetScale - item.group.scale.z) * 0.12
            item.currentOpacity += (targetOpacity - item.currentOpacity) * 0.14

            const glowHex =
              activeIsolated === item.id || (!activeIsolated && isSelected)
                ? 0x261506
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

          const targetContextOpacity = activeIsolated ? 0.16 : 1
          contextOpacity += (targetContextOpacity - contextOpacity) * 0.14

          // Apply opacities cleanly across layer & context materials
          const opacityMap: Record<BlockLayerId | "context", number> = {
            prev: layers[0].currentOpacity,
            meta: layers[1].currentOpacity,
            merkle: layers[2].currentOpacity,
            nonce: layers[3].currentOpacity,
            context: contextOpacity,
          }
          for (const rec of opacityRecords) {
            const op = opacityMap[rec.scope]
            const isTranslucent = op < 0.985
            if (rec.mat.transparent !== isTranslucent) {
              rec.mat.transparent = isTranslucent
              rec.mat.needsUpdate = true
            }
            rec.mat.depthWrite = op > 0.72
            rec.mat.opacity = op
            if (typeof rec.mat.envMapIntensity === "number") {
              rec.mat.envMapIntensity = op
            }
          }

          // Telescope brass guide rods from plinth sockets up past top layer
          const rodBaseY = -1.58
          const rodTopY = topCapY + 0.14
          const rodHeight = Math.max(1.2, rodTopY - rodBaseY)
          const rodMidY = (rodBaseY + rodTopY) / 2
          for (let i = 0; i < rods.length; i++) {
            rods[i].scale.y = rodHeight
            rods[i].position.y = rodMidY
            finials[i].position.y = rodTopY + 0.02
          }

          renderer.render(scene, camera)

          // Project 3D anatomical anchors -> SVG leader lines at 60fps when isolated
          const stageEl = stageRef.current
          const svgEl = overlaySvgRef.current
          if (activeIsolated && stageEl && svgEl) {
            const spec = BLOCK_LAYERS.find((l) => l.id === activeIsolated)
            const entry = layers.find((l) => l.id === activeIsolated)
            const w = stageEl.clientWidth
            const h = stageEl.clientHeight
            if (spec && entry && w > 0 && h > 0) {
              svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`)
              entry.group.updateWorldMatrix(true, false)

              for (let i = 0; i < spec.callouts.length; i++) {
                const callout = spec.callouts[i]
                const lineEl = leaderLineRefs.current[i]
                const pinEl = leaderPinRefs.current[i]
                const haloEl = leaderHaloRefs.current[i]
                const cardEl = calloutCardRefs.current[i]
                if (!lineEl || !pinEl || !haloEl || !cardEl) continue

                tempVec
                  .set(callout.anchor[0], callout.anchor[1], callout.anchor[2])
                  .applyMatrix4(entry.group.matrixWorld)
                  .project(camera)

                const ax = Math.max(
                  8,
                  Math.min(w - 8, (tempVec.x * 0.5 + 0.5) * w)
                )
                const ay = Math.max(
                  8,
                  Math.min(h - 8, (-tempVec.y * 0.5 + 0.5) * h)
                )

                const cardEdgeX =
                  callout.side === "left"
                    ? cardEl.offsetLeft + cardEl.offsetWidth
                    : cardEl.offsetLeft
                const cardCenterY = cardEl.offsetTop + cardEl.offsetHeight / 2
                const elbowX = ax + (cardEdgeX - ax) * 0.45

                pinEl.setAttribute("cx", ax.toFixed(1))
                pinEl.setAttribute("cy", ay.toFixed(1))
                haloEl.setAttribute("cx", ax.toFixed(1))
                haloEl.setAttribute("cy", ay.toFixed(1))
                lineEl.setAttribute(
                  "points",
                  `${ax.toFixed(1)},${ay.toFixed(1)} ${elbowX.toFixed(1)},${cardCenterY.toFixed(1)} ${cardEdgeX.toFixed(1)},${cardCenterY.toFixed(1)}`
                )
              }
            }
          }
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
          controls.dispose()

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
  const isolatedSpec = isolatedLayer
    ? BLOCK_LAYERS.find((layer) => layer.id === isolatedLayer) ?? activeLayer
    : null
  const isolatedIndex = isolatedLayer
    ? BLOCK_LAYERS.findIndex((layer) => layer.id === isolatedLayer)
    : -1

  const stepLayer = (delta: -1 | 1) => {
    const currentIndex =
      isolatedIndex >= 0
        ? isolatedIndex
        : Math.max(
            0,
            BLOCK_LAYERS.findIndex((layer) => layer.id === selectedLayer)
          )
    const nextLayer =
      BLOCK_LAYERS[(currentIndex + delta + BLOCK_LAYERS.length) % BLOCK_LAYERS.length]
    if (!nextLayer) return
    setSelectedLayer(nextLayer.id)
    setIsolatedLayer(nextLayer.id)
  }

  const handleKeyNavigation = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT")
    ) {
      return
    }
    if (isolatedLayer && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault()
      stepLayer(event.key === "ArrowLeft" ? -1 : 1)
      return
    }
    if (/^[1-4]$/.test(event.key)) {
      const idx = Number.parseInt(event.key, 10) - 1
      const targetLayer = BLOCK_LAYERS[idx]
      if (targetLayer) {
        setSelectedLayer(targetLayer.id)
        setIsolatedLayer(targetLayer.id)
      }
    }
  }

  const calloutCardPosition = (side: "left" | "right", slot: 0 | 1) => {
    if (side === "left") {
      return slot === 0
        ? "left-3 sm:left-4 top-14"
        : "left-3 sm:left-4 bottom-15"
    }
    return slot === 0
      ? "right-3 sm:right-4 top-3 sm:top-4"
      : "right-3 sm:right-4 bottom-14"
  }

  const canvasInteractive = isFullscreen || !isCoarsePointer || touchOrbitActive

  return (
    <div
      onKeyDown={handleKeyNavigation}
      className={
        isFullscreen
          ? "hbw-card hbw-block-inspector--fullscreen"
          : "hbw-card flex flex-col gap-4"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span className="hbw-eyebrow">Anatomija jednog Bitcoin bloka</span>

        <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setIsolatedLayer((prev) => (prev ? null : selectedLayer))
            }
            className="min-h-10 shrink-0 gap-1 rounded-full px-2.5 text-[11px] sm:gap-1.5 sm:px-3 sm:text-xs"
          >
            <Focus className="size-3.5" aria-hidden="true" />
            {isolatedLayer ? "Cijeli blok" : "Izdvoji sloj"}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              if (isolatedLayer) {
                setIsolatedLayer(null)
                setExploded(true)
              } else {
                setExploded((prev) => !prev)
              }
            }}
            className="min-h-10 shrink-0 gap-1 rounded-full px-2.5 text-[11px] sm:gap-1.5 sm:px-3 sm:text-xs"
          >
            {exploded && !isolatedLayer ? (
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

          <Button
            type="button"
            variant={isFullscreen ? "default" : "outline"}
            size="sm"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={
              isFullscreen
                ? "Zatvori prikaz preko cijelog zaslona"
                : "Otvori 3D model preko cijelog zaslona"
            }
            className="min-h-10 shrink-0 gap-1 rounded-full px-2.5 text-[11px] sm:gap-1.5 sm:px-3 sm:text-xs"
          >
            {isFullscreen ? (
              <>
                <X className="size-3.5" aria-hidden="true" />
                Zatvori
              </>
            ) : (
              <>
                <Maximize2 className="size-3.5" aria-hidden="true" />
                Puni zaslon
              </>
            )}
          </Button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="hbw-stage-3d"
        data-canvas-interactive={canvasInteractive ? "true" : "false"}
      >
        <div
          ref={mountRef}
          className={`absolute inset-0 ${canvasInteractive ? "" : "pointer-events-none"}`}
          aria-hidden="true"
        />

        {webGLReady && isolatedSpec ? (
          <>
            <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsolatedLayer(null)}
                className="min-h-10 rounded-full bg-background/85 px-3.5 text-xs font-semibold shadow-sm backdrop-blur-md active:scale-[0.96] transition-[background-color,border-color,transform]"
              >
                ← Prikaži cijeli blok
              </Button>
              <div className="flex items-center rounded-full border border-border/80 bg-background/85 p-0.5 shadow-sm backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => stepLayer(-1)}
                  aria-label="Prethodni sloj bloka"
                  className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-[background-color,transform] hover:bg-muted active:scale-[0.96]"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <span className="px-1.5 text-[11px] font-semibold tabular-nums text-foreground">
                  {isolatedIndex + 1} / {BLOCK_LAYERS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepLayer(1)}
                  aria-label="Sljedeći sloj bloka"
                  className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-[background-color,transform] hover:bg-muted active:scale-[0.96]"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 z-10 hidden min-[460px]:block">
              <svg
                ref={overlaySvgRef}
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {isolatedSpec.callouts.map((callout, index) => (
                  <g key={callout.id}>
                    <polyline
                      ref={(el) => {
                        leaderLineRefs.current[index] = el
                      }}
                      fill="none"
                      stroke="var(--hbw-copper)"
                      strokeOpacity="0.72"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <circle
                      ref={(el) => {
                        leaderHaloRefs.current[index] = el
                      }}
                      r="6"
                      fill="var(--hbw-copper)"
                      fillOpacity="0.2"
                    />
                    <circle
                      ref={(el) => {
                        leaderPinRefs.current[index] = el
                      }}
                      r="3"
                      fill="var(--hbw-copper)"
                      stroke="#fffdf8"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}
              </svg>

              {isolatedSpec.callouts.map((callout, index) => (
                <div
                  key={callout.id}
                  ref={(el) => {
                    calloutCardRefs.current[index] = el
                  }}
                  data-side={callout.side}
                  className={`hbw-callout-card ${calloutCardPosition(
                    callout.side,
                    callout.slot
                  )} ${
                    isFullscreen
                      ? "max-w-[260px] sm:max-w-[295px]"
                      : "max-w-[162px] sm:max-w-[178px] lg:max-w-[220px]"
                  }`}
                >
                  <p className="text-[11px] leading-tight font-semibold text-foreground sm:text-xs">
                    {callout.title}
                  </p>
                  <code className="hbw-mono mt-0.5 block text-[10px] text-[var(--hbw-copper)]">
                    {callout.tag}
                  </code>
                  {isFullscreen ? (
                    <p className="mt-1.5 text-[11px] leading-4 text-muted-foreground">
                      {callout.detail}
                    </p>
                  ) : (
                    <p className="mt-1 hidden text-[10.5px] leading-[1.38] text-muted-foreground lg:line-clamp-3 lg:block">
                      {callout.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : null}

        {webGLReady ? (
          <>
            <div
              className={`absolute bottom-3 left-3 z-20 items-center gap-1 rounded-full border border-border/75 bg-background/85 p-1 shadow-sm backdrop-blur-md ${
                isCoarsePointer && !touchOrbitActive && !isFullscreen
                  ? "hidden sm:flex"
                  : "flex"
              }`}
            >
              <button
                type="button"
                onClick={() => controlsApiRef.current?.zoomIn()}
                aria-label="Približi 3D model"
                className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-[background-color,transform] hover:bg-muted active:scale-[0.96]"
              >
                <ZoomIn className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => controlsApiRef.current?.zoomOut()}
                aria-label="Udalji 3D model"
                className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-[background-color,transform] hover:bg-muted active:scale-[0.96]"
              >
                <ZoomOut className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => controlsApiRef.current?.resetView()}
                aria-label="Vrati početni pogled"
                className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-[background-color,transform] hover:bg-muted active:scale-[0.96]"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
            </div>

            {isCoarsePointer && !isFullscreen ? (
              <button
                type="button"
                aria-pressed={touchOrbitActive}
                onClick={() => setTouchOrbitActive((prev) => !prev)}
                className={`absolute right-3 bottom-3 z-20 inline-flex min-h-10 items-center rounded-full border px-3.5 text-xs font-semibold shadow-sm backdrop-blur-md transition-[background-color,border-color,color,transform] active:scale-[0.96] ${
                  touchOrbitActive
                    ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper)] text-white"
                    : "border-border/80 bg-background/90 text-foreground"
                }`}
              >
                {touchOrbitActive
                  ? "Zaključaj za skrolanje"
                  : "360° Rotiraj model"}
              </button>
            ) : null}

            <div className="pointer-events-none absolute right-3 bottom-3 z-10 hidden rounded-full border border-border/70 bg-background/80 px-3 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-sm sm:block">
              {isFullscreen
                ? "Povucite 360° · kotačićem zumirajte · ←/→ slojevi · Esc za izlaz"
                : isolatedLayer
                  ? "Povucite 360° oko sloja · ←/→ sljedeći sloj · kliknite prazno za cijeli blok"
                  : "Povucite 360° · kliknite sloj za izdvajanje"}
            </div>
          </>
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

            {/* Travertine exhibition dais */}
            <ellipse
              cx="190"
              cy="274"
              rx="168"
              ry="28"
              fill="#d5c6ab"
              stroke="rgba(68,54,38,0.28)"
              strokeWidth="1.2"
            />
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
        {BLOCK_LAYERS.map((layer) => {
          const isCurrent =
            isolatedLayer !== null
              ? isolatedLayer === layer.id
              : selectedLayer === layer.id
          return (
            <button
              key={layer.id}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => {
                setSelectedLayer(layer.id)
                setIsolatedLayer((prev) =>
                  prev === layer.id ? null : layer.id
                )
              }}
              className={`min-h-11 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-[border-color,background-color,color,transform] active:scale-[0.98] ${
                isCurrent
                  ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                  : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              {layer.label}
            </button>
          )
        })}
      </div>

      <div
        className="rounded-xl border border-border/80 bg-muted/40 p-4"
        aria-live="polite"
      >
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

        {isolatedSpec ? (
          <div className="mt-3 grid gap-2 border-t border-border/60 pt-3 min-[460px]:hidden">
            {isolatedSpec.callouts.map((c) => (
              <div key={c.id} className="text-xs leading-5">
                <strong className="text-foreground">{c.title}</strong>{" "}
                <code className="hbw-mono text-[11px] text-[var(--hbw-copper)]">
                  ({c.tag})
                </code>{" "}
                <span className="text-muted-foreground">— {c.detail}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
