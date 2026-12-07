import { CalendarDays } from "lucide-react"

import { CalBookingLink } from "@/components/CalBookingLink"
import { GuideCardsGrid } from "@/components/guides/GuideCardsGrid"
import { SectionHeader } from "@/components/layout/SectionHeader"
import { Button } from "@/components/ui/button"
import { PRIMARY_CTA } from "@/content/site"

export function GuidesIndexSection() {
  return (
    <section id="vodici" className="section-shell section-muted">
      <SectionHeader
        title="Vodiči su za razumijevanje. Razgovor je za primjenu."
        copy="Ako želite razumjeti okvir, čitajte vodiče. Ako ga želite primijeniti na vlastitu strategiju, sigurnost, proračun ili obitelj, rezervirajte individualni razgovor."
        align="center"
      />
      <GuideCardsGrid />
      <div className="mt-10 text-center">
        <Button asChild className="cta-primary rounded-full">
          <CalBookingLink data-cta="guides-standard-check">
            <CalendarDays className="size-4" />
            {PRIMARY_CTA}
          </CalBookingLink>
        </Button>
      </div>
    </section>
  )
}
