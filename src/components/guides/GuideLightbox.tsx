/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
/* eslint-disable react-refresh/only-export-components */
import { X } from "lucide-react"

type LightboxImage = {
  src: string
  alt: string
  caption?: string
}

type GuideLightboxContextValue = {
  openLightbox: (image: LightboxImage) => void
}

const GuideLightboxContext = createContext<GuideLightboxContextValue | null>(
  null
)

export function useGuideLightbox() {
  return useContext(GuideLightboxContext)
}

export function GuideLightboxProvider({ children }: { children: ReactNode }) {
  const [image, setImage] = useState<LightboxImage | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const openLightbox = useCallback((nextImage: LightboxImage) => {
    if (typeof document !== "undefined") {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null
    }
    setImage(nextImage)
  }, [])

  const closeLightbox = useCallback(() => {
    setImage(null)
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    if (!image) {
      return
    }

    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeLightbox()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [closeLightbox, image])

  const value = useMemo(() => ({ openLightbox }), [openLightbox])

  return (
    <GuideLightboxContext.Provider value={value}>
      {children}
      {image ? (
        <div
          className="guide-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={image.alt || "Uvećani prikaz ilustracije"}
          onClick={closeLightbox}
        >
          <div
            className="guide-lightbox__dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="guide-lightbox__close"
              onClick={closeLightbox}
              aria-label="Zatvorite uvećani prikaz"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <figure className="guide-lightbox__figure">
              <img src={image.src} alt={image.alt} />
              {image.caption ? (
                <figcaption>{image.caption}</figcaption>
              ) : null}
            </figure>
          </div>
        </div>
      ) : null}
    </GuideLightboxContext.Provider>
  )
}
