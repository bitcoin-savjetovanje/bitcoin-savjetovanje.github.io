import { useEffect, useRef, useState } from "react"
import { Layers, Minimize2 } from "lucide-react"

import { Button } from "@/components/ui/button"

type BlockLayerId = "prev" | "meta" | "merkle" | "nonce"

const BLOCK_LAYERS: readonly {
  id: BlockLayerId
  label: string
  code: string
  description: string
}[] = [
  {
    id: "prev",
    label: "Prethodni pečat",
    code: "prevHash: 00000000000000000001a4f9...",
    description:
      "Kriptografski otisak prethodnog bloka. Zbog njega se cijeli lanac drži zajedno — dirnete li stari blok, ovaj otisak više ne vrijedi.",
  },
  {
    id: "meta",
    label: "Vrijeme i težina",
    code: "time + nBits (cilj težine)",
    description:
      "Vremenska oznaka i trenutačni cilj težine koji mreža automatski podešava svakih 2.016 blokova kako bi ritam ostao oko 10 minuta.",
  },
  {
    id: "merkle",
    label: "Stablo transakcija",
    code: "merkleRoot: 7d92c4e1...f08a",
    description:
      "Jedan sažeti otisak tisuća transakcija u bloku. Promjena samo jednog satoshija u jednoj transakciji mijenja cijeli korijen stabla.",
  },
  {
    id: "nonce",
    label: "Nonce ključ",
    code: "nonce: 2.841.903.112",
    description:
      "Broj koji rudari mijenjaju milijarde puta u sekundi dok otisak cijelog zaglavlja ne počne traženim brojem nula.",
  },
] as const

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
        const THREE = await import("three")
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
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        container.innerHTML = ""
        container.appendChild(canvas)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40)
        camera.position.set(3.2, 2.35, 5.2)
        camera.lookAt(0, 0, 0)

        const hemi = new THREE.HemisphereLight(0xfff9ee, 0x5c6670, 2.2)
        scene.add(hemi)

        const keyLight = new THREE.DirectionalLight(0xffedd4, 2.8)
        keyLight.position.set(4, 6, 5)
        scene.add(keyLight)

        const rimLight = new THREE.PointLight(0xb86b24, 3.2, 14, 2)
        rimLight.position.set(-3.5, -1, 3)
        scene.add(rimLight)

        const group = new THREE.Group()
        scene.add(group)

        const layerColors: Record<BlockLayerId, number> = {
          prev: 0x20374c,
          meta: 0xded6c5,
          merkle: 0xc2772e,
          nonce: 0xe6dfd0,
        }

        const meshes: {
          id: BlockLayerId
          mesh: InstanceType<typeof THREE.Mesh>
          material: InstanceType<typeof THREE.MeshStandardMaterial>
          baseY: number
          explodedY: number
        }[] = []

        const specs: { id: BlockLayerId; baseY: number; explodedY: number; h: number }[] = [
          { id: "prev", baseY: -0.75, explodedY: -1.35, h: 0.38 },
          { id: "meta", baseY: -0.25, explodedY: -0.45, h: 0.42 },
          { id: "merkle", baseY: 0.27, explodedY: 0.45, h: 0.46 },
          { id: "nonce", baseY: 0.77, explodedY: 1.35, h: 0.36 },
        ]

        for (const spec of specs) {
          const geo = new THREE.BoxGeometry(2.1, spec.h, 2.1)
          const mat = new THREE.MeshStandardMaterial({
            color: layerColors[spec.id],
            roughness: spec.id === "merkle" ? 0.38 : 0.78,
            metalness: spec.id === "merkle" ? 0.45 : 0.08,
          })
          const mesh = new THREE.Mesh(geo, mat)
          mesh.position.y = explodedRef.current ? spec.explodedY : spec.baseY
          group.add(mesh)
          meshes.push({
            id: spec.id,
            mesh,
            material: mat,
            baseY: spec.baseY,
            explodedY: spec.explodedY,
          })
        }

        const resize = () => {
          if (!container) return
          const width = container.clientWidth || 400
          const height = container.clientHeight || 360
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

        let pointerX = 0
        let pointerY = 0
        const onPointerMove = (event: PointerEvent) => {
          const rect = container.getBoundingClientRect()
          if (!rect.width || !rect.height) return
          pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5
          pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.3
        }
        container.addEventListener("pointermove", onPointerMove, { passive: true })

        let rafId = 0
        let t = 0
        const tick = () => {
          rafId = requestAnimationFrame(tick)
          if (!isVisible) return

          t += 0.012
          const targetRotY = -0.42 + Math.sin(t * 0.6) * 0.16 + pointerX
          const targetRotX = 0.08 + pointerY
          group.rotation.y += (targetRotY - group.rotation.y) * 0.06
          group.rotation.x += (targetRotX - group.rotation.x) * 0.06

          for (const item of meshes) {
            const targetY = explodedRef.current ? item.explodedY : item.baseY
            item.mesh.position.y += (targetY - item.mesh.position.y) * 0.1
            const isSelected = selectedRef.current === item.id
            const targetScale = isSelected ? 1.07 : 1
            item.mesh.scale.x += (targetScale - item.mesh.scale.x) * 0.12
            item.mesh.scale.z += (targetScale - item.mesh.scale.z) * 0.12
            item.material.emissive.setHex(isSelected ? 0x3b220d : 0x000000)
          }

          renderer.render(scene, camera)
        }
        tick()
        setWebGLReady(true)

        cleanup = () => {
          cancelAnimationFrame(rafId)
          observer.disconnect()
          visibilityObserver.disconnect()
          container.removeEventListener("pointermove", onPointerMove)
          for (const item of meshes) {
            item.mesh.geometry.dispose()
            item.material.dispose()
          }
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
        {!webGLReady ? (
          <svg
            viewBox="0 0 360 280"
            className="relative z-10 h-full w-full p-4"
            role="img"
            aria-label="Slojevi Bitcoin bloka: prethodni pečat, vrijeme i težina, stablo transakcija i nonce ključ"
          >
            {BLOCK_LAYERS.map((layer, index) => {
              const offset = exploded ? index * 52 : index * 34
              const y = 195 - offset
              const active = layer.id === selectedLayer
              const fill =
                layer.id === "merkle"
                  ? "#c2772e"
                  : layer.id === "prev"
                    ? "#20374c"
                    : "#ded6c5"
              const stroke = active ? "#b86b24" : "rgba(40,35,28,0.28)"
              return (
                <g
                  key={layer.id}
                  onClick={() => setSelectedLayer(layer.id)}
                  style={{ cursor: "pointer" }}
                >
                  <polygon
                    points={`180,${y - 26} 290,${y} 180,${y + 26} 70,${y}`}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={active ? 2.5 : 1.2}
                    opacity={active ? 1 : 0.85}
                  />
                  <polygon
                    points={`70,${y} 180,${y + 26} 180,${y + 42} 70,${y + 16}`}
                    fill={fill}
                    opacity={0.78}
                    stroke={stroke}
                    strokeWidth={1}
                  />
                  <polygon
                    points={`290,${y} 180,${y + 26} 180,${y + 42} 290,${y + 16}`}
                    fill={fill}
                    opacity={0.62}
                    stroke={stroke}
                    strokeWidth={1}
                  />
                </g>
              )
            })}
          </svg>
        ) : null}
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
