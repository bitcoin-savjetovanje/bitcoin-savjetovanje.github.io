import {
  ArrowRight,
  Check,
  FileText,
  HeartHandshake,
  Mail,
  Share2,
} from "lucide-react"

import { Seo } from "@/components/Seo"
import { Button } from "@/components/ui/button"
import { supportWorkRoute } from "@/content/clientRoutes"
import {
  EMAIL,
  PRACTICAL_BITCOIN_STANDARD_URL,
  SUPPORT_WORK_PATH,
} from "@/content/site"

const supportEmail = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Podrška otvorenom Bitcoin radu"
)}`

const publicWork = [
  "vodiči i dugi urednički tekstovi",
  "interaktivni alati i javni modeli",
  "ogledni dokumenti bez prijave i paywalla",
  "knjiga i drugi materijali u nastajanju",
] as const

export function SupportWork() {
  return (
    <main className="open-practice op-support-page">
      <Seo {...supportWorkRoute} />

      <header className="op-support-hero">
        <div className="op-shell op-support-hero__grid">
          <div className="op-support-hero__copy">
            <p className="op-eyebrow">VALUE FOR VALUE ZA JAVNI RAD</p>
            <h1>Otvoreni sadržaj postoji da bi se koristio.</h1>
            <p className="op-support-hero__lead">
              Vodiči, alati i drugi javni materijali dostupni su bez paywalla.
              Ako su vam pomogli razumjeti problem, donijeti odluku ili izbjeći
              pogrešku, tu vrijednost možete dobrovoljno vratiti i omogućiti
              nastavak rada.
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
              Ne obećavam raspored objava ni posebne pogodnosti zauzvrat.
              Vrijednost podrške je u tome da kvalitetan javni rad može
              nastaviti postojati.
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
              Ako želite uzvratiti novčanu vrijednost u eurima, Bitcoinu ili
              putem Lightninga, javite se kako biste dobili aktualne podatke. Ne
              objavljujem trajne adrese ni podatke za plaćanje u samom sadržaju.
            </p>
          </div>

          <div className="op-support-methods__grid">
            <article>
              <Mail aria-hidden="true" />
              <h3>Uzvratite novčanu vrijednost</h3>
              <p>
                Javite se kratkom porukom. Dobit ćete aktualan način podrške,
                bez pretplate i bez obveze nastavka.
              </p>
              <a href={supportEmail}>Javite se za podatke za podršku</a>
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
    </main>
  )
}
