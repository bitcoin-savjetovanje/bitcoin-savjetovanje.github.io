import { ArrowRight, CalendarDays, HeartHandshake } from "lucide-react"

import { CONVERSATION_PATH, SUPPORT_WORK_PATH } from "@/content/site"

export function GuideMidV4VCard() {
  return (
    <aside
      className="guide-mid-v4v"
      aria-label="Otvoreno znanje i Value for Value podrška"
    >
      <div className="guide-mid-v4v__copy">
        <p className="guide-mid-v4v__eyebrow">OTVORENO · BEZ SPONZORA</p>
        <h3>Donosi li vam ovaj vodič jasnoću ili štedi vrijeme?</h3>
        <p>
          Svi vodiči ostaju javni i bez zaključavanja. Ako vam pomažu u
          praksi, rad možete dobrovoljno podržati ili provjeriti vlastiti
          sustav u kratkom razgovoru.
        </p>
      </div>
      <div className="guide-mid-v4v__actions">
        <a
          href={SUPPORT_WORK_PATH}
          className="guide-mid-v4v__primary"
          data-cta="guide-mid-v4v-support"
        >
          <HeartHandshake className="size-4" aria-hidden="true" />
          Uzvratite vrijednost
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
        <a
          href={CONVERSATION_PATH}
          className="guide-mid-v4v__secondary"
          data-cta="guide-mid-v4v-call"
        >
          <CalendarDays className="size-4" aria-hidden="true" />
          Uvodni razgovor
        </a>
      </div>
    </aside>
  )
}
