import { useEffect, useRef, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Focus,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import type { RoundedBoxGeometry as RoundedBoxGeometryType } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

import { Button } from "@/components/ui/button"
import type { BlockTextureBundle, ThreeModule } from "./museumMaterials"

export type MuseumCallout = {
  id: string
  title: string
  tag: string
  detail: string
  anchor: readonly [number, number, number]
  side: "left" | "right"
  slot: 0 | 1
}

export type MuseumPartSpec = {
  id: string
  label: string
  badge: string
  description: string
  isolatePos?: readonly [number, number, number]
  isolateScale?: number
  inlineIsolateScale?: number
  callouts: readonly MuseumCallout[]
}

export type MuseumPartHandle = {
  id: string
  group: InstanceType<ThreeModule["Group"]>
  restPosition: readonly [number, number, number]
  restScale?: number
  awayOffset?: readonly [number, number, number]
  accentMaterials?: { emissive: { setHex: (hex: number) => void } }[]
}

export type OpacityManagedMaterial = {
  dispose: () => void
  opacity: number
  transparent: boolean
  depthWrite: boolean
  envMapIntensity?: number
  needsUpdate: boolean
}

export type MuseumSceneContext = {
  THREE: ThreeModule
  RoundedBoxGeometry: typeof RoundedBoxGeometryType
  scene: InstanceType<ThreeModule["Scene"]>
  group: InstanceType<ThreeModule["Group"]>
  trackGeo: <T extends { dispose: () => void }>(g: T) => T
  trackMat: <T extends OpacityManagedMaterial>(m: T, scope: string) => T
  trackTex: <T extends { dispose: () => void }>(t: T) => T
  trackBundle: (b: BlockTextureBundle) => void
  registerPart: (part: MuseumPartHandle) => void
}

export type MuseumSceneController<TState> = {
  update: (dt: number, t: number, state: TState, isolatedId: string | null) => void
  dispose?: () => void
}

export type MuseumStatusBadge = {
  label: string
  tone?: "neutral" | "copper" | "valid" | "invalid"
}

export type MuseumStage3DProps<TState> = {
  eyebrow: string
  parts: readonly MuseumPartSpec[]
  defaultSelectedPartId?: string
  visualState: TState
  statusBadge?: MuseumStatusBadge
  fallbackImage: {
    src: string
    alt: string
  }
  overviewCamera?: {
    pos: readonly [number, number, number]
    target: readonly [number, number, number]
  }
  isolatedCamera?: {
    pos: readonly [number, number, number]
    target: readonly [number, number, number]
    inlineScale?: number
  }
  buildScene: (
    ctx: MuseumSceneContext,
    initialState: TState
  ) => MuseumSceneController<TState>
  className?: string
}

type ControlsApi = {
  zoomIn: () => void
  zoomOut: () => void
  resetView: () => void
}

export function MuseumStage3D<TState>({
  eyebrow,
  parts,
  defaultSelectedPartId,
  visualState,
  statusBadge,
  fallbackImage,
  overviewCamera = { pos: [3.9, 3.1, 5.6], target: [0, -0.15, 0] },
  isolatedCamera = { pos: [3.3, 2.35, 4.1], target: [0, 0.15, 0], inlineScale: 1.2 },
  buildScene,
  className = "",
}: MuseumStage3DProps<TState>) {
  const stageRef = useRef<HTMLDivElement>(null)
  const mountRef = useRef<HTMLDivElement>(null)
  const overlaySvgRef = useRef<SVGSVGElement>(null)
  const leaderLineRefs = useRef<(SVGPolylineElement | null)[]>([])
  const leaderPinRefs = useRef<(SVGCircleElement | null)[]>([])
  const leaderHaloRefs = useRef<(SVGCircleElement | null)[]>([])
  const calloutCardRefs = useRef<(HTMLDivElement | null)[]>([])

  const [selectedPartId, setSelectedPartId] = useState<string>(
    defaultSelectedPartId ?? parts[0]?.id ?? ""
  )
  const [isolatedPartId, setIsolatedPartId] = useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [webGLReady, setWebGLReady] = useState(false)
  const [isCoarsePointer, setIsCoarsePointer] = useState(false)
  const [touchOrbitActive, setTouchOrbitActive] = useState(false)

  const stateRef = useRef(visualState)
  const selectedRef = useRef(selectedPartId)
  const isolatedRef = useRef(isolatedPartId)
  const isFullscreenRef = useRef(isFullscreen)
  const buildSceneRef = useRef(buildScene)
  const partsRef = useRef(parts)
  const overviewCamRef = useRef(overviewCamera)
  const isolatedCamRef = useRef(isolatedCamera)

  const triggerCameraGoalRef = useRef<((isolated: string | null) => void) | null>(
    null
  )
  const syncZoomRef = useRef<((enabled: boolean) => void) | null>(null)
  const controlsApiRef = useRef<ControlsApi | null>(null)

  useEffect(() => {
    stateRef.current = visualState
  }, [visualState])

  useEffect(() => {
    selectedRef.current = selectedPartId
  }, [selectedPartId])

  useEffect(() => {
    isolatedRef.current = isolatedPartId
    triggerCameraGoalRef.current?.(isolatedPartId)
  }, [isolatedPartId])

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
        setIsolatedPartId(null)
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

        const ovCam = overviewCamRef.current
        const overviewPos = new THREE.Vector3(...ovCam.pos)
        const overviewTarget = new THREE.Vector3(...ovCam.target)

        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60)
        camera.position.copy(overviewPos)

        const controls = new OrbitControls(camera, canvas)
        controls.target.copy(overviewTarget)
        controls.enableDamping = true
        controls.dampingFactor = 0.07
        controls.enablePan = false
        controls.enableZoom = isFullscreenRef.current
        controls.minDistance = 2.4
        controls.maxDistance = 11.5
        controls.minPolarAngle = 0.22
        controls.maxPolarAngle = Math.PI * 0.485
        controls.autoRotate = !prefersReducedMotion
        controls.autoRotateSpeed = 0.38
        controls.update()

        const camGoalPos = overviewPos.clone()
        const camGoalTarget = overviewTarget.clone()
        let cameraLerpActive = false

        const applyCameraGoal = (isolated: string | null) => {
          if (isolated) {
            const isoCam = isolatedCamRef.current
            const mult = isFullscreenRef.current
              ? 1.0
              : (isoCam.inlineScale ?? 1.2)
            camGoalPos.set(
              isoCam.pos[0] * mult,
              isoCam.pos[1] * mult,
              isoCam.pos[2] * mult
            )
            camGoalTarget.set(...isoCam.target)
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

        // Warm Mediterranean architectural studio lighting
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

        const geometriesToDispose: { dispose: () => void }[] = []
        const materialsToDispose: { dispose: () => void }[] = []
        const texturesToDispose: { dispose: () => void }[] = []
        const bundlesToDispose: BlockTextureBundle[] = []
        const opacityRecords: {
          mat: OpacityManagedMaterial
          scope: string
          baseOpacity: number
          baseEnvIntensity: number
        }[] = []
        const registeredParts: (MuseumPartHandle & { currentOpacity: number })[] = []

        const ctx: MuseumSceneContext = {
          THREE,
          RoundedBoxGeometry,
          scene,
          group,
          trackGeo: (g) => {
            geometriesToDispose.push(g)
            return g
          },
          trackMat: (m, scope) => {
            materialsToDispose.push(m)
            opacityRecords.push({
              mat: m,
              scope,
              baseOpacity: m.transparent ? m.opacity : 1,
              baseEnvIntensity:
                typeof m.envMapIntensity === "number" ? m.envMapIntensity : 1,
            })
            return m
          },
          trackTex: (t) => {
            texturesToDispose.push(t)
            return t
          },
          trackBundle: (b) => {
            bundlesToDispose.push(b)
          },
          registerPart: (part) => {
            part.group.traverse((obj) => {
              obj.userData.partId = part.id
            })
            part.group.position.set(...part.restPosition)
            registeredParts.push({ ...part, currentOpacity: 1 })
          },
        }

        const controller = buildSceneRef.current(ctx, stateRef.current)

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

        const raycaster = new THREE.Raycaster()
        const ndc = new THREE.Vector2()
        let hoveredPartId: string | null = null
        let downX = 0
        let downY = 0
        let pointerDown = false

        const pickPart = (event: PointerEvent): string | null => {
          const rect = canvas.getBoundingClientRect()
          if (!rect.width || !rect.height) return null
          ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
          ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
          raycaster.setFromCamera(ndc, camera)
          const hits = raycaster.intersectObjects(
            registeredParts.map((p) => p.group),
            true
          )
          for (const hit of hits) {
            const id = hit.object.userData.partId as string | undefined
            if (!id) continue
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
          const hit = pickPart(event)
          hoveredPartId = hit
          canvas.style.cursor = hit ? "pointer" : "grab"
        }

        const onPointerUp = (event: PointerEvent) => {
          if (!pointerDown) return
          pointerDown = false
          const moved = Math.hypot(event.clientX - downX, event.clientY - downY)
          if (moved < 7) {
            const hit = pickPart(event)
            if (hit) {
              setSelectedPartId(hit)
              setIsolatedPartId(hit)
            } else if (isolatedRef.current !== null) {
              setIsolatedPartId(null)
            }
          }
        }

        const onPointerLeave = () => {
          hoveredPartId = null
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
        let prevTime = performance.now()
        let t = 0

        const tick = () => {
          rafId = requestAnimationFrame(tick)
          if (!isVisible) return

          const now = performance.now()
          const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000))
          prevTime = now
          t += dt

          const activeIsolated = isolatedRef.current
          if (!prefersReducedMotion) {
            controls.autoRotateSpeed = activeIsolated ? 0.14 : 0.38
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

          // Run exhibit-specific mechanics before rendering
          controller.update(dt, t, stateRef.current, activeIsolated)

          // Handle isolation separation, scale & opacity choreography
          const specById = new Map(partsRef.current.map((s) => [s.id, s]))
          const partOpacityMap = new Map<string, number>()

          for (const part of registeredParts) {
            const spec = specById.get(part.id)
            const isIsolated = activeIsolated === part.id
            const isSelected = selectedRef.current === part.id
            const isHovered = hoveredPartId === part.id

            let tx = part.restPosition[0]
            let ty = part.restPosition[1]
            let tz = part.restPosition[2]
            let tScale = part.restScale ?? 1
            let targetOpacity = 1

            if (activeIsolated) {
              if (isIsolated) {
                const isoPos = spec?.isolatePos ?? [0, 0.14, 0]
                tx = isoPos[0]
                ty = isoPos[1]
                tz = isoPos[2]
                tScale = isFullscreenRef.current
                  ? (spec?.isolateScale ?? 1.08)
                  : (spec?.inlineIsolateScale ?? 0.98)
                targetOpacity = 1
              } else {
                const away = part.awayOffset ?? [0, -0.9, 0]
                tx += away[0]
                ty += away[1]
                tz += away[2]
                tScale = (part.restScale ?? 1) * 0.92
                targetOpacity = 0.06
              }
            } else {
              if (isHovered || isSelected) {
                ty += isHovered ? 0.035 : 0.015
                tScale = (part.restScale ?? 1) * (isHovered ? 1.03 : 1.01)
              }
            }

            part.group.position.x += (tx - part.group.position.x) * 0.12
            part.group.position.y += (ty - part.group.position.y) * 0.12
            part.group.position.z += (tz - part.group.position.z) * 0.12
            part.group.scale.x += (tScale - part.group.scale.x) * 0.12
            part.group.scale.y += (tScale - part.group.scale.y) * 0.12
            part.group.scale.z += (tScale - part.group.scale.z) * 0.12
            part.currentOpacity += (targetOpacity - part.currentOpacity) * 0.14
            partOpacityMap.set(part.id, part.currentOpacity)

            if (part.accentMaterials) {
              const glowHex =
                isIsolated || (!activeIsolated && isHovered) ? 0x221205 : 0x000000
              for (const m of part.accentMaterials) {
                m.emissive.setHex(glowHex)
              }
            }
          }

          contextOpacity += ((activeIsolated ? 0.16 : 1) - contextOpacity) * 0.14
          for (const rec of opacityRecords) {
            const opFactor =
              rec.scope === "context"
                ? contextOpacity
                : (partOpacityMap.get(rec.scope) ?? 1)
            const effectiveOp = rec.baseOpacity * opFactor
            const isTranslucent = effectiveOp < 0.985
            if (rec.mat.transparent !== isTranslucent) {
              rec.mat.transparent = isTranslucent
              rec.mat.needsUpdate = true
            }
            rec.mat.depthWrite = effectiveOp > 0.72
            rec.mat.opacity = effectiveOp
            if (typeof rec.mat.envMapIntensity === "number") {
              rec.mat.envMapIntensity = rec.baseEnvIntensity * opFactor
            }
          }

          renderer.render(scene, camera)

          // Update 60fps 3D-anchored SVG leader lines for isolated part
          const stageEl = stageRef.current
          const svgEl = overlaySvgRef.current
          if (activeIsolated && stageEl && svgEl) {
            const spec = specById.get(activeIsolated)
            const handle = registeredParts.find((p) => p.id === activeIsolated)
            const w = stageEl.clientWidth
            const h = stageEl.clientHeight
            if (spec && handle && w > 0 && h > 0) {
              svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`)
              handle.group.updateWorldMatrix(true, false)

              for (let i = 0; i < spec.callouts.length; i++) {
                const callout = spec.callouts[i]
                const lineEl = leaderLineRefs.current[i]
                const pinEl = leaderPinRefs.current[i]
                const haloEl = leaderHaloRefs.current[i]
                const cardEl = calloutCardRefs.current[i]
                if (!lineEl || !pinEl || !haloEl || !cardEl) continue

                tempVec
                  .set(callout.anchor[0], callout.anchor[1], callout.anchor[2])
                  .applyMatrix4(handle.group.matrixWorld)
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
          controller.dispose?.()
          controls.dispose()

          for (const b of bundlesToDispose) b.dispose()
          for (const t of texturesToDispose) t.dispose()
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

  const activeSpec =
    parts.find((part) => part.id === selectedPartId) ?? parts[0]
  const isolatedSpec = isolatedPartId
    ? parts.find((part) => part.id === isolatedPartId) ?? activeSpec
    : null
  const isolatedIndex = isolatedPartId
    ? parts.findIndex((part) => part.id === isolatedPartId)
    : -1

  const stepPart = (delta: -1 | 1) => {
    if (parts.length === 0) return
    const currentIndex =
      isolatedIndex >= 0
        ? isolatedIndex
        : Math.max(
            0,
            parts.findIndex((part) => part.id === selectedPartId)
          )
    const nextPart =
      parts[(currentIndex + delta + parts.length) % parts.length]
    if (!nextPart) return
    setSelectedPartId(nextPart.id)
    setIsolatedPartId(nextPart.id)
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
    if (isolatedPartId && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault()
      stepPart(event.key === "ArrowLeft" ? -1 : 1)
      return
    }
    if (/^[1-4]$/.test(event.key)) {
      const idx = Number.parseInt(event.key, 10) - 1
      const targetPart = parts[idx]
      if (targetPart) {
        setSelectedPartId(targetPart.id)
        setIsolatedPartId(targetPart.id)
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
      className={`${
        isFullscreen
          ? "hbw-card hbw-block-inspector--fullscreen"
          : "hbw-card flex flex-col gap-4"
      } ${className}`}
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="hbw-eyebrow">{eyebrow}</span>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setIsolatedPartId((prev) => (prev ? null : selectedPartId))
            }
            className="min-h-10 shrink-0 gap-1.5 rounded-full px-2.5 text-xs sm:px-3"
          >
            <Focus className="size-3.5" aria-hidden="true" />
            {isolatedPartId ? "Cijeli eksponat" : "Izdvoji dio"}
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
            className="min-h-10 shrink-0 gap-1.5 rounded-full px-2.5 text-xs sm:px-3"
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

        {webGLReady && statusBadge && !isolatedSpec ? (
          <div
            aria-live="polite"
            className={`pointer-events-none absolute top-3 right-3 z-20 max-w-[calc(100%-1.5rem)] truncate rounded-full border px-3 py-1.5 text-[11px] font-semibold tabular-nums shadow-sm backdrop-blur-md ${
              statusBadge.tone === "valid"
                ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]/95 text-[var(--hbw-valid)]"
                : statusBadge.tone === "invalid"
                  ? "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]/95 text-[var(--hbw-invalid)]"
                  : statusBadge.tone === "copper"
                    ? "border-[var(--hbw-copper-border)] bg-background/90 text-[var(--hbw-copper)]"
                    : "border-border/80 bg-background/85 text-foreground"
            }`}
          >
            {statusBadge.label}
          </div>
        ) : null}

        {webGLReady && isolatedSpec ? (
          <>
            <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsolatedPartId(null)}
                className="min-h-10 rounded-full bg-background/85 px-3.5 text-xs font-semibold shadow-sm backdrop-blur-md active:scale-[0.96] transition-[background-color,border-color,transform]"
              >
                ← Prikaži cijeli eksponat
              </Button>
              {parts.length > 1 ? (
                <div className="flex items-center rounded-full border border-border/80 bg-background/85 p-0.5 shadow-sm backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => stepPart(-1)}
                    aria-label="Prethodni dio eksponata"
                    className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-[background-color,transform] hover:bg-muted active:scale-[0.96]"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <span className="px-1.5 text-[11px] font-semibold tabular-nums text-foreground">
                    {isolatedIndex + 1} / {parts.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepPart(1)}
                    aria-label="Sljedeći dio eksponata"
                    className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-[background-color,transform] hover:bg-muted active:scale-[0.96]"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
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
                ? "Povucite 360° · kotačićem zumirajte · ←/→ dijelovi · Esc za izlaz"
                : isolatedPartId
                  ? "Povucite 360° oko dijela · ←/→ sljedeći dio · kliknite prazno za cijeli eksponat"
                  : "Povucite 360° · kliknite dio za izdvajanje"}
            </div>
          </>
        ) : (
          <div className="relative z-10 flex h-full w-full items-center justify-center p-4">
            <img
              src={fallbackImage.src}
              alt={fallbackImage.alt}
              width={1200}
              height={800}
              className="aspect-[3/2] max-h-[24rem] w-full rounded-xl object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
            />
          </div>
        )}
      </div>

      {parts.length > 0 ? (
        <div
          role="group"
          aria-label="Dijelovi 3D eksponata"
          className={`grid gap-2 ${
            parts.length <= 2
              ? "grid-cols-2"
              : parts.length === 3
                ? "grid-cols-3"
                : "grid-cols-2 sm:grid-cols-4"
          }`}
        >
          {parts.map((part) => {
            const isCurrent =
              isolatedPartId !== null
                ? isolatedPartId === part.id
                : selectedPartId === part.id
            return (
              <button
                key={part.id}
                type="button"
                aria-pressed={isCurrent}
                onClick={() => {
                  setSelectedPartId(part.id)
                  setIsolatedPartId((prev) =>
                    prev === part.id ? null : part.id
                  )
                }}
                className={`min-h-11 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-[border-color,background-color,color,transform] active:scale-[0.98] ${
                  isCurrent
                    ? "border-[var(--hbw-copper)] bg-[var(--hbw-copper-soft)] text-foreground"
                    : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {part.label}
              </button>
            )
          })}
        </div>
      ) : null}

      {activeSpec ? (
        <div
          className="rounded-xl border border-border/80 bg-muted/40 p-4"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <strong className="text-sm font-semibold text-foreground">
              {activeSpec.label}
            </strong>
            <code className="hbw-mono text-xs text-[var(--hbw-copper)]">
              {activeSpec.badge}
            </code>
          </div>
          <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
            {activeSpec.description}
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
      ) : null}
    </div>
  )
}
