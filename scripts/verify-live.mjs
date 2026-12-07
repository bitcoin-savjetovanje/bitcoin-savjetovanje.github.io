const canonicalOrigin = "https://bitcoin-savjetovanje.com"
const positionalBase = process.argv
  .slice(2)
  .find((value) => !value.startsWith("--"))
const baseUrl = (
  positionalBase ??
  process.env.VERIFY_BASE_URL ??
  canonicalOrigin
).replace(/\/$/, "")
const skipRedirects = process.argv.includes("--skip-redirects")
const failures = []
let checks = 0

const retiredPaths = [
  "/bitcoin-savjetovanje/",
  "/bitcoin-konzultacija/",
  "/osobni-bitcoin-standard/",
]

const requiredPages = [
  "/",
  "/razgovor/",
  "/podrzite-rad/",
  "/primjer-osobnog-bitcoin-standarda/",
  "/vodici/",
  "/vodici/bitcoin-core-standard/",
  "/vodici/bitcoin-etfovi-i-riznicke-kompanije/",
  "/bitcoin-kao-novac/",
  "/poduzetnici/",
]

const expectedRedirects = [
  ["/bitcoin-savjetovanje/", "/"],
  ["/bitcoin-konzultacija/", "/razgovor/"],
  ["/osobni-bitcoin-standard/", "/"],
  ["/vodici/obiteljski-bitcoin-trezor/", "/vodici/bitcoin-core-standard/"],
  ["/vodici/bitkey-bitcoin-sigurnost/", "/vodici/bitcoin-core-standard/"],
  [
    "/vodici/vremenski-oporavak-bitcoin-trezor/",
    "/vodici/bitcoin-core-standard/",
  ],
]

function check(condition, message) {
  checks += 1
  if (!condition) failures.push(message)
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

async function fetchPage(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options)
  const html = await response.text()
  return { response, html }
}

function inspectPage(path, response, html) {
  check(response.status === 200, `${path} vraća HTTP ${response.status}`)
  check(
    (html.match(/<h1\b/gi) ?? []).length === 1,
    `${path} mora imati točno jedan H1`
  )
  check(
    canonical(html) === `${canonicalOrigin}${path}`,
    `${path} ima pogrešan canonical: ${canonical(html)}`
  )

  const text = visibleText(html).toLocaleLowerCase("hr-HR")
  for (const phrase of [
    "privatni program",
    "program od 4–6 tjedana",
    "pogledajte program",
  ]) {
    check(!text.includes(phrase), `${path} sadrži stari izraz: ${phrase}`)
  }
  for (const retiredPath of retiredPaths) {
    check(
      !html.includes(`href="${retiredPath}`) &&
        !html.includes(`href='${retiredPath}`),
      `${path} povezuje na umirovljenu rutu ${retiredPath}`
    )
  }
  for (const secretPattern of [
    /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/u,
    /\bxprv[1-9A-HJ-NP-Za-km-z]{40,}\b/u,
  ]) {
    check(!secretPattern.test(html), `${path} sadrži mogući tajni podatak`)
  }
}

const requiredResults = await Promise.all(
  requiredPages.map(async (path) => ({ path, ...(await fetchPage(path)) }))
)

for (const { path, response, html } of requiredResults) {
  inspectPage(path, response, html)
}

const pageByPath = new Map(
  requiredResults.map((result) => [result.path, result.html])
)
const home = pageByPath.get("/") ?? ""
check(
  home.includes('href="/razgovor/"'),
  "Homepage nema glavni CTA za razgovor"
)
check(home.includes('href="/podrzite-rad/"'), "Homepage nema CTA za podršku")
check(
  visibleText(home).includes("Value for Value"),
  "Homepage nema Value for Value"
)

const conversation = pageByPath.get("/razgovor/") ?? ""
check(
  visibleText(conversation).includes("Nema plaćanja unaprijed"),
  "Razgovor ne objašnjava da nema plaćanja unaprijed"
)

const support = pageByPath.get("/podrzite-rad/") ?? ""
check(
  visibleText(support).includes("Podržite rad"),
  "Stranica podrške nema naslov"
)
check(
  visibleText(support).includes("Najprije vrijednost. Zatim vaša procjena."),
  "Stranica podrške nema V4V objašnjenje"
)

for (const guidePath of [
  "/vodici/bitcoin-core-standard/",
  "/vodici/bitcoin-etfovi-i-riznicke-kompanije/",
]) {
  const guide = pageByPath.get(guidePath) ?? ""
  check(
    guide.includes('href="/razgovor/"'),
    `${guidePath} nema put prema razgovoru`
  )
  check(
    guide.includes('href="/podrzite-rad/"'),
    `${guidePath} nema put prema podršci`
  )
}

const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`)
const sitemap = await sitemapResponse.text()
check(
  sitemapResponse.status === 200,
  `sitemap.xml vraća HTTP ${sitemapResponse.status}`
)

for (const path of requiredPages) {
  check(
    sitemap.includes(`<loc>${canonicalOrigin}${path}</loc>`),
    `Sitemap ne sadrži ${path}`
  )
}
for (const retiredPath of retiredPaths) {
  check(
    !sitemap.includes(`<loc>${canonicalOrigin}${retiredPath}</loc>`),
    `Sitemap sadrži umirovljenu rutu ${retiredPath}`
  )
}

const sitemapPaths = [
  ...sitemap.matchAll(
    /<loc>https:\/\/bitcoin-savjetovanje\.com([^<]*)<\/loc>/g
  ),
].map((match) => match[1] || "/")
check(sitemapPaths.length >= 55, "Sitemap ima neočekivano malo URL-ova")

const batchSize = 10
for (let offset = 0; offset < sitemapPaths.length; offset += batchSize) {
  const batch = sitemapPaths.slice(offset, offset + batchSize)
  const results = await Promise.all(
    batch.map(async (path) => ({ path, ...(await fetchPage(path)) }))
  )
  for (const { path, response, html } of results) {
    inspectPage(path, response, html)
  }
}

if (!skipRedirects) {
  for (const [source, target] of expectedRedirects) {
    const { response } = await fetchPage(source, { redirect: "manual" })
    check(
      [301, 308].includes(response.status),
      `${source} vraća ${response.status}, očekivan je trajni redirect`
    )
    const location = response.headers.get("location") ?? ""
    check(
      location === target || location === `${canonicalOrigin}${target}`,
      `${source} preusmjerava na ${location}, očekivano ${target}`
    )
  }
}

if (failures.length) {
  console.error(`verify-live nije prošao (${failures.length} problema):`)
  failures.forEach((failure) => console.error(`- ${failure}`))
  process.exit(1)
}

console.log(
  `PASS verify-live: ${checks} provjera na ${baseUrl}${skipRedirects ? " (redirecti preskočeni)" : ""}.`
)
