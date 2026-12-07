import { CalendarDays } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CONVERSATION_PATH } from "@/content/site"

export function GuideStickyCta({
  readingProgress,
}: {
  readingProgress?: number
}) {
  return (
    <aside
      className="guide-sticky-cta"
      aria-label="Individualni Bitcoin razgovor"
    >
      <div className="guide-sticky-cta__card">
        <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Pročitano: {readingProgress ?? 0}%
        </p>
        <h2>Individualni Bitcoin razgovor</h2>
        <p>
          Imate konkretno pitanje o tome kako ovu ideju primijeniti na vlastitu
          situaciju?
        </p>
        <p>Primijenimo vodič na vašu konkretnu situaciju.</p>
        <Button asChild className="cta-primary mt-5 w-full rounded-full">
          <a
            href={CONVERSATION_PATH}
            className="justify-center text-center"
            data-cta="guide-sticky-sidebar"
          >
            <CalendarDays className="size-4" />
            Rezervirajte razgovor
          </a>
        </Button>
        <p className="guide-sticky-cta__note">
          Bez plaćanja unaprijed. Savjetovanje radi po Value for Value principu.
        </p>
      </div>
    </aside>
  )
}
