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
  const [renderedImage, setRenderedImage] = useState<LightboxImage | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openLightbox = useCallback((nextImage: LightboxImage) => {
    setImage(nextImage)
    setRenderedImage(nextImage)
  }, [])

  const closeLightbox = useCallback(() => {
    dialogRef.current?.close()
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    if (image) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [image])

  useEffect(() => {
    const dialog = dialogRef.current

    if (!image || !dialog || "closedBy" in HTMLDialogElement.prototype) {
      return
    }

    let pressedOutside = false

    function isOutside(event: PointerEvent, targetDialog: HTMLDialogElement) {
      const rect = targetDialog.getBoundingClientRect()

      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    function handlePointerDown(event: PointerEvent) {
      if (dialog) {
        pressedOutside = isOutside(event, dialog)
      }
    }

    function handlePointerUp(event: PointerEvent) {
      if (dialog && pressedOutside && isOutside(event, dialog)) {
        dialog.close()
      }

      pressedOutside = false
    }

    function handlePointerCancel() {
      pressedOutside = false
    }

    dialog.addEventListener("pointerdown", handlePointerDown)
    dialog.addEventListener("pointerup", handlePointerUp)
    dialog.addEventListener("pointercancel", handlePointerCancel)

    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown)
      dialog.removeEventListener("pointerup", handlePointerUp)
      dialog.removeEventListener("pointercancel", handlePointerCancel)
    }
  }, [image])

  const value = useMemo(() => ({ openLightbox }), [openLightbox])
  const activeImage = image ?? renderedImage

  return (
    <GuideLightboxContext.Provider value={value}>
      {children}
      <dialog
        ref={dialogRef}
        className="guide-lightbox-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
        aria-label={activeImage?.alt || "Uvećani prikaz ilustracije"}
        onClose={() => {
          setImage(null)

          if (
            typeof window === "undefined" ||
            !window.CSS?.supports?.("overlay", "auto") ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            setRenderedImage(null)
          }
        }}
        onTransitionEnd={(event) => {
          if (
            event.target === dialogRef.current &&
            !dialogRef.current?.open
          ) {
            setRenderedImage(null)
          }
        }}
      >
        {activeImage ? (
          <div className="guide-lightbox__content">
            <button
              type="button"
              className="guide-lightbox__close"
              onClick={closeLightbox}
              aria-label="Zatvorite uvećani prikaz"
              autoFocus
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <figure className="guide-lightbox__figure">
              <img src={activeImage.src} alt={activeImage.alt} />
              {activeImage.caption ? (
                <figcaption>{activeImage.caption}</figcaption>
              ) : null}
            </figure>
          </div>
        ) : null}
      </dialog>
    </GuideLightboxContext.Provider>
  )
}
