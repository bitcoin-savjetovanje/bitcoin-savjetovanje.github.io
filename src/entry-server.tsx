/* eslint-disable react-refresh/only-export-components */
import { renderToString } from "react-dom/server"

import App, { type RouteComponents } from "./App"
import { ThemeProvider } from "@/components/theme-provider"
export { guides, guideHref } from "@/content/guides"
export { SITE_URL } from "@/content/site"
export { notFoundRoute, prerenderRoutes } from "@/content/routes"

let routeComponentsPromise: Promise<RouteComponents> | null = null

function loadRouteComponents() {
  routeComponentsPromise ??= Promise.all([
    import("@/pages/Home"),
    import("@/pages/PavaoPahljina"),
    import("@/pages/Budget"),
    import("@/pages/BudgetZero"),
    import("@/pages/Debt"),
    import("@/pages/Giving"),
    import("@/pages/BitcoinMoney"),
    import("@/pages/NetWorth"),
    import("@/pages/TimeVolatility"),
    import("@/pages/LongTermTrend"),
    import("@/pages/LongTermTrendGuide"),
    import("@/pages/BitcoinGold"),
    import("@/pages/CanonLedger"),
    import("@/pages/HowBitcoinWorks"),
    import("@/pages/BitcoinToday"),
    import("@/pages/CustodySecurity"),
    import("@/pages/MissedBitcoin"),
    import("@/pages/BusinessBitcoin"),
    import("@/pages/BusinessBitcoinOnePager"),
    import("@/pages/GuidesIndex"),
    import("@/pages/SelfCustodySeries"),
    import("@/pages/Conversation"),
    import("@/pages/SupportWork"),
    import("@/pages/SamplePersonalBitcoinStandard"),
    import("@/pages/BitcoinStandardCheck"),
    import("@/pages/PersonalPage"),
    import("@/pages/FamilyPage"),
    import("@/pages/EntrepreneursPage"),
    import("@/pages/Guide"),
    import("@/pages/Security"),
    import("@/pages/Privacy"),
    import("@/pages/NotFound"),
  ]).then(
    ([
      home,
      pavaoPahljina,
      budget,
      budgetZero,
      debt,
      giving,
      bitcoinMoney,
      netWorth,
      timeVolatility,
      longTermTrend,
      longTermTrendGuide,
      bitcoinGold,
      canonLedger,
      howBitcoinWorks,
      bitcoinToday,
      custodySecurity,
      missedBitcoin,
      businessBitcoin,
      businessBitcoinOnePager,
      guidesIndex,
      selfCustodySeries,
      conversation,
      supportWork,
      samplePersonalBitcoinStandard,
      bitcoinStandardCheck,
      personalPage,
      familyPage,
      entrepreneursPage,
      guide,
      security,
      privacy,
      notFound,
    ]) => ({
      Home: home.Home,
      PavaoPahljina: pavaoPahljina.PavaoPahljina,
      Budget: budget.Budget,
      BudgetZero: budgetZero.BudgetZero,
      Debt: debt.Debt,
      Giving: giving.Giving,
      BitcoinMoney: bitcoinMoney.BitcoinMoney,
      NetWorth: netWorth.NetWorth,
      TimeVolatility: timeVolatility.TimeVolatility,
      LongTermTrend: longTermTrend.LongTermTrend,
      LongTermTrendGuide: longTermTrendGuide.LongTermTrendGuide,
      BitcoinGold: bitcoinGold.BitcoinGold,
      CanonLedger: canonLedger.CanonLedger,
      HowBitcoinWorks: howBitcoinWorks.HowBitcoinWorks,
      BitcoinToday: bitcoinToday.BitcoinToday,
      CustodySecurity: custodySecurity.CustodySecurity,
      MissedBitcoin: missedBitcoin.MissedBitcoin,
      BusinessBitcoin: businessBitcoin.BusinessBitcoin,
      BusinessBitcoinOnePager: businessBitcoinOnePager.BusinessBitcoinOnePager,
      GuidesIndex: guidesIndex.GuidesIndex,
      SelfCustodySeries: selfCustodySeries.SelfCustodySeries,
      Conversation: conversation.Conversation,
      SupportWork: supportWork.SupportWork,
      SamplePersonalBitcoinStandard:
        samplePersonalBitcoinStandard.SamplePersonalBitcoinStandard,
      BitcoinStandardCheck: bitcoinStandardCheck.BitcoinStandardCheck,
      PersonalPage: personalPage.PersonalPage,
      FamilyPage: familyPage.FamilyPage,
      EntrepreneursPage: entrepreneursPage.EntrepreneursPage,
      Guide: guide.Guide,
      Security: security.Security,
      Privacy: privacy.Privacy,
      NotFound: notFound.NotFound,
    })
  )

  return routeComponentsPromise
}

export async function render(url: string) {
  const routeComponents = await loadRouteComponents()

  return renderToString(
    <ThemeProvider>
      <App path={url} routeComponents={routeComponents} />
    </ThemeProvider>
  )
}
