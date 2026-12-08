import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const dist = path.join(root, "dist")
const manifestPath = path.join(root, "src/content/self-custody/meta.ts")
const indexPath = path.join(root, "src/content/self-custody/index.ts")
const failures = []
let checks = 0

function expect(condition, message) {
  checks += 1
  if (!condition) {
    failures.push(message)
  }
}

function readDist(relativePath) {
  const fullPath = path.join(dist, relativePath)
  expect(fs.existsSync(fullPath), `Nedostaje dist/${relativePath}`)
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : ""
}

function routeFileForHref(href) {
  const pathname = href.split(/[?#]/, 1)[0]
  if (!pathname || pathname === "/") return path.join(dist, "index.html")
  if (pathname.endsWith("/")) {
    return path.join(dist, pathname.slice(1), "index.html")
  }
  return path.join(dist, pathname.slice(1))
}

function checkInternalLinks(label, html) {
  const hrefs = new Set(
    [...html.matchAll(/href="(\/[^"#]+)"/g)].map((match) => match[1])
  )

  for (const href of hrefs) {
    expect(
      `${label}: mrtva interna poveznica ${href}`,
      fs.existsSync(routeFileForHref(href))
    )
  }
}

function checkReferencedImages(label, html) {
  const imgSrcs = [
    ...html.matchAll(/(?:src|srcSet)="(\/images\/[^"?\s]+)/g),
  ].map((match) => match[1])

  const uniquePaths = new Set(imgSrcs)
  expect(
    `${label}: članak mora referencirati najmanje jednu lokalnu sliku iz /images/`,
    uniquePaths.size > 0
  )

  for (const imgPath of uniquePaths) {
    const distAsset = path.join(dist, imgPath.replace(/^\//, ""))
    expect(
      `${label}: nedostaje ili je prazna slika ${imgPath}`,
      fs.existsSync(distAsset) && fs.statSync(distAsset).size > 200
    )
  }
}

// 1. Provjeri hub stranicu serijala
const hubHtml = readDist("vodici/bitcoin-core-samostalna-pohrana/index.html")
if (hubHtml) {
  expect(
    "Hub stranica nema canonical",
    hubHtml.includes(
      '<link rel="canonical" href="https://bitcoin-savjetovanje.com/vodici/bitcoin-core-samostalna-pohrana/" />'
    )
  )
  expect(
    "Hub stranica mora imati točno jedan H1",
    (hubHtml.match(/<h1\b/gi) ?? []).length === 1
  )
  expect(
    "Hub stranica nema CollectionPage schema",
    hubHtml.includes('"@type":"CollectionPage"')
  )
  expect(
    "Hub stranica nema BreadcrumbList schema",
    hubHtml.includes('"@type":"BreadcrumbList"')
  )
  expect(
    "Hub stranica sadrži ćirilicu",
    !/[\u0400-\u04FF]/.test(hubHtml)
  )
  checkInternalLinks("Hub serijala", hubHtml)
}

// 2. Otkrij sve trenutno uvezene članke iz src/content/self-custody/index.ts
const indexSource = fs.readFileSync(indexPath, "utf8")
const importedModules = [
  ...indexSource.matchAll(/from\s+["']\.\/([^"']+)["']/g),
].map((match) => match[1])

const manifestSource = fs.readFileSync(manifestPath, "utf8")
const manifestSlugs = [
  ...manifestSource.matchAll(/slug:\s*"([^"]+)"/g),
].map((match) => match[1])

expect(
  manifestSlugs.length === 12,
  `Manifest mora definirati 12 članaka (trenutno ${manifestSlugs.length})`
)

for (const moduleName of importedModules) {
  const filePath = path.join(root, "src/content/self-custody", `${moduleName}.ts`)
  expect(fs.existsSync(filePath), `Nedostaje datoteka ${filePath}`)
  if (!fs.existsSync(filePath)) continue

  const tsContent = fs.readFileSync(filePath, "utf8")
  const slugMatch = tsContent.match(/slug:\s*"([^"]+)"/)
  expect(Boolean(slugMatch), `${moduleName}.ts nema slug`)
  if (!slugMatch) continue

  const slug = slugMatch[1]
  const html = readDist(`vodici/${slug}/index.html`)
  if (!html) continue

  expect(
    `${slug}: pogrešan canonical`,
    html.includes(
      `<link rel="canonical" href="https://bitcoin-savjetovanje.com/vodici/${slug}/" />`
    )
  )
  expect(
    `${slug}: mora imati točno jedan H1`,
    (html.match(/<h1\b/gi) ?? []).length === 1
  )
  expect(
    `${slug}: nedostaje Article schema`,
    html.includes('"@type":"Article"')
  )
  expect(
    `${slug}: nedostaje BreadcrumbList schema`,
    html.includes('"@type":"BreadcrumbList"')
  )
  expect(
    `${slug}: nedostaje FAQPage schema`,
    html.includes('"@type":"FAQPage"')
  )
  expect(
    `${slug}: nedostaje traka serijala`,
    html.includes("guide-series-banner")
  )
  expect(
    `${slug}: nedostaje provjera prije nastavka (checklist)`,
    html.includes("guide-checklist-card")
  )
  expect(
    `${slug}: sadrži TODO`,
    !html.includes("TODO")
  )
  expect(
    `${slug}: sadrži ćirilicu`,
    !/[\u0400-\u04FF]/.test(html)
  )

  checkReferencedImages(slug, html)
  checkInternalLinks(slug, html)
}

if (failures.length) {
  console.error(`verify-self-custody-series nije prošao (${failures.length}):`)
  for (const failure of failures) {
    console.error(`- ${failure}`)
  }
  process.exit(1)
}

console.log(
  `PASS verify-self-custody-series: ${checks} provjera (${importedModules.length} objavljenih članaka + hub).`
)
