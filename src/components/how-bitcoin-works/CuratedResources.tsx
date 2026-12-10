import { ArrowRight, BookOpen, CalendarDays, Compass, HeartHandshake } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  BITCOIN_MONEY_PATH,
  BITCOIN_TODAY_PATH,
  CONVERSATION_PATH,
  CUSTODY_SECURITY_PATH,
  LONG_TERM_TREND_PATH,
  PRIMARY_CTA,
  SECONDARY_CTA,
  SELF_CUSTODY_SERIES_PATH,
  SUPPORT_WORK_PATH,
} from "@/content/site"

const INTERNAL_NEXT_STEPS = [
  {
    title: "Bitcoin danas uživo",
    copy: "Pratite trenutačnu visinu bloka, naknade u mempoolu, hashrate i energetski kontekst mreže.",
    href: BITCOIN_TODAY_PATH,
  },
  {
    title: "Dugoročni trend Bitcoina",
    copy: "Interaktivna edukacija o halving ciklusima, H-vremenu i višegodišnjem ponašanju mreže.",
    href: LONG_TERM_TREND_PATH,
  },
  {
    title: "Bitcoin kao primarni novac",
    copy: "Kako ova tehnička svojstva prevesti u osobni novčani tok, štednju i proračun.",
    href: BITCOIN_MONEY_PATH,
  },
  {
    title: "Bitcoin Core samostalna pohrana",
    copy: "Serijal od 12 članaka o vlastitoj provjeri, čistom Linux okruženju i trajnom skrbništvu.",
    href: SELF_CUSTODY_SERIES_PATH,
  },
  {
    title: "Skrbništvo i obiteljski kontinuitet",
    copy: "Usporedba modela čuvanja ključeva, plan oporavka i zaštita bez jedne točke kvara.",
    href: CUSTODY_SECURITY_PATH,
  },
] as const

export function CuratedResources() {
  return (
    <section className="border-t border-border/70 bg-muted/25 py-14 sm:py-20">
      <div className="hbw-shell">
        <div className="max-w-3xl">
          <span className="hbw-eyebrow flex items-center gap-2">
            <Compass className="size-3.5" aria-hidden="true" />
            Sljedeći koraci na stranici
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Od tehničke intuicije do uređenog osobnog sustava
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {INTERNAL_NEXT_STEPS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hbw-card group flex flex-col justify-between gap-4 transition-colors hover:border-[var(--hbw-copper-border)]"
            >
              <div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.copy}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                Otvorite stranicu
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}

          <div className="hbw-card flex flex-col justify-between gap-4 border-[var(--hbw-copper-border)] bg-[var(--hbw-copper-soft)]">
            <div>
              <span className="hbw-eyebrow flex items-center gap-1.5">
                <BookOpen className="size-3.5" aria-hidden="true" />
                Individualni rad · Value for Value
              </span>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                Želite ovo primijeniti na vlastiti sustav?
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Počinjemo 15-minutnim uvodnim razgovorom bez obveze i bez cijene
                unaprijed.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" className="min-h-11 gap-2">
                <a href={CONVERSATION_PATH}>
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {PRIMARY_CTA}
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="min-h-11 gap-2"
              >
                <a href={SUPPORT_WORK_PATH}>
                  <HeartHandshake className="size-4" aria-hidden="true" />
                  {SECONDARY_CTA}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
