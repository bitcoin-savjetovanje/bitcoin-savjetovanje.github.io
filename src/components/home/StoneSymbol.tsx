import { useEffect, useId, useState, type SyntheticEvent } from "react"

type StoneSymbolVariant =
  | "medallion"
  | "problem"
  | "sculpture"
  | "frieze"
  | "offer"
  | "bottleneck"

type StoneSymbolProps = {
  imageSrc: string
  fallbackSrc?: string
  alt?: string
  className?: string
  decorative?: boolean
  variant?: StoneSymbolVariant
  loading?: "lazy" | "eager"
}

type StoneGlyphSpec = {
  paths: readonly string[]
  accentPaths?: readonly string[]
}

const STONE_SILHOUETTES = [
  {
    outer:
      "M 24 25 C 42 13, 79 14, 96 24 C 109 35, 111 69, 98 92 C 81 108, 41 107, 22 93 C 10 73, 12 38, 24 25 Z",
    highlight:
      "M 27 28 C 43 17, 77 18, 92 27 C 98 32, 102 41, 103 52",
    pores: [
      { cx: 28, cy: 40, r: 1.1 },
      { cx: 88, cy: 84, r: 1.3 },
      { cx: 34, cy: 86, r: 0.9 },
    ],
  },
  {
    outer:
      "M 28 20 C 51 12, 86 18, 100 33 C 110 50, 106 83, 90 98 C 68 109, 32 104, 19 86 C 11 65, 14 33, 28 20 Z",
    highlight:
      "M 30 24 C 50 16, 82 22, 95 35 C 101 42, 103 51, 102 60",
    pores: [
      { cx: 86, cy: 36, r: 1.1 },
      { cx: 30, cy: 79, r: 1.2 },
      { cx: 79, cy: 89, r: 0.9 },
    ],
  },
  {
    outer:
      "M 22 28 C 39 14, 74 12, 95 22 C 108 38, 109 73, 94 94 C 75 107, 38 108, 20 91 C 11 69, 13 42, 22 28 Z",
    highlight:
      "M 25 31 C 41 18, 72 16, 91 25 C 98 31, 102 41, 103 53",
    pores: [
      { cx: 33, cy: 34, r: 1 },
      { cx: 91, cy: 76, r: 1.2 },
      { cx: 42, cy: 93, r: 0.9 },
    ],
  },
  {
    outer:
      "M 27 23 C 47 13, 81 15, 99 29 C 110 46, 107 79, 92 96 C 72 108, 35 105, 18 89 C 9 67, 13 36, 27 23 Z",
    highlight:
      "M 29 27 C 47 18, 78 19, 95 32 C 101 40, 103 49, 102 58",
    pores: [
      { cx: 84, cy: 32, r: 1 },
      { cx: 27, cy: 71, r: 1.1 },
      { cx: 73, cy: 92, r: 1 },
    ],
  },
] as const

const STONE_SYMBOL_GLYPHS: Record<string, StoneGlyphSpec> = {
  // Budget (6)
  "svakoj-jedinici-novca-dati-namjenu": {
    paths: [
      "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18Z",
      "M15.5 8.5l-2 5-5 2 2-5 5-2Z",
      "M12 3v2",
      "M12 19v2",
      "M3 12h2",
      "M19 12h2",
    ],
  },
  "vidjeti-stvarno-stanje-bez-osudivanja": {
    paths: [
      "M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6Z",
      "M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6Z",
    ],
    accentPaths: ["M12 11.6a.4.4 0 1 0 0 .8a.4.4 0 0 0 0-.8Z"],
  },
  "prepoznati-stvarni-visak": {
    paths: [
      "M6 8h12l-1.3 10.2A2 2 0 0 1 14.7 20H9.3a2 2 0 0 1-2-1.8L6 8Z",
      "M5 8h14",
      "M6.8 13.5c1.7-.9 3.5.9 5.2 0s3.5-.9 5.2 0",
    ],
    accentPaths: ["M12 3v2.5", "M9.5 4.2l1 1.4", "M14.5 4.2l-1 1.4"],
  },
  "uciniti-oportunitetni-trosak-vidljivim": {
    paths: [
      "M12 20v-6",
      "M12 14c0-3-4-4.5-6-7",
      "M5 10V6.5h3.5",
      "M12 14c0-3 4-4.5 6-7",
      "M19 10V6.5h-3.5",
    ],
    accentPaths: ["M12 13.3a.7.7 0 1 0 0 1.4a.7.7 0 0 0 0-1.4Z"],
  },
  "uskladivati-odluke-kroz-vrijeme": {
    paths: [
      "M6 4h12",
      "M6 20h12",
      "M7.5 4c0 4.5 4.5 5.5 4.5 8s-4.5 3.5-4.5 8",
      "M16.5 4c0 4.5-4.5 5.5-4.5 8s4.5 3.5 4.5 8",
      "M9 17.5h6",
    ],
  },
  "proracun-za-pojedinca-obitelj-posao": {
    paths: [
      "M12 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Z",
      "M7.5 12.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Z",
      "M16.5 12.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Z",
    ],
  },

  // Debt (6)
  "popisati-sve-obveze": {
    paths: [
      "M6 3.5h12a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z",
      "M8 8.5l1 1 2-2",
      "M13 8.5h3.5",
      "M8 12.5l1 1 2-2",
      "M13 12.5h3.5",
      "M8 16.5h1.5",
      "M12 16.5h4.5",
    ],
  },
  "vidjeti-stvarnu-cijenu-duga": {
    paths: [
      "M12 4v15",
      "M8 19h8",
      "M5 8.5l14-2.5",
      "M5 8.5l-2 5.5h4l-2-5.5Z",
      "M19 6l-2 5.5h4L19 6Z",
    ],
  },
  "osloboditi-buduci-novac": {
    paths: [
      "M6.5 11h11a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-6A1.5 1.5 0 0 1 6.5 11Z",
      "M8.5 11V7.5a3.5 3.5 0 0 1 6.8-1.1",
      "M12 14.5v2.2",
    ],
  },
  "vratiti-slobodu-odlucivanja": {
    paths: [
      "M6 19.5V10a6 6 0 0 1 12 0v9.5",
      "M4 19.5h16",
      "M9 14h6",
      "M12.5 11.5L15 14l-2.5 2.5",
    ],
  },
  "smanjiti-stres-i-pritisak": {
    paths: [
      "M4 8c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0",
      "M4 12.5c2.5-.8 5.5-.8 8 0s5.5.8 8 0",
      "M4 17h16",
    ],
  },
  "postaviti-temelj-za-bitcoin": {
    paths: ["M5 19.5h14", "M7 16.5h10"],
    accentPaths: [
      "M9.5 6v8.5",
      "M12 4.5v1.5",
      "M12 14.5v1.5",
      "M9.5 6h3.2a2.1 2.1 0 0 1 0 4.2H9.5",
      "M9.5 10.2h3.6a2.15 2.15 0 0 1 0 4.3H9.5",
    ],
  },

  // Giving (6)
  "davanje-uciniti-pravilom": {
    paths: [
      "M4.5 15.5l3.2-2.2a2.5 2.5 0 0 1 2.4-.2l2.4.9h3a1.5 1.5 0 0 1 0 3H11.5l-4.2 1.8-2.8-3.3Z",
    ],
    accentPaths: ["M12 5a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 0 0 0-4.6Z"],
  },
  "jacati-zahvalnost-i-mir": {
    paths: [
      "M6 19C9 14 13 9 18.5 5",
      "M9.5 14.5c-2.5-.5-3.5-2.5-2.5-4.2 1.8-.3 3.3 1 2.5 4.2Z",
      "M13 11c-.5-2.5 1-4 3-3.5.3 1.8-1 3.3-3 3.5Z",
      "M12 15c2.5.3 4-1 3.8-3-1.8-.4-3.3.8-3.8 3Z",
    ],
  },
  "siriti-kapacitet-za-stvaranje": {
    paths: [
      "M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10Z",
      "M5.5 6.5a8.5 8.5 0 0 1 13 0",
      "M5.5 17.5a8.5 8.5 0 0 0 13 0",
    ],
    accentPaths: ["M12 10.8a1.2 1.2 0 1 0 0 2.4a1.2 1.2 0 0 0 0-2.4Z"],
  },
  "vratiti-novcu-mjeru": {
    paths: [
      "M5 5v14h14",
      "M5 9h2.5",
      "M5 13h2.5",
      "M9 19v-2.5",
      "M13 19v-2.5",
      "M14.5 5v8.5",
      "M14.5 15.5l-1.5-2h3l-1.5 2Z",
    ],
  },
  "uciniti-odnose-vidljivima": {
    paths: [
      "M9.5 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 0 0 0-9Z",
      "M14.5 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 0 0 0-9Z",
    ],
  },
  "davanje-za-pojedinca-obitelj-posao": {
    paths: [
      "M4 10l8-5 8 5",
      "M7 10v8",
      "M12 10v8",
      "M17 10v8",
      "M4.5 18.5h15",
    ],
  },

  // Net worth (6)
  "promatrati-neto-imovinu-kao-jednu-cjelinu": {
    paths: [
      "M4.5 4.5h15v15h-15Z",
      "M12 4.5v15",
      "M4.5 11.5h7.5",
      "M12 14h7.5",
    ],
  },
  "primijeniti-pravilo-trecina": {
    paths: [
      "M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17Z",
      "M12 12V3.5",
      "M12 12l7.36 4.25",
      "M12 12l-7.36 4.25",
    ],
  },
  "graditi-produktivnu-imovinu": {
    paths: [
      "M4.5 19.5v-5h4.5v5Z",
      "M9.75 19.5v-9h4.5v9Z",
      "M15 19.5v-14h4.5v14Z",
    ],
  },
  "odrzavati-likvidnost-i-sigurnost": {
    paths: [
      "M12 3.5l7 2.8v5.2c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6.3l7-2.8Z",
      "M8 12c1.4-1 2.6 1 4 0s2.6 1 4 0",
    ],
  },
  "rebalansirati-prema-vrijednostima-i-ciljevima": {
    paths: [
      "M12 5v14",
      "M8.5 19h7",
      "M5 8h14",
      "M5 8l-1.8 5h3.6L5 8Z",
      "M19 8l-1.8 5h3.6L19 8Z",
    ],
  },
  "donositi-odluke-s-jasnocom-i-smirenoscu": {
    paths: [
      "M12 4a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 0 0 0-3.6Z",
      "M12 7.6V19.5",
      "M8.5 10.5h7",
      "M6 14.5a6 6 0 0 0 12 0",
    ],
  },

  // Time & volatility (6)
  "razumjeti-dugorocni-trend": {
    paths: [
      "M4.5 4.5v15h15",
      "M6.5 16.5c3.5-.5 6-2.5 11-9.5",
      "M14.5 6.8h3.2V10",
    ],
  },
  "odvojiti-trend-od-buke": {
    paths: [
      "M4 17.5l2.5-2 2.5 2.5 2.5-2.5 2.5 2 2.5-2.5 3.5 2",
    ],
    accentPaths: ["M4 13.5L20 6.5"],
  },
  "smanjiti-strah-i-euforiju": {
    paths: [
      "M4 7.5h16",
      "M4 16.5h16",
      "M4.5 12c2.5-2 5-2 7.5 0s5 2 7.5 0",
    ],
  },
  "uskladiti-odluke-kroz-cikluse": {
    paths: [
      "M6 10a6.5 6.5 0 0 1 11.5-2.5",
      "M17.5 4.8v3h-3",
      "M18 14a6.5 6.5 0 0 1-11.5 2.5",
      "M6.5 19.2v-3h3",
    ],
  },
  "planirati-s-vremenskim-horizontom": {
    paths: [
      "M3.5 14.5h17",
      "M6 17.5h12",
      "M8.5 19.5h7",
      "M7.5 14.5a4.5 4.5 0 0 1 9 0",
    ],
    accentPaths: ["M12 5.5v2", "M7.2 7.5l1.4 1.4", "M16.8 7.5l-1.4 1.4"],
  },
  "koristiti-volatilnost-kao-okvir": {
    paths: [
      "M5 8V5h3",
      "M16 5h3v3",
      "M5 16v3h3",
      "M16 19h3v-3",
      "M6.5 12c2-2.5 3.5 2.5 5.5 0s3.5-2.5 5.5 0",
    ],
  },
}

function extractStoneSymbolSlug(imageSrc: string): string | undefined {
  const match = imageSrc.match(/\/images\/stone-symbols\/([^/?#]+)\.[a-z0-9]+$/i)
  return match?.[1]
}

function getStoneShapeIndex(slug: string): number {
  let hash = 0
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0
  }
  return hash % STONE_SILHOUETTES.length
}

export function StoneSymbol({
  imageSrc,
  fallbackSrc,
  alt,
  className,
  decorative = true,
  variant = "medallion",
  loading = "lazy",
}: StoneSymbolProps) {
  const classes = ["stone-symbol", `stone-symbol--${variant}`, className]
    .filter(Boolean)
    .join(" ")
  const gradientId = useId()
  const slug = extractStoneSymbolSlug(imageSrc)
  const glyph = slug ? STONE_SYMBOL_GLYPHS[slug] : undefined

  const [loadedImageSrc, setLoadedImageSrc] = useState<string>()
  const src = fallbackSrc
    ? loadedImageSrc === imageSrc
      ? imageSrc
      : fallbackSrc
    : imageSrc

  useEffect(() => {
    if (glyph || !fallbackSrc || !imageSrc || imageSrc === fallbackSrc) {
      return
    }

    let isCancelled = false
    const nextImage = new Image()

    nextImage.onload = () => {
      if (!isCancelled) {
        setLoadedImageSrc(imageSrc)
      }
    }

    nextImage.onerror = () => {
      if (!isCancelled) {
        setLoadedImageSrc(undefined)
      }
    }

    nextImage.src = imageSrc

    return () => {
      isCancelled = true
    }
  }, [fallbackSrc, glyph, imageSrc])

  function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
    const image = event.currentTarget

    if (
      !fallbackSrc ||
      image.dataset.fallbackApplied === "true" ||
      image.getAttribute("src") === fallbackSrc
    ) {
      return
    }

    image.dataset.fallbackApplied = "true"
    image.src = fallbackSrc
    setLoadedImageSrc(undefined)
  }

  if (glyph && slug) {
    const stone = STONE_SILHOUETTES[getStoneShapeIndex(slug)]

    return (
      <span
        className={classes}
        aria-hidden={decorative ? "true" : undefined}
        data-decorative={decorative ? "true" : undefined}
      >
        <svg
          className="stone-symbol__svg"
          viewBox="0 0 120 120"
          fill="none"
          role={decorative ? undefined : "img"}
          aria-hidden={decorative ? "true" : undefined}
          aria-label={decorative ? undefined : alt}
          focusable="false"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="18"
              y1="14"
              x2="102"
              y2="106"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--stone-seal-light)" />
              <stop offset="56%" stopColor="var(--stone-seal-mid)" />
              <stop offset="100%" stopColor="var(--stone-seal-deep)" />
            </linearGradient>
          </defs>

          <path
            d={stone.outer}
            fill={`url(#${gradientId})`}
            stroke="var(--stone-seal-edge)"
            strokeWidth="1.25"
          />
          <path
            d={stone.highlight}
            stroke="var(--stone-seal-highlight)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {stone.pores.map((pore) => (
            <circle
              key={`${pore.cx}-${pore.cy}`}
              cx={pore.cx}
              cy={pore.cy}
              r={pore.r}
              fill="var(--stone-seal-edge)"
              opacity="0.45"
            />
          ))}

          {/* Incised bevel highlight */}
          <g
            transform="translate(37 37.8) scale(1.9167)"
            stroke="var(--stone-seal-highlight)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          >
            {glyph.paths.map((d) => (
              <path key={`hl-${d}`} d={d} />
            ))}
            {glyph.accentPaths?.map((d) => (
              <path key={`hl-acc-${d}`} d={d} />
            ))}
          </g>

          {/* Primary carved limestone linework */}
          <g
            transform="translate(37 37) scale(1.9167)"
            stroke="var(--stone-seal-carve)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {glyph.paths.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          {glyph.accentPaths ? (
            <g
              transform="translate(37 37) scale(1.9167)"
              stroke="var(--stone-seal-carve-accent)"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {glyph.accentPaths.map((d) => (
                <path key={`acc-${d}`} d={d} />
              ))}
            </g>
          ) : null}
        </svg>
      </span>
    )
  }

  return (
    <span
      className={classes}
      aria-hidden={decorative ? "true" : undefined}
      data-decorative={decorative ? "true" : undefined}
    >
      <img
        className="stone-symbol__image"
        src={src}
        alt={decorative ? "" : (alt ?? "")}
        loading={loading}
        decoding="async"
        onError={fallbackSrc ? handleImageError : undefined}
      />
    </span>
  )
}
