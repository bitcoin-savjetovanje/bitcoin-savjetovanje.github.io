import { Copyright, Rss } from "lucide-react"

import {
  BITCOIN_ADVICE_PATH,
  BITCOIN_GOLD_PATH,
  BITCOIN_STANDARD_CHECK_PATH,
  BITCOIN_TODAY_PATH,
  BUDGET_ZERO_PATH,
  BUSINESS_BITCOIN_PATH,
  BUSINESS_AUDIENCE_PATH,
  CANON_PATH,
  CONVERSATION_PATH,
  FAMILY_AUDIENCE_PATH,
  HOW_BITCOIN_WORKS_PATH,
  LONG_TERM_TREND_GUIDE_PATH,
  LONG_TERM_TREND_PATH,
  MISSED_BITCOIN_PATH,
  PERSONAL_AUDIENCE_PATH,
  PAVAO_PAHLJINA_PATH,
  PRACTICAL_BITCOIN_STANDARD_URL,
  PRIVACY_PATH,
  SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH,
  SUPPORT_WORK_PATH,
} from "@/content/site"

export function Footer({
  hasStickyMobileCta = false,
}: {
  hasStickyMobileCta?: boolean
}) {
  return (
    <footer
      className={`site-footer border-t border-border/70 ${
        hasStickyMobileCta ? "site-footer--has-sticky-cta" : ""
      }`}
    >
      <div className="site-footer__inner mx-auto max-w-7xl px-4 py-10 text-sm text-muted-foreground sm:px-6 lg:px-8">
        <div className="site-footer__brand">
          <p className="flex items-center gap-2 font-medium">
            <Copyright className="size-3.5 shrink-0" aria-hidden="true" />
            <span>2026 Bitcoin Savjetovanje | Pavao Pahljina</span>
          </p>
          <p className="mt-3 text-xs leading-6">
            Sadržaj i rad imaju edukativnu i savjetodavnu svrhu; nisu
            investicijski, porezni, pravni ni računovodstveni savjet. Sva
            sredstva, ključevi, sigurnosne kopije i konačne odluke uvijek ostaju
            isključivo vaši.
          </p>
        </div>

        <nav className="site-footer__columns" aria-label="Podnožje stranice">
          <div>
            <h2>Suradnja</h2>
            <ul>
              <li>
                <a href={BITCOIN_ADVICE_PATH} data-link="footer-bitcoin-advice">
                  Savjetovanje
                </a>
              </li>
              <li>
                <a href={CONVERSATION_PATH} data-cta="footer-intro-call">
                  Rezervirajte razgovor
                </a>
              </li>
              <li>
                <a href={PERSONAL_AUDIENCE_PATH} data-link="footer-osobno">
                  Osobno
                </a>
              </li>
              <li>
                <a href={FAMILY_AUDIENCE_PATH} data-link="footer-obitelj">
                  Obitelj
                </a>
              </li>
              <li>
                <a href={BUSINESS_AUDIENCE_PATH} data-link="footer-poduzetnici">
                  Poduzetnici
                </a>
              </li>
              <li>
                <a href={BUSINESS_BITCOIN_PATH} data-link="footer-za-tvrtke">
                  Za tvrtke
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2>Vodiči i alati</h2>
            <ul>
              <li>
                <a href={PRACTICAL_BITCOIN_STANDARD_URL} data-link="footer-guides">
                  Vodiči
                </a>
              </li>
              <li>
                <a
                  href={SAMPLE_PERSONAL_BITCOIN_STANDARD_PATH}
                  data-link="footer-sample-standard"
                >
                  Ogledni Bitcoin standard
                </a>
              </li>
              <li>
                <a
                  href={BITCOIN_STANDARD_CHECK_PATH}
                  data-link="footer-standard-check"
                >
                  Provjera standarda
                </a>
              </li>
              <li>
                <a href={BUDGET_ZERO_PATH} data-link="footer-budget-zero">
                  Proračun nulte razine
                </a>
              </li>
              <li>
                <a href={LONG_TERM_TREND_PATH} data-link="footer-long-term-trend">
                  Dugoročni trend
                </a>
              </li>
              <li>
                <a
                  href={LONG_TERM_TREND_GUIDE_PATH}
                  data-link="footer-long-term-trend-guide"
                >
                  Vodič za dugoročni trend
                </a>
              </li>
              <li>
                <a
                  href={BITCOIN_GOLD_PATH}
                  data-link="footer-bitcoin-gold"
                >
                  Bitcoin vs. Zlato
                </a>
              </li>
              <li>
                <a
                  href={HOW_BITCOIN_WORKS_PATH}
                  data-link="footer-how-bitcoin-works"
                >
                  Kako Bitcoin radi
                </a>
              </li>
              <li>
                <a href={BITCOIN_TODAY_PATH} data-link="footer-bitcoin-today">
                  Bitcoin danas
                </a>
              </li>
              <li>
                <a href={MISSED_BITCOIN_PATH} data-link="footer-missed-bitcoin">
                  Jesam li zakasnio?
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2>Otvoreni rad</h2>
            <ul>
              <li>
                <a href={PAVAO_PAHLJINA_PATH} data-link="footer-about">
                  O meni
                </a>
              </li>
              <li>
                <a href={SUPPORT_WORK_PATH} data-link="footer-support-work">
                  Podržite rad
                </a>
              </li>
              <li>
                <a href="/sigurnost/" data-link="footer-security">
                  Sigurnost
                </a>
              </li>
              <li>
                <a href={CANON_PATH} data-link="footer-canon">
                  Kanon i provjere
                </a>
              </li>
              <li>
                <a href={PRIVACY_PATH} data-link="footer-privacy">
                  Privatnost
                </a>
              </li>
              <li>
                <a href="/rss.xml" data-link="footer-rss">
                  <Rss className="size-3.5" aria-hidden="true" />
                  RSS kanal
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </footer>
  )
}
