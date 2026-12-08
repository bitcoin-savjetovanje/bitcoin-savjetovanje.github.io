import {
  Activity,
  Anchor,
  ArrowLeftRight,
  Banknote,
  Bitcoin,
  BookOpen,
  Briefcase,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  FileText,
  GitFork,
  HeartHandshake,
  HelpCircle,
  KeyRound,
  Landmark,
  Layers3,
  ListChecks,
  LockKeyhole,
  Network,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import type { Guide } from "@/content/guides"

export type TakeawayCard = {
  eyebrow: string
  text: string
  icon: LucideIcon
}

export type GuideMidBreak =
  | {
      type: "comparison"
      eyebrow: string
      title: string
      left: { label: string; items: string[] }
      right: { label: string; items: string[]; highlight?: boolean }
    }
  | {
      type: "flow"
      eyebrow: string
      title: string
      steps: Array<{ title: string; copy: string }>
    }
  | {
      type: "scenarios"
      eyebrow: string
      title: string
      items: Array<{ badge: string; title: string; copy: string }>
    }

const guideSummaryCardsBySlug: Record<string, TakeawayCard[]> = {
  "svaki-euro-ima-namjenu": [
    {
      eyebrow: "NAMJENA PRIJE POTROŠNJE",
      text: "Svaki euro dobiva jasnu ulogu čim sjedne na račun — prije nego što ga pojede navika ili impuls.",
      icon: Wallet,
    },
    {
      eyebrow: "VIDLJIVI BUDUĆI TROŠKOVI",
      text: "Godišnje i nepravilne obveze ulaze u plan unaprijed pa prestaju stvarati lažan osjećaj viška.",
      icon: Calendar,
    },
    {
      eyebrow: "MIRNA BITCOIN ODLUKA",
      text: "Tek kad je svaki tekući i budući trošak pokriven, znate koliko stvarno možete usmjeriti u Bitcoin.",
      icon: CheckCircle2,
    },
  ],
  "stvarni-visak": [
    {
      eyebrow: "STANJE NIJE VIŠAK",
      text: "Iznos na tekućem računu često već pripada registraciji, porezu, popravku ili rati duga.",
      icon: Scale,
    },
    {
      eyebrow: "DEFINICIJA VIŠKA",
      text: "Stvarni višak je novac bez druge namjene — ono što ostaje nakon obveza, budućih plaćanja i pričuve.",
      icon: Calculator,
    },
    {
      eyebrow: "ODRŽIVO ČEKANJE",
      text: "Bitcoin kupljen iz stvarnog viška ne morate prodavati na prvu hitnu situaciju ili pad cijene.",
      icon: Clock,
    },
  ],
  "prihod-nije-slobodan-novac": [
    {
      eyebrow: "BRUTO VS. SLOBODNO",
      text: "Visina prihoda ne govori koliko slobode imate ako je većina budućih uplata unaprijed obećana.",
      icon: Banknote,
    },
    {
      eyebrow: "PRVI KORAK",
      text: "Prije svake nove kupnje odvojite ono što pokriva obveze od malog dijela koji tek čeka odluku.",
      icon: Layers3,
    },
    {
      eyebrow: "MANJE PRITISKA",
      text: "Kad vidite koliko je prihoda stvarno slobodno, Bitcoin odluke postaju realne i bez stresa.",
      icon: ShieldCheck,
    },
  ],
  "prihvacanje-bitcoina-u-poslovanju": [
    {
      eyebrow: "LIKVIDNOST NA PRVOM MJESTU",
      text: "Poslovni novac za plaće, poreze i dobavljače ostaje odvojen od dugoročne rezerve tvrtke.",
      icon: Briefcase,
    },
    {
      eyebrow: "ODVOJENE EVIDENCIJE",
      text: "Poslovno primanje Bitcoina traži jasnu računovodstvenu evidenciju, pravila konverzije i ovlasti.",
      icon: FileText,
    },
    {
      eyebrow: "BEZ IMPROVISACIJE",
      text: "Uprava i financije moraju unaprijed znati tko potpisuje transakcije i gdje završava primitak.",
      icon: Users,
    },
  ],
  "starost-novca": [
    {
      eyebrow: "PROSTOR IZMEĐU RATA",
      text: "Starost novca mjeri koliko dana u prosjeku prođe od primitka prihoda do trenutka trošenja.",
      icon: Clock,
    },
    {
      eyebrow: "KRAJ ŽIVOTA OD PLAĆE DO PLAĆE",
      text: "Stariji novac znači da današnje račune plaćate prihodom od prošlog mjeseca, bez panike.",
      icon: Calendar,
    },
    {
      eyebrow: "ŠTIT ZA BITCOIN",
      text: "Što vam je pričuva dugotrajnija, manja je vjerojatnost da ćete dirati Bitcoin u lošem trenutku.",
      icon: ShieldCheck,
    },
  ],
  "dca-nije-dovoljan": [
    {
      eyebrow: "NAVIKA VS. SUSTAV",
      text: "Redovita kupnja smanjuje impulzivnost, ali ne provjerava imate li pričuvu, dug ili skori trošak.",
      icon: Activity,
    },
    {
      eyebrow: "IZNOS IZ VIŠKA",
      text: "Pravo pravilo kupnje proizlazi iz proračuna nulte osnove i stvarnog viška, ne iz fiksne navike.",
      icon: Calculator,
    },
    {
      eyebrow: "CIJELI KRUG",
      text: "Uz akumulaciju trebate jasna pravila skrbništva, hitne pričuve i obiteljskog kontinuiteta.",
      icon: Compass,
    },
  ],
  "dug-je-buduci-novac": [
    {
      eyebrow: "OBEĆANI RAD",
      text: "Dug nije samo stavka u tablici — to je budući rad i vrijeme koje ste već unaprijed potrošili.",
      icon: Clock,
    },
    {
      eyebrow: "DVA STANJA UMA",
      text: "Život u dugu skraćuje vremenski horizont; život bez duga vraća strpljenje i mirnu procjenu.",
      icon: Scale,
    },
    {
      eyebrow: "VIDLJIVA BILANCA",
      text: "Sve obveze moraju biti u istoj slici s Bitcoinom kako dug ne bi tiho upravljao odlukama.",
      icon: ListChecks,
    },
  ],
  "od-duga-prema-vlasnistvu": [
    {
      eyebrow: "FIAT POTICAJ",
      text: "Mekani novac nagrađuje zaduživanje i potrošnju danas, ali stvara trajnu ovisnost o tuđem roku.",
      icon: ArrowLeftRight,
    },
    {
      eyebrow: "TVRDI TEMELJ",
      text: "Vlasništvo znači graditi imovinu i pričuvu bez tuđeg potraživanja na vaš budući prihod.",
      icon: Anchor,
    },
    {
      eyebrow: "POSTUPNI PRIJELAZ",
      text: "Izlazak iz potrošačkog duga vraća kontrolu nad vremenom i mijenja način na koji štedite.",
      icon: TrendingUp,
    },
  ],
  "dug-ili-bitcoin": [
    {
      eyebrow: "VIŠE OD KAMATE",
      text: "Odluka između otplate duga i kupnje Bitcoina nije samo računica — to je izbor između nemira i mira.",
      icon: Scale,
    },
    {
      eyebrow: "PRISILA PRODAJE",
      text: "Mjesečna rata ne čeka tržišni ciklus i može vas natjerati da prodate Bitcoin kad to ne želite.",
      icon: ShieldAlert,
    },
    {
      eyebrow: "JEDNOSTAVNO PRAVILO",
      text: "Ako vas obveza pritišće i skraćuje horizont čekanja, čišćenje duga ima prednost pred novim rizikom.",
      icon: CheckCircle2,
    },
  ],
  "ne-zaduzujte-se-za-bitcoin": [
    {
      eyebrow: "FIAT PONAŠANJE",
      text: "Kupnja Bitcoina na kredit unosi polugu i prisilu u štednju koja po prirodi traži strpljenje.",
      icon: ShieldAlert,
    },
    {
      eyebrow: "SAMO STVARNI VIŠAK",
      text: "Bitcoin kupljen novcem koji vam stvarno ostaje ne može vas slomiti ni u dubokom padu tržišta.",
      icon: Wallet,
    },
    {
      eyebrow: "VRIJEME NA VAŠOJ STRANI",
      text: "Bez duga na Bitcoinu, svako razdoblje čekanja ostaje potpuno pod vašom kontrolom.",
      icon: Clock,
    },
  ],
  "davanje-u-proracunu-nulte-osnove": [
    {
      eyebrow: "NAMJERNO DAVANJE",
      text: "Kad je davanje planirano u proračunu, ne ovisi o grižnji savjesti ni slučajnom ostatku.",
      icon: HeartHandshake,
    },
    {
      eyebrow: "RED PRIJE VELIKODUŠNOSTI",
      text: "Redoslijed je jasan: prvo stabilan proračun i izlazak iz pritiska duga, zatim otvorena ruka.",
      icon: ListChecks,
    },
    {
      eyebrow: "MJERA NOVCA",
      text: "U tvrdom novcu davanje čuva odnos prema ljudima i podsjeća čemu novac zapravo služi.",
      icon: Users,
    },
  ],
  "davanje-bez-duga": [
    {
      eyebrow: "IZ SLOBODE, NE IZ DUGA",
      text: "Davanje koje stvara novi vlastiti dug ili neplaćene račune nije održivo ni za koga.",
      icon: Scale,
    },
    {
      eyebrow: "MALO I REDOVITO",
      text: "Skroman, unaprijed određen iznos iz stvarnog viška donosi više mira nego povremeni impulzivni potezi.",
      icon: CheckCircle2,
    },
    {
      eyebrow: "JEDNOSTAVNA GRANICA",
      text: "Znati reći ne kada proračun ne dopušta štiti sposobnost da dugoročno pomažete drugima.",
      icon: ShieldCheck,
    },
  ],
  "novac-dolazi-od-ljudi": [
    {
      eyebrow: "NOVAC KAO ODNOS",
      text: "Iza svake uplate stoje stvarni ljudi, povjerenje i vrijednost koju ste nekome stvorili.",
      icon: Users,
    },
    {
      eyebrow: "RAVNOTEŽA SUSTAVA",
      text: "Štednja bez ikakvog davanja zatvara sustav; davanje vraća fokus na stvarne potrebe oko vas.",
      icon: HeartHandshake,
    },
    {
      eyebrow: "PRAKTIČNA PRIMJENA",
      text: "Odredite kome, zašto i koliko izdvajate kako bi odluka bila mirna i transparentna u obitelji.",
      icon: Compass,
    },
  ],
  "kada-bitcoin-postane-distrakcija": [
    {
      eyebrow: "CIJENA SVAKIH SAT VREMENA",
      text: "Stalno praćenje tečaja i vijesti krade pažnju s posla, odnosa i stvari koje stvaraju prihod.",
      icon: Activity,
    },
    {
      eyebrow: "POSTAVLJEN SUSTAV",
      text: "Dobar Bitcoin standard radi u pozadini s jasnim pravilima i ne traži svakodnevno gledanje grafikona.",
      icon: Compass,
    },
    {
      eyebrow: "FOKUS NA RAD",
      text: "Vaša najveća prednost u Bitcoinu često nije pametnije nagađanje, nego miran rad i stabilan priljev.",
      icon: Briefcase,
    },
  ],
  "niste-zakasnili-u-bitcoin": [
    {
      eyebrow: "USPJEŠNIJA PITANJA",
      text: "Žaljenje za 2013. ili 2017. ne rješava današnju bilancu — jedino važno je kakav sustav gradite danas.",
      icon: Compass,
    },
    {
      eyebrow: "PRIHOD I PRAVILA",
      text: "Prava prednost dolazi iz uređenog viška, strpljenja i sigurnosti, a ne iz nostalgije za niskom cijenom.",
      icon: TrendingUp,
    },
    {
      eyebrow: "SLJEDEĆI KORAK",
      text: "Jedan jasan godišnji plan vrjedniji je od tisuću sati naknadne pameti.",
      icon: CheckCircle2,
    },
  ],
  "bitcoin-nije-kripto-portfelj": [
    {
      eyebrow: "MONETARNI STANDARD",
      text: "Bitcoin rješava problem čvrstog, neutralnog novca — nije tek prva stavka u košarici špekulativnih tokena.",
      icon: Bitcoin,
    },
    {
      eyebrow: "KONCENTRACIJA FOKUSA",
      text: "Širenje na desetke altcoina povećava sigurnosnu površinu napada i razvodnjava odgovornost.",
      icon: ShieldAlert,
    },
    {
      eyebrow: "JEDNOSTAVNIJE SKRBNIŠTVO",
      text: "Jedan čisti Bitcoin sustav obitelj može razumjeti i održavati godinama bez tehničkog kaosa.",
      icon: KeyRound,
    },
  ],
  "bitcoin-kao-novac": [
    {
      eyebrow: "ULOGA NOVCA",
      text: "Bitcoin nije proizvodna imovina ni lutrija — u osobnoj bilanci ima ulogu dugoročnog tvrdog novca.",
      icon: Bitcoin,
    },
    {
      eyebrow: "KUPOVNA MOĆ I ŽIVOT",
      text: "Nije važno samo koliko jedinica imate, nego koliko mjeseci života i slobode taj novac može pokriti.",
      icon: Landmark,
    },
    {
      eyebrow: "POVEZANOST S PRORAČUNOM",
      text: "Tek kad pravila određuju kad Bitcoin ulazi i kad se troši, on postaje primarni novac u praksi.",
      icon: ArrowLeftRight,
    },
  ],
  "pozitivni-neto-priljev": [
    {
      eyebrow: "MJESEC NA SVOJIM NOGAMA",
      text: "Održiv Bitcoin standard počinje onda kad prihodi redovito pokrivaju troškove bez zaduživanja.",
      icon: TrendingUp,
    },
    {
      eyebrow: "MANJE PRISILE",
      text: "Pozitivan mjesečni tok znači da Bitcoin nikad nije hitna zakrpa za tekući minus.",
      icon: ShieldCheck,
    },
    {
      eyebrow: "PROSJEK TRI MJESECA",
      text: "Pratite priljeve i odljeve kroz tromjesečje kako biste vidjeli stvarni trend svoje likvidnosti.",
      icon: Calculator,
    },
  ],
  "digitalni-kredit-nije-bitcoin": [
    {
      eyebrow: "VLASNIŠTVO VS. OBEĆANJE",
      text: "Kreditni ili prinosni proizvodi nose rizik druge strane i ugovora — oni nisu samostalno držani Bitcoin.",
      icon: Scale,
    },
    {
      eyebrow: "CIJENA PRINOSA",
      text: "Svaki prinos na Bitcoin dolazi iz kreditnog, pravnog ili tržišnog rizika koji preuzimate zauzvrat.",
      icon: ShieldAlert,
    },
    {
      eyebrow: "ČISTA PODJELA",
      text: "Ako koristite financijske instrumente, nikad ih nemojte miješati s temeljnom novčanom pričuvom.",
      icon: Layers3,
    },
  ],
  "digitalni-kredit-bitcoin-saylor": [
    {
      eyebrow: "TRŽIŠTE KAPITALA",
      text: "Rizničke kompanije i povlašteni instrumenti grade sloj kapitala iznad Bitcoina, ali uvode korporativne rizike.",
      icon: Landmark,
    },
    {
      eyebrow: "VIŠE OD MNAV-A",
      text: "Kod vrednovanja takvih struktura treba gledati cijelu strukturu duga, dospijeća i likvidnosti.",
      icon: Calculator,
    },
    {
      eyebrow: "TEMELJ OSTAJE ISTI",
      text: "Za osobnu slobodu i obiteljski mir temelj i dalje čini pravi, samostalno čuvani Bitcoin.",
      icon: KeyRound,
    },
  ],
  "uskladivanje-kupovne-moci-bitcoina": [
    {
      eyebrow: "PRAVILO PRIJE CIKLUSA",
      text: "Odluke kad trošiti ili rebalansirati donose se na papiru dok je tržište mirno, ne na vrhuncu euforije.",
      icon: FileText,
    },
    {
      eyebrow: "RAST I PAD KAO TEST",
      text: "Kad kupovna moć snažno poraste ili padne, unaprijed zapisana pravila štite i životni standard i pričuvu.",
      icon: Activity,
    },
    {
      eyebrow: "RAVNOTEŽA S OBVEZAMA",
      text: "Pratite omjer likvidnih eura i Bitcoina u odnosu na stvarne životne ciljeve u iduće dvije godine.",
      icon: Scale,
    },
  ],
  "cijena-kao-mjera-vremena": [
    {
      eyebrow: "CIJENA U SATIMA RADA",
      text: "Promatranje troškova kroz sate rada ili kupovnu moć mijenja što doživljavate kao skupo ili jeftino.",
      icon: Clock,
    },
    {
      eyebrow: "VREMENSKI HORIZONT",
      text: "Tvrdi novac prirodno produžuje horizont planiranja i potiče strpljenje umjesto brze potrošnje.",
      icon: TrendingUp,
    },
    {
      eyebrow: "JASNIJI PRIORITETI",
      text: "Kad svaka potrošnja ima alternativu u očuvanom vremenu, lakše birate ono što vam zaista treba.",
      icon: Compass,
    },
  ],
  "saylor-bitcoin-ciklus-ponuda-potraznja": [
    {
      eyebrow: "NOVI POKRETAČI POTRAŽNJE",
      text: "Nakon nekoliko prepolovljenja nagrade, neto priljevi kapitala i institucija sve više oblikuju tržišne cikluse.",
      icon: TrendingUp,
    },
    {
      eyebrow: "RAZUMIJEVANJE VOLATILNOSTI",
      text: "Šira baza kupaca mijenja ritam ciklusa, ali ne uklanja snažne korekcije na putu.",
      icon: Activity,
    },
    {
      eyebrow: "OSOBNA STRATEGIJA",
      text: "Makro analize su zanimljiv kontekst, no osobne odluke i dalje se oslanjaju na likvidnost i pričuvu.",
      icon: ShieldCheck,
    },
  ],
  "ne-cekajte-savrseno-dno-bitcoina": [
    {
      eyebrow: "ILUZIJA TAJMINGA",
      text: "Čekanje „savršenog dna” najčešće završava tako da propustite cijeli ciklus ili kupujete iz panike.",
      icon: Clock,
    },
    {
      eyebrow: "SUSTAV POBJEĐUJE SREĆU",
      text: "Redovito ulaganje iz stvarnog viška uklanja stres pogađanja točnog dana na grafikonu.",
      icon: CheckCircle2,
    },
    {
      eyebrow: "SPREMNOST NA PAD",
      text: "Umjesto lova na dno, osigurajte da vaš proračun bez problema izdrži i dulje razdoblje niže cijene.",
      icon: ShieldCheck,
    },
  ],
  "novac-kapital-potrosnja": [
    {
      eyebrow: "TRI RAZLIČITE ULOGE",
      text: "Novac čuva kupovnu moć, potrošna dobra služe za život, a proizvodna imovina stvara novi tok vrijednosti.",
      icon: Layers3,
    },
    {
      eyebrow: "POGREŠNO MIJEŠANJE",
      text: "Problemi nastaju kad potrošnju nazivamo investicijom ili od novca očekujemo da zamijeni vlastiti rad.",
      icon: Scale,
    },
    {
      eyebrow: "ČISTA BILANCA",
      text: "Jasno odvajanje ove tri kategorije odmah pokazuje gdje vam nedostaje likvidnosti, a gdje produktivnosti.",
      icon: Calculator,
    },
  ],
  "bitcoin-u-neto-imovini": [
    {
      eyebrow: "CJELOVIT POGLED",
      text: "Bitcoin ne živi u vakuumu — promatrajte ga zajedno s nekretninom, gotovinom, poslom i svim dugovima.",
      icon: Landmark,
    },
    {
      eyebrow: "BEZ UNIVERZALNOG POSTOTKA",
      text: "Pravi udio Bitcoina ovisi o vašem roku, stabilnosti prihoda, obitelji i spremnosti na volatilnost.",
      icon: Compass,
    },
    {
      eyebrow: "JEDNOSTAVNA PROVJERA",
      text: "Dobar omjer je onaj uz koji mirno spavate i ne morate mijenjati plan pri svakom pomaku tržišta.",
      icon: CheckCircle2,
    },
  ],
  "pravilo-trecina": [
    {
      eyebrow: "TRI STUPA BILANCE",
      text: "Pravilo trećina dijeli fokus između tvrdog novca, produktivne imovine/posla i nekretnine ili likvidne sigurnosti.",
      icon: Layers3,
    },
    {
      eyebrow: "ORIJENTIR, NE DOGMA",
      text: "Svrha modela nije kruto matematičko rezanje, nego sprečavanje da jedna kategorija potpuno pojede ostale.",
      icon: Scale,
    },
    {
      eyebrow: "PRILAGODBA KROZ ŽIVOT",
      text: "Omjeri se prirodno mijenjaju s godinama, obiteljskim obvezama i fazom poslovanja.",
      icon: Clock,
    },
  ],
  "bitcoin-kao-stopa-prepreke": [
    {
      eyebrow: "NOVA MJERNA LETVICA",
      text: "Svaka nova poslovna ili ulagačka ideja uspoređuje se s jednostavnom alternativom: držanjem samog Bitcoina.",
      icon: Scale,
    },
    {
      eyebrow: "MANJE LOŠIH PROJEKATA",
      text: "Visoka stopa prepreke čisti suvišne projekte koji traže puno truda i rizika za slab stvarni prinos.",
      icon: ShieldCheck,
    },
    {
      eyebrow: "PRILAGOĐENO RIZIKU",
      text: "Prednost dobivaju projekti koji grade vještine, novčani tok i slobodu koju novac sam ne može kupiti.",
      icon: TrendingUp,
    },
  ],
  "bitcoin-etfovi-i-riznicke-kompanije": [
    {
      eyebrow: "IZLOŽENOST VS. POSJED",
      text: "ETF i dionice rizničkih tvrtki daju financijsku izloženost cijeni, ali ne daju samostalno skrbništvo nad Bitcoinom.",
      icon: Landmark,
    },
    {
      eyebrow: "DODATNI SLOJ RIZIKA",
      text: "Uključuju rizik skrbnika, burze, menadžmenta, poluge i lokalnih pravila poreza ili pristupa.",
      icon: ShieldAlert,
    },
    {
      eyebrow: "GDJE IMAJU MJESTO",
      text: "Mogu poslužiti u specifičnim mirovinskim ili korporativnim okvirima, ali ne zamjenjuju vlastite ključeve.",
      icon: KeyRound,
    },
  ],
  "zaba-bitcoin-etf-certifikat": [
    {
      eyebrow: "CERTIFIKAT NIJE BITCOIN",
      text: "Bankovni certifikat prati cijenu putem posrednika i izdavatelja — kupac ne posjeduje stvarni Bitcoin ni ključeve.",
      icon: FileText,
    },
    {
      eyebrow: "TROŠKOVI I KREDITNI RIZIK",
      text: "Uz tržišno kretanje cijene nosite naknade strukture, uvjete trgovanja i rizik izdavatelja certifikata.",
      icon: ShieldAlert,
    },
    {
      eyebrow: "SVJESNA USPOREDBA",
      text: "Prije odluke usporedite porezni i praktični kompromis certifikata sa samostalnim skrbništvom.",
      icon: Scale,
    },
  ],
  "bitcoin-bilanca-pojacana-izlozenost": [
    {
      eyebrow: "POLUGA U OBA SMJERA",
      text: "Kombinacija duga i Bitcoina pojačava dobitke u rastu, ali drastično smanjuje otpornost u padu tržišta.",
      icon: Activity,
    },
    {
      eyebrow: "ROK DOSPIJEĆA JE KLJUČAN",
      text: "Nije dovoljno biti u pravu dugoročno ako kratkoročna obveza dospije usred duboke korekcije.",
      icon: Clock,
    },
    {
      eyebrow: "SIGURNOSNA MARŽA",
      text: "Svaka bilanca s obvezama mora preživjeti najteži scenarij bez prisilne prodaje temeljne imovine.",
      icon: ShieldCheck,
    },
  ],
  "sigurnost-ne-smije-ovisiti-samo-o-vama": [
    {
      eyebrow: "LJUDSKA TOČKA KVARA",
      text: "Najslabiji dio većine sustava nije kriptografija, nego činjenica da samo jedna osoba zna kako sve radi.",
      icon: Users,
    },
    {
      eyebrow: "KONTINUITET BEZ OTKRIVANJA TAJNI",
      text: "Obitelj mora znati gdje su upute i tko je kontakt — bez da svakodnevno ima pristup ključevima.",
      icon: KeyRound,
    },
    {
      eyebrow: "TESTIRAN KORAK",
      text: "Dobar plan oporavka provjeren je s osobom od povjerenja dok su svi mirni i zdravi.",
      icon: CheckCircle2,
    },
  ],
  "bitcoin-core-standard": [
    {
      eyebrow: "VLASTITA PROVJERA",
      text: "Referentni klijent i vlastiti čvor uklanjaju potrebu za tuđim poslužiteljima i nepoznatim posrednicima.",
      icon: Server,
    },
    {
      eyebrow: "ODVOJENE ULOGE",
      text: "Offline potpisnik, online watch-only koordinator i provjerene kopije datoteke novčanika imaju strogo odvojene zadaće.",
      icon: LockKeyhole,
    },
    {
      eyebrow: "PROVJEREN OPORAVAK",
      text: "Sigurnosne kopije i lozinke čuvaju se odvojeno, s jasnim postupkom obnove bez oslanjanja na jednu točku kvara.",
      icon: ShieldCheck,
    },
  ],
  "samostalna-pohrana-ili-skrbnik": [
    {
      eyebrow: "SPEKTAR ODGOVORNOSTI",
      text: "Odabir između skrbnika, jednostavnog i višepotpisnog modela je izbor između rizika treće strane i osobnog rizika greške.",
      icon: Scale,
    },
    {
      eyebrow: "SLOŽENOST KOJA SE MOŽE NOSITI",
      text: "Napredniji model nije automatski sigurniji ako ga vlasnik ili obitelj ne znaju pouzdano obnoviti.",
      icon: Layers3,
    },
    {
      eyebrow: "PRIJELAZ PO FAZAMA",
      text: "Kako raste vrijednost i iskustvo, sustav možete mirno nadograđivati jasnim koracima bez naglih skokova.",
      icon: Compass,
    },
  ],
  "obiteljski-pristup-bitcoinu": [
    {
      eyebrow: "JEDNOSTAVAN PRVI KORAK",
      text: "Partner ili nasljednici moraju imati jasan, razumljiv pisani trag bez tehničkog žargona.",
      icon: FileText,
    },
    {
      eyebrow: "ODVOJENA MJESTA",
      text: "Dokumentacija objašnjava strukturu i lokacije, ali nikad ne drži sve dijelove za pristup na jednom mjestu.",
      icon: LockKeyhole,
    },
    {
      eyebrow: "PRAVNI OKVIR",
      text: "Tehnički plan pristupa prati i uredno dogovorena pravna strana nasljeđivanja s odvjetnikom.",
      icon: Users,
    },
  ],
  "poslovni-bitcoin-nije-privatni-bitcoin": [
    {
      eyebrow: "STROGO ODVAJANJE",
      text: "Poslovni i osobni Bitcoin nikad ne dijele isti novčanik, iste kopije niti istu dokumentaciju.",
      icon: Layers3,
    },
    {
      eyebrow: "JASNE OVLASTI",
      text: "U tvrtki mora biti zapisano tko odobrava prijenos, kako se čuva pristup i što se događa pri promjeni uprave.",
      icon: Briefcase,
    },
    {
      eyebrow: "REVIZIJSKI TRAG",
      text: "Odvojena evidencija štiti tvrtku i vlasnika pred računovodstvom, bankama i poreznim nadzorom.",
      icon: ShieldCheck,
    },
  ],
  "nadogradnja-bitcoin-kriptografije": [
    {
      eyebrow: "BEZ HITNOG NAPADA",
      text: "Nijedan bitcoin nije ukraden i nijedna brava nije probijena; rasprava je preventivna priprema za budućnost.",
      icon: ShieldCheck,
    },
    {
      eyebrow: "KOMPROMIS U TIJEKU",
      text: "Prijedlog novih adresa izazvao je raspravu o očuvanju stare brave uz postupnu pripremu postkvantne zaštite.",
      icon: GitFork,
    },
    {
      eyebrow: "DUGOROČNA OTPORNOST",
      text: "Aktivno financiranje razvoja i uključivanje institucija dugoročno smanjuje neizvjesnost oko kvantne sigurnosti.",
      icon: Cpu,
    },
  ],
  "zasto-ne-podrzavam-bip-110-prostor-u-bloku-i-buducnost-bitcoina-kao-novca": [
    {
      eyebrow: "NOVAC NA VIŠE SLOJEVA",
      text: "Osnovni sloj ne može podnijeti svako plaćanje svijeta — potrebni su agregirani slojevi iznad tvrdog temelja.",
      icon: Layers3,
    },
    {
      eyebrow: "POLITIKA VS. KONSENZUS",
      text: "Ugrađivanje trajnih ograničenja za podatke u konsenzus rizično je za neutralnost i buduće sigurnosne slojeve.",
      icon: Scale,
    },
    {
      eyebrow: "ZAŠTITA KONSENZUSA",
      text: "Najveća snaga Bitcoina ostaje jednostavan, predvidljiv i teško promjenjiv osnovni protokol.",
      icon: Anchor,
    },
  ],
}

const guideMidBreaksByCategory: Record<Guide["category"], GuideMidBreak> = {
  "Osobni proračun nulte osnove": {
    type: "flow",
    eyebrow: "REDOSLIJED U PRAKSI",
    title: "Kako novac prolazi kroz uredan proračun",
    steps: [
      {
        title: "Popis stvarnog stanja",
        copy: "Zbrojite sve tekuće račune i odvojite iznose koji već pripadaju skorim računima i godišnjim troškovima.",
      },
      {
        title: "Namjena prije odluke",
        copy: "Svakom euru unaprijed dodijelite ulogu — tek na kraju ostaje jasan, neobvezani stvarni višak.",
      },
      {
        title: "Mirna Bitcoin pričuva",
        copy: "Bitcoin kupujete isključivo iz dijela koji vam ne treba za tekući život ni hitne troškove.",
      },
    ],
  },
  "Život bez duga": {
    type: "comparison",
    eyebrow: "USPOREDBA STANJA",
    title: "Razlika između života u dugu i čistog temelja",
    left: {
      label: "Pod pritiskom duga",
      items: [
        "Budući rad je unaprijed obećan tuđem roku",
        "Mjesečna rata diktira kad morate do gotovine",
        "Svaki pad tržišta stvara nervozu i prisilu",
      ],
    },
    right: {
      label: "Bez potrošačkog duga",
      items: [
        "Prihod ostaje slobodan za vaše prioritete",
        "Bitcoin odluke donosite iz viška i mira",
        "Imate vremena čekati kroz pune cikluse",
      ],
      highlight: true,
    },
  },
  Davanje: {
    type: "flow",
    eyebrow: "TRI KORAKA ZDRAVOG DAVANJA",
    title: "Od reda u bilanci do otvorene ruke",
    steps: [
      {
        title: "Uređen temelj",
        copy: "Tekući računi, obveze i osnovna pričuva pokriveni su bez stvaranja novog duga.",
      },
      {
        title: "Unaprijed određena mjera",
        copy: "Davanje dobiva svoju tihu stavku u proračunu umjesto da ovisi o slučaju ili grižnji savjesti.",
      },
      {
        title: "Odnos prije broja",
        copy: "Sredstva usmjeravate ondje gdje stvarno pomažu ljudima i čuvaju zahvalnost u svakodnevici.",
      },
    ],
  },
  "Bitcoin kao novac": {
    type: "comparison",
    eyebrow: "DVA POGLEDA NA BITCOIN",
    title: "Špekulativna pozicija naspram primarnog novca",
    left: {
      label: "Izdvojena oklada",
      items: [
        "Praćenje cijene bez povezanosti s proračunom",
        "Kupnja ili prodaja pod utjecajem vijesti",
        "Bez pravila za likvidnost i pričuvu",
      ],
    },
    right: {
      label: "Bitcoin kao novac",
      items: [
        "Jasna uloga uz operativni saldo u eurima",
        "Pravila akumulacije i trošenja zapisana unaprijed",
        "Samostalno skrbništvo i obiteljski kontinuitet",
      ],
      highlight: true,
    },
  },
  "Neto imovina": {
    type: "scenarios",
    eyebrow: "TRI ULOGE IMOVINE",
    title: "Kako svaka stavka u bilanci radi svoj posao",
    items: [
      {
        badge: "01 · NOVAC",
        title: "Očuvanje kupovne moći",
        copy: "Bitcoin i operativna likvidnost štite slobodu izbora i kupovnu moć bez rizika druge strane.",
      },
      {
        badge: "02 · KAPITAL",
        title: "Stvaranje novčanog toka",
        copy: "Posao, vještine, oprema i produktivna imovina proizvode novu vrijednost i stabilan prihod.",
      },
      {
        badge: "03 · POTROŠNJA",
        title: "Dom i svakodnevni život",
        copy: "Trošak stanovanja i životnih dobara jasno odvajamo od investicijskih obećanja.",
      },
    ],
  },
  "Vrijeme i volatilnost": {
    type: "flow",
    eyebrow: "KROZ CIKLUSE BEZ PANIKE",
    title: "Kako se donose odluke kad cijena snažno oscilira",
    steps: [
      {
        title: "Odvojite horizont",
        copy: "Novac za idućih 12–24 mjeseca ostaje izvan kratkoročne volatilnosti u sigurnoj likvidnosti.",
      },
      {
        title: "Čitajte zapisano pravilo",
        copy: "Umjesto improvizacije na vijesti, provjerite kriterije koje ste zapisali kad je tržište bilo mirno.",
      },
      {
        title: "Djelujte postupno",
        copy: "Prilagodbe su male, mjerljive i uvijek u službi dugoročne stabilnosti života.",
      },
    ],
  },
  "Sigurnost i obitelj": {
    type: "comparison",
    eyebrow: "DIZAJN SKRBNIŠTVA",
    title: "Sustav u jednoj glavi naspram otpornog obiteljskog plana",
    left: {
      label: "Ovisnost o jednoj osobi",
      items: [
        "Samo vlasnik zna gdje su kopije i lozinke",
        "Visok rizik gubitka pri iznenadnoj nezgodi",
        "Složena tehnička rješenja koja nitko drugi ne razumije",
      ],
    },
    right: {
      label: "Obiteljski kontinuitet",
      items: [
        "Odvojene uloge bez otkrivanja tajni unaprijed",
        "Jasan pisani vodič za prvi korak oporavka",
        "Provjerena obnova i usklađen pravni trag",
      ],
      highlight: true,
    },
  },
  Poslovanje: {
    type: "scenarios",
    eyebrow: "POSLOVNA STRUKTURA",
    title: "Tri granice koje svaka tvrtka mora postaviti",
    items: [
      {
        badge: "01 · LIKVIDNOST",
        title: "Operativni obrtni kapital",
        copy: "Sredstva za plaće, poreze i dobavljače ostaju u potpunosti zaštićena od kratkoročnih oscilacija.",
      },
      {
        badge: "02 · OVLASTI",
        title: "Podijeljena odgovornost",
        copy: "Pristup sredstvima i odobrenja nikad ne ovise o jednom nekontroliranom uređaju.",
      },
      {
        badge: "03 · EVIDENCIJA",
        title: "Spremnost za računovodstvo",
        copy: "Svaka transakcija ima jasnu svrhu, datum i dokumentiran trag za knjigovodstvo i reviziju.",
      },
    ],
  },
}

const guideSpecificMidBreaks: Partial<Record<string, GuideMidBreak>> = {
  "bitcoin-core-standard": {
    type: "comparison",
    eyebrow: "USPOREDBA ARHITEKTURE",
    title: "Uobičajeni pristup naspram Bitcoin Core Standarda",
    left: {
      label: "Tipična improvizacija",
      items: [
        "Oslanjanje na tuđe javne poslužitelje bez provjere",
        "Miješanje radne i dugoročne štednje na jednom mjestu",
        "Neprovjerena sigurnosna kopija koja čeka krizu",
      ],
    },
    right: {
      label: "Bitcoin Core Standard",
      items: [
        "Vlastiti puni čvor za neovisnu provjeru pravila i stanja",
        "Strogo odvojeni offline potpisnik i online koordinator",
        "Odvojena pohrana enkriptirane kopije i lozinke uz test obnove",
      ],
      highlight: true,
    },
  },
  "samostalna-pohrana-ili-skrbnik": {
    type: "scenarios",
    eyebrow: "MODELI SKRBNIŠTVA",
    title: "Tri razine odgovornosti koje birate svjesno",
    items: [
      {
        badge: "RAZMJER · MALI IZNOSI",
        title: "Jednostavna samostalna pohrana",
        copy: "Brz početak za manje iznose i učenje navika, uz svjesnost da je jedna kopija jedina točka zaštite.",
      },
      {
        badge: "RAZMJER · DUGOROČNO",
        title: "Slojevita samostalna pohrana",
        copy: "Odvojeni dnevni i dugoročni sloj uz provjerenu kopiju i plan obnove izvan doma.",
      },
      {
        badge: "RAZMJER · OBITELJ",
        title: "Višepotpisni ili suradnički okvir",
        copy: "Podjela autoriteta na više lokacija ili osoba, samo kad svi uključeni razumiju kako oporavak radi.",
      },
    ],
  },
}

export function getGuideTakeaways(guide: Guide): TakeawayCard[] {
  const custom = guideSummaryCardsBySlug[guide.slug]

  if (custom) {
    return custom
  }

  if (guide.summary?.items?.length) {
    const fallbackIcons = [CheckCircle2, Compass, ShieldCheck]
    return guide.summary.items.slice(0, 3).map((text, index) => ({
      eyebrow: `KLJUČNA TOČKA 0${index + 1}`,
      text,
      icon: fallbackIcons[index % fallbackIcons.length],
    }))
  }

  return [
    {
      eyebrow: "OKVIR",
      text: guide.excerpt,
      icon: BookOpen,
    },
    {
      eyebrow: "PRAKTIČNO PITANJE",
      text: guide.practicalQuestion || `Što u temi ${guide.category.toLowerCase()} trebate urediti prvo?`,
      icon: HelpCircle,
    },
    {
      eyebrow: "SLJEDEĆI KORAK",
      text: "Prvo razdvojite rizike, uloge i likvidnost, a zatim zapišite pravilo koje možete provoditi godinama.",
      icon: CheckCircle2,
    },
  ]
}

export function getGuideMidBreak(guide: Guide): GuideMidBreak | undefined {
  return (
    guideSpecificMidBreaks[guide.slug] ??
    guideMidBreaksByCategory[guide.category]
  )
}

export function resolveSectionIcon(
  heading: string,
  category: Guide["category"],
  index: number
): LucideIcon {
  const lower = heading.toLocaleLowerCase("hr-HR")

  if (
    /ključ|sigurn|kopij|backup|oporav|brava|tajne|rizik|napad|kvant|prijetnj/.test(
      lower
    )
  ) {
    return LockKeyhole
  }

  if (/obitelj|partner|nasljed|ljudi|odnos|povjerenj|čovjek/.test(lower)) {
    return Users
  }

  if (/dug|kredit|obvez|rata|kamata|teret|polug/.test(lower)) {
    return Scale
  }

  if (/davan|velikodu|zahval|pomoć/.test(lower)) {
    return HeartHandshake
  }

  if (/proračun|višak|prihod|trošk|euro|eurima|novac|likvidn|saldo/.test(lower)) {
    return Wallet
  }

  if (/vrijeme|cijen|volatil|ciklus|trend|čekan|strpljen|dno|starost/.test(lower)) {
    return Clock
  }

  if (/node|čvor|offline|online|psbt|core|komunik|server|hardver|potpis/.test(lower)) {
    return Server
  }

  if (/etf|riznic|kapital|mnav|imovina|bilanc|poslov|tvrtk|poduzet|računovo/.test(lower)) {
    return Landmark
  }

  if (/pravil|korak|plan|model|uspored|za koga|zaključak|što znači|kako/.test(lower)) {
    return ListChecks
  }

  if (/pogreš|mit|zamk|opasn|upozor/.test(lower)) {
    return ShieldAlert
  }

  if (/bitcoin/.test(lower)) {
    return Bitcoin
  }

  const categoryFallback: Record<Guide["category"], LucideIcon[]> = {
    "Osobni proračun nulte osnove": [Wallet, Calculator, CheckCircle2, Compass],
    "Život bez duga": [Scale, Clock, ShieldCheck, Anchor],
    Davanje: [HeartHandshake, Users, Sparkles, Compass],
    "Bitcoin kao novac": [Bitcoin, ArrowLeftRight, Network, BookOpen],
    "Neto imovina": [Landmark, Layers3, TrendingUp, Scale],
    "Vrijeme i volatilnost": [Clock, Activity, TrendingUp, Compass],
    "Sigurnost i obitelj": [ShieldCheck, KeyRound, Users, LockKeyhole],
    Poslovanje: [Briefcase, Landmark, FileText, ShieldCheck],
  }

  const pool = categoryFallback[category]
  return pool[index % pool.length]
}
