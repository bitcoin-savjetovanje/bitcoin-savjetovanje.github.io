import { useEffect } from "react"

import { OG_IMAGE_URL } from "@/content/site"

export type SeoProps = {
  title: string
  description: string
  canonical: string
  ogTitle?: string
  ogDescription?: string
  ogType?: "website" | "article"
  ogImage?: string
  ogImageWidth?: number
  ogImageHeight?: number
  ogImageAlt?: string
  publishedAt?: string
  modifiedAt?: string
  articleSection?: string
  schema?: object
}

function upsertHeadTag(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = selector.startsWith("link")
      ? document.createElement("link")
      : document.createElement("meta")

    if (selector.includes("canonical")) {
      element.setAttribute("rel", "canonical")
    }

    const propertyMatch = selector.match(/property='([^']+)'/)
    if (propertyMatch) {
      element.setAttribute("property", propertyMatch[1])
    }

    const nameMatch = selector.match(/name='([^']+)'/)
    if (nameMatch) {
      element.setAttribute("name", nameMatch[1])
    }

    document.head.appendChild(element)
  }

  element.setAttribute(attribute, value)
}

export function Seo({
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogType = "website",
  ogImage,
  ogImageWidth,
  ogImageHeight,
  ogImageAlt,
  publishedAt,
  modifiedAt,
  articleSection,
  schema,
}: SeoProps) {
  useEffect(() => {
    document.title = title
    const resolvedOgTitle = ogTitle ?? title
    const resolvedOgDescription = ogDescription ?? description
    const resolvedOgImageAlt = ogImageAlt ?? resolvedOgTitle
    const existingOgImage = document.head
      .querySelector("meta[property='og:image']")
      ?.getAttribute("content")
    const existingOgImageWidth = document.head
      .querySelector("meta[property='og:image:width']")
      ?.getAttribute("content")
    const existingOgImageHeight = document.head
      .querySelector("meta[property='og:image:height']")
      ?.getAttribute("content")
    const resolvedOgImage = ogImage ?? existingOgImage ?? OG_IMAGE_URL
    const resolvedOgImageWidth =
      ogImageWidth?.toString() ?? existingOgImageWidth ?? "1536"
    const resolvedOgImageHeight =
      ogImageHeight?.toString() ?? existingOgImageHeight ?? "1024"

    const entries = [
      ["meta[name='description']", "content", description],
      ["link[rel='canonical']", "href", canonical],
      ["meta[property='og:site_name']", "content", "Bitcoin Savjetovanje"],
      ["meta[property='og:locale']", "content", "hr_HR"],
      ["meta[property='og:title']", "content", resolvedOgTitle],
      ["meta[property='og:description']", "content", resolvedOgDescription],
      ["meta[property='og:type']", "content", ogType],
      ["meta[property='og:url']", "content", canonical],
      ["meta[property='og:image']", "content", resolvedOgImage],
      ["meta[property='og:image:width']", "content", resolvedOgImageWidth],
      ["meta[property='og:image:height']", "content", resolvedOgImageHeight],
      ["meta[property='og:image:alt']", "content", resolvedOgImageAlt],
      ["meta[name='twitter:title']", "content", resolvedOgTitle],
      ["meta[name='twitter:description']", "content", resolvedOgDescription],
      ["meta[name='twitter:image']", "content", resolvedOgImage],
      ["meta[name='twitter:image:alt']", "content", resolvedOgImageAlt],
    ] as const

    entries.forEach(([selector, attribute, value]) => {
      upsertHeadTag(selector, attribute, value)
    })

    const articleMeta: ReadonlyArray<
      readonly [string, string | undefined]
    > =
      ogType === "article"
        ? [
            ["meta[property='article:published_time']", publishedAt],
            ["meta[property='article:modified_time']", modifiedAt],
            ["meta[property='article:author']", "Pavao Pahljina"],
            ["meta[property='article:section']", articleSection],
          ]
        : [
            ["meta[property='article:published_time']", undefined],
            ["meta[property='article:modified_time']", undefined],
            ["meta[property='article:author']", undefined],
            ["meta[property='article:section']", undefined],
          ]

    articleMeta.forEach(([selector, value]) => {
      if (value) {
        upsertHeadTag(selector, "content", value)
      } else {
        document.head.querySelector(selector)?.remove()
      }
    })

    const existingSchema = document.head.querySelector(
      "script[data-route-schema='true']"
    )

    if (schema) {
      existingSchema?.remove()

      const schemaScript = document.createElement("script")
      schemaScript.type = "application/ld+json"
      schemaScript.dataset.routeSchema = "true"
      schemaScript.textContent = JSON.stringify(schema)
      document.head.appendChild(schemaScript)
    }
  }, [
    articleSection,
    canonical,
    description,
    modifiedAt,
    ogDescription,
    ogImage,
    ogImageAlt,
    ogImageHeight,
    ogImageWidth,
    ogTitle,
    ogType,
    publishedAt,
    schema,
    title,
  ])

  return null
}
