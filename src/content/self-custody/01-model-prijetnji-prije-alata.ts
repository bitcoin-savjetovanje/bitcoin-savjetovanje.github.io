import type { Guide } from "../guides"
import { PRIMARY_CTA } from "../site"

const threatModelSafetyNote =
  "Ovaj vodič postavlja okvir za procjenu prijetnji prije kupnje opreme ili instalacije softvera. Ne zamjenjuje provjeru vlastitog oporavka na testnoj mreži (Signet) s beznačajnim iznosima. Bitcoin savjetovanje nikada ne traži privatne ključeve, sigurnosne kopije novčanika (wallet backup datoteke), lozinke novčanika (wallet passphrase), početne riječi ni pristup uređajima."

export const modelPrijetnjiPrijeAlataGuide: Guide = {
  slug: "model-prijetnji-prije-alata",
  title:
    "Model prijetnji prije alata: kako razmišljati o Bitcoin sigurnosti iz prvih principa",
  eyebrow: "FAZA I · DIO 01 · PRVI PRINCIPI",
  seoTitle:
    "Model prijetnji prije alata: kako razmišljati o Bitcoin sigurnosti iz prvih principa",
  ogTitle:
    "Model prijetnji prije alata: kako razmišljati o Bitcoin sigurnosti iz prvih principa",
  ogDescription:
    "Zašto samostalna pohrana počinje životnim redom, popisom stvarnih prijetnji i vidljivim povjerenjem, a ne kupnjom hardverskog novčanika.",
  metaDescription:
    "Kako sastaviti vlastiti model prijetnji prije izbora novčanika, zašto složenost ima skrivenu cijenu i gdje se u taj okvir uklapa Bitcoin Core v32.1 na čistom Linuxu.",
  excerpt:
    "Samostalna pohrana nije kupnja posebnog uređaja, nego disciplina koja počinje pitanjem od čega se uopće branite — i jeste li za nju spremni prije nego što dotaknete ijedan ključ.",
  category: "Sigurnost i obitelj",
  difficulty: "Početno",
  freshness: "stabilno",
  theme: "security",
  order: 111,
  readingMinutes: 16,
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  securityReviewDate: "08.12.2026.",
  series: {
    id: "bitcoin-core-self-custody",
    phase: 1,
    phaseTitle: "Faza I · Prvi principi",
    part: 1,
    totalParts: 12,
    hubHref: "/vodici/bitcoin-core-samostalna-pohrana/",
    nextSlug: "hardverski-novcanici-ekonomija-sigurnosti",
  },
  cover: {
    webpSrc: "/images/self-custody/model-prijetnji-prije-alata-cover.webp",
    src: "/images/self-custody/model-prijetnji-prije-alata-cover.jpg",
    alt: "Isklesani vapnenački kompas i tri kamena utega na toplom lanenom papiru na osunčanom mediteranskom kamenom stolu",
    position: "50% 50%",
    caption:
      "Prije odabira uređaja ili softvera treba izmjeriti stvarne prijetnje, težinu posljedica i mjesta na kojima povjerenje ostaje vidljivo.",
    artPrompt:
      "A carved limestone compass and three distinct stone weights resting on warm linen paper on a sunlit Mediterranean stone desk overlooking calm Adriatic light, representing threat assessment before choosing tools. Mediterranean editorial still-life photography / book-cover aesthetic: warm Mediterranean limestone desk or stone table, soft natural coastal side light, linen paper, olive wood, brass, ceramic, stone, or physical mechanical objects as quiet metaphors. Landscape 3:2 framing. STRICTLY NO text, NO letters, NO numbers, NO words, NO screens with UI, NO glowing neon, NO cyberpunk/hacker aesthetic, NO Bitcoin coin renders or crypto logos, NO stock charts.",
  },
  visual: {
    type: "matrix",
    title: "Četiri domene koje morate riješiti prije kupnje prvog uređaja",
    caption:
      "Većina ljudi kupi uređaj protiv treće domene, a novac izgubi u prvoj, drugoj ili četvrtoj.",
    cells: [
      {
        badge: "01 · Vlastita pogreška",
        title: "Zaborav i loš oporavak",
        metric: "Najčešći gubitak",
        description:
          "Neprovjereni backup, izgubljena lozinka, pomiješane datoteke ili panika pri obnovi kad nešto pođe po zlu.",
        tone: "caution",
      },
      {
        badge: "02 · Kvar i okolina",
        title: "Otkaz medija i jedna lokacija",
        metric: "Predvidljivo",
        description:
          "Disk ili USB prestane raditi, požar ili poplava pogode jedinu kuću u kojoj stoje sve kopije.",
        tone: "default",
      },
      {
        badge: "03 · Napadač i opskrba",
        title: "Ciljanost, malware i firmware",
        metric: "Asimetrično",
        description:
          "Lažni softver, curenje popisa kupaca hardverskih novčanika, kompromitiran potpisnik ili presretanje na mreži.",
        tone: "caution",
      },
      {
        badge: "04 · Život i obitelj",
        title: "Nedostupnost ključne osobe",
        metric: "30+ godina",
        description:
          "Bolest, nesreća ili smrt bez jasne upute za prvi korak i bez odvojeno pohranjenih dijelova za oporavak.",
        tone: "accent",
      },
    ],
  },
  summary: {
    title: "Sažetak u jednoj minuti",
    items: [
      "Samostalna pohrana nije kupnja uređaja u kutiji, nego disciplina koja spaja izravnu kontrolu nad ključevima i stvarno razumijevanje kako se sustav obnavlja.",
      "Redoslijed je važan: proračun nulte osnove, izlazak iz duga, davanje, uravnotežena bilanca i razumijevanje volatilnosti dolaze prije napredne pohrane.",
      "Svaki alat skriva ili otkriva povjerenje; otvoreni kod sam po sebi nije dokaz da je itko dovoljno motiviran doista pregledao ključne dijelove.",
      "Složenost ima stvarnu cijenu: dodatni uređaji i slojevi često zamijene mali rizik napada daleko većim rizikom vlastite pogreške pri oporavku.",
      "Za ozbiljnu dugoročnu štednju preporučujem Bitcoin Core (serija v32.1) na čistom, namjenskom Debian Linuxu i općem hardveru, dok privremeno čuvanje ograničenog iznosa i vježba na Signetu imaju svoje mjesto dok gradite kompetenciju.",
    ],
  },
  intro: [
    "Ljudi u Bitcoinu gotovo uvijek kreću s krivog kraja. Kupe prvi iznos, pročitaju rečenicu »ne tvoji ključevi, ne tvoj bitcoin«, naruče specijalizirani hardverski novčanik, zapišu 24 riječi na papir ili čelik — i tek mjesecima kasnije shvate da i dalje imaju minus na kartici, da pri prvom padu cijene od 40 posto ne znaju što rade ili da nitko u njihovoj obitelji nema pojma kako bi došao do tog novca ako oni sutra završe u bolnici.",
    "Drugi naprave suprotnu pogrešku. Odmah slažu tri potpisnika različitih proizvođača u multisig prije nego što su ikad u životu obrisali i uspješno obnovili najobičniji testni novčanik. Kupe sigurnost koja na papiru izgleda neprobojno, a u praksi je toliko krhka da je jedan zaboravljeni detalj dovoljan za trajni gubitak.",
    "Oba ekstrema preskaču isto temeljno pitanje. Ne »koji uređaj kupiti«, nego: od čega se točno branim, kakav mi je financijski i životni red te gdje u sustavu zapravo živi moje povjerenje?",
  ],
  sections: [
    {
      heading: "Samostalna pohrana nije kupnja uređaja",
      body: [
        "U industriji Bitcoin novčanika udomaćila se tiha laž da samostalna pohrana počinje trenutkom kada vam poštar donese paketić s potpisnim uređajem. Kupite uređaj, prepišete niz engleskih riječi, potvrdite ekran i dobijete osjećaj da ste završili posao.",
        "Niste završili posao. Samo ste premjestili odgovornost na sebe, često bez razumijevanja što točno čuvate.",
        "Samostalna pohrana nije potrošački proizvod. Ona je disciplina koja spaja dvije stvari koje se ne smiju razdvajati: izravnu kontrolu nad privatnim ključevima i stvarno razumijevanje sustava koji te ključeve stvara, štiti, koristi i obnavlja. Kontrola bez razumijevanja ne daje sigurnost. Daje mogućnost da vlastiti bitcoin izgubite brže, tiše i trajnije nego što bi ga ikada mogla izgubiti burza.",
        "Kada osoba ne zna objasniti gdje su nastali njezini ključevi, što točno stoji u sigurnosnoj kopiji, što se događa ako uređaj sutra pregori i kako se bez njega vraća pristup sredstvima, ona ne provodi samostalnu pohranu. Ona izvodi kazalište samostalne pohrane. Posjedovanje kutijice s OLED ekranom nije kompetencija.",
      ],
      calloutTitle: "Dvije polovice bez kojih sustav puca",
      callout:
        "Izravna kontrola bez razumijevanja znači da ste jedna pogreška daleko od nepovratnog gubitka. Razumijevanje bez kontrole znači da i dalje ovisite o tuđoj dozvoli. Ozbiljna pohrana postoji tek tamo gdje su prisutne obje polovice.",
    },
    {
      heading: "Zašto samostalna pohrana nije nužno vaš prvi korak",
      body: [
        "Bitcoin pohrana ne živi u vakuumu odvojenom od ostatka vašeg života. Ona je tek šesti ili sedmi kat kuće čiji temelji moraju stajati prije nego što počnete birati brave.",
        "Moj osobni redoslijed je jasan: najprije proračun nulte osnove u kojem svaki euro unaprijed dobiva namjenu, zatim izlazak iz duga, sustavno davanje, uravnotežena neto imovina bez prenapregnute koncentracije te razumijevanje dugoročnog monetarnog trenda i volatilnosti Bitcoina. Tek nakon toga na red dolaze tehnička sigurnost, samostalna pohrana i nasljeđivanje.",
        "Sofisticiran novčanik neće popraviti izostanak proračuna. Neće vratiti potrošački kredit ni polugu kad tržište padne pedeset posto. Ako vas pad cijene tjera u paničnu prodaju ili ako svaki mjesec krpate rupe u tekućoj potrošnji, vaš najveći protivnik nije haker u sjeni niti propali proizvođač čipa. Vaš je najveći problem vlastiti financijski nered.",
        "Ovdje treba pošteno odgovoriti na očito pitanje: zar nije opasno ostaviti bitcoin kod skrbnika, makar i privremeno, dok učite? Jest. Skrbnički rizik je stvaran — pružatelj može propasti, zamrznuti račun, promijeniti pravila ili izgubiti vaše podatke. No loše izvedena samostalna pohrana početnika koji ne zna obnoviti novčanik nosi jednako realan rizik trajnog gubitka. Zato jasno razlikujem učenje na testnoj mreži (Signet) s bezvrijednim novčićima, privremeno držanje manjeg iznosa dok gradite disciplinu i zaštitu ozbiljne životne štednje. Privremeni skrbnik za ograničeni iznos dok vježbate oporavak može biti razumnija prijelazna odluka od samostalne pohrane na sreću.",
      ],
      orderedItems: [
        "Imam li proračun nulte osnove — znam li kamo ide svaki euro prije nego što uopće kupim Bitcoin?",
        "Jesam li bez potrošačkog duga i bez financijske poluge koja me može prisiliti na prodaju u najgorem trenutku?",
        "Razumijem li zašto držim Bitcoin — kao dugoročnu štednju i novac, a ne kao kratkoročnu okladu na sljedeći rast?",
        "Kako volatilnost utječe na moje odluke — mogu li mirno gledati pad od 40 ili 60 posto bez panike?",
        "Gradim li trajnu pohranu za idućih dvadeset godina ili samo reagiram na zadnji strah s društvenih mreža?",
      ],
      dataCards: [
        {
          value: "5 pitanja",
          label: "Prije prvog novčanika",
        },
        {
          value: "20–40 min",
          label: "Pisanje vlastitog modela prijetnji",
        },
        {
          value: "0 €",
          label: "Cijena testnih novčića na Signetu",
        },
        {
          value: "30+ god.",
          label: "Horizont na koji planirate oporavak",
        },
      ],
      visual: {
        type: "image-card",
        variant: "editorial-frame",
        title: "Prvo karta prijetnji, tek onda brava",
        webpSrc: "/images/self-custody/model-prijetnji-prije-alata-inline.webp",
        src: "/images/self-custody/model-prijetnji-prije-alata-inline.jpg",
        alt: "Mediteranski kameni stol s bilježnicom, mjedenim šestarom i jasnim razdvajanjem rizika prije odabira tehničkog rješenja",
        caption:
          "Alat rješava samo one prijetnje koje ste prethodno jasno imenovali. Sve ostale ostaju otvorene na drugoj strani sustava.",
      },
      link: {
        before: "Ako još niste složili prvi temelj osobnog standarda, počnite s vodičem",
        label: "Svaki euro ima namjenu",
        href: "/vodici/svaki-euro-ima-namjenu/",
        after: ".",
      },
    },
    {
      heading: "Kako napisati vlastiti model prijetnji prije izbora alata",
      body: [
        "Model prijetnji ne mora zvučati kao vojna doktrina. U praksi je to jedan list papira koji ispunite za dvadesetak minuta prije nego što otvorite ijednu internetsku trgovinu.",
        "Počinjete od popisa imovine i uloga. Koliki dio vaše neto imovine čini Bitcoin? Je li to iznos čiji bi vas gubitak samo naljutio ili bi vam srušio godine rada? Odvajate li novac za tekuću potrošnju od dugoročne obiteljske štednje? Tko tim sredstvima smije upravljati danas, a tko ih treba naslijediti ako vas sutra nema?",
        "Zatim na papir stavite stvarne protivnike i kvarove. Ne izmišljajte filmske scenarije o stranim obavještajnim službama dok ne riješite ono što ljude zapravo uništava svakog tjedna: pokvareni SSD ili USB stick, zaboravljena lozinka, nečitak papir, požar u jedinom stanu, zlonamjerni program na svakodnevnom računalu s kojeg skidate PDF-ove i pregledavate poštu, lažna podrška koja vas nagovori da upišete riječi, curenje adrese kupca kod proizvođača hardverskog novčanika ili supružnik koji nakon vaše smrti ne zna ni postoji li novčanik.",
        "Svaku stavku procijenite kroz dva stupca: kolika je stvarna vjerojatnost da se dogodi u vašem životu i kolika je posljedica ako se dogodi. Dva sata na tom papiru uštedjet će vam tisuće eura promašene opreme i godine lažnog osjećaja sigurnosti.",
      ],
      table: {
        columns: [
          "Prijetnja",
          "Stvarni mehanizam kvara",
          "Vjerojatnost / posljedica",
          "Što je rješava (a što ne)",
        ],
        rows: [
          [
            "Kvar hardvera ili medija",
            "Disk, USB ili potpisni uređaj jednostavno prestanu raditi nakon nekoliko godina.",
            "Visoka vjerojatnost · katastrofalna posljedica bez kopija",
            "Više neovisnih, testiranih sigurnosnih kopija na različitim medijima — ne kupnja »skupljeg« uređaja.",
          ],
          [
            "Vlastita pogreška i zaborav",
            "Izgubljena lozinka, krivo prepisana tajna, neprovjeren backup koji se nikad nije učitao.",
            "Visoka vjerojatnost · nepovratan gubitak",
            "Jednostavniji sustav, jasna dokumentacija, jaka nasumična lozinka (primjerice iz KeePassXC-a) i obvezna proba obnove prije uplate.",
          ],
          [
            "Jedna fizička katastrofa",
            "Požar, poplava ili provala u jedini dom u kojem držite i računalo i sve sigurnosne kopije.",
            "Srednja vjerojatnost · potpuni gubitak",
            "Geografsko razdvajanje kopija i odvojeno čuvanje pristupne fraze od datoteke novčanika.",
          ],
          [
            "Malware i lažna ažuriranja",
            "Zaraženo svakodnevno računalo, lažni instalacijski paket ili phishing stranica koja krade ključ.",
            "Visoka vjerojatnost · trenutna krađa",
            "Namjensko čisto računalo, provjera potpisa softvera i odvajanje online praćenja od offline potpisivanja.",
          ],
          [
            "Ciljanost i lanac opskrbe",
            "Specijalizirani Bitcoin uređaj otkriva vlasnika u bazi kupaca ili nosi skriveni propust u firmwareu.",
            "Niska do srednja · sustavna izloženost",
            "Opći ne-Bitcoin-specifični hardver, čisti Linux i široko provjereni Bitcoin Core umjesto boutique uređaja.",
          ],
          [
            "Nedostupnost ključne osobe",
            "Vlasnik umre ili ostane nesposoban, a obitelj ne zna prvi korak ni lokaciju dijelova sustava.",
            "Sigurna u dugom roku · trajno zaključana ušteđevina",
            "Obiteljski priručnik za prvi korak bez tajni, odvojena pohrana dijelova i godišnja vježba.",
          ],
        ],
      },
    },
    {
      heading: "Vidljivo protiv skrivenog povjerenja",
      body: [
        "Riječ »trustless« jedna je od najštetnijih riječi u edukaciji o Bitcoinu. Navikla je ljude da vjeruju kako kupnjom pravog uređaja ili upotrebom pravog pojma potpuno brišu povjerenje iz jednadžbe.",
        "Povjerenje ne možete svesti na nulu. Možete ga samo učiniti vidljivim ili ga sakriti pod tepih marketinga.",
        "Kada kupite zatvoreni ili poluzatvoreni uređaj sa sigurnim elementom, vlastitim firmwareom, pratećom aplikacijom i sustavom ažuriranja, vi i dalje nekome vjerujete. Vjerujete tvornici čipa, proizvođaču uređaja, postupku potpisa firmwarea, dostavnom lancu i činjenici da taj proizvod nitko nije zamijenio na putu do vaših vrata. Samo su vam rekli da se to zove »eliminacija povjerenja«.",
        "Ista zabluda prati rečenicu »ali kod je otvoren«. Otvoreni kod je nužan i dragocjen uvjet, ali nije certifikat da je kod netko doista i provjerio. U srpnju 2026. iskorišten je propust u generiranju entropije u Coldcard firmwareu koji je u javno dostupnom kodu postojao još od 2021. godine. Prema Coinkiteovoj vlastitoj tehničkoj objavi radilo se o programskoj grešci koja je oslabila generiranje početnih tajni, a naknadne analize blockchaina prijavile su oko 1.816 BTC povučenih s više od 5.200 adresa. Nitko nije morao ukrasti uređaj iz sefa niti probiti zračni jaz. Greška je godinama stajala na otvorenom dok je napadač nije naplatio.",
        "Zato je razlika između vidljivog i skrivenog povjerenja važnija od svake etikete na kutiji. U zdravom sustavu točno znate kome i čemu vjerujete — operacijskom sustavu, kriptografskoj knjižnici, potpisu izdanja, vlastitoj proceduri — i možete to povjerenje ograničiti i provjeriti. U lošem sustavu povjerenje je zamaskirano u magične riječi.",
      ],
      cards: [
        {
          title: "Skriveno povjerenje",
          text: "Oslanja se na ugled brenda, zatvoreni sigurni element, obećanje »air-gapped« čarolije i pretpostavku da je netko drugi već sve provjerio.",
        },
        {
          title: "Vidljivo povjerenje",
          text: "Imenuje svaku ovisnost — hardver, operacijski sustav, potpisani softver, izvor entropije, kopiju i lozinku — kako bi se svaka mogla ograničiti.",
        },
        {
          title: "Otvoreni kod bez ekonomije recenzije",
          text: "Mali repozitorij može biti javan godinama bez dovoljno motiviranih stručnjaka koji ga stalno napadaju i testiraju.",
        },
        {
          title: "Ekonomija recenzije Bitcoin Corea",
          text: "Na istom kodu ovise burze, rudari, skrbnici i pojedinci. Svaki pronađeni propust i svaki sat pregleda akumuliraju se u korist svih korisnika.",
        },
      ],
      calloutTitle: "Otvoreni kod nije isto što i pregledani kod",
      callout:
        "Kad vam netko kaže da uređaj ne traži povjerenje jer mu je firmware na GitHubu, pitajte tko ga plaća ili motivira da ga pregledava — i što se događa ako je napadač jedini koji je taj dio koda pročitao do kraja.",
    },
    {
      heading: "Sigurnosna i ekonomska cijena složenosti",
      body: [
        "Svaki put kad sustavu dodate još jedan uređaj, još jednu lozinku, još jedan standard izvoza ili još jednog potpisnika, napravili ste trgovinu. Smanjili ste jednu vrstu rizika — i gotovo uvijek povećali rizik da ćete vi ili vaša obitelj pogriješiti za deset ili dvadeset godina.",
        "Složenost vas košta i izvan same sigurnosti. Specijalizirani uređaji traže novac, kvare se, traže zamjene, ažuriranja firmwarea, kablove, prateće aplikacije i sate koje morate uložiti da biste sve držali usklađenim. U multi-vendor multisigu tu cijenu množite s tri različita ekosustava i tri različita lanca opskrbe.",
        "U Bitcoin kulturi godinama se miješaju dva potpuno različita pojma: praktičnost i jednostavnost. Aplikacija s tri klika i dvanaest riječi djeluje jednostavno, ali često je samo praktična jer je sakrila deset tehničkih pretpostavki o putanjama izvođenja, tipu skripte, poslužitelju i formatu oporavka.",
        "Prava jednostavnost za dugoročnu pohranu nije najmanji broj klikova na početku. Prava jednostavnost je najmanji skup pretpostavki koje morate održavati, razumjeti i moći ponoviti za trideset godina.",
      ],
    },
    {
      heading: "Zašto Bitcoin skrbništvo ne skalira kao trezor za zlato",
      body: [
        "Većina ljudi intuitivno prenosi sigurnosna pravila iz svijeta gotovine, nekretnina i zlata izravno u Bitcoin. Kupiš sef, zaključaš vrijednost u čelik, staviš bravu na vrata — problem riješen.",
        "Taj instinkt u Bitcoinu opasno vara zato što zlato i Bitcoin ključ nemaju istu fiziku.",
        "Da bi netko ukrao milijun eura u zlatu, mora znati gdje se trezor nalazi, fizički doći u prostor, probiti čelik, podići desetke kilograma metala i neopaženo ih iznijeti. Masa i trenje brane vlasnika. Bitcoin ključ je čista informacija. Nema težinu, ne zauzima volumen i ne traži kombi za bijeg. Ako napadač vidi vašu pločicu s 24 riječi tri sekunde kroz kameru mobitela, on nije odnio ništa iz ladice — a ipak već ima potpunu kopiju vaše imovine.",
        "Još gora je razlika na daljinu. Nitko ne može provaliti u deset tisuća zlatnih trezora odjednom iz druge države. U Bitcoinu jedan propust u generiranju slučajnosti, jedan kompromitirani firmware ili jedna ukradena baza adresa kupaca omogućuju napad na tisuće ljudi istodobno, bez ijednog razbijenog prozora. Zato prepoznatljiva metalna pločica s engleskim riječima i paket s logotipom Bitcoin tvrtke imaju potpuno drukčiji sigurnosni profil od šifrirane datoteke na običnom računalu.",
      ],
      table: {
        columns: [
          "Svojstvo",
          "Trezor za zlato",
          "Bitcoin ključ",
        ],
        rows: [
          [
            "Fizička masa i prijenos",
            "Teško, sporo i vidljivo pri iznošenju iz prostora.",
            "Bez mase; kopira se u sekundi pogledom, fotografijom ili datotekom.",
          ],
          [
            "Napad na daljinu",
            "Nemoguć bez fizičkog pristupa mjestu čuvanja.",
            "Skalira na tisuće žrtava odjednom preko mreže, softvera ili slabe entropije.",
          ],
          [
            "Prepoznatljivost",
            "Sef za zlato traži fizičku provalu i prijevoz mase — nitko ga ne može isprazniti jednim pogledom.",
            "24 riječi na čeliku odmah vrište »Bitcoin« i daju potpunu kontrolu bez provale.",
          ],
          [
            "Provjera da je još tu",
            "Morate fizički otvoriti vrata ili provjeriti inventar.",
            "Može se pratiti preko watch-only novčanika bez izlaganja privatnih ključeva.",
          ],
        ],
      },
    },
    {
      heading: "Gdje se u ovaj okvir uklapa Bitcoin Core v32.1 na čistom Linuxu",
      body: [
        "Kada sve prethodne principe stavite na stol — vidljivo povjerenje, nisku ciljanost, ekonomiju recenzije koda, kontrolu troškova i fizičku narav digitalnih ključeva — odgovor za ozbiljnu dugoročnu štednju postaje znatno jasniji nego što marketing sugerira.",
        "Moja izričita preporuka za dugoročnu Bitcoin štednju jest Bitcoin Core (aktualna serija v32.1) na čistom, namjenskom Debian Linux okruženju i općem, ne-Bitcoin-specifičnom hardveru. U tom modelu najprije učite jedan šifrirani descriptor novčanik na Signetu, dokazujete da znate obnoviti backup datoteku i odvojeno čuvati jaku lozinku, a kada iznos i model prijetnji to opravdavaju, odvajate online čvor s watch-only praćenjem od offline potpisnika kroz PSBT datoteke.",
        "Zašto baš to? Zato što običan laptop kupljen izvan Bitcoin lanca opskrbe ne najavljuje nikome što će štititi — vi ga tek nakon kupnje pretvarate u namjenski stroj. Zato što Bitcoin Core pregledava cijela Bitcoin ekonomija, a ne mali zatvoreni tim koji se natječe značajkama. I zato što kriptirana sigurnosna kopija novčanika i odvojena jaka lozinka ostaju strojne tajne koje čuvaju strojevi, umjesto da na papiru ili čeliku ostavljate prepoznatljive riječi koje jednim pogledom postaju donositeljski instrument.",
        "Najjači pošteni protuargument ovom pristupu glasi: opće računalo i puni operacijski sustav poput Linuxa imaju nemjerljivo širu softversku površinu napada od malog mikrokontrolera s jednom funkcijom, a od korisnika traže više discipline nego gotov hardverski novčanik.",
        "Taj je prigovor potpuno točan ako uspoređujete pažljivo izolirani hardverski novčanik s vašim svakodnevnim laptopom punim preglednika, proširenja i elektroničke pošte. Takva bi usporedba bila nepoštena i ja nikada ne bih preporučio čuvanje ozbiljne ušteđevine na svakodnevnom računalu. No čisti, minimalni Debian posvećen isključivo ovoj ulozi — bez suvišnih aplikacija i bez mrežne veze na potpisniku — drastično sužava tu površinu, a pritom uklanja specifičnu ciljanost i ovisnost o zatvorenim sigurnosnim elementima.",
        "Ipak, granica ostaje jasna: ako niste spremni uložiti nekoliko sati u čisto postavljanje sustava, vježbu na Signetu i stvarni test obnove, nemojte na ovakav sustav — a ni na neprovjereni hardverski novčanik — prebacivati svoju glavnu štednju. Dok ne steknete tu kompetenciju, ograničeni iznos kod provjerenog privremenog skrbnika uz paralelno vježbanje bez pravog novca poštenija je i sigurnija odluka.",
      ],
      link: {
        before: "Cjelovitu arhitekturu odvajanja uloga već sada možete vidjeti u vodiču",
        label: "Bitcoin Core Standard za dugoročnu štednju",
        href: "/vodici/bitcoin-core-standard/",
        after: ".",
      },
    },
    {
      heading: "Tehnički oslonac i provjereni izvori (Bitcoin Core v32.1)",
      body: [
        "Sve tehničke tvrdnje u ovom serijalu oslanjaju se na dokumentirano ponašanje Bitcoin Corea u aktualnoj seriji v32.1, uključujući dokumentaciju za descriptor novčanike, šifriranje privatnih ključeva (encryptwallet), izradu i obnovu sigurnosne kopije (backupwallet i restorewallet), putanju generiranja jake slučajnosti (random.cpp i key.cpp) te službene upute za offline PSBT potpisivanje.",
        "Za one koji žele minimalno, reproducibilno Debian okruženje bez ručnog slaganja svake postavke od nule, u kasnijim dijelovima serijala uspoređujemo i čisti DIY Debian s namjenskim slikama Vault (v0.9.0) i Node (v0.1.0-rc.5), uz obveznu provjeru kontrolnih zbrojeva i potpisa prije pokretanja.",
      ],
      showSecurityReviewDate: true,
      links: [
        {
          label: "Bitcoin Core 32.1 — službena objava izdanja",
          href: "https://bitcoincore.org/en/releases/32.1/",
        },
        {
          label: "Bitcoin Core 32.0.0 — službena RPC dokumentacija",
          href: "https://bitcoincore.org/en/doc/32.0.0/",
        },
        {
          label: "createwallet — descriptor i watch-only novčanici",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/createwallet/",
        },
        {
          label: "encryptwallet — zaštita privatnih ključeva lozinkom",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/encryptwallet/",
        },
        {
          label: "backupwallet — podržana izrada sigurnosne kopije novčanika",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/backupwallet/",
        },
        {
          label: "restorewallet — obnova novčanika iz sigurnosne kopije",
          href: "https://bitcoincore.org/en/doc/32.0.0/rpc/wallet/restorewallet/",
        },
        {
          label: "Managing Wallets (v32.1) — službene upute za backup i šifriranje",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/managing-wallets.md",
        },
        {
          label: "Offline Signing Tutorial (v32.1) — odvajanje online i offline uloge",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/doc/offline-signing-tutorial.md",
        },
        {
          label: "random.cpp (v32.1) — prikupljanje i miješanje entropije sustava",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/random.cpp",
        },
        {
          label: "key.cpp (v32.1) — generiranje privatnih ključeva kroz strong-random put",
          href: "https://github.com/bitcoin/bitcoin/blob/v32.1/src/key.cpp",
        },
        {
          label: "Bitcoin Core Vault v0.9.0 — izdanje i kontrolni zbrojevi",
          href: "https://github.com/btcpavao/bitcoin-core-vault-releases/releases/tag/v0.9.0",
        },
        {
          label: "Bitcoin Core Node v0.1.0-rc.5 — izdanje i kontrolni zbrojevi",
          href: "https://github.com/btcpavao/bitcoin-core-node-releases/releases/tag/v0.1.0-rc.5",
        },
      ],
    },
  ],
  checklist: {
    title: "Provjera prije nastavka",
    intro:
      "Prije nego što prijeđete na sljedeći dio o ekonomiji napada na hardverske novčanike, potvrdite ovih pet točaka na vlastitom primjeru:",
    items: [
      "Na papiru ste iskreno odgovorili na pet pitanja o proračunu, dugu, razlogu držanja i podnošenju volatilnosti.",
      "Odvojili ste iznos za učenje i svakodnevnu uporabu od iznosa koji predstavlja dugoročnu životnu ili obiteljsku štednju.",
      "Napisali ste vlastiti popis stvarnih prijetnji (kvar, zaborav, požar, krađa, malware, ciljanost, nedostupnost osobe) s procjenom vjerojatnosti i posljedica.",
      "Znate navesti svaku skrivenu pretpostavku povjerenja u svom sadašnjem ili planiranom novčaniku.",
      "Prihvaćate pravilo da nijedan pravi satoshi ne ulazi u novi sustav prije nego što na Signetu dokažete potpunu obnovu novčanika.",
    ],
  },
  practicalQuestion:
    "Kad bi vaš trenutačni uređaj večeras nestao u požaru ili se pokvario, koje točno stavke biste uzeli s drugih lokacija — i jeste li ikada u praksi dokazali da tim putem doista vraćate kontrolu nad sredstvima?",
  faq: [
    {
      question:
        "Znači li ovo da početnik uopće ne smije kupiti Bitcoin dok ne nauči Linux i Bitcoin Core?",
      answer:
        "Ne. Znači da ne smije miješati kupnju ili učenje s ozbiljnom dugoročnom samostalnom pohranom prije nego što svlada osnove. Možete držati ograničeni iznos kod provjerenog privremenog skrbnika dok na Signetu bez pravog novca vježbate instalaciju, šifriranje i obnovu novčanika.",
    },
    {
      question:
        "Ako već imam poznati hardverski novčanik i 24 riječi, trebam li odmah u panici sve premještati?",
      answer:
        "Nikada nemojte raditi sigurnosne migracije u panici. Žurba i strah proizvode najgore pogreške. Prvo pročitajte cijeli okvir, razumite gdje leže rizici postojećeg rješenja i tek nakon vježbe i provjerene obnove na čistom sustavu planirajte miran prijelaz.",
    },
    {
      question: "Zar Bitcoin Core ne može imati grešku kao i bilo koji drugi softver?",
      answer:
        "Može. Nijedan softver nije bez grešaka. Razlika je u ekonomiji recenzije i složenosti: Bitcoin Core je temelj na kojem počiva većina Bitcoin infrastrukture i zato privlači najdublju kontinuiranu provjeru na tržištu, umjesto da se sigurnosni pregled dijeli na desetke malih zatvorenih firmwarea.",
    },
    {
      question:
        "Zašto ne početi odmah s 2-od-3 multisigom ako je to »najviša razina sigurnosti«?",
      answer:
        "Zato što multisig nije nagrada za ozbiljnost, nego politika dijeljenja ovlasti koja sa sobom nosi tri uređaja, dodatne sigurnosne kopije, javne descriptore i složeniji oporavak. Tko nije svladao jedan potpis i njegovu obnovu, s multisigom najčešće povećava rizik vlastite pogreške.",
    },
    {
      question:
        "Što je sljedeći korak nakon što sastavim vlastiti model prijetnji?",
      answer:
        "U drugom dijelu ove faze seciramo zašto hardverski novčanici stvaraju specifičnu ekonomiju napada, ciljanost kupaca i ovisnost o lancu opskrbe u usporedbi s namjenskim općim računalom.",
    },
  ],
  safetyNote: threatModelSafetyNote,
  disclaimer:
    "Ovaj vodič je edukativan i prikazuje okvir za razmišljanje o sigurnosti prije odabira tehničkog rješenja. Ne sadrži upute za rad nad stvarnim sredstvima i ne zamjenjuje osobnu procjenu rizika ni pravno savjetovanje oko nasljeđivanja.",
  finalCta: PRIMARY_CTA,
  finalCtaTitle: "Želite provjeriti svoj model prijetnji prije nego što kupite opremu?",
  finalCtaPrompt:
    "U uvodnom razgovoru možemo zajedno proći kroz vaše uloge, stvarne rizike i redoslijed koraka prije nego što uložite novac ili vrijeme u krivi sustav. Ne šaljete i ne pokazujete privatne ključeve, sigurnosne kopije, lozinke, početne riječi ni iznose.",
  finalCtaNote:
    "Savjetovanje ne prima, ne čuva i ne rekonstruira vaše tajne niti ikada preuzima kontrolu nad bitcoinom.",
  relatedSlugs: [
    "hardverski-novcanici-ekonomija-sigurnosti",
    "samostalna-pohrana-ili-skrbnik",
    "bitcoin-core-standard",
    "sigurnost-ne-smije-ovisiti-samo-o-vama",
    "obiteljski-pristup-bitcoinu",
  ],
}
