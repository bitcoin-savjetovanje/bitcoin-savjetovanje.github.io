import type { ReactNode } from "react"
import { ZoomIn } from "lucide-react"

import { useGuideLightbox } from "@/components/guides/GuideLightbox"
import type { GuideSectionVisual as GuideSectionVisualContent } from "@/content/guides"

type GuideSectionVisualProps = {
  visual: GuideSectionVisualContent
}

function ExternalLink({
  href,
  children,
  className,
}: {
  href?: string
  children: ReactNode
  className?: string
}) {
  if (!href) {
    return <div className={className}>{children}</div>
  }

  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export function GuideSectionVisual({ visual }: GuideSectionVisualProps) {
  const lightbox = useGuideLightbox()

  if (visual.type === "image-card") {
    const canZoom = !visual.href && Boolean(lightbox)

    return (
      <figure
        className={`guide-section-visual guide-section-visual--image ${
          visual.variant === "full-width"
            ? "guide-section-visual--image-full"
            : visual.variant === "editorial-frame"
              ? "guide-section-visual--editorial-frame"
              : ""
        }`}
      >
        {canZoom ? (
          <button
            type="button"
            className="guide-section-image-link guide-section-image-zoom"
            onClick={() =>
              lightbox?.openLightbox({
                src: visual.src,
                alt: visual.alt,
                caption: visual.caption ?? visual.title,
              })
            }
            aria-label={`Uvećajte ilustraciju: ${visual.alt}`}
          >
            <picture>
              {visual.webpSrc ? (
                <source srcSet={visual.webpSrc} type="image/webp" />
              ) : null}
              <img
                src={visual.src}
                alt={visual.alt}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <span className="guide-section-image-zoom__badge" aria-hidden="true">
              <ZoomIn className="size-3.5" />
            </span>
          </button>
        ) : (
          <ExternalLink href={visual.href} className="guide-section-image-link">
            <picture>
              {visual.webpSrc ? (
                <source srcSet={visual.webpSrc} type="image/webp" />
              ) : null}
              <img
                src={visual.src}
                alt={visual.alt}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </ExternalLink>
        )}
        {visual.title || visual.caption || visual.credit ? (
          <figcaption>
            {visual.title ? <span>{visual.title}</span> : null}
            {visual.caption}
            {visual.credit ? <small>{visual.credit}</small> : null}
          </figcaption>
        ) : null}
      </figure>
    )
  }

  if (visual.type === "image-grid") {
    return (
      <aside
        className="guide-section-visual guide-section-visual--products"
        aria-label={visual.title}
      >
        <div className="guide-section-visual__header">
          <h3>{visual.title}</h3>
          {visual.caption ? <p>{visual.caption}</p> : null}
        </div>
        <div className="guide-product-grid">
          {visual.items.map((item, idx) => (
            <ExternalLink
              key={`${item.name}-${idx}`}
              href={item.href}
              className="guide-product-card"
            >
              <span className="guide-product-card__image">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="guide-product-card__body">
                <span className="guide-product-card__name">{item.name}</span>
                {item.description ? (
                  <span className="guide-product-card__description">
                    {item.description}
                  </span>
                ) : null}
                {item.credit ? (
                  <span className="guide-product-card__credit">
                    {item.credit}
                  </span>
                ) : null}
              </span>
            </ExternalLink>
          ))}
        </div>
      </aside>
    )
  }

  if (visual.type === "chart-gallery") {
    return (
      <aside
        className="guide-section-visual guide-section-visual--charts"
        aria-label={visual.title}
      >
        <div className="guide-section-visual__header">
          <h3>{visual.title}</h3>
          {visual.caption ? <p>{visual.caption}</p> : null}
        </div>
        <div className="guide-chart-gallery">
          {visual.items.map((item, idx) => (
            <figure key={`${item.name}-${idx}`} className="guide-chart-card">
              <ExternalLink
                href={item.href}
                className="guide-chart-card__image"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </ExternalLink>
              <figcaption>
                <span className="guide-chart-card__name">{item.name}</span>
                {item.value ? (
                  <span className="guide-chart-card__value">{item.value}</span>
                ) : null}
                {item.description ? (
                  <span className="guide-chart-card__description">
                    {item.description}
                  </span>
                ) : null}
                {item.credit ? (
                  <span className="guide-chart-card__credit">
                    {item.credit}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </aside>
    )
  }

  return (
    <aside className="guide-section-visual" aria-label={visual.title}>
      <div className="guide-section-visual__header">
        <h3>{visual.title}</h3>
        {visual.caption ? <p>{visual.caption}</p> : null}
      </div>
      <div className="guide-logo-grid">
        {visual.items.map((item, idx) => (
          <ExternalLink
            key={`${item.name}-${idx}`}
            href={item.href}
            className="guide-logo-card"
          >
            <span
              className={`guide-logo-card__mark ${
                item.variant === "wordmark"
                  ? "guide-logo-card__mark--wordmark"
                  : ""
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="guide-logo-card__body">
              <span className="guide-logo-card__name">{item.name}</span>
              {item.description ? (
                <span className="guide-logo-card__description">
                  {item.description}
                </span>
              ) : null}
              {item.credit ? (
                <span className="guide-logo-card__credit">{item.credit}</span>
              ) : null}
            </span>
          </ExternalLink>
        ))}
      </div>
    </aside>
  )
}
