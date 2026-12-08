import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = process.cwd()
const distDir = path.join(root, "dist")
const serverEntry = path.join(root, "dist-ssr", "entry-server.js")
const failures = []
let checks = 0

const retiredPaths = [
  "/bitcoin-savjetovanje/",
  "/bitcoin-konzultacija/",
  "/osobni-bitcoin-standard/",
]

const redirectRules = [
  ["/bitcoin-savjetovanje", "/", "301"],
  ["/bitcoin-savjetovanje/", "/", "301"],
  ["/bitcoin-konzultacija", "/razgovor/", "301"],
  ["/bitcoin-konzultacija/", "/razgovor/", "301"],
  ["/osobni-bitcoin-standard", "/", "301"],
  ["/osobni-bitcoin-standard/", "/", "301"],
  [
    "/vodici/obiteljski-bitcoin-trezor/",
    "/vodici/bitcoin-core-standard/",
    "301",
  ],
  [
    "/vodici/bitkey-bitcoin-sigurnost/",
    "/vodici/bitcoin-core-standard/",
    "301",
  ],
  [
    "/vodici/vremenski-oporavak-bitcoin-trezor/",
    "/vodici/bitcoin-core-standard/",
    "301",
  ],
]

function check(condition, message) {
  checks += 1
  if (!condition) failures.push(message)
}

function read(relativePath) {
  const absolutePath = path.join(distDir, relativePath)
  check(fs.existsSync(absolutePath), `${relativePath} nedostaje`)
  return fs.existsSync(absolutePath)
    ? fs.readFileSync(absolutePath, "utf8")
    : ""
}

function routeFile(routePath) {
  if (routePath === "/") return "index.html"
  return path.join(routePath.replace(/^\/+|\/+$/g, ""), "index.html")
}

function decodeHtml(value) {
  return value
    .replaceAll("&nbsp;", " ")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
}

function visibleText(html) {
  return decodeHtml(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim()
}

function canonical(html) {
  return decodeHtml(
    html.match(
      /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/i
    )?.[1] ??
      html.match(
        /<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical/i
      )?.[1] ??
      ""
  )
}

check(fs.existsSync(serverEntry), "dist-ssr/entry-server.js nedostaje")
const { prerenderRoutes } = fs.existsSync(serverEntry)
  ? await import(`${pathToFileURL(serverEntry).href}?verify=${Date.now()}`)
  : { prerenderRoutes: [] }

check(prerenderRoutes.length >= 60, "Očekuje se najmanje 60 prerender ruta")

const indexableRoutes = prerenderRoutes.filter(
  (route) => route.includeInSitemap !== false
)

for (const route of prerenderRoutes) {
  const relativePath = routeFile(route.path)
  const html = read(relativePath)
  if (!html) continue

  check(
    canonical(html) === route.canonical,
    `${relativePath} ima pogrešan canonical: ${canonical(html)}`
  )
  check(
    (html.match(/<h1\b/gi) ?? []).length === 1,
    `${relativePath} mora imati točno jedan H1`
  )
  check(
    html.includes('data-route-schema="true"'),
    `${relativePath} nema strukturirane podatke rute`
  )
}

const sitemap = read("sitemap.xml")
for (const route of indexableRoutes) {
  check(
    sitemap.includes(`<loc>${route.canonical}</loc>`),
    `Sitemap ne sadrži ${route.canonical}`
  )
}
for (const retiredPath of retiredPaths) {
  check(
    !sitemap.includes(`https://bitcoin-savjetovanje.com${retiredPath}`),
    `Sitemap sadrži umirovljenu rutu ${retiredPath}`
  )
}

const redirects = read("_redirects")
for (const [source, target, status] of redirectRules) {
  const rule = `${source} ${target} ${status}`
  check(redirects.includes(rule), `_redirects nema pravilo: ${rule}`)
}

for (const route of indexableRoutes) {
  const relativePath = routeFile(route.path)
  const html = read(relativePath)
  const text = visibleText(html).toLocaleLowerCase("hr-HR")

  for (const retiredPath of retiredPaths) {
    check(
      !html.includes(`href="${retiredPath}`) &&
        !html.includes(`href='${retiredPath}`),
      `${relativePath} povezuje na umirovljenu rutu ${retiredPath}`
    )
  }

  for (const retiredPhrase of [
    "privatni program",
    "program od 4–6 tjedana",
    "pogledajte program",
  ]) {
    check(
      !text.includes(retiredPhrase),
      `${relativePath} sadrži stari prodajni izraz: ${retiredPhrase}`
    )
  }
}

const requiredMarkers = new Map([
  [
    "index.html",
    [
      "Bitcoin savjetovanje za stvarni život.",
      'href="/razgovor/"',
      'href="/podrzite-rad/"',
      "Value for Value",
    ],
  ],
  [
    "razgovor/index.html",
    ["Rezervirajte razgovor", "Nema plaćanja unaprijed", "Value for Value"],
  ],
  [
    "podrzite-rad/index.html",
    [
      "Podržite rad",
      "bitcoin-savjetovanje-support-work-hero-20260820.webp",
      "Value for Value",
    ],
  ],
  [
    "primjer-osobnog-bitcoin-standarda/index.html",
    [
      "Ogledni rezultat individualnog rada",
      'href="/razgovor/"',
      'href="/podrzite-rad/"',
    ],
  ],
  [
    "vodici/index.html",
    [
      "Vodiči za knjigu Bitcoin kao novac",
      'href="/razgovor/"',
      'href="/podrzite-rad/"',
    ],
  ],
  [
    "vodici/bitcoin-core-standard/index.html",
    [
      "Bitcoin Core Standard za dugoročnu štednju",
      'href="/razgovor/"',
      'href="/podrzite-rad/"',
    ],
  ],
])

for (const [relativePath, markers] of requiredMarkers) {
  const html = read(relativePath)
  for (const marker of markers) {
    check(html.includes(marker), `${relativePath} nema marker: ${marker}`)
  }
}

const headingRegressions = new Map([
  ["proracun/index.html", "Proračun nije ograničenje, nego jasnoća"],
  ["dug/index.html", "Razduživanje nije kazna, nego povratak slobode"],
  ["davanje/index.html", "Davanje nije višak, nego pravilo"],
  [
    "bitcoin-i-neto-imovina/index.html",
    "Neto imovina nije skup računa, nego jedan sustav",
  ],
  [
    "bitcoin-vrijeme-i-volatilnost/index.html",
    "Volatilnost nije greška, nego cijena rasta",
  ],
])

for (const [relativePath, expectedHeading] of headingRegressions) {
  const text = visibleText(read(relativePath))
  check(
    text.includes(expectedHeading),
    `${relativePath} nema pristupačan naslov: ${expectedHeading}`
  )
}

for (const artifact of [
  "404.html",
  "robots.txt",
  "rss.xml",
  "_headers",
  "downloads/sample-osobni-bitcoin-standard.pdf",
  "downloads/ogledni-sazetak-bitcoin-briefinga-za-upravu.pdf",
]) {
  check(fs.existsSync(path.join(distDir, artifact)), `Nedostaje ${artifact}`)
}

const rss = read("rss.xml")
if (rss) {
  check(rss.includes("<rss version=\"2.0\""), "rss.xml nema RSS 2.0 root element")
  const rssItemTitles = [...rss.matchAll(/<item>[\s\S]*?<title>([\s\S]*?)<\/title>/g)].map(
    (match) => match[1]
  )
  check(rssItemTitles.length >= 30, "rss.xml treba sadržavati sve vodiče")
  for (const itemTitle of rssItemTitles) {
    check(
      !itemTitle.includes("Bitcoin Savjetovanje"),
      `rss.xml stavka ponavlja naziv stranice u naslovu: ${itemTitle}`
    )
  }
}

if (failures.length) {
  console.error(`verify-dist nije prošao (${failures.length} problema):`)
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exit(1)
}

console.log(`PASS verify-dist: ${checks} provjera.`)
