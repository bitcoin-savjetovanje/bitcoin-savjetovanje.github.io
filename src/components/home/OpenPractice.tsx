import {
  ArrowRight,
  ArrowUpRight,
  Bitcoin,
  BookOpen,
  CalendarDays,
  Check,
  Compass,
  FileText,
  FlaskConical,
  HeartHandshake,
  KeyRound,
  Landmark,
  Network,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  BITCOIN_STANDARD_CHECK_PATH,
  BUDGET_ZERO_PATH,
  CONVERSATION_PATH,
  DVADESET_JEDAN_URL,
  HOW_BITCOIN_WORKS_PATH,
  PAVAO_PAHLJINA_LINKEDIN_URL,
  PAVAO_PAHLJINA_PATH,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  STEMI_URL,
  SUPPORT_WORK_PATH,
} from "@/content/site"

const situations = [
  "Imate hardverski novčanik, ali nikada niste ozbiljno analizirali svoj model prijetnji.",
  "Imate sigurnosnu kopiju seed phrasea, ali niste sigurni što bi se dogodilo pri gubitku uređaja, podataka ili pristupa.",
  "Bitcoin kupujete godinama, ali još nemate jasna pravila za akumulaciju, trošenje i fiat pričuvu.",
  "Vaš sustav slijedi ono što koristi većina, a ne kompromise koje ste sami svjesno odabrali.",
  "Obitelj ne zna što napraviti s Bitcoinom ako vi to više ne možete objasniti.",
  "Znate mnogo o Bitcoinu, ali znanje još nije postalo održiv osobni sustav.",
] as const

const workAreas = [
  {
    icon: Bitcoin,
    title: "Bitcoin strategija",
    copy: "Uloga Bitcoina u vašem dugoročnom financijskom životu, pravila akumulacije, trošenja i donošenja odluka kroz cikluse.",
  },
  {
    icon: KeyRound,
    title: "Samostalno skrbništvo i sigurnost",
    copy: "Model prijetnji (threat model), površina napada (attack surface), rizici hardverskih novčanika, seed phrase i passphrase, sigurnosne kopije i oporavak.",
  },
  {
    icon: Network,
    title: "Bitcoin Core i privatnost",
    copy: "Razumijevanje i korištenje referentnog Bitcoin klijenta, vlastita provjera te privatnosni i operativni kompromisi.",
  },
  {
    icon: Landmark,
    title: "Proračun i likvidnost",
    copy: "Odnos fiat pričuve i Bitcoina, buduće obveze, stvarni višak, veći troškovi i održiv plan akumulacije.",
  },
  {
    icon: Users,
    title: "Nasljeđivanje i kontinuitet",
    copy: "Sustav koji ne ovisi samo o jednom čovjeku, njegovu pamćenju ili jednom uređaju.",
  },
  {
    icon: FileText,
    title: "Dokumentiranje sustava",
    copy: "Jasne procedure bez tajni u dokumentu: što postoji, tko je odgovoran i kako se postupa u očekivanim scenarijima.",
  },
] as const

const steps = [
  {
    title: "Rezervirate termin",
    copy: "Odaberite slobodan termin u kalendaru i u nekoliko rečenica opišite pitanje koje želite otvoriti.",
  },
  {
    title: "Krećemo od vaše stvarne situacije",
    copy: "Najprije razumijemo gdje ste sada, što želite riješiti i što je uistinu važno.",
  },
  {
    title: "Radimo koliko ima smisla",
    copy: "Nekome je dovoljan jedan razgovor. Druga situacija traži nekoliko susreta, analizu ili pomoć pri implementaciji.",
  },
  {
    title: "Vi određujete vrijednost",
    copy: "Nakon što iskusite rad, sami odlučujete želite li, koliko i kada uzvratiti vrijednost.",
  },
] as const

const guides = [
  {
    label: "SAMOSTALNO SKRBNIŠTVO",
    title: "Bitcoin Core Standard za dugoročnu štednju",
    copy: "Vlastita provjera, sigurnosni model i postupci za dugoročnu kontrolu nad Bitcoinom.",
    href: "/vodici/bitcoin-core-standard/",
  },
  {
    label: "SIGURNOST I OBITELJ",
    title: "Sigurnost ne smije ovisiti samo o vama",
    copy: "Kako razmišljati o oporavku, kontinuitetu i ljudima koji će možda jednom trebati postupati bez vas.",
    href: "/vodici/sigurnost-ne-smije-ovisiti-samo-o-vama/",
  },
  {
    label: "PRORAČUN I STRATEGIJA",
    title: "Zašto redovita kupnja nije cijeli sustav?",
    copy: "DCA može biti korisno pravilo, ali ne rješava pričuvu, dug, veće troškove ni sigurnost.",
    href: "/vodici/dca-nije-dovoljan/",
  },
] as const

const operatingPrinciples = [
  {
    icon: Scale,
    title: "Bez sukoba interesa",
    copy: "Radim bez sponzora, partnerskih (affiliate) poveznica, provizija na proizvode i prodaje strahom. Preporuka ovisi isključivo o vašem modelu prijetnji.",
  },
  {
    icon: FlaskConical,
    title: "Testirano prije podučavanja",
    copy: "Svaki postupak skrbništva, oporavka i vođenja proračuna najprije prolazi dugotrajnu stvarnu primjenu i provjeru prije nego što uđe u javne vodiče ili rad s ljudima.",
  },
  {
    icon: HeartHandshake,
    title: "Value for Value",
    copy: "Počinjemo otvorenim znanjem i kratkim uvodnim razgovorom bez obveze. Za daljnji rad ne postoji fiksna cijena unaprijed — vrijednost procjenjujete nakon iskustva.",
  },
] as const

const faqs = [
  {
    question: "Je li savjetovanje stvarno bez fiksne cijene?",
    answer:
      "Da. Ne postoji unaprijed određena cijena ni minimalni iznos. Prvo radimo na stvarnoj situaciji, a nakon toga vi procjenjujete vrijednost.",
  },
  {
    question: "Moram li nešto platiti prije razgovora?",
    answer:
      "Ne. Rezervacija termina ne traži plaćanje. Value for Value počinje tek nakon što ste mogli procijeniti je li vam rad donio vrijednost.",
  },
  {
    question: "Koliko trebam platiti nakon razgovora?",
    answer:
      "Nema minimalnog ni unaprijed definiranog iznosa. Isti razgovor može različitim ljudima imati bitno različitu vrijednost. Odluka je vaša.",
  },
  {
    question: "Što ako ne znam koliko mi je razgovor vrijedio?",
    answer:
      "Ne morate odlučiti odmah. Možete pričekati da vidite kako se savjet primijenio i uzvratiti vrijednost kasnije.",
  },
  {
    question: "Je li to besplatno savjetovanje ili donacija?",
    answer:
      "Ne. Moj rad ima vrijednost. Razlika je u tome što je ne pokušavam unaprijed odrediti umjesto vas. Ja prvi stvaram vrijednost, a vi nakon toga odlučujete kako ćete je uzvratiti.",
  },
  {
    question: "Mogu li doći samo s jednim konkretnim pitanjem?",
    answer:
      "Da. Ne morate imati cijeli projekt. Dobro definirano pitanje o sustavu, sigurnosnoj kopiji, proračunu, privatnosti ili obiteljskom kontinuitetu često je sasvim dovoljno.",
  },
  {
    question: "Kako određujemo opseg suradnje?",
    answer:
      "Nakon prvog rada zajednički procjenjujemo ima li nastavak smisla i dogovaramo sljedeći korak.",
  },
  {
    question: "Dajete li investicijske savjete ili prognoze cijene?",
    answer:
      "Ne upravljam vašim sredstvima, ne dajem signale za kupnju ili prodaju i ne predviđam buduću cijenu. Radimo na razumijevanju, rizicima, sigurnosti, likvidnosti i osobnom okviru za odluke. Za porezna, pravna i računovodstvena pitanja uključujete odgovarajuće stručnjake.",
  },
  {
    question: "Hoćete li znati koliko Bitcoina imam?",
    answer:
      "Ne morate otkriti iznose koji nisu potrebni. U mnogim situacijama možemo raditi s omjerima, rasponima i strukturom. Nikada ne tražim privatne ključeve, seed riječi, passphrase, wallet backup datoteke ni pristup vašim uređajima ili računima.",
  },
  {
    question: "Mogu li platiti u Bitcoinu ili putem Lightninga?",
    answer:
      "Da. Bitcoin i Lightning prirodan su način uzvraćanja vrijednosti, ali nisu uvjet. Važan je princip vrijednost za vrijednost, ne određena platna tehnologija.",
  },
] as const

export function OpenPractice() {
  return (
    <div className="open-practice">
      <header className="op-hero">
        <div className="op-shell op-hero__grid">
          <div className="op-hero__copy">
            <p className="op-eyebrow">INDIVIDUALNO BITCOIN SAVJETOVANJE</p>
            <h1>Bitcoin savjetovanje za stvarni život.</h1>
            <p className="op-hero__lead">
              Pomažem pojedincima, obiteljima i poduzetnicima povezati
              Bitcoin, samostalno skrbništvo, proračun i nasljeđivanje u jasan
              sustav — bez predaje ključeva i bez prodaje proizvoda.
            </p>
            <div className="op-actions">
              <Button
                asChild
                size="lg"
                className="op-button op-button--primary"
              >
                <a href={CONVERSATION_PATH} data-cta="open-practice-hero-book">
                  <CalendarDays aria-hidden="true" />
                  Rezervirajte razgovor
                </a>
              </Button>
              <a className="op-text-link" href="/vodici/">
                Krenite od vodiča <ArrowRight aria-hidden="true" />
              </a>
            </div>
            <p className="op-hero__expectation">
              Počinjemo besplatnim 15-minutnim uvodnim razgovorom bez obveze.
              Daljnji individualni rad funkcionira po{" "}
              <a href="#value-for-value">Value for Value</a> principu — bez
              unaprijed određene cijene.
            </p>
            <p className="op-safety-note">
              <ShieldCheck aria-hidden="true" /> Ključevi, seed riječi,
              passphrase i uređaji uvijek ostaju isključivo pod vašom
              kontrolom.
            </p>
          </div>
          <figure className="op-hero__visual">
            <img
              src="/images/btcpavao-homepage-hero-v2.webp"
              alt="Osoba pregledava plan uz prozirnu plavo-zlatnu računalnu strukturu na osunčanoj jadranskoj terasi."
              width="1774"
              height="887"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </figure>
        </div>
      </header>

      <section className="op-section op-recognition">
        <div className="op-shell">
          <div className="op-heading op-heading--split">
            <div>
              <p className="op-eyebrow">OD POSJEDA DO SUSTAVA</p>
              <h2>Imati Bitcoin nije isto što i imati Bitcoin strategiju.</h2>
            </div>
            <p>
              Već možete dobro razumjeti Bitcoin, a da pojedini dijelovi vašeg
              stvarnog sustava nikada nisu zajedno provjereni.
            </p>
          </div>
          <ul className="op-situation-list">
            {situations.map((situation, index) => (
              <li key={situation}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{situation}</p>
              </li>
            ))}
          </ul>
          <p className="op-bridge-copy">
            Problem obično nije manjak informacija. Problem je pretvoriti
            znanje, rizike i osobne okolnosti u sustav koji možete razumjeti,
            provesti i održavati godinama.
          </p>
        </div>
      </section>

      <section className="op-section op-work" id="podrucja-rada">
        <div className="op-shell">
          <div className="op-heading">
            <p className="op-eyebrow">ŠTO RADIMO ZAJEDNO</p>
            <h2>Jedna situacija. Više povezanih odluka.</h2>
            <p>
              Radimo na područjima koja su relevantna za vas i povezujemo ih
              tamo gdje jedna odluka mijenja drugu.
            </p>
          </div>
          <div className="op-area-grid">
            {workAreas.map(({ icon: Icon, title, copy }) => (
              <article key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="op-section op-process" id="suradnja">
        <div className="op-shell">
          <div className="op-heading op-heading--split">
            <div>
              <p className="op-eyebrow">KAKO IZGLEDA SURADNJA</p>
              <h2>Počinjemo onime što vam je danas važno.</h2>
            </div>
            <p>
              Opseg rada ne morate unaprijed znati. Određujemo ga prema stvarnoj
              složenosti i vrijednosti koju vam nastavak može donijeti.
            </p>
          </div>
          <ol className="op-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <article className="op-sample-feature">
            <div className="op-sample-feature__media">
              <img
                src="/images/sample-standard/ogledni-standard-cover.webp"
                alt="Naslovnica oglednog osobnog Bitcoin standarda"
                width="1191"
                height="1684"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="op-sample-feature__copy">
              <p className="op-eyebrow">OGLEDNI REZULTAT INDIVIDUALNOG RADA</p>
              <h3>Pogledajte kako izgleda pisani osobni Bitcoin standard</h3>
              <p>
                Devetnaest PDF stranica na izmišljenom primjeru obitelji — bez
                e-adrese i bez tajni. Pogledajte strukturu u kojoj se povezuju
                proračun, dug, pravila korištenja, skrbništvo i obiteljski
                oporavak.
              </p>
              <a
                href={SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH}
                className="op-sample-feature__link"
                data-link="open-practice-sample-standard"
              >
                Pogledajte ogledni osobni Bitcoin standard
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="op-value-section" id="value-for-value">
        <div className="op-shell op-value-section__grid">
          <div>
            <p className="op-eyebrow">VALUE FOR VALUE</p>
            <h2>Zašto nema cijene?</h2>
          </div>
          <div className="op-value-section__copy">
            <p className="op-value-section__lead">
              Jer unaprijed ne mogu znati koliko će moj rad vrijediti vama.
            </p>
            <p>
              Nekome jedan razgovor može riješiti manji operativni problem.
              Drugome ista ideja može promijeniti način na koji čuva životnu
              ušteđevinu. Fiksna cijena obje situacije pokušava svesti na isti
              broj.
            </p>
            <p>
              Value for Value okreće redoslijed. Prvo razmjenjujemo znanje,
              vrijeme i pažnju. Tek nakon toga vi procjenjujete rezultat i
              odlučujete kako ćete uzvratiti vrijednost.
            </p>
            <blockquote>
              Value for Value ne znači da moj rad nema vrijednost. Upravo
              suprotno: znači da njegovu vrijednost ne pokušavam unaprijed
              pogoditi umjesto vas.
            </blockquote>
            <ul>
              <li>
                <Check aria-hidden="true" /> možete platiti odmah ili kasnije
              </li>
              <li>
                <Check aria-hidden="true" /> možete poslati eure ili satoshije
              </li>
              <li>
                <Check aria-hidden="true" /> nema minimalnog iznosa
              </li>
              <li>
                <Check aria-hidden="true" /> možete procijeniti da razgovor nije
                donio vrijednost
              </li>
            </ul>
            <Button asChild size="lg" className="op-button op-button--light">
              <a href={CONVERSATION_PATH} data-cta="open-practice-v4v-book">
                Rezervirajte razgovor <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="op-section op-knowledge" id="otvoreno-znanje">
        <div className="op-shell">
          <div className="op-heading op-heading--split">
            <div>
              <p className="op-eyebrow">OTVORENO ZNANJE</p>
              <h2>Najbolje informacije ne čuvam iza konzultacija.</h2>
            </div>
            <p>
              Vodiče objavljujem javno. Vrijednost individualnog rada dolazi iz
              primjene, pravih pitanja, prepoznavanja slijepih točaka i pomoći
              pri odluci ili provedbi.
            </p>
          </div>
          <div className="op-guide-grid">
            {guides.map((guide) => (
              <article key={guide.href}>
                <p className="op-eyebrow">{guide.label}</p>
                <h3>
                  <a href={guide.href}>{guide.title}</a>
                </h3>
                <p>{guide.copy}</p>
                <a
                  href={guide.href}
                  className="op-circle-link"
                  aria-label={`Otvorite: ${guide.title}`}
                >
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <div className="op-interactive-grid">
            <article className="op-interactive-feature">
              <div className="op-interactive-feature__copy">
                <p className="op-eyebrow">INTERAKTIVNA EDUKACIJA</p>
                <h3>
                  <a href={HOW_BITCOIN_WORKS_PATH}>
                    Kako Bitcoin radi: od kriptografije do mreže
                  </a>
                </h3>
                <p>
                  Devet kratkih interaktivnih koraka s pravom kriptografijom, 3D
                  lancem blokova i živim podacima mreže — za početnike i one
                  koji žele osvježiti temelje.
                </p>
              </div>
              <a
                href={HOW_BITCOIN_WORKS_PATH}
                className="op-interactive-feature__link"
                data-link="home-how-bitcoin-works"
              >
                Otvorite interaktivni vodič
                <ArrowRight aria-hidden="true" />
              </a>
            </article>

            <article className="op-interactive-feature">
              <div className="op-interactive-feature__copy">
                <p className="op-eyebrow">BESPLATNA SAMOPROVJERA</p>
                <h3>
                  <a href={BITCOIN_STANDARD_CHECK_PATH}>
                    Provjera osobnog Bitcoin standarda
                  </a>
                </h3>
                <p>
                  10 pitanja · oko 3 minute · bez e-adrese · trenutačni
                  prioritet — prepoznajte nedostaje li vam razumijevanje,
                  financije, pravila ili sigurnosni plan.
                </p>
              </div>
              <a
                href={BITCOIN_STANDARD_CHECK_PATH}
                className="op-interactive-feature__link"
                data-link="home-bitcoin-standard-check"
              >
                Započnite provjeru
                <ArrowRight aria-hidden="true" />
              </a>
            </article>
          </div>
          <div className="op-knowledge__actions">
            <a href="/vodici/" className="op-text-link op-all-guides">
              Pogledajte sve vodiče <ArrowRight aria-hidden="true" />
            </a>
            <a href={BUDGET_ZERO_PATH} className="op-text-link op-all-guides">
              Proračun nulte razine <ArrowRight aria-hidden="true" />
            </a>
            <a href={SUPPORT_WORK_PATH} className="op-text-link op-all-guides">
              Podržite otvoreni rad <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="op-section op-fit">
        <div className="op-shell op-fit__grid">
          <div>
            <p className="op-eyebrow">ZA KOGA JE OVO</p>
            <h2>Za osobu koja želi razumjeti što radi.</h2>
            <ul className="op-check-list">
              {[
                "već ima Bitcoin i razmišlja dugoročno",
                "želi smanjiti nepotrebne rizike",
                "želi neovisno mišljenje i razumijevanje kompromisa",
                "želi urediti svoj osobni ili obiteljski Bitcoin sustav",
                "cijeni osobnu odgovornost više od gotovih recepata",
              ].map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside>
            <Compass aria-hidden="true" />
            <h3>Jasan fokus rada.</h3>
            <p>
              Radim isključivo na Bitcoinu, samostalnom skrbništvu, osobnom
              novčanom toku i dugoročnom planu. Ovakav način rada najviše koristi
              ljudima koji žele razumjeti kompromise i sami zadržati punu
              odgovornost za svoje odluke.
            </p>
          </aside>
        </div>
      </section>

      <section className="op-section op-about" id="o-meni">
        <div className="op-shell op-about__grid">
          <figure>
            <picture>
              <source
                type="image/webp"
                srcSet="/pavao-pahljina-480.webp 480w, /pavao-pahljina.webp 800w"
                sizes="(max-width: 900px) min(28rem, calc(100vw - 2rem)), 34vw"
              />
              <img
                src="/pavao-pahljina.jpg"
                alt="Pavao Pahljina"
                width="800"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <figcaption>Pavao Pahljina · Bitcoin savjetnik</figcaption>
          </figure>
          <div>
            <p className="op-eyebrow">O MENI</p>
            <h2>
              Više od 10.000 sati pretvaranja Bitcoin teorije u svakodnevnu
              praksu.
            </h2>
            <p>
              Bitcoin sam prvi put kupio 2014. godine, a od 2020. živim i radim
              na punom Bitcoin standardu. Godine operativnog rada u Bitcoin
              industriji, edukaciji i vođenju projekata pokazale su mi isto:
              pravi problem rijetko je manjak informacija — pravi je izazov
              povezati novac, sigurnost i obiteljske okolnosti u sustav koji
              funkcionira godinama.
            </p>
            <p>
              Gotovo sve što znam dijelim otvoreno kroz vodiče, knjigu u
              nastajanju i zajednicu DvadesetJedan. Individualni rad počinje
              ondje gdje opći tekst više nije dovoljan za vašu konkretnu
              situaciju.
            </p>
            <div className="op-principles__grid">
              {operatingPrinciples.map(({ icon: Icon, title, copy }) => (
                <article key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
            <div className="op-about__links">
              <a href={PAVAO_PAHLJINA_PATH}>
                Više o meni <ArrowRight aria-hidden="true" />
              </a>
              <a href={DVADESET_JEDAN_URL} target="_blank" rel="noreferrer">
                DvadesetJedan <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={STEMI_URL} target="_blank" rel="noreferrer">
                STEMI <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                href={PAVAO_PAHLJINA_LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <ul className="op-about__facts" aria-label="Javne reference rada">
              <li>Bitcoin od 2014.</li>
              <li>DvadesetJedan i otvorena zajednica od 2022.</li>
              <li>Suosnivač i bivši direktor STEMI-ja.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="op-section op-faq">
        <div className="op-shell op-faq__grid">
          <div className="op-heading">
            <p className="op-eyebrow">ČESTA PITANJA</p>
            <h2>Česta pitanja o suradnji i Value for Value modelu.</h2>
            <p>
              Ovakav način rada nije uobičajen, pa sva pravila ostavljam
              otvorenima i jasnima od prvog trenutka.
            </p>
          </div>
          <div className="op-faq__list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="op-final">
        <div className="op-shell op-final__panel">
          <BookOpen aria-hidden="true" />
          <p className="op-eyebrow">KRENIMO OD STVARNE SITUACIJE</p>
          <h2>
            Imate Bitcoin. Imate pitanje. Ili želite provjeriti ima li vaš
            sadašnji sustav smisla.
          </h2>
          <p>Rezervirajte termin i krenimo od toga.</p>
          <Button asChild size="lg" className="op-button op-button--primary">
            <a href={CONVERSATION_PATH} data-cta="open-practice-final-book">
              <CalendarDays aria-hidden="true" /> Rezervirajte razgovor
            </a>
          </Button>
          <small>Vrijednost procjenjujete nakon rada. Value for Value.</small>
        </div>
      </section>
    </div>
  )
}
