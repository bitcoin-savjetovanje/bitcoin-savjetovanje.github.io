import type { RoundedBoxGeometry as RoundedBoxGeometryType } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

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
  type ThreeModule,
} from "./heroBlockTextures"

export {
  createBasaltSlateTextures,
  createBrassPlaqueTexture,
  createMerkleCopperTextures,
  createNonceSteelTextures,
  createSealMedallionTexture,
  createTabletopTextures,
  createTimeDialTextures,
  createTravertineTextures,
  type BlockTextureBundle,
  type ThreeModule,
}

type CanvasTexture = InstanceType<ThreeModule["CanvasTexture"]>

function mulberry32(seed: number) {
  let state = seed >>> 0
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Warm Mediterranean linen/parchment tablet texture with crisp etched typography.
 */
export function createPaperScrollTexture(
  THREE: ThreeModule,
  heading: string,
  bodyLines: readonly string[],
  accentHex = "#9c4727"
): CanvasTexture {
  const size = 512
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable for parchment texture")
  }

  const grad = ctx.createRadialGradient(240, 210, 40, 256, 256, 360)
  grad.addColorStop(0, "#fbf7ed")
  grad.addColorStop(0.6, "#f2ead8")
  grad.addColorStop(1, "#e2d6be")
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  // Hairline parchment frame
  ctx.strokeStyle = "rgba(120, 96, 68, 0.36)"
  ctx.lineWidth = 3
  ctx.strokeRect(24, 24, size - 48, size - 48)
  ctx.strokeStyle = accentHex
  ctx.globalAlpha = 0.32
  ctx.lineWidth = 1.5
  ctx.strokeRect(34, 34, size - 68, size - 68)
  ctx.globalAlpha = 1

  // Faint horizontal ruling lines
  ctx.strokeStyle = "rgba(140, 118, 92, 0.16)"
  ctx.lineWidth = 1
  for (let y = 148; y <= 410; y += 44) {
    ctx.beginPath()
    ctx.moveTo(56, y)
    ctx.lineTo(size - 56, y)
    ctx.stroke()
  }

  ctx.fillStyle = accentHex
  ctx.font = '700 26px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.fillText(heading, 56, 86)

  ctx.fillStyle = "#2b241d"
  ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace'
  bodyLines.slice(0, 5).forEach((line, idx) => {
    ctx.fillText(line.slice(0, 28), 56, 134 + idx * 44)
  })

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/**
 * Aged Mediterranean olive/oak wood texture bundle with grain, bump & roughness.
 */
export function createWoodOakTextures(
  THREE: ThreeModule,
  seed = 7301
): BlockTextureBundle {
  const rand = mulberry32(seed)
  const size = 512

  const colorCanvas = document.createElement("canvas")
  const bumpCanvas = document.createElement("canvas")
  const roughCanvas = document.createElement("canvas")
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size

  const colorCtx = colorCanvas.getContext("2d")
  const bumpCtx = bumpCanvas.getContext("2d")
  const roughCtx = roughCanvas.getContext("2d")
  if (!colorCtx || !bumpCtx || !roughCtx) {
    throw new Error("Canvas 2D context unavailable for wood textures")
  }

  const grad = colorCtx.createLinearGradient(0, 0, size, 0)
  grad.addColorStop(0, "#7c5736")
  grad.addColorStop(0.5, "#6b492b")
  grad.addColorStop(1, "#5b3d22")
  colorCtx.fillStyle = grad
  colorCtx.fillRect(0, 0, size, size)

  bumpCtx.fillStyle = "rgb(138,138,138)"
  bumpCtx.fillRect(0, 0, size, size)
  roughCtx.fillStyle = "rgb(168,168,168)"
  roughCtx.fillRect(0, 0, size, size)

  for (let i = 0; i < 160; i++) {
    const y = rand() * size
    const thickness = 1 + rand() * 5
    const dark = rand() > 0.45
    colorCtx.strokeStyle = dark
      ? `rgba(48, 28, 12, ${0.14 + rand() * 0.2})`
      : `rgba(156, 114, 72, ${0.1 + rand() * 0.14})`
    colorCtx.lineWidth = thickness
    colorCtx.beginPath()
    colorCtx.moveTo(0, y)
    for (let x = 32; x <= size; x += 32) {
      colorCtx.lineTo(x, y + Math.sin(x * 0.018 + i) * 3)
    }
    colorCtx.stroke()

    bumpCtx.strokeStyle = dark ? "rgba(98,98,98,0.3)" : "rgba(162,162,162,0.22)"
    bumpCtx.lineWidth = thickness
    bumpCtx.beginPath()
    bumpCtx.moveTo(0, y)
    bumpCtx.lineTo(size, y)
    bumpCtx.stroke()
  }

  const map = new THREE.CanvasTexture(colorCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 4
  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.colorSpace = THREE.NoColorSpace
  bumpMap.anisotropy = 4
  const roughnessMap = new THREE.CanvasTexture(roughCanvas)
  roughnessMap.colorSpace = THREE.NoColorSpace
  roughnessMap.anisotropy = 4

  return {
    map,
    bumpMap,
    roughnessMap,
    dispose: () => {
      map.dispose()
      bumpMap.dispose()
      roughnessMap.dispose()
    },
  }
}

export type DaisTracker = {
  trackGeo: <T extends { dispose: () => void }>(g: T) => T
  trackMat: <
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
    scope: string
  ) => T
  trackBundle: (b: BlockTextureBundle) => void
}

/**
 * Shared sculpted travertine exhibition tabletop dais with inlaid brass compass rings.
 */
export function buildExhibitionDais(
  THREE: ThreeModule,
  _RoundedBoxGeometry: typeof RoundedBoxGeometryType,
  ctx: DaisTracker,
  group: InstanceType<ThreeModule["Group"]>,
  yPos = -1.36,
  radiusTop = 3.25
) {
  const tabletopTex = createTabletopTextures(THREE)
  const travertine = createTravertineTextures(THREE, 6221)
  ctx.trackBundle(tabletopTex)
  ctx.trackBundle(travertine)

  const daisGroup = new THREE.Group()
  daisGroup.position.set(0, yPos, 0)
  group.add(daisGroup)

  const daisTopMat = ctx.trackMat(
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
  const daisSideMat = ctx.trackMat(
    new THREE.MeshStandardMaterial({
      map: travertine.map,
      bumpMap: travertine.bumpMap,
      bumpScale: 0.03,
      roughness: 0.82,
      metalness: 0.04,
    }),
    "context"
  )
  const bronzeMat = ctx.trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2c2218,
      metalness: 0.65,
      roughness: 0.42,
    }),
    "context"
  )
  const brassMat = ctx.trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xd0a14c,
      metalness: 0.9,
      roughness: 0.25,
      clearcoat: 0.25,
    }),
    "context"
  )

  const daisMesh = new THREE.Mesh(
    ctx.trackGeo(new THREE.CylinderGeometry(radiusTop, radiusTop + 0.16, 0.22, 64)),
    [daisSideMat, daisTopMat, daisSideMat]
  )
  daisMesh.receiveShadow = true
  daisMesh.castShadow = true
  daisGroup.add(daisMesh)

  const skirt = new THREE.Mesh(
    ctx.trackGeo(new THREE.CylinderGeometry(radiusTop - 0.22, radiusTop - 0.22, 0.09, 64)),
    bronzeMat
  )
  skirt.position.y = -0.135
  daisGroup.add(skirt)

  const compassRadius = radiusTop * 0.72
  const compassRing = new THREE.Mesh(
    ctx.trackGeo(new THREE.TorusGeometry(compassRadius, 0.015, 10, 96)),
    brassMat
  )
  compassRing.rotation.x = Math.PI / 2
  compassRing.position.y = 0.114
  daisGroup.add(compassRing)

  const studGeo = ctx.trackGeo(new THREE.CylinderGeometry(0.04, 0.05, 0.028, 16))
  for (const [ax, az] of [
    [0, compassRadius],
    [0, -compassRadius],
    [compassRadius, 0],
    [-compassRadius, 0],
  ] as const) {
    const stud = new THREE.Mesh(studGeo, brassMat)
    stud.position.set(ax, 0.12, az)
    stud.castShadow = true
    daisGroup.add(stud)
  }

  return { daisGroup, surfaceTopY: yPos + 0.11 }
}
