export type ThreeModule = typeof import("three")
type CanvasTexture = InstanceType<ThreeModule["CanvasTexture"]>

export type BlockTextureBundle = {
  map: CanvasTexture
  bumpMap: CanvasTexture
  roughnessMap: CanvasTexture
  dispose: () => void
}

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

function createCanvasPair(size = 512) {
  const colorCanvas = document.createElement("canvas")
  colorCanvas.width = size
  colorCanvas.height = size
  const bumpCanvas = document.createElement("canvas")
  bumpCanvas.width = size
  bumpCanvas.height = size
  const roughCanvas = document.createElement("canvas")
  roughCanvas.width = size
  roughCanvas.height = size

  const colorCtx = colorCanvas.getContext("2d")
  const bumpCtx = bumpCanvas.getContext("2d")
  const roughCtx = roughCanvas.getContext("2d")

  if (!colorCtx || !bumpCtx || !roughCtx) {
    throw new Error("Canvas 2D context is unavailable for procedural textures")
  }

  return {
    size,
    colorCanvas,
    bumpCanvas,
    roughCanvas,
    colorCtx,
    bumpCtx,
    roughCtx,
  }
}

function toBundle(
  THREE: ThreeModule,
  colorCanvas: HTMLCanvasElement,
  bumpCanvas: HTMLCanvasElement,
  roughCanvas: HTMLCanvasElement
): BlockTextureBundle {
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

/**
 * Honed Dalmatian travertine stone: warm cream/sandstone sedimentary veins,
 * subtle fossil flecks, and organic travertine pores with matching bump & roughness.
 */
export function createTravertineTextures(
  THREE: ThreeModule,
  seed = 1091
): BlockTextureBundle {
  const rand = mulberry32(seed)
  const { size, colorCanvas, bumpCanvas, roughCanvas, colorCtx, bumpCtx, roughCtx } =
    createCanvasPair(512)

  // Warm honed Dalmatian limestone base gradient (distinct from pale card backdrop)
  const baseGrad = colorCtx.createLinearGradient(0, 0, size, size)
  baseGrad.addColorStop(0, "#dacdb5")
  baseGrad.addColorStop(0.5, "#cfc0a3")
  baseGrad.addColorStop(1, "#c1b090")
  colorCtx.fillStyle = baseGrad
  colorCtx.fillRect(0, 0, size, size)

  // Honed neutral bump and medium-matte roughness baseline (~0.72)
  bumpCtx.fillStyle = "rgb(148,148,148)"
  bumpCtx.fillRect(0, 0, size, size)
  roughCtx.fillStyle = "rgb(184,184,184)"
  roughCtx.fillRect(0, 0, size, size)

  // Layered sedimentary travertine veins
  for (let i = 0; i < 64; i++) {
    const y = rand() * size
    const thickness = 3 + rand() * 14
    const warmShift = rand()
    const color =
      warmShift > 0.65
        ? `rgba(182, 162, 134, ${0.1 + rand() * 0.14})`
        : warmShift > 0.3
          ? `rgba(244, 238, 226, ${0.14 + rand() * 0.16})`
          : `rgba(198, 181, 154, ${0.12 + rand() * 0.14})`

    colorCtx.beginPath()
    colorCtx.moveTo(0, y)
    for (let x = 32; x <= size; x += 32) {
      colorCtx.lineTo(x, y + Math.sin(x * 0.02 + i) * (2 + rand() * 4))
    }
    colorCtx.strokeStyle = color
    colorCtx.lineWidth = thickness
    colorCtx.stroke()

    // Slight bump & roughness modulation along veins
    bumpCtx.strokeStyle = `rgba(134,134,134,${0.12 + rand() * 0.12})`
    bumpCtx.lineWidth = thickness * 0.65
    bumpCtx.beginPath()
    bumpCtx.moveTo(0, y)
    bumpCtx.lineTo(size, y + (rand() - 0.5) * 6)
    bumpCtx.stroke()

    roughCtx.strokeStyle =
      warmShift > 0.5 ? "rgba(165,165,165,0.22)" : "rgba(202,202,202,0.2)"
    roughCtx.lineWidth = thickness
    roughCtx.beginPath()
    roughCtx.moveTo(0, y)
    roughCtx.lineTo(size, y)
    roughCtx.stroke()
  }

  // Natural travertine mineral pores / small oblong cavities
  for (let i = 0; i < 420; i++) {
    const x = rand() * size
    const y = rand() * size
    const rx = 1.2 + rand() * 6.5
    const ry = 0.6 + rand() * 1.9
    const angle = (rand() - 0.5) * 0.18
    const darkAlpha = 0.16 + rand() * 0.24

    colorCtx.save()
    colorCtx.translate(x, y)
    colorCtx.rotate(angle)
    colorCtx.fillStyle = `rgba(128, 109, 86, ${darkAlpha})`
    colorCtx.beginPath()
    colorCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
    colorCtx.fill()
    colorCtx.restore()

    bumpCtx.save()
    bumpCtx.translate(x, y)
    bumpCtx.rotate(angle)
    bumpCtx.fillStyle = `rgba(68, 68, 68, ${0.4 + rand() * 0.35})`
    bumpCtx.beginPath()
    bumpCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
    bumpCtx.fill()
    bumpCtx.restore()

    roughCtx.save()
    roughCtx.translate(x, y)
    roughCtx.rotate(angle)
    roughCtx.fillStyle = "rgba(235, 235, 235, 0.55)"
    roughCtx.beginPath()
    roughCtx.ellipse(0, 0, rx * 1.1, ry * 1.1, 0, 0, Math.PI * 2)
    roughCtx.fill()
    roughCtx.restore()
  }

  // Subtle fossil flecks
  for (let i = 0; i < 900; i++) {
    const x = rand() * size
    const y = rand() * size
    const r = 0.5 + rand() * 1.1
    colorCtx.fillStyle =
      rand() > 0.5 ? "rgba(250, 246, 236, 0.24)" : "rgba(155, 138, 114, 0.2)"
    colorCtx.fillRect(x, y, r, r)
  }

  // Subtle architectural stone border chamfer shading
  colorCtx.strokeStyle = "rgba(120, 102, 78, 0.2)"
  colorCtx.lineWidth = 4
  colorCtx.strokeRect(10, 10, size - 20, size - 20)

  return toBundle(THREE, colorCanvas, bumpCanvas, roughCanvas)
}

/**
 * Deep Adriatic charcoal-navy basalt slab with laser-etched warm brass hash hex matrix
 * and architectural framing border on top.
 */
export function createBasaltSlateTextures(
  THREE: ThreeModule,
  seed = 2033
): BlockTextureBundle {
  const rand = mulberry32(seed)
  const { size, colorCanvas, bumpCanvas, roughCanvas, colorCtx, bumpCtx, roughCtx } =
    createCanvasPair(512)

  const baseGrad = colorCtx.createRadialGradient(220, 200, 40, 256, 256, 360)
  baseGrad.addColorStop(0, "#24384a")
  baseGrad.addColorStop(0.6, "#1b2b3a")
  baseGrad.addColorStop(1, "#14202c")
  colorCtx.fillStyle = baseGrad
  colorCtx.fillRect(0, 0, size, size)

  bumpCtx.fillStyle = "rgb(142,142,142)"
  bumpCtx.fillRect(0, 0, size, size)
  roughCtx.fillStyle = "rgb(174,174,174)"
  roughCtx.fillRect(0, 0, size, size)

  // Mineral slate micro-grain
  for (let i = 0; i < 2400; i++) {
    const x = rand() * size
    const y = rand() * size
    const s = 1 + rand() * 2.2
    const bright = rand() > 0.5
    colorCtx.fillStyle = bright
      ? `rgba(74, 104, 128, ${0.06 + rand() * 0.08})`
      : `rgba(10, 18, 26, ${0.08 + rand() * 0.12})`
    colorCtx.fillRect(x, y, s, s)

    bumpCtx.fillStyle = bright ? "rgba(165,165,165,0.22)" : "rgba(110,110,110,0.24)"
    bumpCtx.fillRect(x, y, s, s)

    roughCtx.fillStyle = bright ? "rgba(155,155,155,0.2)" : "rgba(195,195,195,0.2)"
    roughCtx.fillRect(x, y, s, s)
  }

  // Architectural double-inlay frame
  colorCtx.strokeStyle = "rgba(212, 166, 94, 0.34)"
  colorCtx.lineWidth = 2.5
  colorCtx.strokeRect(24, 24, size - 48, size - 48)
  colorCtx.strokeStyle = "rgba(212, 166, 94, 0.16)"
  colorCtx.lineWidth = 1.5
  colorCtx.strokeRect(36, 36, size - 72, size - 72)

  bumpCtx.strokeStyle = "rgb(92,92,92)"
  bumpCtx.lineWidth = 3
  bumpCtx.strokeRect(24, 24, size - 48, size - 48)
  roughCtx.strokeStyle = "rgb(112,112,112)"
  roughCtx.lineWidth = 3
  roughCtx.strokeRect(24, 24, size - 48, size - 48)

  // Corner crosshairs
  const corners = [
    [48, 48],
    [size - 48, 48],
    [48, size - 48],
    [size - 48, size - 48],
  ] as const
  colorCtx.strokeStyle = "rgba(222, 182, 118, 0.44)"
  colorCtx.lineWidth = 1.5
  for (const [cx, cy] of corners) {
    colorCtx.beginPath()
    colorCtx.moveTo(cx - 10, cy)
    colorCtx.lineTo(cx + 10, cy)
    colorCtx.moveTo(cx, cy - 10)
    colorCtx.lineTo(cx, cy + 10)
    colorCtx.stroke()
  }

  // Etched cryptographic hex matrix representing previous block hash
  const hexRows = [
    "0000 0000 0000 0000",
    "0001 A4F9 8C2E 71B0",
    "PREV 4B9D E301 9A4C",
    "LINK 772F 08D1 C4E8",
    "SEAL 918A 55B2 3D09",
    "ROOT F08A 22C7 611E",
  ]
  colorCtx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace'
  colorCtx.textAlign = "center"
  colorCtx.textBaseline = "middle"
  bumpCtx.font = colorCtx.font
  bumpCtx.textAlign = "center"
  bumpCtx.textBaseline = "middle"
  roughCtx.font = colorCtx.font
  roughCtx.textAlign = "center"
  roughCtx.textBaseline = "middle"

  hexRows.forEach((row, idx) => {
    const y = idx < 3 ? 88 + idx * 34 : 322 + (idx - 3) * 34
    colorCtx.fillStyle = idx === 0 ? "rgba(232, 186, 112, 0.56)" : "rgba(216, 198, 165, 0.34)"
    colorCtx.fillText(row, size / 2, y)

    bumpCtx.fillStyle = "rgb(82,82,82)"
    bumpCtx.fillText(row, size / 2, y)

    roughCtx.fillStyle = "rgb(98,98,98)"
    roughCtx.fillText(row, size / 2, y)
  })

  return toBundle(THREE, colorCanvas, bumpCanvas, roughCanvas)
}

/**
 * Aged brushed copper-bronze with horizontal metallic hairlines, edge patina,
 * and laser-etched binary Merkle tree branches converging to the central root.
 */
export function createMerkleCopperTextures(
  THREE: ThreeModule,
  seed = 3107
): BlockTextureBundle {
  const rand = mulberry32(seed)
  const { size, colorCanvas, bumpCanvas, roughCanvas, colorCtx, bumpCtx, roughCtx } =
    createCanvasPair(512)

  const baseGrad = colorCtx.createRadialGradient(256, 230, 30, 256, 256, 360)
  baseGrad.addColorStop(0, "#d28842")
  baseGrad.addColorStop(0.55, "#b96d29")
  baseGrad.addColorStop(1, "#8d4e1a")
  colorCtx.fillStyle = baseGrad
  colorCtx.fillRect(0, 0, size, size)

  bumpCtx.fillStyle = "rgb(138,138,138)"
  bumpCtx.fillRect(0, 0, size, size)
  roughCtx.fillStyle = "rgb(94,94,94)"
  roughCtx.fillRect(0, 0, size, size)

  // Horizontal directional metallic brush streaks
  for (let i = 0; i < 650; i++) {
    const y = rand() * size
    const x0 = rand() * size * 0.4
    const len = 60 + rand() * (size * 0.7)
    const bright = rand() > 0.45
    colorCtx.strokeStyle = bright
      ? `rgba(244, 195, 134, ${0.06 + rand() * 0.08})`
      : `rgba(88, 42, 14, ${0.07 + rand() * 0.08})`
    colorCtx.lineWidth = 0.8 + rand() * 1.4
    colorCtx.beginPath()
    colorCtx.moveTo(x0, y)
    colorCtx.lineTo(x0 + len, y)
    colorCtx.stroke()

    roughCtx.strokeStyle = bright ? "rgba(74,74,74,0.28)" : "rgba(128,128,128,0.28)"
    roughCtx.lineWidth = 1.1
    roughCtx.beginPath()
    roughCtx.moveTo(x0, y)
    roughCtx.lineTo(x0 + len, y)
    roughCtx.stroke()
  }

  // Etched border
  colorCtx.strokeStyle = "rgba(255, 224, 178, 0.36)"
  colorCtx.lineWidth = 2.5
  colorCtx.strokeRect(22, 22, size - 44, size - 44)

  // Engraved Merkle tree paths converging from corners/sides to center
  const drawMerklePaths = (
    ctx: CanvasRenderingContext2D,
    strokeStyle: string,
    nodeFill: string,
    lineWidth: number
  ) => {
    ctx.strokeStyle = strokeStyle
    ctx.fillStyle = nodeFill
    ctx.lineWidth = lineWidth
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    const quadrants = [
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ] as const

    for (const [sx, sy] of quadrants) {
      const cx = 256
      const cy = 256
      const midX = cx + sx * 86
      const midY = cy + sy * 86
      const leaf1X = cx + sx * 168
      const leaf1Y = cy + sy * 102
      const leaf2X = cx + sx * 102
      const leaf2Y = cy + sy * 168

      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(midX, midY)
      ctx.lineTo(leaf1X, leaf1Y)
      ctx.moveTo(midX, midY)
      ctx.lineTo(leaf2X, leaf2Y)
      ctx.stroke()

      for (const [nx, ny, r] of [
        [midX, midY, 7],
        [leaf1X, leaf1Y, 5.5],
        [leaf2X, leaf2Y, 5.5],
      ] as const) {
        ctx.beginPath()
        ctx.arc(nx, ny, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  drawMerklePaths(colorCtx, "rgba(74, 34, 10, 0.58)", "rgba(255, 222, 168, 0.65)", 4.5)
  drawMerklePaths(bumpCtx, "rgb(72,72,72)", "rgb(185,185,185)", 5.5)
  drawMerklePaths(roughCtx, "rgb(148,148,148)", "rgb(68,68,68)", 5.5)

  return toBundle(THREE, colorCanvas, bumpCanvas, roughCanvas)
}

/**
 * Concentric lathe-turned satin brushed stainless steel / titanium cap plate
 * with radial hex dial ticks and leading-zero Proof-of-Work markings.
 */
export function createNonceSteelTextures(
  THREE: ThreeModule,
  seed = 4199
): BlockTextureBundle {
  const rand = mulberry32(seed)
  const { size, colorCanvas, bumpCanvas, roughCanvas, colorCtx, bumpCtx, roughCtx } =
    createCanvasPair(512)

  const baseGrad = colorCtx.createRadialGradient(240, 220, 24, 256, 256, 360)
  baseGrad.addColorStop(0, "#dde2e6")
  baseGrad.addColorStop(0.58, "#c5ccd2")
  baseGrad.addColorStop(1, "#a6afb7")
  colorCtx.fillStyle = baseGrad
  colorCtx.fillRect(0, 0, size, size)

  bumpCtx.fillStyle = "rgb(138,138,138)"
  bumpCtx.fillRect(0, 0, size, size)
  roughCtx.fillStyle = "rgb(82,82,82)"
  roughCtx.fillRect(0, 0, size, size)

  // Concentric lathe-turned micro-grooves
  for (let r = 28; r < 340; r += 2.2) {
    const shade = rand()
    colorCtx.strokeStyle =
      shade > 0.5
        ? `rgba(255,255,255,${0.05 + rand() * 0.08})`
        : `rgba(72,82,92,${0.04 + rand() * 0.07})`
    colorCtx.lineWidth = 1
    colorCtx.beginPath()
    colorCtx.arc(256, 256, r, 0, Math.PI * 2)
    colorCtx.stroke()

    roughCtx.strokeStyle =
      shade > 0.5 ? "rgba(64,64,64,0.32)" : "rgba(116,116,116,0.28)"
    roughCtx.lineWidth = 1.2
    roughCtx.beginPath()
    roughCtx.arc(256, 256, r, 0, Math.PI * 2)
    roughCtx.stroke()
  }

  // Etched steel frame and hex dial markings
  colorCtx.strokeStyle = "rgba(44, 56, 68, 0.34)"
  colorCtx.lineWidth = 2.5
  colorCtx.strokeRect(20, 20, size - 40, size - 40)

  const hexChars = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
  ]
  colorCtx.font = '700 16px ui-monospace, SFMono-Regular, Menlo, monospace'
  colorCtx.textAlign = "center"
  colorCtx.textBaseline = "middle"

  for (let i = 0; i < 64; i++) {
    const angle = (i / 64) * Math.PI * 2 - Math.PI / 2
    const major = i % 4 === 0
    const r0 = major ? 176 : 186
    const r1 = 202
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)

    colorCtx.strokeStyle = major ? "rgba(32, 46, 58, 0.65)" : "rgba(48, 60, 72, 0.35)"
    colorCtx.lineWidth = major ? 2.4 : 1.2
    colorCtx.beginPath()
    colorCtx.moveTo(256 + cos * r0, 256 + sin * r0)
    colorCtx.lineTo(256 + cos * r1, 256 + sin * r1)
    colorCtx.stroke()

    bumpCtx.strokeStyle = "rgb(82,82,82)"
    bumpCtx.lineWidth = major ? 2.6 : 1.4
    bumpCtx.beginPath()
    bumpCtx.moveTo(256 + cos * r0, 256 + sin * r0)
    bumpCtx.lineTo(256 + cos * r1, 256 + sin * r1)
    bumpCtx.stroke()

    if (major) {
      const label = hexChars[(i / 4) % 16]
      const lr = 219
      colorCtx.fillStyle = "rgba(32, 46, 58, 0.72)"
      colorCtx.fillText(label, 256 + cos * lr, 256 + sin * lr)
    }
  }

  return toBundle(THREE, colorCanvas, bumpCanvas, roughCanvas)
}

/**
 * Machined warm brass sundial / horological gauge face inspired by the site's brass sundial imagery.
 */
export function createTimeDialTextures(
  THREE: ThreeModule,
  seed = 5077
): BlockTextureBundle {
  const rand = mulberry32(seed)
  const { size, colorCanvas, bumpCanvas, roughCanvas, colorCtx, bumpCtx, roughCtx } =
    createCanvasPair(512)

  const grad = colorCtx.createRadialGradient(232, 224, 18, 256, 256, 256)
  grad.addColorStop(0, "#ebd191")
  grad.addColorStop(0.65, "#cfa24e")
  grad.addColorStop(1, "#9a7128")
  colorCtx.fillStyle = grad
  colorCtx.fillRect(0, 0, size, size)

  bumpCtx.fillStyle = "rgb(138,138,138)"
  bumpCtx.fillRect(0, 0, size, size)
  roughCtx.fillStyle = "rgb(72,72,72)"
  roughCtx.fillRect(0, 0, size, size)

  // Concentric lathe brush lines
  for (let r = 12; r < 252; r += 2) {
    colorCtx.strokeStyle =
      rand() > 0.5 ? "rgba(255,244,205,0.08)" : "rgba(92,62,16,0.08)"
    colorCtx.lineWidth = 1
    colorCtx.beginPath()
    colorCtx.arc(256, 256, r, 0, Math.PI * 2)
    colorCtx.stroke()
  }

  // Dial circles
  for (const r of [224, 178, 128]) {
    colorCtx.strokeStyle = "rgba(74, 48, 12, 0.52)"
    colorCtx.lineWidth = 2.5
    colorCtx.beginPath()
    colorCtx.arc(256, 256, r, 0, Math.PI * 2)
    colorCtx.stroke()

    bumpCtx.strokeStyle = "rgb(82,82,82)"
    bumpCtx.lineWidth = 3
    bumpCtx.beginPath()
    bumpCtx.arc(256, 256, r, 0, Math.PI * 2)
    bumpCtx.stroke()
  }

  // 24 radial horological graduations
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2 - Math.PI / 2
    const major = i % 6 === 0
    const r0 = major ? 132 : 154
    const r1 = 216
    colorCtx.strokeStyle = "rgba(62, 40, 10, 0.62)"
    colorCtx.lineWidth = major ? 3.2 : 1.6
    colorCtx.beginPath()
    colorCtx.moveTo(256 + Math.cos(angle) * r0, 256 + Math.sin(angle) * r0)
    colorCtx.lineTo(256 + Math.cos(angle) * r1, 256 + Math.sin(angle) * r1)
    colorCtx.stroke()

    bumpCtx.strokeStyle = "rgb(84,84,84)"
    bumpCtx.lineWidth = major ? 3.5 : 1.8
    bumpCtx.beginPath()
    bumpCtx.moveTo(256 + Math.cos(angle) * r0, 256 + Math.sin(angle) * r0)
    bumpCtx.lineTo(256 + Math.cos(angle) * r1, 256 + Math.sin(angle) * r1)
    bumpCtx.stroke()
  }

  colorCtx.fillStyle = "rgba(56, 36, 10, 0.76)"
  colorCtx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  colorCtx.textAlign = "center"
  colorCtx.textBaseline = "middle"
  colorCtx.fillText("2016 BLOKOVA", 256, 198)
  colorCtx.fillText("10 MIN · nBITS", 256, 314)

  return toBundle(THREE, colorCanvas, bumpCanvas, roughCanvas)
}

/**
 * Brushed-brass front bevel nameplate texture for each architectural block layer.
 */
export function createBrassPlaqueTexture(
  THREE: ThreeModule,
  label: string
): CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 512
  canvas.height = 128
  const ctx = canvas.getContext("2d")
  if (!ctx) {
    throw new Error("Canvas 2D context is unavailable for brass plaque")
  }

  const grad = ctx.createLinearGradient(0, 0, 512, 128)
  grad.addColorStop(0, "#dfc17b")
  grad.addColorStop(0.5, "#c99b48")
  grad.addColorStop(1, "#a77c32")
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 128)

  // Horizontal brushed sheen
  for (let y = 2; y < 128; y += 3) {
    ctx.fillStyle = y % 2 === 0 ? "rgba(255,248,220,0.08)" : "rgba(70,45,10,0.06)"
    ctx.fillRect(0, y, 512, 1)
  }

  // Border & corner rivets
  ctx.strokeStyle = "rgba(62, 40, 10, 0.65)"
  ctx.lineWidth = 4
  ctx.strokeRect(10, 10, 492, 108)

  ctx.fillStyle = "rgba(68, 44, 12, 0.72)"
  for (const [rx, ry] of [
    [28, 28],
    [484, 28],
    [28, 100],
    [484, 100],
  ] as const) {
    ctx.beginPath()
    ctx.arc(rx, ry, 6, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.fillStyle = "#2b1b07"
  ctx.font = '700 40px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(label, 256, 66)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/**
 * Machined bronze/gold ₿ hallmark medallion or terracotta cryptographic seal texture.
 */
export function createSealMedallionTexture(
  THREE: ThreeModule,
  variant: "bitcoin" | "prev-seal"
): CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext("2d")
  if (!ctx) {
    throw new Error("Canvas 2D context is unavailable for seal medallion")
  }

  const grad = ctx.createRadialGradient(96, 84, 14, 128, 128, 134)
  if (variant === "bitcoin") {
    grad.addColorStop(0, "#f6d78a")
    grad.addColorStop(0.55, "#d2963e")
    grad.addColorStop(1, "#9a631d")
  } else {
    grad.addColorStop(0, "#c87148")
    grad.addColorStop(0.58, "#9c4727")
    grad.addColorStop(1, "#662814")
  }
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)

  ctx.strokeStyle =
    variant === "bitcoin" ? "rgba(255, 245, 214, 0.65)" : "rgba(248, 212, 176, 0.52)"
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.arc(128, 128, 104, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = "rgba(44, 24, 10, 0.45)"
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.arc(128, 128, 90, 0, Math.PI * 2)
  ctx.stroke()

  ctx.fillStyle = variant === "bitcoin" ? "#fff6dc" : "#f9e3cf"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.shadowColor = "rgba(40, 18, 6, 0.35)"
  ctx.shadowBlur = 6
  ctx.shadowOffsetY = 3

  if (variant === "bitcoin") {
    ctx.font = '700 132px "Geist Variable", Arial, sans-serif'
    ctx.fillText("₿", 128, 136)
  } else {
    ctx.font = '700 54px ui-monospace, SFMono-Regular, Menlo, monospace'
    ctx.fillText("#0000", 128, 130)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/**
 * High-res (1024x1024) honed Dalmatian travertine exhibition dais / tabletop texture
 * with sedimentary veining, mineral pores, and hairline architectural compass rings.
 */
export function createTabletopTextures(
  THREE: ThreeModule,
  seed = 6131
): BlockTextureBundle {
  const rand = mulberry32(seed)
  const { size, colorCanvas, bumpCanvas, roughCanvas, colorCtx, bumpCtx, roughCtx } =
    createCanvasPair(1024)

  const baseGrad = colorCtx.createRadialGradient(480, 460, 60, 512, 512, 560)
  baseGrad.addColorStop(0, "#d8cab1")
  baseGrad.addColorStop(0.55, "#cbbba0")
  baseGrad.addColorStop(1, "#b8a688")
  colorCtx.fillStyle = baseGrad
  colorCtx.fillRect(0, 0, size, size)

  bumpCtx.fillStyle = "rgb(144,144,144)"
  bumpCtx.fillRect(0, 0, size, size)
  roughCtx.fillStyle = "rgb(186,186,186)"
  roughCtx.fillRect(0, 0, size, size)

  // Organic layered limestone veining across exhibition slab
  for (let i = 0; i < 84; i++) {
    const y = rand() * size
    const thickness = 5 + rand() * 20
    const tone = rand()
    colorCtx.strokeStyle =
      tone > 0.62
        ? `rgba(164, 144, 114, ${0.09 + rand() * 0.12})`
        : tone > 0.3
          ? `rgba(242, 234, 220, ${0.12 + rand() * 0.14})`
          : `rgba(182, 164, 134, ${0.1 + rand() * 0.12})`
    colorCtx.lineWidth = thickness
    colorCtx.beginPath()
    colorCtx.moveTo(0, y)
    for (let x = 64; x <= size; x += 64) {
      colorCtx.lineTo(x, y + Math.sin(x * 0.012 + i) * (4 + rand() * 6))
    }
    colorCtx.stroke()

    bumpCtx.strokeStyle = `rgba(130,130,130,${0.1 + rand() * 0.1})`
    bumpCtx.lineWidth = thickness * 0.6
    bumpCtx.beginPath()
    bumpCtx.moveTo(0, y)
    bumpCtx.lineTo(size, y + (rand() - 0.5) * 10)
    bumpCtx.stroke()
  }

  // Travertine mineral pores
  for (let i = 0; i < 720; i++) {
    const x = rand() * size
    const y = rand() * size
    const rx = 1.6 + rand() * 9.5
    const ry = 0.8 + rand() * 2.6
    const angle = (rand() - 0.5) * 0.2

    colorCtx.save()
    colorCtx.translate(x, y)
    colorCtx.rotate(angle)
    colorCtx.fillStyle = `rgba(118, 98, 74, ${0.14 + rand() * 0.2})`
    colorCtx.beginPath()
    colorCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
    colorCtx.fill()
    colorCtx.restore()

    bumpCtx.save()
    bumpCtx.translate(x, y)
    bumpCtx.rotate(angle)
    bumpCtx.fillStyle = `rgba(74, 74, 74, ${0.35 + rand() * 0.3})`
    bumpCtx.beginPath()
    bumpCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
    bumpCtx.fill()
    bumpCtx.restore()
  }

  // Hairline inlaid architectural compass rings + 15-deg azimuth ticks
  const cx = size / 2
  const cy = size / 2
  for (const r of [350, 424, 466]) {
    colorCtx.strokeStyle = "rgba(116, 86, 40, 0.26)"
    colorCtx.lineWidth = r === 424 ? 2.5 : 1.5
    colorCtx.beginPath()
    colorCtx.arc(cx, cy, r, 0, Math.PI * 2)
    colorCtx.stroke()

    bumpCtx.strokeStyle = "rgb(96,96,96)"
    bumpCtx.lineWidth = 2.5
    bumpCtx.beginPath()
    bumpCtx.arc(cx, cy, r, 0, Math.PI * 2)
    bumpCtx.stroke()
  }

  for (let i = 0; i < 24; i++) {
    const theta = (i / 24) * Math.PI * 2
    const major = i % 6 === 0
    const r0 = major ? 352 : 396
    const r1 = 422
    colorCtx.strokeStyle = major ? "rgba(110, 78, 34, 0.42)" : "rgba(116, 86, 40, 0.24)"
    colorCtx.lineWidth = major ? 2.6 : 1.4
    colorCtx.beginPath()
    colorCtx.moveTo(cx + Math.cos(theta) * r0, cy + Math.sin(theta) * r0)
    colorCtx.lineTo(cx + Math.cos(theta) * r1, cy + Math.sin(theta) * r1)
    colorCtx.stroke()
  }

  return toBundle(THREE, colorCanvas, bumpCanvas, roughCanvas)
}
