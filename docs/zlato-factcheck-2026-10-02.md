# Provjera članka nakon prepisivanja — 02.10.2026.

Opseg: tekst u index.html, od članka do njegova kraja. Provjera odvojena od pisanja. Osobna predviđanja nisu predstavljena kao empirijski nalazi. Ranije provjerene povijesne vrijednosti zadržane su.

| Tvrdnja | Provjera / izvor | Ocjena |
| --- | --- | --- |
| Zlato snažno raste i prelazi rekord 2020. | WGC, Investment Update – Gold hits record high: sprint or marathon?, 30.07.2020.; izvor [1] u članku | Potvrđeno |
| Zamrzavanje rezervi 2022.; oko 260 mlrd. EUR u objavi 2024. | Vijeće EU-a, 12.02.2024.; izvor [2] | Potvrđeno; datum iznosa izričito naveden |
| Sankcije povezane s većim udjelom zlata u rezervama | Arslanalp, Eichengreen, Simpson-Bell, IMF WP 2023/014; izvor [3], sažetak | Potvrđena povezanost; autorsko tumačenje odvojeno |
| Realizacija dobiti dugoročnih vlasnika 2025. | Glassnode, Market Recovery, 10.06.2025.; izvor [4] | Potvrđeno; motivi ciklusa i okrugle cijene ostaju autorovo tumačenje |
| AI preuzima interes koji bi išao Bitcoinu | Autorova izričita hipoteza | Nije izmjeren uzročni prijenos kapitala |
| Pandemijska ekspanzija doprinosi rastu 2025. | Autorovo čitanje događaja | Nije izoliran uzročni učinak |
| Povijesni rekordi i trajanje čekanja | Izvori u bilješci tablice; BTC ponovni izračun iz pune dnevne Coin Metrics serije u prethodnom prolazu: 1177, 1080, 847 dana | Zadržani podaci; približna usporedba različitih konvencija kotiranja |
| Industrijsko zlato se reciklira, ekonomika ovisi o cijeni i koncentraciji | WGC/BCG, Gold recycling, 05.03.2015.; izvor [5], otvoren nakon dovršetka nacrta | Potvrđeno; nije zadržana neutemeljena tvrdnja da je recikliranje uvijek jednako skupo kao rudarenje ili da se zlato iz elektronike nikad ne vraća |
| Manja dostupna monetarna zaliha uz isti/veći dotok daje niži omjer | Definicijski zaključak iz autorovih pretpostavki | Izričito nazvan efektivnim monetarnim omjerom, odvojen od ukupnog nadzemnog stock-to-flowa |
| Generacijske sklonosti, nasljeđivanje, buduća industrijska potražnja i potpuna demonetizacija | Autorov scenarij | Nisu predstavljeni kao rezultat istraživanja generacijskih preferencija |
| Srebro i bakar kao analogija | Povijesna monetarna i nemonetarna uporaba | Ne tvrdi se dokazani identičan uzročni mehanizam pada stock-to-flowa |
| Bitcoin se ne troši kao industrijski materijal | Razlika digitalne imovine i materijala | Nije zadržana apsolutna tvrdnja da Bitcoin/protokol nema nikakvu drugu uporabu |
| Halving svakih 210000 blokova | Bitcoin Core GetBlockSubsidy; izvor [6], provjeren u prethodnom prolazu | Potvrđeno; približno udvostručenje omjera uz isti tempo blokova |
| Kraj nove emisije oko 2140.; nastavak naknada | NBER Working Paper 27477, https://www.nber.org/system/files/working_papers/w27477/w27477.pdf (pretražen sadržaj) | Potvrđeno u izvoru; nema tvrdnje o kraju rudarenja |
| Bitcoin standard nakon 2140. i povratak prema trendu | Autorovo očekivanje | Predviđanje, ne potvrđena buduća činjenica |
| Slabiji budući rast može smanjiti procijenjeni nagib | Ponovna regresija, ne automatska izmjena zamrznutog modela | Matematički uvjetna formulacija zadržana |

Zaključak: izravniji autorski argument bez ponavljanih ograda; budući scenarij jasno pripisan autoru. Nema provjere prediktivnosti modela niti kvantifikacije doprinosa pojedinih uzroka. HTML reference i šest povijesnih redaka provjereni.

## Dopuna: sazrijevanje, veličina tržišta i prinosi obveznica

- PL0 koristi postojeće parametre (1,47; 5,38) i postojeću datumsku mrežu, bez promjene modela. Izračuni zapisani u article-calculations.json; neovisni Python izračun preko omjera H potvrdio ukupne prinose i CAGR: 954,597% / 26,5636% te 411,655% / 17,7329%.
- USD PL0 R² 0,9643476 ponovno provjeren u Pythonu; usporedba s BTC/zlato 0,9525944 na istih 4150 datuma. R² označen kao povijesno uklapanje, ne prediktivna pouzdanost; fiksni dolarski model nije nanovo fitan.
- Tržišna kapitalizacija nije izjednačena s priljevom kapitala.
- Fidelity Digital Assets, A Closer Look at Bitcoin’s Volatility, 01.05.2024., odjeljak o padu volatilnosti: podržava povijesni dugoročni pad. Nastavak pada i duža razdoblja zaostajanja izraženi kao autorova očekivanja. Power law nije izvor procjene volatilnosti.
- Binance tržišna stranica otvorena 02.10.2026.: kapitalizacija oko 1,7 bilijuna USD. WGC: 222600 tona na kraju Q2 2026. × cijena iz snimke 01.10.2026. daje 29,7123 bilijuna USD. Oko 17,5 puta / 5,7%. Zlato izričito obuhvaća ukupne nadzemne zalihe, a datumi i metodologija obiju brojki navedeni odvojeno.
- WGC Gold Market Commentary December 2022: realni prinos američkih desetogodišnjih TIPS-a kao oportunitetni trošak držanja zlata. Opći mehanizam potvrđen; budući rast prinosa autorovo je očekivanje, ne tvrdnja o provjerenom aktualnom trendu.
- Federal Reserve, Financial Stability Report May 2021, Asset Valuations: diskontna stopa je sigurna kamata + premija rizika. Podupire opći mehanizam vrednovanja; učinak na budući AI val autorova primjena, ne empirijska kvantifikacija. Bitcoin izričito sudjeluje na istom tržištu kapitala.
- Od 03.01.2009. do 02.10.2026. oko 17 godina i devet mjeseci; kalendarski provjereno. Zlato ima tisućljetnu povijest monetarne uporabe. Tisućljetna budućnost Bitcoina i puna monetizacija tek oko 2140. autorov su scenarij; raspored emisije ne dokazuje taj rok adopcije.
- Zaključak o zamjeni zlata Bitcoinom napisan kao autorov investicijski stav, ne izvršena transakcija niti zajamčen povrat.

## Dopuna: srednjoročna rotacija i osobni kontekst

- Dnevni maksimum goldUsd u cijeloj snimci: 5405 USD/oz, 29.01.2026. Zadnji podatak 4151,65 USD/oz, 01.10.2026.; (4151,65 / 5405 − 1) × 100 = −23,1887%. WGC priopćenje od 01.07.2026. potvrđuje rekord 5405 USD za dnevnu PM seriju. Unutardnevni vrh iznad 5500 USD potvrđen u WGC Mid-Year Outlook 2026; nije pomiješan s dnevnim maksimumom u izračunu pada.
- Izlazak Bitcoina iz medvjeđeg tržišta, rotacija iz zlata/AI, značenje ponovnog prelaska 100000 USD i nadmašivanje modela formulirani su kao autorovo čitanje i scenarij. Nije provedena zasebna tehnička klasifikacija tržišta niti prognoza tokova kapitala.
- Osobni život na Bitcoin standardu, uporaba dolarskog trenda za proračun i izostanak profesionalnog fokusa na trgovanje zlatom preuzeti iz izričitog korisnikova iskaza.
- Zaključak usklađen: ne prikazuje autora kao osobu koja trenutačno drži i prodaje zlato; usporedbu opisuje iz perspektive vlasnika zlata i vlastitog Bitcoin standarda.

## Dopuna: AI i rudarska infrastruktura

Provjera novog odjeljka `ai-mining` nakon dovršetka teksta, 02.10.2026.

- Saifedean Ammous, *Bitcoin Electricity Consumption May Have Peaked*, 15.09.2026.: https://saifedean.substack.com/p/bitcoin-electricity-consumption-may — pročitan cijeli dostupni tekst. Odjeljci “Hypothesis” i “The AI Accelerant” podržavaju atribuciju o većem oportunitetnom trošku rudarenja zbog AI potražnje za strujom i podatkovnim centrima. “Implications” izričito razlikuje kontrakciju rudarenja od nastavka rasta Bitcoina te spominje mogući prijelaz kapitala iz rudarenja u kupnju BTC-a. To je zadržano; autoru nije pripisana teza da AI nužno obara cijenu BTC-a. U dostupnom tekstu nema popisa konkretnih kompanija: primjeri su zasebno provjereni u objavama kompanija.
- IREN 10-K za godinu završenu 30.06.2026.: https://www.sec.gov/Archives/edgar/data/1878848/000187884826000052/iren-20260630.htm — opis poslovanja potvrđuje započeto povlačenje rudarske opreme i prenamjenu struje/kapaciteta prema AI Cloud Services. Dovršetak do 31.12.2026. označen kao cilj, ne dovršena radnja.
- Core Scientific Q4 2025 results: https://investors.corescientific.com/news-events/press-releases/detail/127/core-scientific-announces-fourth-quarter-fiscal-year-2025-results — Key Highlights potvrđuje približno 350 MW tada priključenih na napajanje za CoreWeave. Odjeljak o ispravku izvještaja potvrđuje prenamjenu dijela rudarskih objekata u HPC infrastrukturu. Brojka nije predstavljena kao stanje na današnji datum niti kao ukupno ugovoren kapacitet.
- Cipher, objava od 03.11.2025.: https://investors.cipherdigital.com/news-releases/news-release-details/cipher-mining-provides-third-quarter-2025-business-update — potvrđeni približno 5,5 mlrd. USD, 15 godina i plan isporuke 300 MW tijekom 2026. za AWS. Plan nije prikazan kao potvrđeno dovršena isporuka.
- Tvrdnja o prodaji ili otkazu dugoročnih ugovora za struju nije potvrđena ovim izvorima i nije unesena kao činjenica. Umjesto toga tekst precizno opisuje prenamjenu kapaciteta i oportunitetni trošak. Uvodna ekonomska računica s povoljnim ugovorom uvjetni je primjer.
- Doprinos AI-ja zaostajanju BTC-a prema zlatu ostaje izričito Pavaovo tumačenje. Objave kompanija potvrđuju promjenu namjene infrastrukture, ne kvantificirani uzročni učinak na cijenu BTC-a.
- HTML provjera: odjeljak je između dijelova o AI interesu i prinosima obveznica; pet odlomaka, valjani jedinstveni ID-jevi, bez ćirilice. Nema promjene grafa, modela ni stilova.

## Dopuna: AI produktivnost kao izvor štednje

Provjera odjeljka `ai-productivity` nakon pisanja, 02.10.2026.

- Nova dopuna prenosi korisnikovu tezu, bez novih brojčanih podataka ili empirijskih atribucija. Veća produktivnost nije izjednačena s automatski većom dobiti svih kompanija: tekst govori o onima koji prednosti uspješno pretvore u neto dobit.
- Sklonost uspješnih korisnika AI-ja štednji u Bitcoinu izričito je autorovo očekivanje, a ne navod o izmjerenom ponašanju te skupine. Nije dodana izmišljena studija ili citat.
- Superiornost Bitcoina kao dugoročne štednje i perspektiva njegova rasta formulirane su kao osobni stav. Nema tvrdnje o zajamčenim prinosima ili kamatnom prihodu od držanja BTC-a.
- Odvojena su dva predložena mehanizma: rotacija dobitaka iz AI dionica i usmjeravanje nove poslovne dobiti u štednju. Trajni priljevi opisani su kao mogući ishod autorova scenarija.
- Dopuna se nalazi nakon odjeljka o rudarskoj infrastrukturi. Provjereni jedinstveni HTML ID-jevi i latinica; graf, izračuni i stilovi nisu mijenjani.

## Dopuna: objašnjenje modela i povijesnih odstupanja

Odvojena provjera nakon pisanja uvoda, 02.10.2026. Izračuni spremljeni pod `goldHistoricalDeviations` u article-calculations.json.

- Power law P = A × H^b i normalizacija H = blokovi / 210000 odgovaraju lokalnoj implementaciji. BTC/zlato je zasebna regresija omjera cijena, ne dolarski model podijeljen trenutačnom cijenom zlata.
- Godišnji maksimumi promatranog omjera: 08.06.2011. 0,01887818 oz / model 0,001653964 oz (+1041,3897%); 04.12.2013. 0,9245884 / 0,08059896 (+1047,1467%); 18.12.2017. 15,0579288 / 1,8793195 (+701,2437%); 20.10.2021. 37,1551162 / 11,3148848 (+228,3738%). Neovisni Python OLS iz sirovih podataka potvrdio JS izračun i datume.
- Vrh omjera u 2021. razlikuje se od najvećeg relativnog odstupanja: 13.04.2021. 36,29717 oz / 9,249332 (+292,4302%). Razlika izričito objašnjena uz tablicu.
- Aktualni niz ispod modela počinje 03.02.2025. i traje do kraja snimke 01.10.2026. (605 proteklih dana, oko 20 mjeseci). Nije najdulji boravak ispod modela: 08.01.2015. – 05.05.2017. traje 848 dana, minimum −54,5031%.
- Aktualni niz ispod −65%: 28. 1. – 01.10.2026., 172 dostupna zajednička opažanja, 246 proteklih kalendarskih dana. Najdulji u uzorku; sljedeći je 27 dana 2012. Nema tvrdnje o svakom kalendarskom danu jer vikendi/praznici nemaju opažanja. Posljednje opažanje ispod −65% prije 2026. bilo je 07.01.2013.
- Najdublje odstupanje ukupnog uzorka 23.02.2026.: 12,4609763 oz / model 49,7122739, −74,9338%. Posljednja vrijednost 20,4201321 / 59,0308316, −65,4077%.
- Raniji pozitivni ekstremi opisani su kao istaknuti vrhovi, a ne kao dokaz da su opažanja češće pozitivna. Svi povijesni izračuni izričito koriste naknadno prilagođen model na cijelom uzorku, ne tada dostupne prognoze.
- Autorov odnos prema izrazu digitalno zlato prenesen u prvom licu. Razlika objašnjena kroz industrijsku potrošnju zlata i monetarnu uporabu satoshija; nije unesena šira tvrdnja da Bitcoinov protokol nema drugih mogućih primjena.

## Dopuna: Visserov tihi IPO, ETF-ovi i regulatorni smjer

Odvojena provjera nakon dopune odjeljka `bitcoin-pressure`, 02.10.2026.

- Pronađen izvorni tekst Jordija Vissera: *Bitcoin’s Silent IPO: Why This Consolidation Isn’t What You Think*, 01.11.2025., https://visserlabs.substack.com/p/bitcoins-silent-ipo-why-this-consolidation. Odjeljci o ranim vlasnicima i likvidnosti podupiru sažetak njegove teze o distribuciji prema novim kupcima kroz razvijeniju institucionalnu potražnju. IPO jasno označen kao analogija. Tekst nije preuzet doslovno osim naslova.
- Prag od 100000 USD i slaganje s temeljnom tezom izričito su Pavaovo tumačenje. Nije Visseru pripisan neprovjeren citat o tom cjenovnom pragu, niti je tvrđeno da su svi rani vlasnici prodali.
- SEC, izjava od 10.01.2024., https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023: potvrđeno odobrenje uvrštenja i trgovanja spot Bitcoin ETP-ovima. Događaj je kronološki odvojen od Trumpove administracije 2025. Nije prikazan kao njezina odluka.
- Izvršna uredba 23.01.2025., https://www.whitehouse.gov/presidential-actions/2025/01/strengthening-american-leadership-in-digital-financial-technology/: odjeljak 1 podržava navedene ciljeve politike (uporaba digitalne imovine, self-custody, pristup bankarskim uslugama). Ne tvrdi se da su svi regulatorni problemi time riješeni.
- Uredba 06.03.2025., https://www.whitehouse.gov/presidential-actions/2025/03/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile/: potvrđena uspostava strateške Bitcoin rezerve. Nije pripisan nov tržišni priljev kupnjom ni iznos kupnje; rezerva je prvenstveno oblikovana od oduzetog BTC-a.
- Veća mogućnost izlaska ranih vlasnika, apsorpcija ponude i paralelni interes za AI predstavljeni su kao autorovo tržišno tumačenje. Nije kvantificiran zasebni učinak ETF-ova ili uredbi na cijenu ili likvidnost, niti dokazano kamo su pojedini vlasnici uložili dobit.

## Dopuna: R² i dugoročna perspektiva — 03.10.2026.

Provjera nakon pisanja: neovisna Python regresija iz svih 4150 opažanja potvrđuje R² = 0,9525943671. Objašnjena varijacija odnosi se na log10 cijene u zlatu; nije prikazana kao točnost predviđanja ni vjerojatnost povratka na trend. Naglašeno je da visoki R² na širokom povijesnom rasponu može postojati uz velika lokalna odstupanja.

Prvo opažanje 19.07.2010.: 0,0000684165961 oz/BTC; posljednje 01.10.2026.: 20,4201320552 oz/BTC. Omjer 298467,5242; postotni rast 29846652,4222%; log10 omjera 5,4748971. Datumska razlika 5918 dana, odnosno 16 godina, 2 mjeseca i 12 dana. Zaokruživanja u tekstu odgovaraju izračunu. Početak nije izjednačen s genesis blokom, a posljednja cijena izričito pripada snimci, ne današnjoj tržišnoj kotaciji. Izračuni spremljeni u article-calculations.json pod goldLongTermPerspective.

Primjeri logaritamske osi oba daju omjer 10. Dugoročna perspektiva i očekivanje nastavka monetizacije ostaju autorsko tumačenje. Graf, regresijski parametri i izvorna snimka nisu mijenjani.

## Dopuna: usporedba pozitivnih i negativnog odstupanja — 03.10.2026.

Nakon pisanja ponovno provjereni omjeri iz spremljenih izračuna: cijena/model na godišnjim vrhovima 2011. = 11,4139; 2013. = 11,4715; 2017. = 8,0124. Trenutačni model/cijena = 2.890815. Raniji pozitivni ekstremi stoga su veći i po apsolutnoj logaritamskoj udaljenosti; ne uspoređuju se naivno pozitivni i negativni postotci s različitim nazivnicima. Tvrdnja se odnosi na posljednji podatak snimke, ne na svaki trenutak aktualnog odstupanja. Iznenađenje i odlična prilika za akumulaciju prodajom zlata izričito su osobna autorova procjena; nije prikazano da on osobno drži ili prodaje zlato.

## Dorada: kraći članak, grami, euri i obrnuti graf — 03.10.2026.

Odvojena provjera nakon uređivanja. Članak je skraćen s približno 4660 na 3062 riječi (34%), uključujući novu cjelinu s obrnutim grafom. Zadržane su sve izvorne poveznice, četiri tablice i temeljne teze. Anglizmi u autorskom tekstu zamijenjeni su hrvatskim izrazima; nazivi organizacija ostaju izvorni. Povijesni prag od 100.000 USD, izvorni dolarski PL0, dolarski povijesni rekordi i navodi izvora ostaju u izvornoj valuti prema korisnikovoj uputi da se euri primijene u izračunima i grafu.

- Izvor tečaja: službena povijesna XML datoteka ESB-a https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist.xml, dohvaćena 03.10.2026.; izdvojena snimka u eur-usd.json. Tečaj označava USD za 1 EUR. Ako na datum opažanja nema objave, koristi se posljednja prethodna objava, nikada buduća. Datum tečaja prikazuje se pri pokazivanju točke na grafu.
- Neovisni Python izračun svih 4150 redaka potvrđuje g = oz × 31,1034768 i da BTC/EUR podijeljen sa zlatom EUR/g daje isti omjer u gramima. Izvorne dolarske cijene ostaju radi ponovljivosti.
- OLS u gramima potvrđuje eksponent 5,20658791986 i R² 0,95259436714. Promjena jedinice mijenja samo razinu modela. Posljednja vrijednost 635,1371036 g/BTC, model 1836,0641019 g/BTC. Sve povijesne tablice količine zlata preračunate u grame.
- Eurski vrh dnevne serije je 02.03.2026. (146,0470612 EUR/g), a posljednja cijena 118,1436068 EUR/g: pad 19,1058%. Nije preuzet datum dolarskog vrha. Izvorni dolarski navod iz Svjetskog vijeća za zlato ostao je jasno odvojen.
- Tržišne vrijednosti: Bitcoinova izvorna snimka od 1,7 bilijuna USD od 02.10.2026. podijeljena tečajem 1,1225 daje 1,51448 bilijuna EUR; 222.600 tona zlata po posljednjoj cijeni daje 26,29877 bilijuna EUR. Različiti datumi i tečajevi izričito su navedeni uz tablicu.
- Obrnuti graf prikazuje 1/(g zlata po BTC-u), a model je recipročna vrijednost iste zelene krivulje. Posljednja cijena 0,001574463205 BTC/g; model 0,000544643294 BTC/g; odstupanje +189,0815371%. To odgovara istom odnosu kao −65,4077% u izvornom grafu, s drugim nazivnikom. Dugoročni pad zlata od prvog do posljednjeg opažanja iznosi faktor 298467,5242. Buduća zelena linija predstavlja matematički nastavak modela.
- Oba grafa koriste logaritamsku skalu, raspon do H12 i punu zelenu liniju. Pregledani desktop i mobilni prikaz širine 390 px, bez vodoravnog prelijevanja. Oba grafa učitavaju dvije linije. Šest testova modela i preračuna prolazi; sintaksa grafa i skripte za izgradnju podataka provjerena.
- Postojeći namjerni font i legenda zadržani su; nisu dodana nova potiskivanja dizajnerskih pravila niti mijenjani nepovezani dijelovi stranice.
