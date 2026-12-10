import { useEffect, useState } from "react"
import { CalendarDays, Check, ShieldCheck } from "lucide-react"

import { CalInlineEmbed } from "@/components/CalInlineEmbed"
import { Seo } from "@/components/Seo"
import { conversationRoute } from "@/content/clientRoutes"
import {
  conversationTopics,
  type ConversationTopicId,
} from "@/content/conversation"
import { sanitizeConversationLocation } from "@/lib/conversationUrl"

export function Conversation() {
  const [topicId, setTopicId] = useState<ConversationTopicId | null>(null)
  const [topicReady, setTopicReady] = useState(false)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setTopicId(sanitizeConversationLocation())
      setTopicReady(true)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  const activeTopic = topicId ? conversationTopics[topicId] : null

  return (
    <div className="open-practice op-booking-page">
      <Seo {...conversationRoute} />
      <header className="op-booking-hero">
        <div className="op-booking-hero-stage">
          <div className="op-shell op-booking-hero__stage-grid">
            <div className="op-booking-copy">
              <p className="op-eyebrow">REZERVACIJA RAZGOVORA</p>
              <h1>Dođite sa stvarnom situacijom.</h1>
              <p className="op-booking-lead">
                Ne morate unaprijed znati treba li vam jedan razgovor ili dulja
                suradnja. Dovoljno je opisati pitanje, odluku ili dio svojeg
                Bitcoin sustava koji želite provjeriti.
              </p>
              {activeTopic ? (
                <div className="op-booking-topic" role="status">
                  <span>Odabrani fokus: {activeTopic.label}</span>
                  <p>{activeTopic.question}</p>
                </div>
              ) : null}
            </div>

            <figure className="op-booking-hero__visual">
              <img
                src="/images/consultation/bitcoin-konzultacija-hero-20260723.webp"
                alt="Otvorena bilježnica sa šest klesanih kamenih oznaka, mjedeni kompas, olovka i maslinova grančica na mediteranskom stolu uz more."
                width="1672"
                height="941"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>
                Jedan miran razgovor o vašoj stvarnoj situaciji, bez šablone.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="op-shell op-booking-prep">
          <div className="op-booking-details">
            <div className="op-booking-value">
              <span>V4V</span>
              <div>
                <h2>
                  Nema plaćanja unaprijed. Nakon razgovora sami procjenjujete
                  vrijednost.
                </h2>
                <p>
                  Počinjemo razgovorom o vašoj stvarnoj situaciji, bez obvezne
                  daljnje suradnje. Tek nakon što osjetite stvarnu korist, sami
                  odlučujete želite li, koliko i kada uzvratiti vrijednost.
                </p>
              </div>
            </div>

            <ul className="op-booking-facts">
              <li>
                <Check aria-hidden="true" /> slobodna procjena iznosa
              </li>
              <li>
                <Check aria-hidden="true" /> jedno pitanje je dovoljno
              </li>
              <li>
                <Check aria-hidden="true" /> radimo koliko ima smisla
              </li>
              <li>
                <Check aria-hidden="true" /> plaćanje u eurima ili Bitcoinu
              </li>
            </ul>

            <aside className="op-booking-safety">
              <ShieldCheck aria-hidden="true" />
              <p>
                U bilješci opišite samo osnovni kontekst — bez iznosa, adresa,
                seed riječi, privatnih ključeva, passphraseova i fotografija
                sigurnosnih kopija. Jedna ili dvije rečenice sasvim su dovoljne
                za pripremu.
              </p>
            </aside>

            <aside
              className="op-peace-box op-peace-box--compact"
              aria-labelledby="conversation-peace-box-title"
            >
              <p className="op-eyebrow">PSIHOLOŠKI MIR</p>
              <h3 id="conversation-peace-box-title">
                Kako točno izgleda kraj razgovora
              </h3>
              <p>
                Na kraju našeg razgovora nikada ne otvaram temu plaćanja.
                Pozdravimo se uz jasan sljedeći korak i bez ikakve financijske
                rasprave na pozivu. Ako nakon razgovora osjetite stvarnu
                vrijednost, sami naknadno odlučujete želite li, koliko i kada
                uzvratiti.
              </p>
            </aside>
          </div>
        </div>

        <div className="op-shell op-booking-calendar-shell">
          <CalInlineEmbed
            prefillQuestion={activeTopic?.question}
            prefillContext={activeTopic?.context}
            topicReady={topicReady}
          />
        </div>
      </header>

      <section className="op-booking-after">
        <div className="op-shell op-booking-after__grid">
          <div>
            <CalendarDays aria-hidden="true" />
            <h2>Što se događa nakon rezervacije?</h2>
          </div>
          <ol>
            <li>
              <span>01</span>
              <div>
                <h3>Pripremam se za vaš kontekst</h3>
                <p>
                  Bilješka uz termin pomaže mi razumjeti smjer i pripremiti
                  bolja početna pitanja.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Razgovaramo bez generičke prezentacije</h3>
                <p>
                  Vrijeme koristimo za vašu stvarnu situaciju, rizike,
                  mogućnosti i kompromise.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Jasno zaključujemo ima li nastavak smisla</h3>
                <p>
                  Možemo završiti jednim odgovorom ili dogovoriti sljedeći
                  razgovor — bez obveze nastavka.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </div>
  )
}
