import { CalendarDays, HeartHandshake } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CONVERSATION_PATH, SUPPORT_WORK_PATH } from "@/content/site"

export function GuideStickyCta({
  readingProgress,
  conversationHref = CONVERSATION_PATH,
}: {
  readingProgress?: number
  conversationHref?: string
}) {
  return (
    <aside
      className="guide-sticky-cta"
      aria-label="Individualni Bitcoin razgovor"
    >
      <div className="guide-sticky-cta__card">
        <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
          Pročitano: {readingProgress ?? 0}%
        </p>
        <h2>Individualni Bitcoin razgovor</h2>
        <p>
          Želite li provjeriti kako se ovaj okvir prenosi na vašu stvarnu
          situaciju i obveze?
        </p>
        <Button asChild size="lg" className="cta-primary mt-5 w-full rounded-full">
          <a
            href={conversationHref}
            className="justify-center text-center"
            data-cta="guide-sticky-sidebar"
          >
            <CalendarDays className="size-4" />
            Rezervirajte razgovor
          </a>
        </Button>
        <p className="guide-sticky-cta__note">
          Bez plaćanja unaprijed. Rad funkcionira po Value for Value principu.
        </p>
        <a
          href={SUPPORT_WORK_PATH}
          className="guide-sticky-cta__support-link"
          data-cta="guide-sticky-support"
        >
          <HeartHandshake className="size-3.5" aria-hidden="true" />
          Podržite otvoreni rad
        </a>
      </div>
    </aside>
  )
}
