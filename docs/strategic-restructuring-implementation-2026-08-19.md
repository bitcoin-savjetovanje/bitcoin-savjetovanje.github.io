# Bitcoin Savjetovanje — završno izvješće strateškog restrukturiranja

Datum: 19. kolovoza 2026.

## Ishod

Stranica sada ima jednu jasnu arhitekturu ponude: početna stranica predstavlja individualno Bitcoin savjetovanje, glavni sljedeći korak je razgovor, a sekundarni put je podrška otvorenom radu. Procjena ostaje samostalan javni alat, ali više nije obvezan korak prodajnog toka.

## Rute i SEO

| Prijašnja ruta | Novi status | Odredište |
| --- | --- | --- |
| `/bitcoin-savjetovanje/` | trajni redirect | `/` |
| `/bitcoin-konzultacija/` | trajni redirect | `/razgovor/` |
| `/osobni-bitcoin-standard/` | trajni redirect | `/` |
| `/podrzite-rad/` | nova kanonska stranica | Value for Value podrška |

Umirovljene rute uklonjene su iz navigacije, interne pretrage, prerendera i sitemapa. Ostaju samo eksplicitna redirect pravila i fallback mapa za stare vanjske poveznice.

## Copy i ponuda

- Uklonjen je unaprijed definiran program od četiri do šest tjedana, paketi i stari cjenovni model.
- Individualni rad sada se opisuje prema stvarnoj situaciji, mogućem rezultatu i opsegu koji se utvrđuje razgovorom.
- Glavni CTA usklađen je na **Rezervirajte razgovor**; sekundarni CTA na **Podržite rad**.
- Stranica razgovora jasno kaže da nema plaćanja unaprijed, obveznog nastavka ni minimalnog iznosa.
- Primjer osobnog Bitcoin standarda sada je ogledni rezultat individualnog rada, a ne prezentacija paketa.
- Copy je usklađen s formalnim obraćanjem „vi”; engleski izrazi zadržani su samo kada su tehnički standard ili prepoznatljiv naziv.
- Povjerenje se gradi provjerljivim javnim radom: Bitcoin od 2014., DvadesetJedan od 2022. i iskustvo suosnivača i bivšeg direktora STEMI-ja.

## Vodiči i urednička odgovornost

- Svaki standardni vodič završava s dva puta: individualni razgovor i podrška otvorenom radu.
- BIP-110 više nije iznimka i dobiva isti završni blok.
- Vremenski osjetljivi vodiči imaju tipizirano polje `editorialReview`.
- Dok stvarna provjera nije obavljena prikazuje se **Zadnja urednička provjera: potrebna**; datum se ne izmišlja iz datuma objave ili izmjene.
- Široke tablice na mobitelu imaju uputu, zasebno vodoravno pomicanje, vidljiv rub sadržaja i tipkovnički fokus.
- Pet prelomljenih H2 naslova zadržava vizualni prijelom, ali sada ima pravilan razmak u tekstu za čitače zaslona i kopiranje.

## Vizualni sustav

- Početni hero ostaje glavni vizualni standard: jasna poruka, relevantan prizor i dva prioritizirana sljedeća koraka.
- `Bitcoin kao novac` dobio je sažeti desni model toka: prihod → Bitcoin saldo → proračun → operativni euri → stvarni život.
- Hero za poduzetnike je vertikalno zbijen bez mijenjanja njegova postojećeg uredničkog identiteta.
- Nova stranica podrške koristi uredničke kartice i metaforu javnog materijala, umjesto generičke Bitcoin ilustracije.
- Dugi naslovi vodiča imaju zasebnu mobilnu tipografsku mjeru.

## Automatizirane provjere

`verify-dist` sada strukturno provjerava:

- postojanje svih prerenderiranih ruta;
- ispravan canonical i točno jedan H1;
- strukturirane podatke;
- sitemap i odsutnost umirovljenih ruta;
- trajne redirecte;
- odsutnost starih prodajnih izraza i internih poveznica na umirovljene rute;
- glavne CTA-ove i oba završna puta vodiča;
- pristupačan tekst pet prelomljenih H2 naslova;
- obvezne javne dokumente i artefakte.

`verify-live` više nije vezan uz velike blokove točnog copyja. Provjerava HTTP status, canonical, H1, sitemap, ključne CTA-ove, umirovljene izraze i rute, očite tajne te trajne redirecte na stvarnom Cloudflare okruženju. Lokalno se može pokrenuti s `--skip-redirects`.

## Responsive QA

Ručno su pregledani viewportovi 1440 × 1000 i 390 × 844 za početnu, razgovor, podršku, primjer standarda, Bitcoin kao novac, poduzetnike, vodiče, kratki vodič, BIP-110, vodič sa širokim tablicama te osobne i obiteljske stranice.

Potvrđeno je:

- nema horizontalnog prelijevanja dokumenta;
- H1 ostaje unutar sadržajnog okvira;
- relevantni hero predlošci rade na obje širine;
- široke tablice stvarno se pomiču unutar svojeg okvira;
- BIP-110 i drugi vodiči završavaju razgovorom i podrškom;
- nema pogrešaka ni upozorenja u konzoli na provjerenom predlošku.

## Otvorena odluka

Javni sadržaj trenutačno se može čitati i dijeliti poveznicom, ali nije objavljena formalna licenca za preradu ili ponovno objavljivanje. Prije dodavanja Creative Commons oznake treba odabrati željeni opseg prava, primjerice CC BY 4.0 ili restriktivniju varijantu. Do tada stranica namjerno ne obećava prava koja nisu izričito odobrena.

## Deploy

Promjene su izgrađene i provjerene lokalno. Nisu objavljene na Cloudflare Pages jer u ovom zadatku nije zatražen live deploy. Nakon deploya treba pokrenuti `npm run verify:live` kako bi se potvrdili Cloudflare redirecti i produkcijski sitemap.
