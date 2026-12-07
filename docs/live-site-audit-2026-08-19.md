# Bitcoin Savjetovanje — audit live stranice

Datum audita: 19. kolovoza 2026.  
Auditirana domena: [bitcoin-savjetovanje.com](https://bitcoin-savjetovanje.com/)  
Cloudflare Pages projekt: `bitcoin-savjetovanje`  
Aktivni produkcijski deployment: `ac39b005-e045-4bbb-b7fe-b98ea647c75b`  
Deployment URL: `https://ac39b005.bitcoin-savjetovanje.pages.dev`  
Vrijeme deploymenta: 19. kolovoza 2026. u 13:34 UTC  
Obuhvat: svih 64 URL-ova iz live sitemapa, desktop 1440 × 1000 i mobitel 390 × 844

## Sažetak

Stranica je vizualno znatno jača i konzistentnija nego što početni zahtjev pretpostavlja. Homepage, tematske stranice, audience stranice, vodiči, sigurnost, privatnost i poslovne stranice već koriste prepoznatljiv i smislen hero sustav: veliki naslov, disciplinirana paleta, mediteranska fotografija ili funkcionalni dijagram, jasan uvodni tekst i relevantan sljedeći korak. Ne preporučujem redizajn svih hero sekcija. Preporučujem da se postojeći sustav proglasi standardom i doradi na nekoliko točaka.

Najveći problemi nisu vizualni. Najvažnije je riješiti arhitekturu ponude i stare rute:

1. Homepage tvrdi da nema paketa ni unaprijed zadanog programa, dok ogledni osobni Bitcoin standard i dalje govori o privatnom programu od 4–6 tjedana.
2. `/osobni-bitcoin-standard/` i `/bitcoin-konzultacija/` nalaze se u sitemapu, ali oba preusmjeravaju na `/bitcoin-savjetovanje/`.
3. Više CTA-jeva i dalje obećava „Pogledajte program”, iako odredišna stranica više ne postoji kao zaseban program.
4. `/` i `/bitcoin-savjetovanje/` imaju identičan vidljivi sadržaj, iako imaju različite title i canonical oznake.
5. Globalna navigacija i dio homepagea obraćaju se s „ti”, dok se gotovo sav ostali sadržaj obraća s „vi”.
6. Homepage je osjetno angliziraniji od ostatka stranice: `self-custody`, `hardware wallet`, `seed backup`, `recovery`, `threat model`, `attack surface`, `setup` i `trade-offovi` pojavljuju se upravo ondje gdje bi pozicioniranje trebalo biti najjasnije.
7. Pet H2 naslova zbog `<br>` elementa u dostupnom tekstu postaju `ograničenje,nego`, `kazna,nego`, `višak,nego`, `računa,nego` i `greška,nego`.
8. Live verifikacijska skripta više ne opisuje trenutačnu live stranicu i završava s 92 padajuće provjere. Velik dio nije kvar live stranice nego zastarjeli očekivani copy i stare usluge, zbog čega je release signal trenutačno nepouzdan.

## Što je već vrlo dobro

- Svih 64 pregledanih URL-ova imaju title, meta description, canonical i točno jedan H1.
- Nema horizontalnog overflowa dokumenta ni na desktopu ni na mobitelu.
- Mobilni sadržaj zadržava dobar razmak od rubova; CTA-ji, naslovi i fotografije ne djeluju stisnuto.
- Fotografije imaju prepoznatljivu art direkciju: svjetlo, kamen, masline, more, papir i fizički predmeti. Vizuali nisu generički Bitcoin klišeji.
- Vodiči imaju vrlo konzistentan predložak: kategorija, jasan naslov, vrijeme čitanja, razina, sažetak i relevantna naslovna fotografija.
- Homepage jasno objašnjava Value for Value i vrlo dobro postavlja sigurnosnu granicu: ne traže se privatni ključevi ni pristup sredstvima.
- Audience stranice dobro razlikuju pojedinca, obitelj, poduzetnika i tvrtku.
- `Bitcoin danas`, `Proračun nulte razine`, `Provjera Bitcoin standarda` i `Razgovor` opravdano koriste funkcionalni modul kao glavni vizualni sadržaj. Dodavanje dekorativne fotografije tim stranicama nije potrebno.
- `Za tvrtke` je posebno uspješan: problem je jasan, trajanje i format su vidljivi, a ogledni sažetak smanjuje neizvjesnost.

## Prioriteti

### P0 — uskladiti ponudu prije novih vizualnih zahvata

#### 1. Odlučiti postoji li još „Osobni Bitcoin standard” kao program

Trenutačno postoje dvije međusobno nespojive priče.

Na homepageu:

- „ne od unaprijed zadanog programa”
- „Ne nudim pakete.”
- „Nema generičkog programa kroz koji vas moram provesti.”
- „Ne postoji obvezan program ni unaprijed kupljeni paket.”

Na `/primjer-osobnog-bitcoin-standarda/`:

- „Ogledni rezultat privatnog programa”
- „Privatni osobni Bitcoin standard nastaje kroz program od 4–6 tjedana...”
- „Program uređuje vašu stvarnu situaciju.”
- četiri različita CTA-ja „Pogledajte program...”

Preporučeni smjer, usklađen s trenutačnim homepageom:

| Before | After |
| --- | --- |
| „Ogledni rezultat privatnog programa” | „Ogledni rezultat individualnog rada” |
| „Program uređuje vašu stvarnu situaciju.” | „Individualni rad uređuje vašu stvarnu situaciju.” |
| „program od 4–6 tjedana” | „opseg rada određujemo prema vašoj situaciji” |
| „Pogledajte program...” → preusmjeravanje na opće savjetovanje | „Razgovarajmo o vašoj situaciji” → `/razgovor/` ili `/bitcoin-savjetovanje/` |

Alternativni smjer je vratiti zasebnu programsku stranicu. U tom slučaju treba ukloniti 301 preusmjeravanje, vratiti jasan opseg i objasniti kako se program od 4–6 tjedana uklapa u Value for Value te u tvrdnju da nema paketa. Ne preporučujem polovično stanje u kojem copy obećava program, a URL ga ne prikazuje.

#### 2. Očistiti stare URL-ove i sitemap

Live sitemap uključuje:

- `/bitcoin-konzultacija/` → 301 na `/bitcoin-savjetovanje/`
- `/osobni-bitcoin-standard/` → 301 na `/bitcoin-savjetovanje/`

Preusmjereni URL-ovi ne bi trebali biti u sitemapu. Treba ih ili vratiti kao stvarne stranice ili izbaciti iz javnog popisa indeksabilnih URL-ova. Isto vrijedi za interne CTA-jeve koji još vode na njih.

#### 3. Razdvojiti homepage i uslužnu stranicu

`/` i `/bitcoin-savjetovanje/` trenutačno imaju identičan vidljivi sadržaj od približno 913 riječi. To razvodnjava ulogu homepagea i stvara duplikat.

Preporuka:

- Homepage: kraći orijentacijski ulaz u tri glavna puta — vodiči, besplatna provjera i individualni razgovor — uz kratko predstavljanje autora i Value for Value modela.
- `/bitcoin-savjetovanje/`: potpuni prodajni argument za individualni rad, proces, granice, FAQ i rezervaciju.

Ako ne postoji razlog za dvije stranice, jednostavnije je jednu canonicalizirati ili preusmjeriti na drugu.

### P1 — copy i terminologija

#### 4. Odabrati „vi” kao standard obraćanja

Profesionalni i poslovni dio stranice već dominantno koristi „vi”. Preporuka je proširiti taj standard na globalnu navigaciju, mobilni sticky CTA i homepage.

| Before | After |
| --- | --- |
| „Rezerviraj razgovor” | „Rezervirajte razgovor” |
| „Pogledaj vodiče” | „Pogledajte vodiče” |
| „Pogledaj sve vodiče” | „Pogledajte sve vodiče” |
| „Imaš Bitcoin. Imaš pitanje. Ili želiš provjeriti ima li tvoj sadašnji sustav smisla.” | „Imate Bitcoin. Imate pitanje. Ili želite provjeriti ima li vaš sadašnji sustav smisla.” |

#### 5. Ujednačiti hrvatske i engleske stručne izraze

Homepage koristi engleske termine mnogo češće od ostatka stranice. Ostatak sadržaja već pokazuje bolji model: hrvatski izraz kao glavni, a engleski samo kada čitatelju pomaže pri daljnjem istraživanju.

| Before | After |
| --- | --- |
| `self-custody` | „samostalno skrbništvo (self-custody)” pri prvom spomenu, zatim „samostalno skrbništvo” |
| `hardware wallet` | „hardverski novčanik” |
| `seed backup` | „sigurnosna kopija početnih riječi” |
| `recovery` | „oporavak” |
| `threat model` | „model prijetnji” |
| `attack surface` | „površina napada” |
| `setup` | „postavke” ili „sustav”, ovisno o kontekstu |
| `trade-offovi` | „kompromisi” ili „odnosi koristi i rizika” |
| `email` na stranici privatnosti | „e-pošta” |

`Value for Value`, `Bitcoin Core`, `PSBT` i naziv poslovnog proizvoda `Bitcoin briefing` mogu ostati kao nazivi koncepata/proizvoda, ali ih treba objasniti pri prvom susretu.

#### 6. Popraviti pet dostupnih H2 naslova

Vizualno se naslov lomi ispravno, ali `<br>` ne stvara razmak u `textContent`, pa čitači ekrana, tražilice i automatizirane provjere dobivaju spojene riječi.

Pogođene stranice:

- `/proracun/`: `Proračun nije ograničenje,nego jasnoća`
- `/dug/`: `Razduživanje nije kazna,nego povratak slobode`
- `/davanje/`: `Davanje nije višak,nego pravilo`
- `/bitcoin-i-neto-imovina/`: `Neto imovina nije skup računa,nego jedan sustav`
- `/bitcoin-vrijeme-i-volatilnost/`: `Volatilnost nije greška,nego cijena rasta`

Rješenje je dodati eksplicitni razmak uz `<br>` ili vizualni prijelom napraviti CSS-om.

#### 7. Smanjiti CTA varijacije na jasan sustav

Na stranici postoji mnogo korisnih kontekstualnih CTA-jeva, ali isti odredišni URL ponekad ima previše varijanti. Predlažem pet stabilnih uloga:

| Namjena | Standardni CTA |
| --- | --- |
| Globalni razgovor | „Rezervirajte razgovor” |
| Vodič → individualna primjena | „Primijenite na svoju situaciju” |
| Besplatna procjena | „Napravite besplatnu provjeru” |
| Poslovni razgovor | „Rezervirajte poslovni razgovor” |
| Ogledni dokument | „Otvorite ogledni dokument” |

Tema CTA-ja može biti specifična (`Razjasnite obiteljsko Bitcoin pitanje`), ali glagolski oblik i odredišna logika trebaju ostati dosljedni.

#### 8. Izbjeći da „Bez plaćanja prije razgovora” zvuči kao „besplatno”

Objašnjenje ispod naslova jest dobro, ali kratki naslov može se pogrešno protumačiti.

| Before | After |
| --- | --- |
| „Bez plaćanja prije razgovora.” | „Nema plaćanja unaprijed. Nakon razgovora sami procjenjujete vrijednost.” |

#### 9. Ujednačiti zapis brojki

- `Bitcoin danas` prikazuje `1 GW≈ 1,44 × neto snage`; treba `1 GW ≈ 1,44 × neto snage`.
- `Dugoročni trend` koristi razmak prije `%`, dok financijski vodiči često pišu `11,50%`, `0,25%` i slično. Odabrati jedan standard; za hrvatski urednički stil preporuka je neprelomljivi razmak: `11,50 %`.
- Dinamički datum `19. kol 15:59` urednički je čišći kao `19. kol. 15:59` ili `19. kolovoza u 15:59`.

### P2 — sadržajna učinkovitost i povjerenje

#### 10. Dodati konkretniji dokaz rada

Homepage i `O meni` dobro grade povjerenje kroz javne vodiče, iskustvo od 2014. i jasne granice rada. Ipak, nema dovoljno konkretnog dokaza ishoda.

Mogući oblici bez narušavanja privatnosti:

- 2–3 anonimizirana mini-slučaja: početna situacija, odluka, rezultat.
- Primjer vrste pisanog pravila koje je nastalo kroz rad, bez ikakvih osjetljivih podataka.
- Jasno nabrojane javne reference: knjiga u nastajanju, Dvadeset Jedan, podcasti i relevantno poduzetničko iskustvo.
- Jedna kratka izjava klijenta samo ako postoji stvarna, provjerljiva i odobrena izjava.

Ne preporučujem generičke tvrdnje poput „stotine zadovoljnih klijenata” bez dokaza.

#### 11. Učiniti vodički CTA dovoljno širokim za temu vodiča

Na 37 vodiča pojavljuje se vrlo slična CTA rečenica koja spominje sigurnost, obitelj ili ulogu Bitcoina u imovini. To nije jednako relevantno na vodičima o proračunu, dugu, davanju ili poslovnom prihvaćanju Bitcoina.

Preporučena univerzalna formulacija:

> Imate konkretno pitanje o tome kako ovu ideju primijeniti na vlastitu situaciju?

Još bolja varijanta je kategorijski copy: proračun/dug, neto imovina, sigurnost/obitelj ili poslovanje.

#### 12. Ažurirati live verifikacijsku skriptu

`npm run verify:live` dohvaća live stranicu, ali 19. kolovoza 2026. završava s 92 padajuće provjere jer očekuje stariji homepage, stare cijene i zasebne stranice `Bitcoin konzultacija` i `Osobni Bitcoin standard`.

To znači da skripta više ne razlikuje stvarni regresijski kvar od namjerne promjene sadržaja. Prije sljedećeg deploya treba:

1. ukloniti zastarjele copy asserte;
2. odlučiti status dviju preusmjerenih usluga;
3. zadržati provjere statusa, canonicala, sitemapa, zabranjenih tajni, ključnih CTA-jeva i retired URL-ova;
4. dodati provjere za novi homepage i Value for Value model.

## Vizualni sustav hero sekcija

### Standard koji treba sačuvati

Postojeći hero sustav ima četiri valjana oblika:

1. **Editorial split hero** — veliki naslov lijevo, sadržajna fotografija ili objekt desno (`/`, `/za-tvrtke/`, `/obitelj/`, `/poduzetnici/`, `/sigurnost/`, `/privatnost/`).
2. **Full-bleed image hero** — tekst preko svijetlog gradijenta i relevantna scena (`/proracun/`, `/dug/`, `/davanje/`, `/provjera-bitcoin-standarda/`, većina vodiča).
3. **Functional diagram hero** — tekst i dijagram procesa (`/osobno/`, `/skrbnistvo-i-sigurnost/`, `/proracun/nulta-razina/`).
4. **Product/tool hero** — naslov vodi izravno u alat ili rezervaciju (`/bitcoin-danas/`, `/dugorocni-trend/`, `/razgovor/`).

Nije potrebno da svaki page ima fotografiju. Važno je da hero ima vizualni nositelj značenja. Trenutačno ga većina stranica ima.

### Selektivna poboljšanja

| Before | After |
| --- | --- |
| `/bitcoin-kao-novac/` na desktopu otvara se gotovo potpuno tipografski, a glavni vizual dolazi ispod folda | U hero uvesti kompaktniju verziju postojećeg toka `prihod → Bitcoin saldo → proračun → operativni euri → stvarni život` kao desni vizualni stupac |
| `/poduzetnici/` nakon hero sadržaja ostavlja veliku praznu zonu prije iduće sekcije | Smanjiti hero `min-height` ili podići idući sadržaj kako bi prijelaz bio zbijeniji |
| Vrlo dugi naslovi vodiča na 390 px zauzimaju 280–400 px visine | Za naslove duže od približno 70 znakova smanjiti mobilni `clamp()` za jednu razinu, bez skraćivanja teksta |
| Široke tablice na mobitelu jesu vodoravno pomične, ali nemaju jasan signal | Dodati kratki hint „Povucite tablicu vodoravno” i/ili desni fade indikator |
| Glavna i mobilna navigacija koriste `Rezerviraj razgovor`, dok tijelo stranice koristi formalni oblik | Ujednačiti globalni CTA u `Rezervirajte razgovor` |

### Edge clearance i responsive rezultat

- Desktop: 0 stranica s horizontalnim overflowom dokumenta.
- Mobitel 390 px: 0 stranica s horizontalnim overflowom dokumenta.
- Fotografije na tematskim stranicama namjerno prelaze vlastiti vizualni okvir, ali su cropane i ne proširuju dokument.
- Guide chipovi i tablice koriste unutarnji vodoravni overflow; treba samo poboljšati affordance, ne mijenjati širinu cijele stranice.
- Homepage na mobitelu ispravno daje prednost poruci i CTA-ju; fotografija počinje ispod prvog ekrana. To je dobra konverzijska odluka.

## Audit po stranici

### Glavne, uslužne i audience stranice

| URL | Copy | Vizual | Preporuka |
| --- | --- | --- | --- |
| `/` | Vrlo jasna vrijednost, proces i V4V; ton i engleski termini nisu usklađeni s ostatkom stranice | Najjači referentni hero sustava | Zadržati vizual; formalizirati obraćanje, lokalizirati termine i skratiti u orijentacijski homepage |
| `/pavao-pahljina/` | Snažan osobni kontekst i jasne granice; CTA prema starom programu ne odgovara odredištu | Dobar portret i uredna hijerarhija | Zamijeniti stari CTA; dodati 2–3 konkretnija javna dokaza ili anonimizirana ishoda |
| `/proracun/` | Kratko i jasno; jedan H2 se spaja bez razmaka | Izvrstan tematski hero | Popraviti dostupni H2 tekst |
| `/proracun/nulta-razina/` | Vrlo sažeto i jasno; upozorenje o lokalnoj nešifriranoj pohrani ponavlja se dvaput iznad folda | Funkcionalni modul opravdano zamjenjuje fotografiju | Razmotriti jedno glavno upozorenje i kraću sekundarnu potvrdu |
| `/dug/` | Jasna pozicija bez romantiziranja duga; jedan H2 se spaja bez razmaka | Izvrstan tematski hero | Popraviti dostupni H2 tekst |
| `/davanje/` | Razlikuje davanje od ostatka i pritiska; jedan H2 se spaja bez razmaka | Izvrstan tematski hero | Popraviti dostupni H2 tekst |
| `/bitcoin-kao-novac/` | Snažna središnja teza; duga, ali logična stranica | Tipografski snažno, no glavni vizualni model na desktopu dolazi kasno | Uvesti kompaktnu verziju toka novca u hero |
| `/bitcoin-i-neto-imovina/` | Jasan hub; fraza „Bitcoin je prvi korak” je šira i manje precizna od ostatka stranice | Vizualno usklađeno s tematskim hubovima | Popraviti H2 razmak; završnu tvrdnju učiniti specifičnijom, npr. „Uloga dolazi prije postotka” |
| `/bitcoin-vrijeme-i-volatilnost/` | Dobar balans između rizika i dugog roka; jedan H2 se spaja bez razmaka | Vizualno usklađeno | Popraviti dostupni H2 tekst |
| `/dugorocni-trend/` | Jasno kaže da je model kontekst, a ne prognoza | Vrlo dobar hero s vremenom i grafom | Zadržati; povremeno provjeravati modelne datume i legende |
| `/bitcoin-danas/` | Dobra antidota trgovačkoj buci; metričke kartice objašnjavaju „zašto je važno” | Dashboard je pravi hero | Ujednačiti `GW ≈`, datume i postotke; zadržati bez dekorativnog heroja |
| `/skrbnistvo-i-sigurnost/` | Temeljito razlikuje skrbništvo, oporavak i kontinuitet | Funkcionalni dijagram vrlo dobro nosi temu | Zadržati; terminološki uskladiti „samostalna pohrana” i „samostalno skrbništvo” |
| `/bitcoin-savjetovanje/` | Dobar prodajni sadržaj, ali identičan homepageu | Isti izvrstan hero kao homepage | Razdvojiti ulogu stranice ili konsolidirati URL |
| `/mogao-sam-kupiti-bitcoin-ranije/` | Empatično preusmjerava žaljenje prema današnjoj odluci | Relevantan i emocionalno precizan hero | Zadržati; dobar uzor za problem-led stranice |
| `/za-tvrtke/` | Vrlo jasno određuje opseg, dionike i output | Jedan od najboljih heroja na stranici | Dodati kratku vjerodostojnost autora/tima bliže prvom CTA-ju ako postoji provjerljiva referenca |
| `/za-tvrtke/one-pager/` | Sažet i skenabilan; dobro služi kao poslovni sažetak | Utility format je primjeren | Zadržati; razmotriti vidljiv `Preuzmite PDF`/`Ispišite` ako je to stvarna namjena |
| `/razgovor/` | Niska frikcija i jasna očekivanja; „Bez plaćanja prije razgovora” može zvučati kao besplatno | Kalendar je pravi funkcionalni vizual | Preformulirati V4V naslov radi manje dvosmislenosti |
| `/bitcoin-konzultacija/` | Nema zasebnog sadržaja; preusmjerava na opće savjetovanje | — | Izbaciti iz sitemapa i internih linkova ili vratiti zasebnu ponudu |
| `/osobni-bitcoin-standard/` | Nema zasebnog sadržaja; preusmjerava na opće savjetovanje | — | Donijeti stratešku odluku o programu; ne ostaviti CTA-jeve koji obećavaju nepostojeću stranicu |
| `/primjer-osobnog-bitcoin-standarda/` | Ogledni dokument je snažan dokaz, ali copy je u sukobu s homepageom | Naslovnica dokumenta vrlo dobro radi kao hero | Ako program više ne postoji, prebaciti jezik s „programa” na „individualni rad” |
| `/provjera-bitcoin-standarda/` | Jasan, brz i bez registracije; dobra privatnosna poruka | Vrlo jak problem/putokaz hero | Zadržati; dobar konverzijski ulaz za hladniju publiku |
| `/osobno/` | Jasno definira „Bitcoin kao primarni novac”; stari CTA „Pogledajte privatni program” je pogrešan | Dijagram sustava je relevantniji od fotografije | Zamijeniti stari CTA; ostalo zadržati |
| `/obitelj/` | Vrlo dobro razdvaja znanje, uloge i pristup | Jedan od najrelevantnijih fotografskih heroja | Zadržati; provjeriti sve linkove prema starom programu |
| `/poduzetnici/` | Dobar rez između osobne i poslovne bilance | Relevantna fotografija i legenda | Smanjiti praznu zonu na desktopu; očistiti linkove prema starim uslugama |
| `/sigurnost/` | Vrlo jasne granice i dobar fokus na krađu i nedostupnost | Snažan relevantan hero | Zadržati; povezati na Core Standard ako je to željeni sigurnosni put |
| `/privatnost/` | Kratko, razumljivo i konkretno | Vizualno vrlo dobro prati povjerljivost | Ujednačiti `email` u `e-pošta`; zadržati ostalo |

### Vodiči

Zajednički predložak vodiča je uspješan. U nastavku su page-specific nalazi; kada piše „bez posebne korekcije”, vrijede samo zajedničke preporuke o CTA-ju, terminologiji, postocima i mobilnom signalu za tablice.

| URL | Nalaz |
| --- | --- |
| `/vodici/` | Izvrstan indeks i hero knjige. Filter-chipovi su vodoravno pomični na mobitelu; dodati suptilan signal da postoji nastavak udesno. CTA koristi neformalni „Rezerviraj”. |
| `/vodici/svaki-euro-ima-namjenu/` | Čist, kratak i dobro strukturiran; bez posebne korekcije. |
| `/vodici/stvarni-visak/` | Jasno razlikuje stanje na računu od slobodnog novca; bez posebne korekcije. |
| `/vodici/prihod-nije-slobodan-novac/` | Dobar poslovni prijelaz; bez posebne korekcije. |
| `/vodici/prihvacanje-bitcoina-u-poslovanju/` | Temeljit, ali mobilna tablica treba scroll affordance. Budući da se alati i uvjeti mijenjaju, zadržati vidljivu napomenu o aktualnosti. |
| `/vodici/starost-novca/` | Originalan i razumljiv koncept; bez posebne korekcije. |
| `/vodici/dca-nije-dovoljan/` | Jedan od najboljih kratkih vodiča i vrlo dobar hero; bez posebne korekcije. |
| `/vodici/dug-je-buduci-novac/` | Jaka teza i dobra struktura; bez posebne korekcije. |
| `/vodici/od-duga-prema-vlasnistvu/` | Dobar širi kontekst; CTA naslov o osobnom standardu uskladiti sa statusom programa. |
| `/vodici/dug-ili-bitcoin/` | Sažet i praktičan; bez posebne korekcije. |
| `/vodici/ne-zaduzujte-se-za-bitcoin/` | Jasna sigurnosna poruka; bez posebne korekcije. |
| `/vodici/davanje-u-proracunu-nulte-osnove/` | Dobar redoslijed reda, izlaska iz duga i davanja; bez posebne korekcije. |
| `/vodici/davanje-bez-duga/` | Konzistentan s prethodnim vodičem; bez posebne korekcije. |
| `/vodici/novac-dolazi-od-ljudi/` | Dobar ljudski kontrapunkt tehničkim tekstovima; bez posebne korekcije. |
| `/vodici/kada-bitcoin-postane-distrakcija/` | Koristan ton i jasna granica između novca, hobija i posla; bez posebne korekcije. |
| `/vodici/niste-zakasnili-u-bitcoin/` | Dobro se nadopunjuje s `/mogao-sam-kupiti-bitcoin-ranije/`; provjeriti postoji li nepotrebno preklapanje u internom linkanju, ali poruke nisu duplikati. |
| `/vodici/bitcoin-nije-kripto-portfelj/` | Jasna pozicija; bez posebne korekcije. |
| `/vodici/bitcoin-kao-novac/` | Dobar kratki temeljni vodič; ne miješati njegovu ulogu s mnogo dubljom stranicom `/bitcoin-kao-novac/` u navigaciji i interlinkanju. |
| `/vodici/pozitivni-neto-priljev/` | Naslov „Novac koji ostaje” je čitateljski dobar, dok URL ostaje stručniji; bez posebne korekcije. |
| `/vodici/digitalni-kredit-nije-bitcoin/` | Jasno razlikuje imovinu i ugovor; ujednačiti postotke i zadržati napomenu o promjenjivim detaljima. |
| `/vodici/digitalni-kredit-bitcoin-saylor/` | Dugačak i vremenski osjetljiv; mobilna tablica treba scroll affordance, a postotke treba urednički ujednačiti. |
| `/vodici/uskladivanje-kupovne-moci-bitcoina/` | Praktičan i discipliniran; bez posebne korekcije. |
| `/vodici/cijena-kao-mjera-vremena/` | Dobro odvaja model od prognoze; bez posebne korekcije. |
| `/vodici/saylor-bitcoin-ciklus-ponuda-potraznja/` | Vremenski osjetljiv; održavati izvore i datum revizije vidljivima. |
| `/vodici/ne-cekajte-savrseno-dno-bitcoina/` | Dugačak, ali logičan. Naslov i tekst spominju Q4 2026.; nakon tog razdoblja obvezno urednički ažurirati ili arhivirati vremenski kontekst. |
| `/vodici/novac-kapital-potrosnja/` | Dobar pojmovni temelj; bez posebne korekcije. |
| `/vodici/bitcoin-u-neto-imovini/` | Jasno postavlja ulogu prije postotka; bez posebne korekcije. |
| `/vodici/pravilo-trecina/` | Dobro opisuje pravilo kao ogledalo, ne naredbu; bez posebne korekcije. |
| `/vodici/bitcoin-kao-stopa-prepreke/` | Snažna teza; CTA o izgradnji osobnog standarda uskladiti sa statusom programa. |
| `/vodici/bitcoin-etfovi-i-riznicke-kompanije/` | Vrlo dug H1 na mobitelu i široke tablice. Smanjiti mobilni naslov, dodati scroll hint i održavati podatke o proizvodima aktualnima. |
| `/vodici/zaba-bitcoin-etf-certifikat/` | Najosjetljiviji financijski tekst: mnogo postotaka, troškova i modelnih scenarija. Ujednačiti zapis, zadržati datum i službene dokumente, te definirati urednički datum ponovne provjere. |
| `/vodici/bitcoin-bilanca-pojacana-izlozenost/` | Dobar stresni okvir; vremenski osjetljive proizvode i stope redovito provjeravati. |
| `/vodici/sigurnost-ne-smije-ovisiti-samo-o-vama/` | Dobar kratki sigurnosni ulaz; bez posebne korekcije. |
| `/vodici/bitcoin-core-standard/` | Tehnički temeljit. Mobilna tablica treba scroll hint; dosljedno odabrati `node` ili `čvor` te `backup` ili `sigurnosna kopija`. |
| `/vodici/samostalna-pohrana-ili-skrbnik/` | Dobar balans bez dogme. Ujednačiti naziv s `samostalno skrbništvo` na ostalim stranicama. |
| `/vodici/obiteljski-pristup-bitcoinu/` | Jasno razdvaja informaciju i pristup; bez posebne korekcije. |
| `/vodici/poslovni-bitcoin-nije-privatni-bitcoin/` | Dobar operativni fokus; bez posebne korekcije. |
| `/vodici/zasto-ne-podrzavam-bip-110-prostor-u-bloku-i-buducnost-bitcoina-kao-novca/` | Vrlo dugačak, ali dobro strukturiran i vizualno snažan. Zbog promjenjive signalizacije i rasprave obvezno isticati datum stanja i datum zadnje uredničke provjere. |

## Ponavljanja

Nisu sva ponavljanja problem. Velik broj istih rečenica dolazi iz kartica povezanih vodiča, sticky CTA-ja i standardnog guide footera. To gradi konzistentan sustav i ne treba se uklanjati naslijepo.

Ponavljanja koja treba riješiti:

- identičan puni sadržaj na `/`, `/bitcoin-savjetovanje/` i dvjema preusmjerenim rutama;
- ponavljanje nepostojećeg „programa” na oglednoj stranici i u audience CTA-jima;
- isti generički CTA kontekst na gotovo svim vodičima, neovisno o temi;
- dvostruko sigurnosno upozorenje iznad folda na `/proracun/nulta-razina/`;
- terminološke dublete `samostalna pohrana` / `samostalno skrbništvo`, `backup` / `sigurnosna kopija`, `node` / `čvor`, `email` / `e-pošta`.

Ponavljanja koja treba sačuvati:

- sigurnosna granica da se ne dijele privatni ključevi i pristup sredstvima;
- Value for Value pojašnjenje blizu konverzijskih točaka;
- kategorija, vrijeme čitanja, razina i povezani vodiči;
- standardni CTA `Primijenite na svoju situaciju` nakon vodiča.

## Preporučeni redoslijed provedbe

1. Donijeti odluku o statusu programa `Osobni Bitcoin standard`.
2. Očistiti redirect rute iz sitemapa i sve interne CTA-jeve prema njima.
3. Razdvojiti homepage i `/bitcoin-savjetovanje/` ili konsolidirati URL.
4. Ujednačiti „vi” oblik u headeru, sticky CTA-ju i homepageu.
5. Lokalizirati homepage terminologiju i napraviti mali terminološki style guide.
6. Popraviti pet H2 razmaka i numerički stil.
7. Ažurirati `verify:live` tako da ponovno bude pouzdan deploy gate.
8. Tek zatim napraviti selektivne vizualne dorade: hero toka na `/bitcoin-kao-novac/`, mobilni long-title clamp, table scroll hint i manji desktop whitespace na `/poduzetnici/`.
9. U drugom prolazu dodati anonimizirane dokaze rada ako postoje stvarni materijali i dopuštenje.

## Granica audita

Audit je obuhvatio renderirani live copy, strukturu poruka, CTA-jeve, međustraničnu konzistentnost, metadata prisutnost, desktop i mobilni layout te vizualni sustav. Nije bio potpuni pravni, porezni ni investicijski fact-check svake brojke i svakog vanjskog izvora u dugim financijskim i tehničkim vodičima. Za vremenski osjetljive tekstove označene su stranice koje trebaju zaseban periodični source audit.
