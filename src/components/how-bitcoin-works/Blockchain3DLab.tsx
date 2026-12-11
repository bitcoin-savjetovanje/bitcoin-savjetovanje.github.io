import { useEffect, useMemo, useRef, useState } from "react"
import { AlertTriangle, CheckCircle2, Hammer, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { BlockchainVisualState } from "./exhibits/BlockchainExhibit3D"
import {
  GENESIS_PREV_HASH,
  createInitialChain,
  evaluateChain,
  mineCompleteBlock,
  type ChainBlock,
} from "@/lib/howBitcoinWorks"

type Blockchain3DLabProps = {
  unlocked: boolean
  customTxData: string
  onUnlock: () => void
  onVisualStateChange?: (state: BlockchainVisualState) => void
  hideInlineStage?: boolean
}

export function Blockchain3DLab({
  unlocked,
  customTxData,
  onUnlock,
  onVisualStateChange,
  hideInlineStage = false,
}: Blockchain3DLabProps) {
  const [blocks, setBlocks] = useState<ChainBlock[]>(() =>
    createInitialChain(customTxData, 2)
  )
  const [networkBlocksAhead, setNetworkBlocksAhead] = useState(0)
  const [webGLReady, setWebGLReady] = useState(false)
  const [hasTampered, setHasTampered] = useState(false)
  const [hasReMinedOrReset, setHasReMinedOrReset] = useState(false)

  const mountRef = useRef<HTMLDivElement>(null)
  const evaluation = useMemo(() => evaluateChain(blocks, 2), [blocks])
  const validFlagsRef = useRef<boolean[]>(evaluation.blocks.map((b) => b.valid))

  useEffect(() => {
    validFlagsRef.current = evaluation.blocks.map((b) => b.valid)
    onVisualStateChange?.({
      validFlags: evaluation.blocks.map((b) => b.valid),
      firstBrokenIndex: evaluation.firstBrokenIndex,
      allValid: evaluation.allValid,
      networkBlocksAhead,
      blockHashes: evaluation.blocks.map((b) => b.computedHash),
    })
  }, [evaluation, networkBlocksAhead, onVisualStateChange])

  useEffect(() => {
    if (!unlocked && hasTampered && hasReMinedOrReset) {
      onUnlock()
    }
  }, [unlocked, hasTampered, hasReMinedOrReset, onUnlock])

  useEffect(() => {
    if (hideInlineStage) return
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
        camera.position.set(0, 2.35, 7.2)
        camera.lookAt(0, 0, 0)

        scene.add(new THREE.HemisphereLight(0xfff9ee, 0x5c6670, 2.1))
        const dirLight = new THREE.DirectionalLight(0xffedd4, 2.4)
        dirLight.position.set(4, 7, 5)
        scene.add(dirLight)

        const chainGroup = new THREE.Group()
        scene.add(chainGroup)

        const blockGeos: InstanceType<typeof THREE.BoxGeometry>[] = []
        const blockMats: InstanceType<typeof THREE.MeshStandardMaterial>[] = []
        const blockMeshes: InstanceType<typeof THREE.Mesh>[] = []
        const linkMeshes: InstanceType<typeof THREE.Mesh>[] = []
        const linkMats: InstanceType<typeof THREE.MeshStandardMaterial>[] = []
        const linkGeos: InstanceType<typeof THREE.CylinderGeometry>[] = []

        const xPositions = [-2.7, -0.9, 0.9, 2.7]
        for (let i = 0; i < 4; i += 1) {
          const geo = new THREE.BoxGeometry(1.18, 1.18, 1.18)
          const mat = new THREE.MeshStandardMaterial({
            color: 0x24674d,
            roughness: 0.72,
            metalness: 0.14,
          })
          const mesh = new THREE.Mesh(geo, mat)
          mesh.position.set(xPositions[i], 0, 0)
          chainGroup.add(mesh)
          blockGeos.push(geo)
          blockMats.push(mat)
          blockMeshes.push(mesh)

          if (i < 3) {
            const linkGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.68, 10)
            linkGeo.rotateZ(Math.PI / 2)
            const linkMat = new THREE.MeshStandardMaterial({
              color: 0xb86b24,
              roughness: 0.35,
              metalness: 0.5,
            })
            const linkMesh = new THREE.Mesh(linkGeo, linkMat)
            linkMesh.position.set((xPositions[i] + xPositions[i + 1]) / 2, 0, 0)
            chainGroup.add(linkMesh)
            linkGeos.push(linkGeo)
            linkMats.push(linkMat)
            linkMeshes.push(linkMesh)
          }
        }

        const resize = () => {
          if (!container) return
          const width = container.clientWidth || 600
          const height = container.clientHeight || 260
          renderer.setSize(width, height, false)
          camera.aspect = width / height
          camera.updateProjectionMatrix()
        }
        resize()

        const observer = new ResizeObserver(resize)
        observer.observe(container)

        let visible = true
        const visObserver = new IntersectionObserver(
          (entries) => {
            visible = entries[0]?.isIntersecting ?? true
          },
          { threshold: 0.05 }
        )
        visObserver.observe(container)

        let rafId = 0
        let t = 0
        const validColor = new THREE.Color(0x2e6f56)
        const invalidColor = new THREE.Color(0xa63a2b)
        const copperColor = new THREE.Color(0xc2772e)

        const tick = () => {
          rafId = requestAnimationFrame(tick)
          if (!visible) return
          t += 0.016

          chainGroup.rotation.y = Math.sin(t * 0.45) * 0.09
          const flags = validFlagsRef.current

          for (let i = 0; i < 4; i += 1) {
            const valid = flags[i] ?? true
            const targetColor = valid ? validColor : invalidColor
            blockMats[i].color.lerp(targetColor, 0.12)

            const targetRotZ = valid ? 0 : (i % 2 === 0 ? 0.16 : -0.16)
            const targetY = valid ? Math.sin(t * 1.4 + i * 0.6) * 0.04 : -0.18
            blockMeshes[i].rotation.z += (targetRotZ - blockMeshes[i].rotation.z) * 0.1
            blockMeshes[i].position.y += (targetY - blockMeshes[i].position.y) * 0.1

            if (i < 3) {
              const linkOk = valid && (flags[i + 1] ?? true)
              linkMats[i].color.lerp(linkOk ? copperColor : invalidColor, 0.12)
              const targetScale = linkOk ? 1 : 0.25
              linkMeshes[i].scale.y += (targetScale - linkMeshes[i].scale.y) * 0.12
            }
          }

          renderer.render(scene, camera)
        }
        tick()
        setWebGLReady(true)

        cleanup = () => {
          cancelAnimationFrame(rafId)
          observer.disconnect()
          visObserver.disconnect()
          blockGeos.forEach((g) => g.dispose())
          blockMats.forEach((m) => m.dispose())
          linkGeos.forEach((g) => g.dispose())
          linkMats.forEach((m) => m.dispose())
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
  }, [hideInlineStage])

  const updateBlockData = (index: number, nextData: string) => {
    setHasTampered(true)
    setBlocks((prev) =>
      prev.map((block, idx) =>
        idx === index ? { ...block, data: nextData } : block
      )
    )
  }

  const tamperBlockTwo = () => {
    updateBlockData(1, "Blok #2 · Ana plaća Marku 950,00 BTC (prepravljeno!)")
  }

  const reMineFromBroken = () => {
    setHasReMinedOrReset(true)
    setNetworkBlocksAhead((prev) => prev + 2)
    setBlocks((prev) => {
      const next: ChainBlock[] = []
      let prevHash = GENESIS_PREV_HASH
      for (let i = 0; i < prev.length; i += 1) {
        const mined = mineCompleteBlock(
          prev[i].blockNumber,
          prevHash,
          prev[i].data,
          2
        )
        next.push({
          blockNumber: mined.blockNumber,
          prevHash: mined.prevHash,
          data: mined.data,
          nonce: mined.nonce,
        })
        prevHash = mined.hash
      }
      return next
    })
  }

  const resetChain = () => {
    setHasReMinedOrReset(true)
    setNetworkBlocksAhead(0)
    setBlocks(createInitialChain(customTxData, 2))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={tamperBlockTwo}
            className="min-h-11 gap-2"
          >
            <AlertTriangle className="size-4 text-[var(--hbw-invalid)]" aria-hidden="true" />
            Krivotvorite Blok #2
          </Button>
          <Button
            type="button"
            onClick={reMineFromBroken}
            disabled={evaluation.allValid}
            className="min-h-11 gap-2"
          >
            <Hammer className="size-4" aria-hidden="true" />
            Ponovno izrudarite lanac
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={resetChain}
            className="min-h-11 gap-2"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Vratite izvorni lanac
          </Button>
        </div>

        <span
          className={`hbw-badge ${
            evaluation.allValid ? "hbw-badge--valid" : "hbw-badge--invalid"
          }`}
        >
          {evaluation.allValid
            ? "Lanac je cjelovit (4/4 bloka valjana)"
            : `Lanac je prekinut od Bloka #${evaluation.firstBrokenIndex + 1}`}
        </span>
      </div>

      {!hideInlineStage ? (
        <div
          className="hbw-stage-3d"
          style={{ minHeight: "15rem" }}
        >
          <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
          {!webGLReady ? (
            <svg
              viewBox="0 0 720 180"
              className="relative z-10 h-full w-full p-4"
              role="img"
              aria-label="Lanac od četiri bloka s kriptografskim vezama"
            >
              {evaluation.blocks.map((block, index) => {
                const x = 45 + index * 170
                const color = block.valid ? "#24674d" : "#a63a2b"
                return (
                  <g key={block.blockNumber}>
                    {index < 3 ? (
                      <line
                        x1={x + 110}
                        y1={90}
                        x2={x + 170}
                        y2={90}
                        stroke={
                          block.valid && evaluation.blocks[index + 1]?.valid
                            ? "#b86b24"
                            : "#a63a2b"
                        }
                        strokeWidth="4"
                        strokeDasharray={
                          block.valid && evaluation.blocks[index + 1]?.valid
                            ? undefined
                            : "6 6"
                        }
                      />
                    ) : null}
                    <rect
                      x={x}
                      y={block.valid ? 42 : 52}
                      width="110"
                      height="96"
                      rx="12"
                      fill={color}
                      opacity={0.9}
                      transform={
                        block.valid ? undefined : `rotate(5 ${x + 55} 100)`
                      }
                    />
                    <text
                      x={x + 55}
                      y={88}
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="15"
                      fontWeight="700"
                    >
                      Blok #{block.blockNumber}
                    </text>
                    <text
                      x={x + 55}
                      y={110}
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.85)"
                      fontSize="11"
                    >
                      {block.computedHash.slice(0, 8)}...
                    </text>
                  </g>
                )
              })}
            </svg>
          ) : null}
        </div>
      ) : null}

      {/* Visual Race vs Honest Network Strip */}
      <div className="rounded-xl border border-border bg-muted/25 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-foreground">
            Stanje lanca u 3D prostoru (#1 → #4
            {networkBlocksAhead > 0
              ? ` · Poštena mreža već na #${4 + networkBlocksAhead}`
              : ""}
            )
          </span>
          <div className="flex flex-wrap gap-1.5">
            {evaluation.blocks.map((block) => (
              <span
                key={block.blockNumber}
                className={`hbw-badge ${
                  block.valid ? "hbw-badge--valid" : "hbw-badge--invalid"
                }`}
              >
                #{block.blockNumber} {block.valid ? "✓" : "✕"}
              </span>
            ))}
            {Array.from({ length: networkBlocksAhead }, (_, idx) => (
              <span
                key={`honest-${idx}`}
                className="hbw-badge hbw-badge--copper"
              >
                Mreža #{5 + idx}
              </span>
            ))}
          </div>
        </div>
      </div>

      {networkBlocksAhead > 0 ? (
        <div
          className="flex items-start gap-3 rounded-xl border border-[var(--hbw-copper-border)] bg-[var(--hbw-copper-soft)] p-4 text-sm"
          aria-live="polite"
        >
          <AlertTriangle
            className="mt-0.5 size-5 shrink-0 text-[var(--hbw-copper)]"
            aria-hidden="true"
          />
          <p>
            Dok ste vi iznova rudarili Blokove #2–#4 kako biste prikrili
            izmjenu, poštena mreža je već izgradila{" "}
            <strong>+{networkBlocksAhead} nova bloka</strong> ispred vas. Zato
            čvorovi uvijek biraju lanac s najviše kumulativnog rada, a prekrajanje
            prošlosti propada.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {evaluation.blocks.map((block, index) => (
          <div
            key={block.blockNumber}
            className="hbw-chain-card flex flex-col gap-3"
            data-valid={block.valid ? "true" : "false"}
          >
            <div className="flex items-center justify-between gap-2">
              <strong className="text-sm font-semibold text-foreground">
                Blok #{block.blockNumber}
              </strong>
              {block.valid ? (
                <CheckCircle2
                  className="size-4 text-[var(--hbw-valid)]"
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle
                  className="size-4 text-[var(--hbw-invalid)]"
                  aria-hidden="true"
                />
              )}
            </div>

            <label className="block text-xs">
              <span className="font-semibold text-muted-foreground">
                Zapis u bloku:
              </span>
              <textarea
                rows={2}
                value={block.data}
                onChange={(event) =>
                  updateBlockData(index, event.currentTarget.value)
                }
                className="mt-1 w-full rounded-lg border border-input bg-background px-2.5 py-2 text-xs text-foreground"
              />
            </label>

            <div className="hbw-mono space-y-1 text-[11px] leading-4 text-muted-foreground">
              <p>Nonce: {block.nonce}</p>
              <p className="truncate">
                Prethodni: {block.expectedPrevHash.slice(0, 14)}...
              </p>
              <p
                className={`truncate font-semibold ${
                  block.valid
                    ? "text-[var(--hbw-valid)]"
                    : "text-[var(--hbw-invalid)]"
                }`}
              >
                Otisak: {block.computedHash.slice(0, 14)}...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
