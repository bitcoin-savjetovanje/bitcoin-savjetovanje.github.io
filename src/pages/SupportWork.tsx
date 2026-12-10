import {
  ArrowRight,
  Check,
  FileText,
  HeartHandshake,
  Mail,
  Share2,
} from "lucide-react"

import { Seo } from "@/components/Seo"
import { V4VSupportWidget } from "@/components/support/V4VSupportWidget"
import { Button } from "@/components/ui/button"
import { supportWorkRoute } from "@/content/clientRoutes"
import {
  EMAIL,
  PRACTICAL_BITCOIN_STANDARD_URL,
  SUPPORT_WORK_PATH,
} from "@/content/site"
import { v4vConfig } from "@/content/v4vConfig"

const supportEmail = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Podrška otvorenom Bitcoin radu"
)}`

const publicWork = [
  "vodiči i dugi urednički tekstovi",
  "interaktivni alati i javni modeli",
  "ogledni dokumenti bez prijave i naplate",
  "knjiga i drugi materijali u nastajanju",
] as const

export function SupportWork() {
  return (
    <div className="open-practice op-support-page">
      <Seo {...supportWorkRoute} />

      <header className="op-support-hero">
        <div className="op-shell op-support-hero__grid">
          <div className="op-support-hero__copy">
            <p className="op-eyebrow">VALUE FOR VALUE ZA JAVNI RAD</p>
            <h1>Otvoreni sadržaj postoji da bi se koristio.</h1>
            <p className="op-support-hero__lead">
              Vodiči, alati i drugi javni materijali dostupni su bez
              zaključavanja i naplate. Ako su vam pomogli razumjeti problem,
              donijeti odluku ili izbjeći pogrešku, tu vrijednost možete
              dobrovoljno vratiti i podržati nastavak rada.
            </p>
            <div className="op-actions">
              <Button
                asChild
                size="lg"
                className="op-button op-button--primary"
              >
                <a href={`${SUPPORT_WORK_PATH}#nacini-podrske`}>
                  <HeartHandshake aria-hidden="true" />
                  Podržite rad
                </a>
              </Button>
              <a className="op-text-link" href={PRACTICAL_BITCOIN_STANDARD_URL}>
                Pogledajte javne vodiče <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="op-support-hero__visual">
            <img
              src="/images/bitcoin-savjetovanje-support-work-hero-20260820.webp"
              alt="Mediteranski radni stol s otvorenim vodičima, prijenosnim računalom i prozirnim slojevima koji povezuju javno znanje i podršku radu."
              width="1774"
              height="887"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </header>

      <section className="op-section op-support-principle">
        <div className="op-shell op-heading op-heading--split">
          <div>
            <p className="op-eyebrow">KAKO MODEL RADI</p>
            <h2>Najprije vrijednost. Zatim vaša procjena.</h2>
          </div>
          <p>
            Podrška nije ulaznica za sadržaj i ne otključava posebnu razinu. Ona
            je dobrovoljan odgovor na vrijednost koju ste već primili.
          </p>
        </div>
        <div className="op-shell op-support-principle__grid">
          <article>
            <span>01</span>
            <h3>Koristite sadržaj</h3>
            <p>Čitajte, isprobajte alat ili primijenite ideju u svojem radu.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Procijenite vrijednost</h3>
            <p>
              Vrijednost može biti ušteđeno vrijeme, jasnija odluka, bolja
              sigurnost ili pitanje koje ste napokon pravilno postavili.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Uzvratite ako želite</h3>
            <p>
              Nema minimalnog iznosa, pretplate, roka ni obveze. Odluka ostaje
              vaša.
            </p>
          </article>
        </div>
      </section>

      <section className="op-value-section op-support-value">
        <div className="op-shell op-value-section__grid">
          <div>
            <p className="op-eyebrow">ŠTO PODRŽAVATE</p>
            <h2>Više otvorenog rada.</h2>
          </div>
          <div className="op-value-section__copy">
            <p className="op-value-section__lead">
              Podrška održava prostor za istraživanje, pisanje, provjeru i
              objavu materijala koji ostaju javno dostupni.
            </p>
            <ul>
              {publicWork.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
            <p>
              Podrška izravno održava javni rad otvorenim — bez zaključavanja
              sadržaja, pretplata i skrivenih paketa.
            </p>
          </div>
        </div>
      </section>

      <section className="op-section op-support-methods" id="nacini-podrske">
        <div className="op-shell">
          <div className="op-heading">
            <p className="op-eyebrow">NAČINI PODRŠKE</p>
            <h2>Podrška može biti novčana, ali nije samo novčana.</h2>
            <p>
              Ako želite uzvratiti novčanu vrijednost u Bitcoinu (on-chain ili
              putem Lightninga), podršku možete poslati izravno putem poveznice
              ili QR koda ispod. Alternativno, za uplatu u eurima javite se za
              aktualne podatke.
            </p>
          </div>

          <V4VSupportWidget />

          <aside
            className="op-peace-box"
            aria-labelledby="support-peace-box-title"
          >
            <p className="op-eyebrow">PSIHOLOŠKI MIR BEZ NELAGODE</p>
            <h3 id="support-peace-box-title">
              Kako točno izgleda kraj razgovora
            </h3>
            <p>
              Na kraju našeg razgovora nikada ne otvaram temu plaćanja. Kada
              završimo sažetak i sljedeće korake, jednostavno se pozdravimo —
              bez računa na stolu, bez nelagodnog pitanja koliko je to vrijedilo
              i bez ikakvog pritiska. Tek kada u miru kod kuće primijenite ono o
              čemu smo razgovarali i osjetite stvarnu korist, sami odlučujete
              želite li, koliko i kada uzvratiti vrijednost.
            </p>
          </aside>

          <div className="op-support-methods__grid">
            <article>
              <Mail aria-hidden="true" />
              <h3>Uzvratite novčanu vrijednost</h3>
              <p>
                Uplatite izravno u Bitcoinu (on-chain ili Lightning) bez
                pretplate, ili se javite kratkom porukom ako želite uzvratiti u
                eurima.
              </p>
              <div className="op-support-methods__links">
                <a
                  href={v4vConfig.bitcoinCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Podržite u Bitcoinu
                </a>
                <a href={supportEmail}>Za uplatu u eurima javite se e-poštom</a>
              </div>
            </article>
            <article>
              <Share2 aria-hidden="true" />
              <h3>Podijelite ono što vam je koristilo</h3>
              <p>
                Pošaljite vodič osobi kojoj rješava stvaran problem ili ga
                navedite ondje gdje može pomoći raspravi.
              </p>
              <a href={PRACTICAL_BITCOIN_STANDARD_URL}>Otvorite vodiče</a>
            </article>
            <article>
              <FileText aria-hidden="true" />
              <h3>Pošaljite ispravak ili povratnu informaciju</h3>
              <p>
                Upozorenje na zastarjeli podatak, nejasnu rečenicu ili tehničku
                pogrešku također vraća vrijednost javnom radu.
              </p>
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent("Ispravak ili povratna informacija")}`}
              >
                Pošaljite povratnu informaciju
              </a>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}
