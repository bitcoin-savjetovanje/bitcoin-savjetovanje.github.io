import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileText,
  LockKeyhole,
  MessageSquareQuote,
} from "lucide-react"
import { useId, useRef, useState, type KeyboardEvent } from "react"

import { CONVERSATION_PATH } from "@/content/site"

type ProfileId = "pojedinac" | "obitelj-kredit" | "vlasnik-doo"

type RuleId =
  | "primarni-novac"
  | "operativni-euri"
  | "dug"
  | "davanje"
  | "skrbnistvo-kontinuitet"
  | "pravilo-revizije"

interface StandardRule {
  readonly id: RuleId
  readonly label: string
  readonly owner: string
  readonly reviewDate: string
  readonly ruleText: string
  readonly annotationQuestion: string
  readonly annotationAnswer: string
  readonly annotationTakeaway: string
}

interface StandardProfile {
  readonly id: ProfileId
  readonly label: string
  readonly subtitle: string
  readonly versionLabel: string
  readonly horizon: string
  readonly primaryGoal: string
  readonly rules: readonly StandardRule[]
}

const standardProfiles: readonly StandardProfile[] = [
  {
    id: "pojedinac",
    label: "Pojedinac",
    subtitle:
      "Samostalna bilanca bez kredita: fokus na stabilnoj operativnoj pričuvi, redovitoj štednji u Bitcoinu i jasnom prvom koraku za osobu od povjerenja.",
    versionLabel: "Standard v1.0 · Profil: Pojedinac",
    horizon: "Revizija svaka 3 mjeseca",
    primaryGoal: "Sav višak iznad 3 mjeseca pričuve prelazi u primarni saldo.",
    rules: [
      {
        id: "primarni-novac",
        label: "Primarni novac",
        owner: "Nositelj standarda",
        reviewDate: "Revizija: 01.10.2026.",
        ruleText:
          "Bitcoin je glavni dugoročni saldo. Svaki mjesečni višak nakon pokrića proračuna nulte razine i održavanja pričuve pretvara se u Bitcoin 5. dana u mjesecu, neovisno o trenutačnoj cijeni.",
        annotationQuestion:
          "Zašto je uloga Bitcoina odvojena od kratkoročne cijene i potrošnje?",
        annotationAnswer:
          "Kada je pravilo vezano uz datum i stvarni višak iz proračuna, prestajete nagađati je li danas „dobar” ili „loš” trenutak. Promjena cijene više ne mijenja vašu strategiju.",
        annotationTakeaway:
          "Pravilo definira kad novac mijenja oblik, a ne prognoza tržišta.",
      },
      {
        id: "operativni-euri",
        label: "Operativna pričuva u eurima",
        owner: "Nositelj standarda",
        reviewDate: "Revizija: 01.10.2026.",
        ruleText:
          "Na operativnom računu trajno stoji pričuva u visini 3 mjeseca osnovnih životnih troškova. Ispod tog praga ne kupuje se novi Bitcoin; iznad tog praga višak ne ostaje u eurima.",
        annotationQuestion:
          "Zašto je pravilo o operativnim eurima zapisano u mjesecima, a ne u emociji?",
        annotationAnswer:
          "Osjećaj „imam dovoljno” ili „treba mi više sigurnosti” mijenja se sa svakom vijesti i cijenom Bitcoina. Mjerilo u mjesecima osnovnih troškova daje objektivan prag kad je pričuva puna, a kad je treba nadopuniti.",
        annotationTakeaway:
          "Broj mjeseci sprječava prisilnu prodaju Bitcoina pri naglom trošku.",
      },
      {
        id: "dug",
        label: "Dug",
        owner: "Nositelj standarda",
        reviewDate: "Revizija: 01.10.2026.",
        ruleText:
          "Bilanca je bez potrošačkih i kartičnih dugova. Ne uzima se kredit ni pozajmica za kupnju Bitcoina; svaki iznenadni trošak pokriva se najprije iz operativne pričuve.",
        annotationQuestion:
          "Zašto pravilo o dugu definira redoslijed prije nove kupnje Bitcoina?",
        annotationAnswer:
          "Zaduživanje za kupnju Bitcoina uvodi rok i prisilu u sustav koji traži dugi vremenski horizont. Bez duga pad cijene od 50 % ostaje samo brojka na ekranu, a ne prijetnja likvidnosti.",
        annotationTakeaway:
          "Nula duga čuva mir i uklanja pritisak prisilne prodaje.",
      },
      {
        id: "davanje",
        label: "Davanje",
        owner: "Nositelj standarda",
        reviewDate: "Revizija: 01.10.2026.",
        ruleText:
          "Najmanje 10 % neto mjesečnog prihoda unaprijed se namjenjuje za davanje (pomoć, podrška radu ili zajednici) na početku mjeseca, prije slobodne potrošnje.",
        annotationQuestion:
          "Zašto je davanje upisano kao fiksno pravilo, a ne kao ostatak na kraju mjeseca?",
        annotationAnswer:
          "Ono što čeka kraj mjeseca gotovo uvijek pojedu neplanirane sitnice. Kada davanje ima svoje mjesto na vrhu proračuna, novac ostaje sredstvo služenja, a ne izvor tjeskobe.",
        annotationTakeaway:
          "Davanje je dio strukture sustava, a ne povremena reakcija.",
      },
      {
        id: "skrbnistvo-kontinuitet",
        label: "Skrbništvo i kontinuitet",
        owner: "Nositelj + osoba od povjerenja",
        reviewDate: "Test oporavka: 15.11.2026.",
        ruleText:
          "Dugoročni saldo čuva se u samostalnom skrbništvu izvan mjenjačnice. Osoba od povjerenja ima pisanu kartu bez tajni s uputom koga kontaktirati i gdje se nalazi opis prvog koraka.",
        annotationQuestion:
          "Zašto ovdje namjerno ne piše lokacija ključa ni lozinke?",
        annotationAnswer:
          "Stranica 15 je operativni sažetak koji smijete otvoriti na računalu, ispisati ili poslati savjetniku. Kada bi sadržavala lokacije sigurnosnih kopija, passphraseove ili PIN-ove, sama bi postala sigurnosni rizik.",
        annotationTakeaway:
          "Standard opisuje odgovornost i prvi korak, nikada same tajne.",
      },
      {
        id: "pravilo-revizije",
        label: "Pravilo revizije",
        owner: "Nositelj standarda",
        reviewDate: "Sljedeća revizija: 01.01.2027.",
        ruleText:
          "Standard se provjerava prvog vikenda u novom kvartalu i odmah pri svakoj većoj promjeni prihoda, posla ili životnih okolnosti.",
        annotationQuestion: "Zašto svako pravilo ima datum revizije?",
        annotationAnswer:
          "Pravilo bez datuma provjere tiho zastari ili ga život prestigne. Unaprijed zakazana revizija daje mir: ne morate mijenjati plan svaki tjedan jer znate točno kada ga preispitujete.",
        annotationTakeaway:
          "Datum revizije čini standard živim dokumentom bez svakodnevnog preispitivanja.",
      },
    ],
  },
  {
    id: "obitelj-kredit",
    label: "Obitelj s kreditom",
    subtitle:
      "Zajednički proračun s jednim stambenim kreditom: jasna granica između obiteljske sigurnosti, ubrzane otplate i dugoročnog Bitcoin salda.",
    versionLabel: "Standard v1.0 · Profil: Obitelj s kreditom",
    horizon: "Zajednička revizija svakih 6 mjeseci",
    primaryGoal: "Zaštititi obiteljsku likvidnost i paralelno graditi izlaz iz duga.",
    rules: [
      {
        id: "primarni-novac",
        label: "Primarni novac",
        owner: "Oba partnera",
        reviewDate: "Revizija: 01.11.2026.",
        ruleText:
          "Bitcoin je obiteljska dugoročna štednja za razdoblje dulje od 5 godina. Oba partnera odobravaju mjesečni udio koji prelazi u Bitcoin tek nakon pokrića rata kredita i dječjih obveza.",
        annotationQuestion:
          "Zašto je uloga Bitcoina odvojena od kratkoročne cijene i potrošnje?",
        annotationAnswer:
          "U obitelji s kreditom svaka nejasnoća oko toga „ide li ovaj novac u kredit ili u Bitcoin” stvara tihu napetost. Jasna uloga uklanja stalne pregovore pri svakom padu ili rastu cijene.",
        annotationTakeaway:
          "Zajedničko pisano pravilo zamjenjuje rasprave o tržištu.",
      },
      {
        id: "operativni-euri",
        label: "Operativna pričuva u eurima",
        owner: "Oba partnera",
        reviewDate: "Revizija: 01.11.2026.",
        ruleText:
          "Obiteljska pričuva iznosi 6 mjeseci punih mjesečnih obveza (uključujući ratu kredita i troškove djece). Dok pričuva nije na 100 %, sva slobodna sredstva najprije pune pričuvu.",
        annotationQuestion:
          "Zašto je pravilo o operativnim eurima zapisano u mjesecima, a ne u emociji?",
        annotationAnswer:
          "Uz fiksnu ratu kredita i obveze prema djeci, šest mjeseci pričuve daje obitelji stvarno vrijeme za prilagodbu pri gubitku prihoda, bez posezanja za Bitcoinom u nepovoljnom trenutku.",
        annotationTakeaway:
          "Mjeseci pokrića mjere otpornost kućanstva bez nagađanja.",
      },
      {
        id: "dug",
        label: "Dug",
        owner: "Oba partnera",
        reviewDate: "Revizija: 01.11.2026.",
        ruleText:
          "Svi potrošački i auto krediti zatvaraju se prije širenja Bitcoin štednje. Stambeni kredit ima definiran omjer: 60 % mjesečnog viška ubrzano smanjuje glavnicu, 40 % ide u dugoročni Bitcoin saldo.",
        annotationQuestion:
          "Zašto pravilo o dugu definira redoslijed prije nove kupnje Bitcoina?",
        annotationAnswer:
          "Umjesto dileme „sve u kredit ili sve u Bitcoin”, jasan omjer poštuje obveze i smanjuje budući teret kamata, dok istovremeno gradi imovinu izvan duga.",
        annotationTakeaway:
          "Redoslijed razduživanja sprječava da dug upravlja vašim Bitcoin odlukama.",
      },
      {
        id: "davanje",
        label: "Davanje",
        owner: "Oba partnera",
        reviewDate: "Revizija: 01.11.2026.",
        ruleText:
          "Obitelj izdvaja 10 % redovitog prihoda za pomoć bližnjima i zajednici; veća jednokratna davanja oba partnera usklađuju unutar mjesečnog pregleda proračuna.",
        annotationQuestion:
          "Zašto je davanje upisano kao fiksno pravilo, a ne kao ostatak na kraju mjeseca?",
        annotationAnswer:
          "U obiteljskom proračunu s kreditom uvijek postoji razlog za odgodu. Unaprijed zapisano pravilo uči cijelu obitelj da davanje ne ovisi o tome hoće li ostati viška.",
        annotationTakeaway:
          "Zajedničko pravilo davanja donosi mir i usklađenost u kućanstvu.",
      },
      {
        id: "skrbnistvo-kontinuitet",
        label: "Skrbništvo i kontinuitet",
        owner: "Oba partnera + pouzdana osoba",
        reviewDate: "Zajednička vježba: 01.12.2026.",
        ruleText:
          "Oba partnera znaju koji je model skrbništva odabran i gdje je pohranjen protokol prvog koraka bez tajni. Jednom godišnje prolaze kratku simulaciju tko koga kontaktira ako jedan partner nije dostupan.",
        annotationQuestion:
          "Zašto ovdje namjerno ne piše lokacija ključa ni lozinke?",
        annotationAnswer:
          "Obiteljski standard mora biti razumljiv i pregledan bez pretvaranja u mapu s blagom. Tajni podaci žive u odvojenom sigurnosnom sloju, dok ovaj dokument osigurava da partner zna početak postupka.",
        annotationTakeaway:
          "Kontinuitet znači jasan prvi korak za partnera, bez otkrivanja tajni na papiru.",
      },
      {
        id: "pravilo-revizije",
        label: "Pravilo revizije",
        owner: "Oba partnera",
        reviewDate: "Sljedeća revizija: 01.01.2027.",
        ruleText:
          "Kratki zajednički pregled provodi se svakih 6 mjeseci uz kalendar, te izvanredno pri promjeni kamatne stope, prihoda ili rođenju djeteta.",
        annotationQuestion: "Zašto svako pravilo ima datum revizije?",
        annotationAnswer:
          "Obiteljske okolnosti mijenjaju se brže od planova u bilježnici. Zakazan zajednički datum skida teret ad-hoc rasprava i drži oba partnera na istoj stranici.",
        annotationTakeaway:
          "Redoviti termin čuva zajedništvo i ažurnost obiteljskih pravila.",
      },
    ],
  },
  {
    id: "vlasnik-doo",
    label: "Vlasnik d.o.o.-a",
    subtitle:
      "Strogo razdvojena poslovna i osobna bilanca: likvidnost tvrtke za PDV i obveze odvojena je od osobnog Bitcoin standarda vlasnika.",
    versionLabel: "Standard v1.0 · Profil: Vlasnik d.o.o.-a",
    horizon: "Kvartalna usklađenja s računovodstvom",
    primaryGoal: "Nikad ne miješati poslovni novac za poreze s dugoročnom Bitcoin štednjom.",
    rules: [
      {
        id: "primarni-novac",
        label: "Primarni novac",
        owner: "Vlasnik / direktor",
        reviewDate: "Revizija: 15.10.2026.",
        ruleText:
          "Poslovna dobit koja ostaje nakon poreza i isplaćuje se vlasniku prelazi u osobni Bitcoin standard. Poslovni Bitcoin na bilanci tvrtke prati zasebnu odluku uprave i evidenciju.",
        annotationQuestion:
          "Zašto je uloga Bitcoina odvojena od kratkoročne cijene i potrošnje?",
        annotationAnswer:
          "Poduzetnik često vidi novac na žiro-računu tvrtke kao „svoj višak”. Odvajanjem poslovnog tijeka od osobnog Bitcoin salda uklanja se rizik da pad cijene ugrozi plaće ili poreze.",
        annotationTakeaway:
          "Privatni i poslovni novac imaju odvojena pravila i nadležnosti.",
      },
      {
        id: "operativni-euri",
        label: "Operativna pričuva u eurima",
        owner: "Direktor + financije",
        reviewDate: "Revizija: 15.10.2026.",
        ruleText:
          "Tvrtka trajno drži operativne eure za 4 mjeseca fiksnih troškova, plaća i obračunatih obveza PDV-a i poreza na dobit. Osobno kućanstvo zasebno drži 4 mjeseca životnih troškova.",
        annotationQuestion:
          "Zašto je pravilo o operativnim eurima zapisano u mjesecima, a ne u emociji?",
        annotationAnswer:
          "Na poslovnom računu veliki iznosi brzo stvaraju lažni osjećaj viška prije kvartalnih poreznih obveza. Granica u mjesecima troškova i poreza štiti tvrtku od nelikvidnosti.",
        annotationTakeaway:
          "Poslovni novac za poreze i plaće nikada nije slobodan višak.",
      },
      {
        id: "dug",
        label: "Dug",
        owner: "Vlasnik / direktor",
        reviewDate: "Revizija: 15.10.2026.",
        ruleText:
          "Tvrtka ne koristi kratkoročne limite ni kredite za držanje Bitcoina. Osobni jamstveni rizici vlasnika popisani su uz obveze tvrtke prije svake dugoročne alokacije.",
        annotationQuestion:
          "Zašto pravilo o dugu definira redoslijed prije nove kupnje Bitcoina?",
        annotationAnswer:
          "Kada vlasnik osobno jamči za poslovni kredit, privatna i poslovna bilanca zapravo su spojene. Popis tih jamstava sprječava da volatilnost pogodi poslovanje.",
        annotationTakeaway:
          "Jasna granica duga štiti i poslovanje i obiteljsku sigurnost.",
      },
      {
        id: "davanje",
        label: "Davanje",
        owner: "Vlasnik osobno",
        reviewDate: "Revizija: 15.10.2026.",
        ruleText:
          "Osobno davanje od 10–15 % isplaćenog neto dohotka i dobiti planira se privatno, odvojeno od poslovnih sponzorstava i donacija koje imaju vlastita porezna pravila.",
        annotationQuestion:
          "Zašto je davanje upisano kao fiksno pravilo, a ne kao ostatak na kraju mjeseca?",
        annotationAnswer:
          "Kod poduzetnika s neujednačenim priljevima najlakše je odgoditi davanje za „kraj poslovne godine”. Odvajanje pri svakoj isplati čini praksu dosljednom i jasnom.",
        annotationTakeaway:
          "Privatna zahvalnost ostaje odvojena od poslovnog marketinga.",
      },
      {
        id: "skrbnistvo-kontinuitet",
        label: "Skrbništvo i kontinuitet",
        owner: "Vlasnik + ovlaštena osoba / obitelj",
        reviewDate: "Kontrola ovlasti: 30.11.2026.",
        ruleText:
          "Privatno skrbništvo i poslovne ovlasti nikad ne dijele isti ključ ni isti plan oporavka. Obitelj zna prvi korak za privatni dio, a poslovni zamjenik zna kome se javlja za operativni račun.",
        annotationQuestion:
          "Zašto ovdje namjerno ne piše lokacija ključa ni lozinke?",
        annotationAnswer:
          "Stranica 15 određuje tko ima ovlast za što i gdje se nalazi dokumentacija bez tajni. Time se sprječava da računovođa, poslovni partner ili obitelj slučajno dođu do tuđih tajni ili ostanu bez uputa.",
        annotationTakeaway:
          "Razdvojene ovlasti bez tajni u dokumentu štite i tvrtku i obitelj.",
      },
      {
        id: "pravilo-revizije",
        label: "Pravilo revizije",
        owner: "Vlasnik + računovođa (poslovni sloj)",
        reviewDate: "Sljedeća revizija: 15.01.2027.",
        ruleText:
          "Kvartalni pregled nakon obračuna poreza provjerava omjer poslovne pričuve i osobnih isplata; pravna i porezna pitanja potvrđuju se s vanjskim stručnjacima.",
        annotationQuestion: "Zašto svako pravilo ima datum revizije?",
        annotationAnswer:
          "Poslovni prihodi i porezne obveze mijenjaju se po kvartalima. Vezanje revizije uz porezni kalendar osigurava da pisani standard prati stvarnu bilancu tvrtke.",
        annotationTakeaway:
          "Kvartalni ritam usklađuje osobni standard s poslovnim ciklusom.",
      },
    ],
  },
] as const

export function InteractiveStandardAnatomy() {
  const [selectedProfileId, setSelectedProfileId] =
    useState<ProfileId>("pojedinac")
  const [selectedRuleId, setSelectedRuleId] =
    useState<RuleId>("operativni-euri")
  const headingId = useId()
  const tabRefs = useRef<Partial<Record<ProfileId, HTMLButtonElement | null>>>(
    {}
  )

  const activeProfile =
    standardProfiles.find((profile) => profile.id === selectedProfileId) ??
    standardProfiles[0]
  const activeRule =
    activeProfile.rules.find((rule) => rule.id === selectedRuleId) ??
    activeProfile.rules[0]

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) {
    let nextIndex: number | null = null

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % standardProfiles.length
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + standardProfiles.length) % standardProfiles.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = standardProfiles.length - 1
    }

    if (nextIndex === null) {
      return
    }

    event.preventDefault()
    const nextProfile = standardProfiles[nextIndex]
    setSelectedProfileId(nextProfile.id)
    tabRefs.current[nextProfile.id]?.focus()
  }

  return (
    <section
      className="sample-proof-section sample-proof-anatomy"
      aria-labelledby={headingId}
    >
      <div className="sample-proof-section-heading">
        <p className="sample-proof-eyebrow">
          Interaktivna anatomija Stranice 15
        </p>
        <h2 id={headingId}>
          Interaktivna anatomija Stranice 15 — Osobni Bitcoin standard v1.0
        </h2>
        <p>
          Odaberite profil kako biste vidjeli kako ista struktura na jednoj
          operativnoj stranici oblikuje konkretna pisana pravila. Kliknite bilo
          koju uredničku anotaciju za objašnjenje zašto je pravilo zapisano
          upravo tako.
        </p>
      </div>

      <div
        className="sample-proof-anatomy__tabs"
        role="tablist"
        aria-label="Odabir profila za anatomiju standarda"
      >
        {standardProfiles.map((profile, index) => {
          const isSelected = profile.id === activeProfile.id

          return (
            <button
              key={profile.id}
              ref={(element) => {
                tabRefs.current[profile.id] = element
              }}
              id={`anatomy-tab-${profile.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className="sample-proof-anatomy__tab"
              onClick={() => setSelectedProfileId(profile.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {profile.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`anatomy-tab-${activeProfile.id}`}
        className="sample-proof-anatomy__panel"
      >
        <div className="sample-proof-anatomy__grid">
          <div className="sample-proof-anatomy__sheet">
            <header className="sample-proof-anatomy__sheet-header">
              <div>
                <p className="sample-proof-anatomy__sheet-kicker">
                  <FileText aria-hidden="true" />
                  <span>{activeProfile.versionLabel}</span>
                </p>
                <h3>Operativni sažetak pravila na 1 stranici</h3>
                <p className="sample-proof-anatomy__sheet-subtitle">
                  {activeProfile.subtitle}
                </p>
              </div>
              <div className="sample-proof-anatomy__sheet-meta">
                <span>
                  <CalendarClock aria-hidden="true" />
                  {activeProfile.horizon}
                </span>
                <strong>{activeProfile.primaryGoal}</strong>
              </div>
            </header>

            <ol className="sample-proof-anatomy__rules">
              {activeProfile.rules.map((rule, index) => {
                const isActive = rule.id === activeRule.id

                return (
                  <li
                    key={rule.id}
                    className="sample-proof-anatomy__rule"
                    data-active={isActive ? "true" : undefined}
                  >
                    <div className="sample-proof-anatomy__rule-head">
                      <span className="sample-proof-anatomy__rule-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h4>{rule.label}</h4>
                      <div className="sample-proof-anatomy__rule-badges">
                        <span>{rule.owner}</span>
                        <span>{rule.reviewDate}</span>
                      </div>
                    </div>

                    <p className="sample-proof-anatomy__rule-body">
                      {rule.ruleText}
                    </p>

                    <button
                      type="button"
                      className="sample-proof-anatomy__annotation-trigger"
                      aria-pressed={isActive}
                      onClick={() => setSelectedRuleId(rule.id)}
                    >
                      <MessageSquareQuote aria-hidden="true" />
                      <span>{rule.annotationQuestion}</span>
                    </button>
                  </li>
                )
              })}
            </ol>

            <footer className="sample-proof-anatomy__sheet-footer">
              <LockKeyhole aria-hidden="true" />
              <span>
                Sigurnosna granica: ova stranica namjerno ne sadrži privatne
                ključeve, početne riječi, wallet backup datoteke, passphraseove
                ni lokacije sigurnosnih kopija.
              </span>
            </footer>
          </div>

          <aside
            className="sample-proof-anatomy__inspector"
            aria-live="polite"
            aria-label="Urednička anotacija pravila"
          >
            <p className="sample-proof-eyebrow">Urednička anotacija</p>
            <h3>{activeRule.annotationQuestion}</h3>
            <p className="sample-proof-anatomy__inspector-rule">
              Odabrano pravilo: <strong>{activeRule.label}</strong> (
              {activeProfile.label})
            </p>
            <p className="sample-proof-anatomy__inspector-copy">
              {activeRule.annotationAnswer}
            </p>
            <div className="sample-proof-anatomy__takeaway">
              <CheckCircle2 aria-hidden="true" />
              <p>{activeRule.annotationTakeaway}</p>
            </div>

            <div className="sample-proof-anatomy__inspector-nav">
              <p>Istražite i ostale anotacije:</p>
              <div className="sample-proof-anatomy__inspector-pills">
                {activeProfile.rules.map((rule) => (
                  <button
                    key={rule.id}
                    type="button"
                    aria-pressed={rule.id === activeRule.id}
                    onClick={() => setSelectedRuleId(rule.id)}
                  >
                    {rule.label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={CONVERSATION_PATH}
              className="sample-proof-text-link sample-proof-anatomy__cta"
            >
              Razgovarajmo o vašoj verziji Stranice 15
              <ArrowRight aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
