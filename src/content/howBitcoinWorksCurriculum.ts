import type { SealId } from "@/lib/howBitcoinWorksProgress"

export type StepQuiz = {
  question: string
  options: readonly [string, string, string]
  correctIndex: 0 | 1 | 2
  explanation: string
}

export type CurriculumStep = {
  id: SealId
  slug: string
  path: string
  has3DExhibit: boolean
  number: string
  anchor: string
  shortTitle: string
  title: string
  eyebrow: string
  durationLabel: string
  lead: string
  metaphorTitle: string
  metaphorBody: string
  metaphorImage: {
    src: string
    alt: string
    caption: string
  }
  challengePrompt: string
  challengeCompletedText: string
  quiz: StepQuiz
}

export const HOW_BITCOIN_POTVRDA_SLUG = "potvrda"
export const HOW_BITCOIN_POTVRDA_PATH = "/kako-bitcoin-radi/potvrda/"

export const HOW_BITCOIN_CURRICULUM: readonly CurriculumStep[] = [
  {
    id: "double-spend",
    slug: "problem",
    path: "/kako-bitcoin-radi/problem/",
    has3DExhibit: true,
    number: "01",
    anchor: "problem",
    shortTitle: "Problem",
    title: "Problem digitalnog novca",
    eyebrow: "Temeljno pitanje",
    durationLabel: "~2 min",
    lead: "Digitalnu fotografiju ili PDF možete poslati desetero ljudi i dalje je imati na svom računalu. Kako spriječiti da netko isti digitalni novac potroši dvaput — bez središnje banke koja bi mogla blokirati račun?",
    metaphorTitle: "Metafora · Fotografija protiv kamena",
    metaphorBody:
      "Kada prijatelju date papirnatu novčanicu, više je nemate u ruci. Kad mu pošaljete digitalnu datoteku, zapravo ste poslali kopiju. Bitcoin rješava taj problem tako što novac ne putuje kao datoteka — nego kao javno potvrđena promjena u jednoj zajedničkoj knjizi koju nitko ne posjeduje.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/01-problem-dvostrukog-trosenja.webp",
      alt: "Dva jednaka crteža na lanenom papiru nasuprot jednom isklesanom kamenom žetonu na suncu",
      caption:
        "Kopija na papiru lako se umnožava; jedinstveni zapis u zajedničkoj knjizi može pripadati samo jednom vlasniku u istom trenutku.",
    },
    challengePrompt:
      "Isprobajte sva tri modela u simulatoru (običnu datoteku, banku i zajedničku knjigu) i pošaljite barem jednu uplatu.",
    challengeCompletedText:
      "Vidjeli ste razliku: obična datoteka se kopira, banka rješava kopiranje uz cijenu cenzure, a zajednička knjiga mreže sprječava dvostruko trošenje bez vlasnika.",
    quiz: {
      question:
        "Zašto obična digitalna datoteka ne može služiti kao novac bez zajedničke knjige ili posrednika?",
      options: [
        "Zato što je datoteka prevelika za slanje putem interneta",
        "Zato što se svaka digitalna datoteka može beskonačno kopirati pa ju je moguće potrošiti dvaput",
        "Zato što računala ne znaju računati decimalne brojeve",
      ],
      correctIndex: 1,
      explanation:
        "Slanje datoteke uvijek stvara kopiju. Bez zajedničkog redoslijeda transakcija svatko bi mogao isti iznos poslati različitim ljudima.",
    },
  },
  {
    id: "hash",
    slug: "otisak",
    path: "/kako-bitcoin-radi/otisak/",
    has3DExhibit: true,
    number: "02",
    anchor: "sha256",
    shortTitle: "Otisak",
    title: "Kriptografski otisak (SHA-256)",
    eyebrow: "Jednosmjerni pečat",
    durationLabel: "~2 min",
    lead: "Da bi svi sudionici mogli provjeriti je li knjiga taknuta, potreban nam je nekrivotvoriv digitalni pečat. Bitcoin za to koristi funkciju SHA-256: bilo koji podatak pretvara u jedinstveni niz od 64 znaka.",
    metaphorTitle: "Metafora · Preša za masline i voštani pečat",
    metaphorBody:
      "Iz kilograma maslina lako je istisnuti zlatno ulje, ali iz boce ulja nitko ne može rekonstruirati izvorne masline. Jednako tako, iz poruke je lako izračunati SHA-256 otisak, ali iz otiska nikada ne možete vratiti poruku — a promjena jedne jedine točke daje potpuno drukčiji pečat.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/02-sha256-presa-za-masline.webp",
      alt: "Kamena preša i mužar s maslinovom grančicom uz bočicu ulja i bakreni pečat na vapnencu",
      caption:
        "Jednosmjeran proces: ulazni podatak u djeliću sekunde daje jedinstven otisak iz kojeg se ulaz ne može vratiti.",
    },
    challengePrompt:
      "Mijenjajte tekst u laboratoriju (ili pritisnite „Isprobajte sljedeći broj”) sve dok stvarni SHA-256 otisak ne započne znakom „0”.",
    challengeCompletedText:
      "Pronašli ste unos čiji stvarni SHA-256 otisak počinje nulom — upravo ste otkrili osnovnu mehaniku kojom rudari traže valjane blokove!",
    quiz: {
      question:
        "Što se događa sa SHA-256 otiskom ako u cijeloj knjizi transakcija promijenite samo jedan zarez?",
      options: [
        "Mijenja se samo posljednji znak otiska",
        "Otisak ostaje isti ako je promjena manja od jednog bajta",
        "Okreće se otprilike polovica svih 256 bitova — nastaje potpuno drukčiji otisak",
      ],
      correctIndex: 2,
      explanation:
        "Efekt lavine osigurava da svaka, pa i najmanja promjena potpuno promijeni otisak. Zato se krivotvorenje odmah vidi.",
    },
  },
  {
    id: "signature",
    slug: "potpis",
    path: "/kako-bitcoin-radi/potpis/",
    has3DExhibit: true,
    number: "03",
    anchor: "potpis",
    shortTitle: "Potpis",
    title: "Ključevi i digitalni potpis",
    eyebrow: "Vlasništvo bez lozinke",
    durationLabel: "~2 min",
    lead: "Kako dokazujete da baš vi smijete potrošiti svoj bitcoin, a da pritom cijeloj mreži ne odate svoju tajnu? Pomoću para ključeva: javne adrese na koju primate i privatnog ključa kojim potpisujete.",
    metaphorTitle: "Metafora · Stakleni poštanski sandučić",
    metaphorBody:
      "Svatko zna gdje je vaš sandučić i kroz prorez može ubaciti poštu (vaša javna adresa). No sandučić se otvara samo jednim ključem koji čuvate kod sebe. Digitalni potpis ide još dalje: vezan je uz točno jednu poruku, pa ga nitko ne može izrezati i zalijepiti na drugu transakciju.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/03-kljucevi-i-potpis.webp",
      alt: "Staklena i mjedena kutijica s prorezom za poštu, starinski ključ i zapečaćena lanena kuverta",
      caption:
        "Svatko može poslati na javnu adresu, ali samo vlasnik privatnog ključa može potpisati trošenje.",
    },
    challengePrompt:
      "Najprije potpišite svoju transakciju privatnim ključem, a zatim u ulozi napadača izmijenite primatelja ili iznos i provjerite pad potpisa.",
    challengeCompletedText:
      "Dokazali ste snagu asimetrične kriptografije: svatko može provjeriti vaš potpis, ali nitko ne može izmijeniti ni jednu znamenku poruke.",
    quiz: {
      question:
        "Ako napadač presretne vašu potpisanu transakciju i promijeni samo adresu primatelja u svoju, što će se dogoditi?",
      options: [
        "Potpis više neće odgovarati izmijenjenoj poruci i svaki čvor će transakciju odbiti",
        "Potpis ostaje valjan jer se odnosi samo na iznos, ne i na primatelja",
        "Napadač iz potpisa može izračunati vaš privatni ključ",
      ],
      correctIndex: 0,
      explanation:
        "Digitalni potpis matematički spaja privatni ključ i točan sadržaj transakcije. Promjena bilo kojeg znaka ruši provjeru.",
    },
  },
  {
    id: "utxo",
    slug: "utxo",
    path: "/kako-bitcoin-radi/utxo/",
    has3DExhibit: false,
    number: "04",
    anchor: "utxo",
    shortTitle: "UTXO",
    title: "Transakcije i kusur (UTXO)",
    eyebrow: "Stvarni model bilance",
    durationLabel: "~2 min",
    lead: "Bitcoin nema tablicu s imenima i saldima poput bankovnog tekućeg računa. Umjesto toga prati pojedinačne nepotrošene izlaze transakcija — tzv. UTXO-e (Unspent Transaction Outputs).",
    metaphorTitle: "Metafora · Vaga s kamenim i bakrenim utezima",
    metaphorBody:
      "Ako u džepu imate novčanicu od 50 € i plaćate 3 €, ne režete novčanicu škarama. Predajete cijelih 50 € i dobivate 47 € kusura natrag. Na isti način u Bitcoin transakciji trošite cijele odabrane UTXO pločice, a razliku vraćate sebi kao novi UTXO kusura.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/04-utxo-plocice-kusur.webp",
      alt: "Mjedena vaga na vapnencu s većim bakrenim utegom na jednoj strani i dva manja kamena utega na drugoj",
      caption:
        "Ulazni UTXO mora biti u ravnoteži sa zbrojem isplate primatelju, vašeg kusura i naknade rudaru.",
    },
    challengePrompt:
      "Odaberite dodatnu pločicu za plaćanje 0,50 BTC tako da transakcija bude valjana i da sadrži izlaz za kusur (provjerite i što se dogodi ako isključite kusur!).",
    challengeCompletedText:
      "Odlično! Složili ste čistu UTXO transakciju s povratom kusura — spremna je za slanje u čekaonicu mreže.",
    quiz: {
      question:
        "Kamo odlazi razlika između ulaza i izlaza ako slučajno izostavite izlaz za vlastiti kusur?",
      options: [
        "Vraća se pošiljatelju automatski nakon 24 sata",
        "Ostaje trajno zaključana u čekaonici bez vlasnika",
        "Cijeli neizraženi ostatak pripada rudaru kao naknada za blok",
      ],
      correctIndex: 2,
      explanation:
        "U Bitcoin protokolu sve što uđe u transakciju, a nije izričito poslano nekom izlazu, postaje naknada rudaru.",
    },
  },
  {
    id: "mempool",
    slug: "mempool",
    path: "/kako-bitcoin-radi/mempool/",
    has3DExhibit: false,
    number: "05",
    anchor: "mempool",
    shortTitle: "Mempool",
    title: "Čekaonica i naknade za prostor",
    eyebrow: "Tržište prostora u bloku",
    durationLabel: "~2 min",
    lead: "Kad pošaljete transakciju, ona ne ulazi odmah u blok. Prvo čeka u mempoolu (memory poolu) — čekaonici koju svaki čvor drži kod sebe dok rudari biraju tko će ući na ograničeni prostor sljedećeg bloka.",
    metaphorTitle: "Metafora · Jadranski trajekt ograničene palube",
    metaphorBody:
      "Na trajekt stane točno određen broj vozila. Cijena karte ne ovisi o tome nosite li u prtljažniku deset eura ili deset milijuna eura — nego koliko metara prostora zauzimate na palubi (virtualni bajtovi, vB).",
    metaphorImage: {
      src: "/images/how-bitcoin-works/05-mempool-trajekt.webp",
      alt: "Mirna jadranska kamena luka s manjim drveno-bijelim trajektom ograničene palube i uredno složenim sanducima na rivi",
      caption:
        "Ograničena paluba bloka znači da transakcije licitiraju za prostor (sat/vB), a ne za postotak iznosa.",
    },
    challengePrompt:
      "Pomičite klizač naknade sve dok vaša transakcija ne uđe u Blok #1 uz konkurentnu, a ne pretjeranu naknadu.",
    challengeCompletedText:
      "Vaša transakcija je ušla u prvi sljedeći blok bez preplaćivanja — razumijete zašto je prostor u bloku valuta naknade.",
    quiz: {
      question:
        "Koja će od dviju jednakih po veličini transakcija (200 vB) prije ući u sljedeći blok?",
      options: [
        "Transakcija koja šalje 50 BTC uz naknadu od 4 sat/vB",
        "Transakcija koja šalje 0,01 BTC uz naknadu od 25 sat/vB",
        "Obje ulaze istodobno jer su iz istog novčanika",
      ],
      correctIndex: 1,
      explanation:
        "Rudari slažu blok prema naknadi po jedinici prostora (sat/vB). Vrijednost u BTC-u ili eurima pritom nije važna.",
    },
  },
  {
    id: "mining",
    slug: "rudarenje",
    path: "/kako-bitcoin-radi/rudarenje/",
    has3DExhibit: false,
    number: "06",
    anchor: "rudarenje",
    shortTitle: "Rudarenje",
    title: "Rudarenje i Proof of Work",
    eyebrow: "Energetsko sidro",
    durationLabel: "~2 min",
    lead: "Zašto rudari troše stvarnu električnu energiju? Ne rješavaju „složene matematičke jednadžbe” — oni masovno bacaju digitalne kockice tražeći broj (nonce) s kojim otisak bloka počinje traženim brojem nula.",
    metaphorTitle: "Metafora · Teško za pronaći, trenutačno za provjeriti",
    metaphorBody:
      "Složiti slagalicu od tisuću kamenčića traje satima. Pogledati gotovu sliku i potvrditi da su svi komadići na mjestu traje pola sekunde. Proof of Work ugrađuje stvaran fizički trošak u stvaranje bloka, dok svaki čvor tu istinitost provjerava u jednoj milisekundi.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/06-rudarenje-kockice-slagalica.webp",
      alt: "Isklesane drvene i kamene kockice uz geometrijsku slagalicu od vapnenca i bakra te pješčani sat",
      caption:
        "Milijarde nasumičnih pokušaja za pronalazak rješenja, ali jedan jedini pogled za potvrdu da rješenje vrijedi.",
    },
    challengePrompt:
      "Odaberite težinu od barem tri nule (000...), pokrenite rudarenje dok ne pronađete valjani nonce i zatim ga potvrdite gumbom „Provjerite blok jednim klikom”.",
    challengeCompletedText:
      "Osobno ste izrudarili pravi SHA-256 blok i vidjeli razliku između tisuća pokušaja i trenutačne provjere!",
    quiz: {
      question:
        "Što rudar zapravo radi kada „rudari” novi Bitcoin blok?",
      options: [
        "Rješava diferencijalne jednadžbe kako bi izračunao cijenu Bitcoina",
        "Ubrzano mijenja broj nonce i traži SHA-256 otisak manji od cilja mreže",
        "Kontaktira središnji poslužitelj za dopuštenje za izdavanje novih kovanica",
      ],
      correctIndex: 1,
      explanation:
        "Budući da je SHA-256 nepredvidiv, jedini način za pronalazak otiska s traženim brojem nula jest brzo isprobavanje milijardi vrijednosti noncea.",
    },
  },
  {
    id: "blockchain",
    slug: "lanac",
    path: "/kako-bitcoin-radi/lanac/",
    has3DExhibit: false,
    number: "07",
    anchor: "lanac",
    shortTitle: "Lanac",
    title: "Lanac blokova i nepromjenjivost",
    eyebrow: "Lanac i nepromjenjivost",
    durationLabel: "~2 min",
    lead: "Svaki blok u svoje zaglavlje urezuje otisak bloka koji je došao prije njega. Tako nastaje lanac u kojem se promjena iz prošlosti poput vala prelijeva na sve buduće blokove.",
    metaphorTitle: "Metafora · Klesani dalmatinski suhozid",
    metaphorBody:
      "Svaki gornji kamen oslanja se na točan oblik kamena ispod sebe i povezan je bakrenim klinom. Pomaknete li donji kamen u suhozidu, svi slojevi iznad njega gube ravnotežu i ruše se — a da biste ga neprimjetno zamijenili, morate ponovno isklesati cijeli gornji zid brže nego što ostatak graditelja dodaje nove redove.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/07-lanac-suhozid.webp",
      alt: "Precizno isklesani blokovi mediteranskog vapnenca međusobno povezani bakrenim klinovima uz mirno more u pozadini",
      caption:
        "Svaki blok nosi otisak prethodnoga: diranje starog bloka prekida lanac za sve blokove koji su došli poslije njega.",
    },
    challengePrompt:
      "Pritisnite „Krivotvorite Blok #2” i promatrajte kako se u 3D lancu ruše Blokovi #2, #3 i #4; zatim ga pokušajte ponovno izrudariti ili vratiti.",
    challengeCompletedText:
      "Vidjeli ste efekt lavine u stvarnom vremenu: mijenjanje starog zapisa ruši sve blokove nakon njega dok poštena mreža već odmiče naprijed.",
    quiz: {
      question:
        "Zašto je praktički nemoguće tiho prepraviti transakciju u bloku starom nekoliko sati?",
      options: [
        "Zato što su stari blokovi zaključani lozinkom programera",
        "Zato što biste morali ponovno izrudariti taj blok i sve blokove poslije njega brže od cijele svjetske mreže",
        "Zato što se stari blokovi brišu s mreže nakon jednog sata",
      ],
      correctIndex: 1,
      explanation:
        "Promjena starog bloka mijenja njegov otisak i ruši sve sljedeće blokove. Napadač bi morao nadmašiti rad cijele globalne mreže.",
    },
  },
  {
    id: "difficulty-halving",
    slug: "21-milijun",
    path: "/kako-bitcoin-radi/21-milijun/",
    has3DExhibit: false,
    number: "08",
    anchor: "tezina-halving",
    shortTitle: "21M",
    title: "Termostat težine i 21 milijun",
    eyebrow: "Samoregulacija i oskudnost",
    durationLabel: "~2 min",
    lead: "Što ako se sutra ugasi polovica svih rudarskih strojeva na svijetu — ili ih se uključi dvostruko više? I kako znamo da ukupna ponuda nikada neće prijeći 21 milijun bitcoina?",
    metaphorTitle: "Metafora · Termostat, sunčani sat i stube prepolavljanja",
    metaphorBody:
      "Mreža djeluje kao precizan termostat: kad blokovi dolaze prebrzo, težina se podigne; kad dolaze presporo, težina se spusti — svakih 2.016 blokova. Istodobno, svakih 210.000 blokova nagrada za novi blok se prepolovi (halving), čime ponuda neovisno o potražnji teži granici od 21 milijun.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/08-termostat-sat-21m.webp",
      alt: "Mjedeni sunčani sat i njihalo uz četiri kamene stube od kojih je svaka upola niža od prethodne",
      caption:
        "Prilagodba težine drži ritam od ~10 minuta, dok halving svake četiri godine prepolavljuje novu emisiju.",
    },
    challengePrompt:
      "U simulatoru testirajte nagli šok hashratea, a zatim pomaknite halving klizač na epohu u kojoj je iskopano više od 99 % svih bitcoina.",
    challengeCompletedText:
      "Razumijete oba stupa Bitcoinove monetarne predvidljivosti: stabilan 10-minutni ritam i nepromjenjivo ograničenje ponude.",
    quiz: {
      question:
        "Ako se cijena Bitcoina utrostruči i na mrežu uđe tri puta više rudara, koliko će se novih bitcoina dnevno stvarati nakon prilagodbe težine?",
      options: [
        "Tri puta više jer radi više strojeva",
        "Jednako kao prije — više snage samo podiže težinu i sigurnost, ne i ponudu",
        "Dvostruko manje jer mreža odmah smanjuje subvenciju",
      ],
      correctIndex: 1,
      explanation:
        "Za razliku od zlata, u Bitcoinu veći uloženi rad podiže samo težinu (sigurnost), dok raspored emisije ostaje nepromijenjen.",
    },
  },
  {
    id: "nodes",
    slug: "cvorovi",
    path: "/kako-bitcoin-radi/cvorovi/",
    has3DExhibit: false,
    number: "09",
    anchor: "cvorovi",
    shortTitle: "Čvorovi",
    title: "Puni čvorovi, konsenzus i slojevi",
    eyebrow: "Tko zapravo čuva pravila",
    durationLabel: "~2 min",
    lead: "Mnogi pogrešno misle da rudari donose pravila Bitcoina. Rudari samo slažu poredak transakcija i predlažu blokove — konačni suci su tisuće neovisnih punih čvorova korisnika diljem svijeta.",
    metaphorTitle: "Metafora · Krug jednakih sudaca bez središnjeg prijestolja",
    metaphorBody:
      "Rudari mogu uložiti milijune eura u struju, ali ako u blok ubace makar jedan nepostojeći satoshi ili već potrošen UTXO, vaš puni čvor na običnom računalu taj blok odbacuje za djelić sekunde — kao da nikada nije postojao.",
    metaphorImage: {
      src: "/images/how-bitcoin-works/09-puni-cvor-suci.webp",
      alt: "Šest jednakih mjedenih šublera i utega raspoređenih u krug oko prazne bilježnice na mediteranskom vapnencu",
      caption:
        "Nema središnjeg suca: svaki puni čvor drži vlastite mjere i samostalno odbacuje svaki nevaljani blok.",
    },
    challengePrompt:
      "U ulozi punog čvora ispravno procijenite sva tri pristigla bloka (Kandidat A, B i C).",
    challengeCompletedText:
      "Uspješno ste obranili pravila mreže kao puni čvor i završili cijeli put od prve ideje do živog protokola!",
    quiz: {
      question:
        "Što se događa ako većina rudara pokuša izdati blok u kojem sebi dodjeljuju 50 BTC umjesto dopuštenih 3,125 BTC?",
      options: [
        "Blok postaje važeći jer su rudari potrošili najviše energije",
        "Svi pošteni puni čvorovi trenutačno odbacuju blok i rudari gube uloženu struju",
        "Mreža automatski povećava maksimum s 21 na 25 milijuna",
      ],
      correctIndex: 1,
      explanation:
        "Rudari ne mogu mijenjati pravila konsenzusa. Puni čvorovi korisnika odbijaju nevaljane blokove bez obzira na količinu uloženog rada.",
    },
  },
] as const

export const HOW_BITCOIN_VALID_SLUGS: readonly string[] = [
  ...HOW_BITCOIN_CURRICULUM.map((step) => step.slug),
  HOW_BITCOIN_POTVRDA_SLUG,
]

export function findHowBitcoinWorksLesson(slug: string | undefined) {
  if (!slug) return undefined
  const index = HOW_BITCOIN_CURRICULUM.findIndex((step) => step.slug === slug)
  if (index < 0) return undefined
  return {
    chapter: HOW_BITCOIN_CURRICULUM[index],
    index,
  }
}
