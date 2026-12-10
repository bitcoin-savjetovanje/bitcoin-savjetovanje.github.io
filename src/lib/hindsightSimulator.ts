export type HindsightEntryId = "2014-07" | "2017-12" | "2021-04" | "2022-11"

export type BreakpointKind =
  | "rally-profit"
  | "drawdown-expense"
  | "custody-freeze"
  | "capitulation-headlines"

export type DecisionChoiceId = "panic-or-exit" | "half-measure" | "disciplined"

export type PricePoint = {
  date: string
  priceUsd: number
}

export type DecisionOption = {
  id: DecisionChoiceId
  label: string
  description: string
  sellRemainingFraction: number
  custodyLossFraction: number
  bottleneckTag:
    | "premature-exit"
    | "missing-eur-buffer"
    | "custody-shock"
    | "cycle-capitulation"
    | null
}

export type HindsightBreakpoint = {
  id: string
  stepNumber: 1 | 2 | 3 | 4
  kind: BreakpointKind
  date: string
  displayDate: string
  headline: string
  prompt: string
  contextNote: string
  options: readonly [DecisionOption, DecisionOption, DecisionOption]
}

export type HindsightScenario = {
  id: HindsightEntryId
  yearLabel: string
  shortLabel: string
  entryDate: string
  entryDisplayDate: string
  entryPriceLabel: string
  initialEur: number
  title: string
  storyLead: string
  atmosphereNote: string
  breakpoints: readonly [
    HindsightBreakpoint,
    HindsightBreakpoint,
    HindsightBreakpoint,
    HindsightBreakpoint,
  ]
}

export type DecisionStepRecord = {
  breakpointId: string
  stepNumber: 1 | 2 | 3 | 4
  kind: BreakpointKind
  date: string
  displayDate: string
  priceUsd: number
  choiceId: DecisionChoiceId
  choiceLabel: string
  btcBefore: number
  btcAfter: number
  btcSold: number
  btcFrozenOrLost: number
  cashOutEur: number
  alreadyExitedBeforeStep: boolean
}

export type BottleneckId =
  | "premature-exit"
  | "missing-eur-buffer"
  | "custody-shock"
  | "cycle-capitulation"

export type BottleneckFinding = {
  id: BottleneckId
  title: string
  explanation: string
}

export type HindsightSimulationResult = {
  scenario: HindsightScenario
  entryPriceUsd: number
  endDate: string
  endPriceUsd: number
  initialBtc: number
  user: {
    remainingBtc: number
    retainedPercent: number
    remainingValueEur: number
    cashOutEur: number
    totalOutcomeEur: number
    soldBtc: number
    frozenOrLostBtc: number
    bottlenecks: readonly BottleneckFinding[]
    steps: readonly DecisionStepRecord[]
  }
  standard: {
    remainingBtc: number
    retainedPercent: 100
    remainingValueEur: number
    cashOutEur: 0
    totalOutcomeEur: number
    bufferRulesSummary: readonly string[]
  }
  btcDifference: number
  retainedDifferencePercent: number
  summaryVerdict: string
}

export const SIMULATION_USD_TO_EUR = 0.92

export const BITCOIN_WAVE_DAILY_JSON_PATH =
  "/dugorocni-trend/graf/bitcoin-wave-daily-v2.json"

/**
 * Stvarne povijesne točke cijene Bitcoina iz serije bitcoin-wave-daily-v2.json
 * za SSR, testove i rad bez mreže.
 */
export const FALLBACK_BTC_PRICE_SERIES: readonly PricePoint[] = [
  { date: "2014-07-01", priceUsd: 641.34 },
  { date: "2014-10-05", priceUsd: 319.9 },
  { date: "2015-01-14", priceUsd: 182 },
  { date: "2015-08-18", priceUsd: 194.52 },
  { date: "2015-11-04", priceUsd: 409.24 },
  { date: "2016-06-16", priceUsd: 769.5 },
  { date: "2016-12-23", priceUsd: 916.14 },
  { date: "2017-03-03", priceUsd: 1285.79 },
  { date: "2017-05-24", priceUsd: 2426 },
  { date: "2017-09-14", priceUsd: 3243.76 },
  { date: "2017-12-17", priceUsd: 19128.27 },
  { date: "2018-02-06", priceUsd: 7696.4 },
  { date: "2018-04-24", priceUsd: 9651.2 },
  { date: "2018-06-28", priceUsd: 5852.18 },
  { date: "2018-12-15", priceUsd: 3181.68 },
  { date: "2019-06-26", priceUsd: 12929.53 },
  { date: "2019-12-17", priceUsd: 6613.77 },
  { date: "2020-03-13", priceUsd: 5635.89 },
  { date: "2020-10-31", priceUsd: 13809.86 },
  { date: "2020-12-31", priceUsd: 28980.45 },
  { date: "2021-04-14", priceUsd: 62974.78 },
  { date: "2021-06-22", priceUsd: 32531.08 },
  { date: "2021-11-10", priceUsd: 64936.26 },
  { date: "2022-01-22", priceUsd: 35064.16 },
  { date: "2022-05-27", priceUsd: 28586.94 },
  { date: "2022-06-18", priceUsd: 18951.09 },
  { date: "2022-11-21", priceUsd: 15760.8 },
  { date: "2023-03-10", priceUsd: 20222.68 },
  { date: "2023-06-23", priceUsd: 30705.83 },
  { date: "2023-12-08", priceUsd: 44184.59 },
  { date: "2024-03-14", priceUsd: 71364.95 },
  { date: "2024-08-05", priceUsd: 54051.91 },
  { date: "2024-11-22", priceUsd: 98931.26 },
  { date: "2025-01-20", priceUsd: 102164.81 },
  { date: "2025-04-08", priceUsd: 76276.04 },
  { date: "2025-10-06", priceUsd: 124723.65 },
  { date: "2026-01-15", priceUsd: 97007.78 },
  { date: "2026-02-05", priceUsd: 73172.29 },
  { date: "2026-04-03", priceUsd: 66891.66 },
  { date: "2026-06-22", priceUsd: 63231.87 },
  { date: "2026-07-01", priceUsd: 58550.75 },
  { date: "2026-07-14", priceUsd: 62242.25 },
]

export const HINDSIGHT_SCENARIOS: readonly HindsightScenario[] = [
  {
    id: "2014-07",
    yearLabel: "2014.",
    shortLabel: "07.2014. (~640 $)",
    entryDate: "2014-07-01",
    entryDisplayDate: "Srpanj 2014.",
    entryPriceLabel: "~640 $",
    initialEur: 1000,
    title: "Ulaz u ljeto 2014. uz cijenu oko 640 $",
    storyLead:
      "Kupili ste Bitcoin za 1.000 € dok je okolina govorila da je priča završila nakon pada s kraja 2013. Pred vama je duga tišina, a tek potom stvarni testovi.",
    atmosphereNote:
      "Već do siječnja 2015. ulog je pao više od 70 %. Bez razumijevanja novca, samo čekanje do prvog velikog rasta bilo je psihološki iscrpljujuće.",
    breakpoints: [
      {
        id: "2014-rally",
        stepNumber: 1,
        kind: "rally-profit",
        date: "2017-05-24",
        displayDate: "Svibanj 2017.",
        headline: "Rast od +278 % nakon tri godine čekanja",
        prompt:
          "Cijena je snažno narasla s 640 $ na 2.426 $. Uzimate li profit i izlazite iz dijela pozicije ili čekate bez plana?",
        contextNote:
          "Nakon godina sumnje i podsmijeha, ulog se gotovo učetverostručio. Prijatelji pitaju jeste li već prodali dok još vrijedi.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem sve i zaključavam dobitak",
            description:
              "Izlazite u eure zadovoljni višestrukim rastom. Više ne pratite padove, ali ni ostatak puta.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "half-measure",
            label: "Prodajem polovicu, ostatak ostavljam bez pravila",
            description:
              "Povlačite polovicu pozicije bez jasnog cilja što s ostatkom kada tržište krene gore ili dolje.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "disciplined",
            label: "Zadržavam cijelu poziciju i nastavljam kroz ciklus",
            description:
              "Ne dirate Bitcoin bez unaprijed zapisanog razloga u osobnom financijskom planu.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2014-drawdown",
        stepNumber: 2,
        kind: "drawdown-expense",
        date: "2018-02-06",
        displayDate: "Veljača 2018.",
        headline: "Pad od -60 % s vrha i neplanirani trošak",
        prompt:
          "Cijena je u dva mjeseca pala oko 60 % (s 19.400 $ na 7.696 $). Istog mjeseca stiže izvanredni obiteljski trošak, a eurska pričuva je premala. Morate li prodati Bitcoin u padu?",
        contextNote:
          "Kada nemate 6-mjesečnu pričuvu u eurima, hitni popravak, porez ili zdravstveni trošak prisiljavaju vas da prodajete onda kada je najmanje povoljno.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem 70 % preostalog Bitcoina da pokrijem trošak",
            description:
              "Nemate dovoljno gotovine na računu pa morate likvidirati većinu pozicije usred pada.",
            sellRemainingFraction: 0.7,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "half-measure",
            label: "Prodajem 35 % i krpam ostatak kratkoročnim zaduženjem",
            description:
              "Spašavate dio pozicije, ali uz financijski grč i skupo premošćivanje.",
            sellRemainingFraction: 0.35,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "disciplined",
            label: "Pokrivam trošak iz 6-mjesečne eurske pričuve",
            description:
              "Odvojeni operativni fond u eurima štiti dugoročni Bitcoin od prisilne prodaje.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2014-custody",
        stepNumber: 3,
        kind: "custody-freeze",
        date: "2018-06-28",
        displayDate: "Lipanj 2018.",
        headline: "Skrbnički šok i obustava isplata",
        prompt:
          "Mjenjačnica privremeno obustavlja isplate dok je tržište pod stresom (cijena je 5.852 $). Što se događa ako ste većinu držali tamo umjesto u samostalnom skrbništvu?",
        contextNote:
          "Dok je sve raslo, držanje na tuđem računu djelovalo je jednostavno. Pod pritiskom se pokazuje da bez vlastitih ključeva nemate ni pristup ni kontrolu.",
        options: [
          {
            id: "panic-or-exit",
            label: "Većina je na mjenjačnici — 75 % ostaje zamrznuto",
            description:
              "Sredstva su blokirana u sporu ili ograničenjima isplate dok panika traje.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.75,
            bottleneckTag: "custody-shock",
          },
          {
            id: "half-measure",
            label: "Dio je na mjenjačnici — 30 % ostaje blokirano",
            description:
              "Manji dio je na uređaju, ali bez jasnog plana oporavka i s trećinom pozicije kod posrednika.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.3,
            bottleneckTag: "custody-shock",
          },
          {
            id: "disciplined",
            label: "Sve je u samostalnom skrbništvu s provjerenom kopijom",
            description:
              "Mjenjačnica služi samo za kratku razmjenu, pa njezino zaključavanje ne dotiče vašu štednju.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2014-capitulation",
        stepNumber: 4,
        kind: "capitulation-headlines",
        date: "2018-12-15",
        displayDate: "Prosinac 2018.",
        headline: "Pad od -84 % s vrha i naslovnice o propasti",
        prompt:
          "Cijena je na 3.182 $. Mediji mjesecima pišu da je Bitcoin gotov i da se stari vrh nikada neće vratiti. Odustajete li ili se držite pisanih pravila?",
        contextNote:
          "U ovoj fazi ne testira se matematika, nego jeste li uopće znali zašto Bitcoin držite kada su svi oko vas odustali.",
        options: [
          {
            id: "panic-or-exit",
            label: "Odustajem i prodajem ostatak da prekinem neizvjesnost",
            description:
              "Zatvarate priču na samom dnu ciklusa kako biste prestali gledati crvene brojke.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "half-measure",
            label: "Prodajem polovicu preostalog iznosa za mir u kući",
            description:
              "Smanjujete izloženost pod pritiskom okoline i medijskih najava sloma.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "disciplined",
            label: "Držim se pisanih pravila i dugoročnog okvira",
            description:
              "Pravila ste zapisali unaprijed pa dnevni naslovi ne upravljaju vašom imovinom.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
    ],
  },
  {
    id: "2017-12",
    yearLabel: "2017.",
    shortLabel: "12.2017. (~19.100 $)",
    entryDate: "2017-12-17",
    entryDisplayDate: "Prosinac 2017.",
    entryPriceLabel: "~19.130 $",
    initialEur: 1000,
    title: "Ulaz u prosincu 2017. na vrhu euforije",
    storyLead:
      "Uložili ste 1.000 € kada su svi mediji govorili o Bitcoinu na 19.128 $. Već sljedeće godine gledali ste pad od preko 80 %, a tek 2021. dočekali novi vrh.",
    atmosphereNote:
      "Najčešća misao ulaska na vrhu: „Samo da se jednom vrati na nulu, odmah izlazim i više nikada ne prolazim kroz ovo.”",
    breakpoints: [
      {
        id: "2017-rally",
        stepNumber: 1,
        kind: "rally-profit",
        date: "2021-04-14",
        displayDate: "Travanj 2021.",
        headline: "Rast od +229 % iznad ulaza iz 2017.",
        prompt:
          "Nakon tri godine minusa cijena je snažno narasla na 62.975 $ (+229 % od vašeg ulaza). Uzimate li profit i izlazite ili čekate bez plana?",
        contextNote:
          "Olakšanje nakon dugog čekanja snažnije je od strategije. Mnogi baš ovdje prodaju jer se boje još jednog pada kao 2018.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem sve dok sam napokon u velikom plusu",
            description:
              "Uzimate sav iznos u eure uvjereni da ste napokon nadmudrili ciklus.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "half-measure",
            label: "Prodajem polovicu bez definiranog pravila povratka",
            description:
              "Povlačite pola pozicije, ali nemate okvir kako dalje rasporediti novac.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "disciplined",
            label: "Ostajem u poziciji bez impulzivnog izlaza",
            description:
              "Odupirete se potrebi da nagradite samog sebe izlazom bez pisanog plana.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2017-drawdown",
        stepNumber: 2,
        kind: "drawdown-expense",
        date: "2022-05-27",
        displayDate: "Svibanj 2022.",
        headline: "Pad od -58 % s vrha i izvanredni trošak",
        prompt:
          "Cijena je pala s 67.556 $ na 28.587 $. Istog mjeseca stiže neplanirani obiteljski trošak, a eurska pričuva je premala. Morate li prodati Bitcoin u padu?",
        contextNote:
          "Bez odvojenog fonda za hitne situacije, pad tržišta i obiteljski trošak uvijek se sudare u najgorem trenutku.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem 70 % preostalog Bitcoina za hitni trošak",
            description:
              "Prisiljeni ste pretvoriti Bitcoin u eure na znatno nižoj cijeni.",
            sellRemainingFraction: 0.7,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "half-measure",
            label: "Prodajem 35 % i ulazim u minus na računu",
            description:
              "Dijelom trošite Bitcoin, a dijelom stvarate pritisak na mjesečni proračun.",
            sellRemainingFraction: 0.35,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "disciplined",
            label: "Trošak plaćam iz 6-mjesečne eurske pričuve",
            description:
              "Operativna pričuva u eurima čuva Bitcoin od prisilne prodaje u padu.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2017-custody",
        stepNumber: 3,
        kind: "custody-freeze",
        date: "2022-06-18",
        displayDate: "Lipanj 2022.",
        headline: "Zamrzavanje mjenjačnica i platformi",
        prompt:
          "Mjenjačnica i platforme za kamate obustavljaju isplate dok je cijena 18.951 $. Što se događa ako ste većinu držali tamo umjesto u samostalnom skrbništvu?",
        contextNote:
          "Ljeto 2022. pokazalo je koliko brzo „sigurne” platforme za prinos i skrbništvo preko noći zatvaraju vrata isplatama.",
        options: [
          {
            id: "panic-or-exit",
            label: "Većina je na platformi — 75 % ostaje zarobljeno",
            description:
              "Isplate su obustavljene, a stečajni postupak odnosi velik dio ili godine čekanja.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.75,
            bottleneckTag: "custody-shock",
          },
          {
            id: "half-measure",
            label: "Dio je kod posrednika — 30 % je pod blokadom",
            description:
              "Ostatak je na vlastitom uređaju, ali bez dokumentiranog oporavka za obitelj.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.3,
            bottleneckTag: "custody-shock",
          },
          {
            id: "disciplined",
            label: "Sve je u samostalnom skrbništvu izvan mjenjačnica",
            description:
              "Tuđi stečajevi i blokade ne mogu dotaknuti ključeve pod vašom kontrolom.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2017-capitulation",
        stepNumber: 4,
        kind: "capitulation-headlines",
        date: "2022-11-21",
        displayDate: "Studeni 2022.",
        headline: "Pad od -77 % na dno ciklusa uz naslovnice o slomu",
        prompt:
          "Nakon sloma velike mjenjačnice cijena je 15.761 $, a mediji mjesecima pišu da je Bitcoin gotov. Odustajete li ili se držite pisanih pravila?",
        contextNote:
          "Drugi put u pet godina prolazite kroz pad veći od 75 %. Bez pisanog standarda svatko u nekom trenutku pukne.",
        options: [
          {
            id: "panic-or-exit",
            label: "Odustajem i prodajem preostalo na 15.761 $",
            description:
              "Zaključavate gubitak uvjereni da se povjerenje više nikada neće vratiti.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "half-measure",
            label: "Prodajem polovicu ostatka da smanjim stres",
            description:
              "Emocionalna iscrpljenost reže preostalu poziciju na samom dnu.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "disciplined",
            label: "Ostajem pri pisanim pravilima ciklusa",
            description:
              "Razlikujete pad sustava kod posrednika od same Bitcoin mreže i držite se plana.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
    ],
  },
  {
    id: "2021-04",
    yearLabel: "2021.",
    shortLabel: "04.2021. (~63.000 $)",
    entryDate: "2021-04-14",
    entryDisplayDate: "Travanj 2021.",
    entryPriceLabel: "~62.975 $",
    initialEur: 1000,
    title: "Ulaz u travnju 2021. prije dugog pada",
    storyLead:
      "Kupili ste Bitcoin za 1.000 € pri cijeni od 62.975 $. Umjesto brzog rasta, najprije vas je dočekala godina i pol pada, a tek nakon toga višegodišnji oporavak.",
    atmosphereNote:
      "Kada odmah uđete u minus, svaka obiteljska rasprava i svaki izvanredni trošak pojačavaju sumnju da ste pogriješili.",
    breakpoints: [
      {
        id: "2021-drawdown",
        stepNumber: 1,
        kind: "drawdown-expense",
        date: "2022-05-27",
        displayDate: "Svibanj 2022.",
        headline: "Pad od -55 % od ulaza i izvanredni trošak",
        prompt:
          "Cijena je pala na 28.587 $. Istog mjeseca stiže neplanirani obiteljski trošak, a eurska pričuva je premala. Morate li prodati Bitcoin u minusu?",
        contextNote:
          "Najgore je prodavati u gubitku samo zato što niste odvojili gotovinu za nepredviđene životne troškove.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem 70 % Bitcoina da podmirim hitan trošak",
            description:
              "Realizirate težak gubitak jer nemate eursku pričuvu izvan Bitcoina.",
            sellRemainingFraction: 0.7,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "half-measure",
            label: "Prodajem 35 % pozicije i odgađam ostale obveze",
            description:
              "Smanjujete ulog u gubitku dok kućni proračun ulazi u napetost.",
            sellRemainingFraction: 0.35,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "disciplined",
            label: "Imam 6-mjesečnu eursku pričuvu pa ne prodajem BTC",
            description:
              "Trošak rješavate gotovinom, a Bitcoin ostaje netaknut.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2021-custody",
        stepNumber: 2,
        kind: "custody-freeze",
        date: "2022-06-18",
        displayDate: "Lipanj 2022.",
        headline: "Zamrzavanje mjenjačnice usred tržišnog stresa",
        prompt:
          "Cijena je 18.951 $, a mjenjačnice i skrbničke platforme zamrzavaju isplate. Što se događa ako ste većinu držali tamo umjesto u samostalnom skrbništvu?",
        contextNote:
          "U padu 2022. mnogi su prvi put shvatili razliku između broja na ekranu mjenjačnice i stvarnog vlasništva nad ključevima.",
        options: [
          {
            id: "panic-or-exit",
            label: "Većina je na mjenjačnici — 75 % ostaje blokirano",
            description:
              "Uz pad cijene sada ste izgubili i pristup većini preostalog Bitcoina.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.75,
            bottleneckTag: "custody-shock",
          },
          {
            id: "half-measure",
            label: "Dio je na mjenjačnici — 30 % ostaje pod blokadom",
            description:
              "Trećina pozicije zapela je u zastoju isplata dok traje pritisak.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.3,
            bottleneckTag: "custody-shock",
          },
          {
            id: "disciplined",
            label: "Sve je u samostalnom skrbništvu pod vašim ključem",
            description:
              "Blokade posrednika nemaju utjecaja na vašu pohranu.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2021-capitulation",
        stepNumber: 3,
        kind: "capitulation-headlines",
        date: "2022-11-21",
        displayDate: "Studeni 2022.",
        headline: "Dvogodišnje dno na -75 % uz naslovnice o propasti",
        prompt:
          "Na 15.761 $ vaš ulaz iz 2021. vrijedi četvrtinu početnog iznosa. Mediji mjesecima pišu da je Bitcoin gotov. Odustajete li ili se držite pisanih pravila?",
        contextNote:
          "Točno na -75 % od ulaza emotivni zamor dostiže vrhunac: godina i pol bez dobrih vijesti.",
        options: [
          {
            id: "panic-or-exit",
            label: "Odustajem i prodajem sve da više ne gubim san",
            description:
              "Izlazite na najnižoj točki ciklusa i zatvarate poziciju s velikim minusom.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "half-measure",
            label: "Prodajem polovicu ostatka iz opreza",
            description:
              "Smanjujete poziciju na dnu kako biste ublažili pritisak.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "disciplined",
            label: "Držim se pisanih pravila i ne prodajem na dnu",
            description:
              "Dugoročni vremenski horizont iz pisanog standarda čuva vas od kapitulacije.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2021-rally",
        stepNumber: 4,
        kind: "rally-profit",
        date: "2025-10-06",
        displayDate: "Listopad 2025.",
        headline: "Snažan rast na 124.724 $ (+295 % od prosjeka 2022.)",
        prompt:
          "Nakon godina čekanja cijena je napokon gotovo udvostručila vaš ulaz iz 2021. (+98 %) i višestruko narasla od dna. Uzimate li sada profit bez jasnog plana?",
        contextNote:
          "Tko je kupio na vrhu 2021., u jesen 2025. napokon osjeća olakšanje i snažno iskušenje da „odmah uzme sve dok opet ne padne”.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem sve — napokon sam u solidnom plusu",
            description:
              "Izlazite u cijelosti bez pravila što ćete raditi s eurima i poreznim obvezama.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "half-measure",
            label: "Prodajem polovicu bez definiranog pravila korištenja",
            description:
              "Režete poziciju na temelju osjećaja, a ne potreba proračuna.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "disciplined",
            label: "Držim se pravila imovine i trošim samo po planu",
            description:
              "Bitcoin ostaje dio dugoročne imovine osim za planirane životne ciljeve.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
    ],
  },
  {
    id: "2022-11",
    yearLabel: "2022.",
    shortLabel: "11.2022. (~15.800 $)",
    entryDate: "2022-11-21",
    entryDisplayDate: "Studeni 2022.",
    entryPriceLabel: "~15.760 $",
    initialEur: 1000,
    title: "Ulaz u studenom 2022. na dnu ciklusa",
    storyLead:
      "Kupili ste za 1.000 € pri cijeni od 15.761 $ usred najtežeg straha. Čini se kao idealan trenutak na papiru — ali i nakon savršenog ulaza dolaze četiri stvarna testa.",
    atmosphereNote:
      "Čak i ulazak na samom dnu ciklusa ne jamči dobar ishod ako novac držite kod krhkog posrednika ili ga prerano prodate.",
    breakpoints: [
      {
        id: "2022-custody",
        stepNumber: 1,
        kind: "custody-freeze",
        date: "2023-03-10",
        displayDate: "Ožujak 2023.",
        headline: "Bankarski stres i zastoj isplata s platformi",
        prompt:
          "Regionalna bankarska kriza privremeno blokira dolarske i mjenjačničke kanale (cijena 20.223 $). Što se događa ako ste većinu ostavili na platformi umjesto u samostalnom skrbništvu?",
        contextNote:
          "Samo četiri mjeseca nakon sloma FTX-a, novi bankarski šok ponovno podsjeća koliko je opasno ostaviti Bitcoin kod posrednika.",
        options: [
          {
            id: "panic-or-exit",
            label: "Većina je ostala na platformi — 75 % je pod ograničenjem",
            description:
              "U zastoju isplata i prisilnim konverzijama gubite pristup većem dijelu pozicije.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.75,
            bottleneckTag: "custody-shock",
          },
          {
            id: "half-measure",
            label: "Dio je na mjenjačnici — 30 % je blokirano u zastoju",
            description:
              "Niste na vrijeme prebacili sve na vlastite ključeve.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0.3,
            bottleneckTag: "custody-shock",
          },
          {
            id: "disciplined",
            label: "Sve je odmah povučeno u samostalno skrbništvo",
            description:
              "Zastoj platnih kanala nema nikakav učinak na vaš Bitcoin.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2022-rally",
        stepNumber: 2,
        kind: "rally-profit",
        date: "2024-03-14",
        displayDate: "Ožujak 2024.",
        headline: "Rast od +353 % na novi povijesni vrh",
        prompt:
          "Cijena je snažno narasla s 15.761 $ na 71.365 $ (+353 %). Uzimate li profit i izlazite iz dijela pozicije ili čekate bez plana?",
        contextNote:
          "Kada u 16 mjeseci vidite više od +350 %, najveće je iskušenje prodati sve uvjereni da je „ovaj put dovoljno”.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem sve i izlazim nakon +353 % rasta",
            description:
              "Prekidate dugoročni plan jer želite odmah osigurati dobitak u eurima.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "half-measure",
            label: "Prodajem polovicu bez pisanog pravila što dalje",
            description:
              "Prepolovljujete poziciju bez jasnog kriterija kada se i zašto troši.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "premature-exit",
          },
          {
            id: "disciplined",
            label: "Zadržavam poziciju jer nemam planirani trošak",
            description:
              "Cijena sama po sebi nije signal za izlaz iz dugoročne štednje.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2022-drawdown",
        stepNumber: 3,
        kind: "drawdown-expense",
        date: "2026-04-03",
        displayDate: "Travanj 2026.",
        headline: "Korekcija od -46 % s vrha i neplanirani trošak",
        prompt:
          "S vrha od 124.724 $ cijena je pala na 66.892 $. Istog mjeseca stiže izvanredni obiteljski trošak uz premalu eursku pričuvu. Morate li prodati Bitcoin u padu?",
        contextNote:
          "Čak i kada ste ukupno u plusu u odnosu na 2022., prodaja tijekom oštrog pada zbog manjka gotovine ostavlja trajnu rupu u planu.",
        options: [
          {
            id: "panic-or-exit",
            label: "Prodajem 70 % preostale pozicije za hitni trošak",
            description:
              "Pokrivate izvanrednu obvezu iz Bitcoina jer nedostaje eurska pričuva.",
            sellRemainingFraction: 0.7,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "half-measure",
            label: "Prodajem 35 % i stišćem tekući proračun",
            description:
              "Kombinirate neželjenu prodaju s kratkoročnim financijskim pritiskom.",
            sellRemainingFraction: 0.35,
            custodyLossFraction: 0,
            bottleneckTag: "missing-eur-buffer",
          },
          {
            id: "disciplined",
            label: "Koristim 6-mjesečnu eursku pričuvu bez diranja Bitcoina",
            description:
              "Odvojeni operativni novac štiti Bitcoin kroz svaku korekciju.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
      {
        id: "2022-capitulation",
        stepNumber: 4,
        kind: "capitulation-headlines",
        date: "2026-07-01",
        displayDate: "Srpanj 2026.",
        headline: "Pad preko -53 % s vrha i pesimistične naslovnice",
        prompt:
          "Cijena je 58.551 $, više nego prepolovljena u odnosu na listopad 2025., a komentari najavljuju novu višegodišnju zimu. Odustajete li ili se držite pisanih pravila?",
        contextNote:
          "I s najnižim ulazom iz 2022., višemjesečni pad od -53 % stvara pritisak da zaključate ono što je ostalo.",
        options: [
          {
            id: "panic-or-exit",
            label: "Odustajem i prodajem sve prije dubljeg pada",
            description:
              "Napuštate sustav na lokalnom dnu pod utjecajem kratkoročnog straha.",
            sellRemainingFraction: 1,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "half-measure",
            label: "Smanjujem poziciju na pola iz opreza",
            description:
              "Režete preostalu štednju u strahu da će pad trajati godinama.",
            sellRemainingFraction: 0.5,
            custodyLossFraction: 0,
            bottleneckTag: "cycle-capitulation",
          },
          {
            id: "disciplined",
            label: "Držim se pisanih pravila i ne reagiram na buku",
            description:
              "Pisani osobni standard daje mir bez obzira na kratkoročne naslove.",
            sellRemainingFraction: 0,
            custodyLossFraction: 0,
            bottleneckTag: null,
          },
        ],
      },
    ],
  },
]

const BOTTLENECK_COPY: Record<BottleneckId, BottleneckFinding> = {
  "premature-exit": {
    id: "premature-exit",
    title: "Prerana prodaja bez pisanih pravila ciklusa",
    explanation:
      "Izlazak na temelju osjećaja da je „dovoljno naraslo” trajno je smanjio vaš Bitcoin prije nego što je obiteljski plan uopće zahtijevao trošenje.",
  },
  "missing-eur-buffer": {
    id: "missing-eur-buffer",
    title: "Premala eurska pričuva dovela je do prisilne prodaje",
    explanation:
      "Izvanredni trošak pokriven je prodajom Bitcoina usred pada cijene jer nije postojala odvojena 6-mjesečna pričuva u eurima.",
  },
  "custody-shock": {
    id: "custody-shock",
    title: "Skrbnički rizik na mjenjačnici umjesto vlastitih ključeva",
    explanation:
      "Dio ili većina sredstava ostali su kod posrednika pa je zamrzavanje isplata izravno ugrozilo pristup vašoj štednji.",
  },
  "cycle-capitulation": {
    id: "cycle-capitulation",
    title: "Emocionalna kapitulacija na dnu ciklusa",
    explanation:
      "Višemjesečne loše vijesti i duboki pad slomili su odluku koja nije bila podržana jasnim razumijevanjem i pisanim pravilima.",
  },
}

function isValidIsoDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
}

/**
 * Spaja dnevne cijene iz `/dugorocni-trend/graf/bitcoin-wave-daily-v2.json`
 * s ugrađenom fallback serijom za SSR i rad bez mreže.
 */
export function mergeDailyPricesFromJson(
  rawDataset: unknown,
  fallbackSeries: readonly PricePoint[] = FALLBACK_BTC_PRICE_SERIES,
  minDate = "2014-07-01"
): PricePoint[] {
  const byDate = new Map<string, number>()

  for (const point of fallbackSeries) {
    if (
      isValidIsoDate(point.date) &&
      point.date >= minDate &&
      Number.isFinite(point.priceUsd) &&
      point.priceUsd > 0
    ) {
      byDate.set(point.date, point.priceUsd)
    }
  }

  if (rawDataset && typeof rawDataset === "object") {
    const record = rawDataset as {
      columns?: unknown
      observations?: unknown
    }

    const columns = Array.isArray(record.columns) ? record.columns : null
    const dateIdx = columns ? columns.indexOf("utcDate") : 3
    const priceIdx = columns ? columns.indexOf("priceUsd") : 1
    const resolvedDateIdx = dateIdx >= 0 ? dateIdx : 3
    const resolvedPriceIdx = priceIdx >= 0 ? priceIdx : 1

    if (Array.isArray(record.observations)) {
      for (const row of record.observations) {
        if (!Array.isArray(row)) continue
        const rawDate = row[resolvedDateIdx]
        const rawPrice = row[resolvedPriceIdx]
        if (
          isValidIsoDate(rawDate) &&
          rawDate >= minDate &&
          typeof rawPrice === "number" &&
          Number.isFinite(rawPrice) &&
          rawPrice > 0
        ) {
          byDate.set(rawDate, rawPrice)
        }
      }
    }
  }

  return Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, priceUsd]) => ({ date, priceUsd }))
}

export function getScenarioById(id: HindsightEntryId): HindsightScenario {
  const found = HINDSIGHT_SCENARIOS.find((scenario) => scenario.id === id)
  return found ?? HINDSIGHT_SCENARIOS[0]
}

export function findPriceOnOrAfter(
  series: readonly PricePoint[],
  targetDate: string
): PricePoint {
  if (series.length === 0) {
    return { date: targetDate, priceUsd: 1 }
  }

  for (const point of series) {
    if (point.date >= targetDate) {
      return point
    }
  }

  return series[series.length - 1]
}

/**
 * Odabire podskup točaka za gladak i brz SVG graf, uvijek čuvajući
 * ključne datume (ulaz, sve 4 točke loma i zadnji datum) te ekstreme.
 */
export function downsamplePriceSeries(
  series: readonly PricePoint[],
  startDate: string,
  endDate: string,
  pinnedDates: readonly string[] = [],
  maxPoints = 220
): PricePoint[] {
  const sliced = series.filter(
    (point) => point.date >= startDate && point.date <= endDate
  )

  if (sliced.length <= maxPoints) {
    return sliced
  }

  const pinnedSet = new Set<string>([
    sliced[0].date,
    sliced[sliced.length - 1].date,
    ...pinnedDates,
  ])

  const selected = new Map<string, PricePoint>()
  const bucketCount = Math.max(20, Math.floor((maxPoints - pinnedSet.size) / 2))
  const bucketSize = Math.max(1, Math.ceil(sliced.length / bucketCount))

  for (let i = 0; i < sliced.length; i += bucketSize) {
    const chunk = sliced.slice(i, i + bucketSize)
    let minPoint = chunk[0]
    let maxPoint = chunk[0]
    for (const point of chunk) {
      if (point.priceUsd < minPoint.priceUsd) minPoint = point
      if (point.priceUsd > maxPoint.priceUsd) maxPoint = point
    }
    selected.set(minPoint.date, minPoint)
    selected.set(maxPoint.date, maxPoint)
  }

  for (const point of sliced) {
    if (pinnedSet.has(point.date)) {
      selected.set(point.date, point)
    }
  }

  return Array.from(selected.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  )
}

export function simulateHindsightScenario(
  scenarioId: HindsightEntryId,
  choices: Partial<Record<string, DecisionChoiceId>>,
  priceSeries: readonly PricePoint[] = FALLBACK_BTC_PRICE_SERIES,
  usdToEur = SIMULATION_USD_TO_EUR
): HindsightSimulationResult {
  const scenario = getScenarioById(scenarioId)
  const resolvedSeries =
    priceSeries.length > 0 ? priceSeries : FALLBACK_BTC_PRICE_SERIES

  const entryPoint = findPriceOnOrAfter(resolvedSeries, scenario.entryDate)
  const endPoint = resolvedSeries[resolvedSeries.length - 1]

  const entryPriceUsd = entryPoint.priceUsd
  const endPriceUsd = endPoint.priceUsd
  const initialBtc = scenario.initialEur / (entryPriceUsd * usdToEur)

  let remainingBtc = initialBtc
  let totalCashOutEur = 0
  let totalSoldBtc = 0
  let totalFrozenOrLostBtc = 0

  const bottleneckOrder: BottleneckId[] = []
  const steps: DecisionStepRecord[] = []

  for (const breakpoint of scenario.breakpoints) {
    const selectedChoiceId = choices[breakpoint.id] ?? "disciplined"
    const option =
      breakpoint.options.find((item) => item.id === selectedChoiceId) ??
      breakpoint.options[2]

    const stepPrice = findPriceOnOrAfter(resolvedSeries, breakpoint.date)
    const btcBefore = remainingBtc
    const alreadyExitedBeforeStep = btcBefore <= 1e-10

    const btcSold = btcBefore * option.sellRemainingFraction
    const afterSale = Math.max(0, btcBefore - btcSold)
    const btcFrozenOrLost = afterSale * option.custodyLossFraction
    const btcAfter = Math.max(0, afterSale - btcFrozenOrLost)

    const cashOutEur = btcSold * stepPrice.priceUsd * usdToEur

    remainingBtc = btcAfter
    totalCashOutEur += cashOutEur
    totalSoldBtc += btcSold
    totalFrozenOrLostBtc += btcFrozenOrLost

    if (
      option.bottleneckTag &&
      !bottleneckOrder.includes(option.bottleneckTag)
    ) {
      bottleneckOrder.push(option.bottleneckTag)
    }

    steps.push({
      breakpointId: breakpoint.id,
      stepNumber: breakpoint.stepNumber,
      kind: breakpoint.kind,
      date: stepPrice.date,
      displayDate: breakpoint.displayDate,
      priceUsd: stepPrice.priceUsd,
      choiceId: option.id,
      choiceLabel: option.label,
      btcBefore,
      btcAfter,
      btcSold,
      btcFrozenOrLost,
      cashOutEur,
      alreadyExitedBeforeStep,
    })
  }

  const remainingValueEur = remainingBtc * endPriceUsd * usdToEur
  const totalOutcomeEur = remainingValueEur + totalCashOutEur
  const retainedPercent =
    initialBtc > 0 ? (remainingBtc / initialBtc) * 100 : 0

  const standardBtc = initialBtc
  const standardValueEur = standardBtc * endPriceUsd * usdToEur
  const btcDifference = Math.max(0, standardBtc - remainingBtc)
  const retainedDifferencePercent = Math.max(0, 100 - retainedPercent)

  const bottlenecks = bottleneckOrder.map((id) => BOTTLENECK_COPY[id])

  const summaryVerdict =
    bottlenecks.length === 0
      ? "Prošli ste sva četiri povijesna šoka bez prisilne prodaje i skrbničkog gubitka jer ste primijenili pričuvu, vlastite ključeve i pisana pravila — upravo ono što čini osobni Bitcoin standard."
      : `Kroz četiri stvarna trenutka pritiska bez pisanog sustava izgubili biste ili prerano prodali ${retainedDifferencePercent.toFixed(0)} % početne Bitcoin pozicije. Razliku nije napravio trenutak ulaska, nego nedostatak pravila i sigurnosnih granica.`

  return {
    scenario,
    entryPriceUsd,
    endDate: endPoint.date,
    endPriceUsd,
    initialBtc,
    user: {
      remainingBtc,
      retainedPercent,
      remainingValueEur,
      cashOutEur: totalCashOutEur,
      totalOutcomeEur,
      soldBtc: totalSoldBtc,
      frozenOrLostBtc: totalFrozenOrLostBtc,
      bottlenecks,
      steps,
    },
    standard: {
      remainingBtc: standardBtc,
      retainedPercent: 100,
      remainingValueEur: standardValueEur,
      cashOutEur: 0,
      totalOutcomeEur: standardValueEur,
      bufferRulesSummary: [
        "6-mjesečna pričuva u eurima pokriva izvanredne troškove bez prodaje u padu.",
        "Samostalno skrbništvo uklanja rizik zamrzavanja mjenjačnice ili posrednika.",
        "Pisana pravila ciklusa štite od euforičnog izlaza i panike na dnu.",
      ],
    },
    btcDifference,
    retainedDifferencePercent,
    summaryVerdict,
  }
}

export function formatBtcAmount(btc: number): string {
  if (btc >= 1) {
    return `${btc.toLocaleString("hr-HR", {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    })} BTC`
  }
  return `${btc.toLocaleString("hr-HR", {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  })} BTC`
}

export function formatEurAmount(eur: number): string {
  return `${Math.round(eur).toLocaleString("hr-HR")} €`
}

export function formatUsdPrice(usd: number): string {
  return `${Math.round(usd).toLocaleString("hr-HR")} $`
}
