import { CONVERSATION_PATH } from "@/content/site"

export function StickyMobileCta({ visible }: { visible: boolean }) {

  return (
    <div
      className={`sticky-mobile-cta ${visible ? "is-visible" : ""} lg:hidden`}
      aria-hidden={!visible}
      data-variant="conversation"
    >
      <a
        href={CONVERSATION_PATH}
        className="cta-primary flex h-10 min-w-0 items-center justify-center rounded-full px-4 text-center text-xs font-semibold whitespace-nowrap sm:text-sm"
        data-cta="sticky-mobile-intro-call"
        tabIndex={visible ? undefined : -1}
      >
        Rezervirajte razgovor
      </a>
    </div>
  )
}
