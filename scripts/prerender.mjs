import fs from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = process.cwd()
const distDir = path.join(root, "dist")
const serverEntry = path.join(root, "dist-ssr", "entry-server.js")
const templatePath = path.join(distDir, "index.html")
const legacyRedirects = {
  "/bitcoin-savjetovanje": "/",
  "/bitcoin-savjetovanje/": "/",
  "/bitcoin-konzultacija": "/razgovor/",
  "/bitcoin-konzultacija/": "/razgovor/",
  "/osobni-bitcoin-standard": "/",
  "/osobni-bitcoin-standard/": "/",
  "/downloads/7-provjera-osobnog-bitcoin-standarda.pdf":
    "/provjera-bitcoin-standarda/",
  "/osobni-bitcoin-standard/primjer/": "/primjer-osobnog-bitcoin-standarda/",
  "/vodici/obiteljski-bitcoin-trezor/": "/vodici/bitcoin-core-standard/",
  "/vodici/bitkey-bitcoin-sigurnost/": "/vodici/bitcoin-core-standard/",
  "/vodici/vremenski-oporavak-bitcoin-trezor/":
    "/vodici/bitcoin-core-standard/",
}
const calAppOrigin = "https://app.cal.com"
const calEmbedScriptUrl = `${calAppOrigin}/embed/embed.js`

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/"/g, "&quot;")
}

function safeJson(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c")
}

function stripRouteHead(html) {
  return html
    .replace(/\s*<title>[\s\S]*?<\/title>/gi, "")
    .replace(/\s*<meta\s+[^>]*name=["']description["'][^>]*\/?>/gi, "")
    .replace(/\s*<meta\s+[^>]*name=["']keywords["'][^>]*\/?>/gi, "")
    .replace(/\s*<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/gi, "")
    .replace(
      /\s*<meta\s+[^>]*property=["'](?:og:(?:title|description|type|url|site_name|locale|image|image:width|image:height|image:alt)|article:(?:published_time|modified_time|author|section))["'][^>]*\/?>/gi,
      ""
    )
    .replace(
      /\s*<meta\s+[^>]*name=["']twitter:(?:title|description|image|image:alt)["'][^>]*\/?>/gi,
      ""
    )
    .replace(
      /\s*<script\s+[^>]*type=["']application\/ld\+json["'][^>]*data-route-schema=["']true["'][^>]*>[\s\S]*?<\/script>/gi,
      ""
    )
    .replace(/\s*<!--route-schema-->\s*/g, "")
}

function routeHead(route) {
  const title = escapeHtml(route.title)
  const description = escapeAttribute(route.description)
  const ogTitle = escapeAttribute(route.ogTitle ?? route.title)
  const ogDescription = escapeAttribute(
    route.ogDescription ?? route.description
  )
  const canonical = escapeAttribute(route.canonical)
  const ogImage = escapeAttribute(route.ogImage)
  const ogImageAlt = escapeAttribute(
    route.ogImageAlt ?? route.ogTitle ?? route.title
  )
  const ogType = escapeAttribute(route.ogType)
  const width = escapeAttribute(route.ogImageWidth)
  const height = escapeAttribute(route.ogImageHeight)
  const articleTags =
    route.ogType === "article"
      ? [
          route.publishedAt
            ? `    <meta property="article:published_time" content="${escapeAttribute(route.publishedAt)}" />`
            : "",
          route.modifiedAt
            ? `    <meta property="article:modified_time" content="${escapeAttribute(route.modifiedAt)}" />`
            : "",
          `    <meta property="article:author" content="Pavao Pahljina" />`,
          route.articleSection
            ? `    <meta property="article:section" content="${escapeAttribute(route.articleSection)}" />`
            : "",
        ]
          .filter(Boolean)
          .join("\n") + "\n"
      : ""
  const calendarHints =
    route.type === "conversation"
      ? `    <link rel="dns-prefetch" href="//app.cal.com" />
    <link rel="preconnect" href="${calAppOrigin}" />
    <link rel="preload" href="${calEmbedScriptUrl}" as="script" />\n`
      : ""

  return `${calendarHints}    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:site_name" content="Bitcoin Savjetovanje" />
    <meta property="og:locale" content="hr_HR" />
    <meta property="og:title" content="${ogTitle}" />
    <meta property="og:description" content="${ogDescription}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="${width}" />
    <meta property="og:image:height" content="${height}" />
    <meta property="og:image:alt" content="${ogImageAlt}" />
${articleTags}    <meta name="twitter:title" content="${ogTitle}" />
    <meta name="twitter:description" content="${ogDescription}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="${ogImageAlt}" />
    <script type="application/ld+json" data-route-schema="true">${safeJson(route.schema)}</script>`
}

function injectHead(html, route) {
  return stripRouteHead(html).replace(
    "</head>",
    `${routeHead(route)}\n  </head>`
  )
}

function injectLegacyRedirects(html) {
  const redirectScript = `    <script data-legacy-redirects="true">
      (() => {
        const legacyRedirects = ${safeJson(legacyRedirects)};
        const redirectTarget = legacyRedirects[window.location.pathname];

        if (redirectTarget) {
          window.location.replace(redirectTarget);
        }
      })();
    </script>`

  return html.replace("</head>", `${redirectScript}\n  </head>`)
}

function injectApp(template, appHtml) {
  return template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  )
}

function outputPath(routePath) {
  if (routePath === "/") {
    return path.join(distDir, "index.html")
  }

  const cleanPath = routePath.replace(/^\/+|\/+$/g, "")
  return path.join(distDir, cleanPath, "index.html")
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function sitemap(routes) {
  const seen = new Set()
  const urls = routes
    .filter((route) => {
      if (route.includeInSitemap === false) {
        return false
      }

      if (seen.has(route.canonical)) {
        return false
      }

      seen.add(route.canonical)
      return true
    })
    .map(
      (route) => `  <url>
    <loc>${xmlEscape(route.canonical)}</loc>
    <lastmod>${xmlEscape(route.lastmod)}</lastmod>
  </url>`
    )
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

function rfc822Date(isoDate) {
  const parsed = new Date(`${isoDate}T09:00:00Z`)
  return Number.isNaN(parsed.getTime())
    ? new Date().toUTCString()
    : parsed.toUTCString()
}

function rssFeed(guides, siteUrl, guideHref) {
  const sorted = [...guides].sort((a, b) =>
    (b.updatedAt || b.publishedAt).localeCompare(a.updatedAt || a.publishedAt)
  )
  const latestDate =
    sorted[0]?.updatedAt || sorted[0]?.publishedAt || "2026-08-19"

  const items = sorted
    .map((guide) => {
      const link = `${siteUrl}${guideHref(guide.slug)}`
      const description = guide.metaDescription || guide.excerpt || ""
      const pubDate = rfc822Date(guide.publishedAt || guide.updatedAt)

      return `    <item>
      <title>${xmlEscape(guide.title)}</title>
      <link>${xmlEscape(link)}</link>
      <guid isPermaLink="true">${xmlEscape(link)}</guid>
      <pubDate>${xmlEscape(pubDate)}</pubDate>
      <category>${xmlEscape(guide.category)}</category>
      <description>${xmlEscape(description)}</description>
    </item>`
    })
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Bitcoin Savjetovanje — Vodiči</title>
    <link>${xmlEscape(siteUrl)}/vodici/</link>
    <description>Otvoreni vodiči o Bitcoinu kao novcu, samostalnom skrbništvu, sigurnosti, proračunu i dugoročnom financijskom okviru.</description>
    <language>hr</language>
    <lastBuildDate>${xmlEscape(rfc822Date(latestDate))}</lastBuildDate>
    <atom:link href="${xmlEscape(siteUrl)}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
}

function llmsFullText(routes, guides, siteUrl, guideHref) {
  const seen = new Set()
  const indexableRoutes = routes.filter((route) => {
    if (route.includeInSitemap === false) {
      return false
    }

    if (seen.has(route.canonical)) {
      return false
    }

    seen.add(route.canonical)
    return true
  })

  const publicRoutes = indexableRoutes.filter((route) => route.type !== "guide")
  const seriesGuides = guides
    .filter((guide) => guide.series?.id === "bitcoin-core-self-custody")
    .sort((a, b) => (a.series?.part ?? 0) - (b.series?.part ?? 0))
  const standardGuides = guides.filter(
    (guide) => guide.series?.id !== "bitcoin-core-self-custody"
  )

  const formatLine = (title, url, meta, description) => {
    const cleanTitle = String(title).replace(/\s*\|\s*Bitcoin Savjetovanje$/, "")
    const cleanDesc = String(description || "").replace(/\s+/g, " ").trim()
    const metaSuffix = meta ? ` (${meta})` : ""
    return `- [${cleanTitle}](${url})${metaSuffix}: ${cleanDesc}`
  }

  const lines = [
    "# Bitcoin Savjetovanje — Potpuni pregled za jezične modele",
    "",
    "> Individualno Bitcoin savjetovanje Pavla Pahljine po Value for Value principu, otvoreni vodiči, interaktivni alati i serijal za Bitcoin Core samostalnu pohranu. Za sažeti pregled posjetite https://bitcoin-savjetovanje.com/llms.txt.",
    "",
    "## Javne rute i interaktivni alati",
    "",
    ...publicRoutes.map((route) =>
      formatLine(route.title, route.canonical, "", route.description)
    ),
    "",
    "## Vodiči i istraživačke bilješke",
    "",
    ...standardGuides.map((guide) =>
      formatLine(
        guide.title,
        `${siteUrl}${guideHref(guide.slug)}`,
        `${guide.category} · ${guide.difficulty}`,
        guide.metaDescription || guide.excerpt
      )
    ),
    "",
    "## Potpuni vodič za Bitcoin Core samostalnu pohranu (12 dijelova)",
    "",
    ...seriesGuides.map((guide) => {
      const partLabel = guide.series
        ? `Dio ${guide.series.part}/${guide.series.totalParts} · ${guide.series.phaseTitle}`
        : guide.category
      return formatLine(
        guide.title,
        `${siteUrl}${guideHref(guide.slug)}`,
        `${partLabel} · ${guide.difficulty}`,
        guide.metaDescription || guide.excerpt
      )
    }),
    "",
  ]

  return lines.join("\n")
}

const template = await fs.readFile(templatePath, "utf8")
const { render, prerenderRoutes, notFoundRoute, guides, guideHref, SITE_URL } =
  await import(pathToFileURL(serverEntry).href)

await Promise.all(
  prerenderRoutes.map(async (route) => {
    const appHtml = await render(route.path)
    const html = injectHead(injectApp(template, appHtml), route)
    const filePath = outputPath(route.path)
    await fs.mkdir(path.dirname(filePath), { recursive: true })
    await fs.writeFile(filePath, html)
  })
)

const notFoundHtml = injectLegacyRedirects(
  injectHead(
    injectApp(template, await render(notFoundRoute.path)),
    notFoundRoute
  )
)
await fs.writeFile(path.join(distDir, "404.html"), notFoundHtml)

await fs.writeFile(
  path.join(distDir, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: https://bitcoin-savjetovanje.com/sitemap.xml
`
)
await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemap(prerenderRoutes))
await fs.writeFile(
  path.join(distDir, "rss.xml"),
  rssFeed(guides, SITE_URL, guideHref)
)
await fs.writeFile(
  path.join(distDir, "llms-full.txt"),
  llmsFullText(prerenderRoutes, guides, SITE_URL, guideHref)
)
