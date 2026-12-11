import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  Compass,
  Download,
  Share2,
  Shield,
} from "lucide-react"

import { HOW_BITCOIN_CURRICULUM } from "@/content/howBitcoinWorksCurriculum"
import { Button } from "@/components/ui/button"
import type { BitcoinSnapshot } from "@/lib/bitcoinSnapshot"
import {
  HOW_BITCOIN_CHAPTERS,
  getMasteryRank,
  type HowBitcoinWorksProgress,
} from "@/lib/howBitcoinWorksProgress"

type CompletionCardProps = {
  progress: HowBitcoinWorksProgress
  snapshot: BitcoinSnapshot | null
  showCourseBack?: boolean
  useRouteLinks?: boolean
  onBackToLastStep?: () => void
  onJumpToStep?: (index: number) => void
}

async function drawCertificatePng(
  progress: HowBitcoinWorksProgress,
  liveHeight: number | null
): Promise<string | null> {
  if (typeof document === "undefined") return null
  if ("fonts" in document) {
    await document.fonts.ready
  }
  const canvas = document.createElement("canvas")
  canvas.width = 1200
  canvas.height = 630
  const ctx = canvas.getContext("2d")
  if (!ctx) return null

  const rank = getMasteryRank(
    progress.unlockedSeals,
    progress.completedQuizzes
  )

  ctx.fillStyle = "#f7f3ea"
  ctx.fillRect(0, 0, 1200, 630)

  ctx.strokeStyle = "#b86b24"
  ctx.lineWidth = 4
  ctx.strokeRect(32, 32, 1136, 566)

  ctx.strokeStyle = "rgba(32, 55, 76, 0.22)"
  ctx.lineWidth = 1.5
  ctx.strokeRect(46, 46, 1108, 538)

  ctx.fillStyle = "#b86b24"
  ctx.font = '600 18px "Geist Variable", system-ui, sans-serif'
  ctx.fillText(
    `BITCOIN SAVJETOVANJE · RAZINA ${rank.level}: ${rank.title.toUpperCase()}`,
    84,
    108
  )

  ctx.fillStyle = "#20374c"
  ctx.font = '700 46px "Geist Variable", system-ui, sans-serif'
  ctx.fillText("Potvrda tehničkog razumijevanja", 84, 174)

  ctx.fillStyle = "#4c463d"
  ctx.font = '400 22px "Geist Variable", system-ui, sans-serif'
  ctx.fillText(
    `Pečati: ${progress.unlockedSeals.length} / ${HOW_BITCOIN_CHAPTERS.length} · Provjere intuicije: ${progress.completedQuizzes.length} / ${HOW_BITCOIN_CHAPTERS.length} · Majstorstvo: ${rank.scorePct} %`,
    84,
    222
  )

  ctx.fillStyle = "#fffdf8"
  ctx.fillRect(84, 266, 1032, 210)
  ctx.strokeStyle = "#dcd5c6"
  ctx.lineWidth = 2
  ctx.strokeRect(84, 266, 1032, 210)

  ctx.fillStyle = "#6c655a"
  ctx.font = '600 16px "Geist Variable", system-ui, sans-serif'
  ctx.fillText("VAŠA TRANSAKCIJA", 118, 312)
  ctx.fillText("OSOBNO IZRUDARENI NONCE & HASH", 118, 396)

  ctx.fillStyle = "#24221e"
  ctx.font = '600 22px ui-monospace, SFMono-Regular, monospace'
  ctx.fillText(progress.signedTxSummary.slice(0, 58), 118, 346)

  const minedText = progress.minedBlock
    ? `Nonce #${progress.minedBlock.nonce} · ${progress.minedBlock.hash.slice(0, 32)}...`
    : "Pripremite svoj blok u 6. koraku (Rudarenje)"
  ctx.fillStyle = "#b86b24"
  ctx.fillText(minedText, 118, 430)

  const dateText = new Date().toLocaleDateString("hr-HR")
  const heightText = liveHeight
    ? `Visina Bitcoin mreže: #${liveHeight.toLocaleString("hr-HR")}`
    : "Samostalna provjera u pregledniku"

  ctx.fillStyle = "#4c463d"
  ctx.font = '500 18px "Geist Variable", system-ui, sans-serif'
  ctx.fillText(`${dateText} · ${heightText}`, 84, 534)

  ctx.fillStyle = "#20374c"
  ctx.font = '600 18px "Geist Variable", system-ui, sans-serif'
  ctx.fillText("bitcoin-savjetovanje.com/kako-bitcoin-radi/", 720, 534)

  return canvas.toDataURL("image/png")
}

export function CompletionCard({
  progress,
  snapshot,
  showCourseBack = false,
  useRouteLinks = false,
  onBackToLastStep,
  onJumpToStep,
}: CompletionCardProps) {
  const [sharedFeedback, setSharedFeedback] = useState(false)
  const completedCount = progress.unlockedSeals.length
  const totalCount = HOW_BITCOIN_CHAPTERS.length
  const isComplete = completedCount === totalCount
  const liveHeight = snapshot?.chain.value?.height ?? null
  const rank = getMasteryRank(
    progress.unlockedSeals,
    progress.completedQuizzes
  )

  const handleDownloadPng = async () => {
    const dataUrl = await drawCertificatePng(progress, liveHeight)
    if (!dataUrl) return
    const link = document.createElement("a")
    link.download = `kako-bitcoin-radi-${completedCount}-od-${totalCount}.png`
    link.href = dataUrl
    link.click()
  }

  const handleShare = async () => {
    const url = "https://bitcoin-savjetovanje.com/kako-bitcoin-radi/"
    const text = isComplete
      ? `Upravo sam prošao svih 9 interaktivnih koraka vodiča „Kako Bitcoin radi” (${rank.title}) i osobno izrudario blok${
          progress.minedBlock ? ` (nonce #${progress.minedBlock.nonce})` : ""
        }. Ako želite jasno razumjeti Bitcoin iz temelja, preporuka:`
      : "Odličan interaktivni vodič koji na jednostavan način objašnjava kako Bitcoin radi — od kriptografije do rudarenja i čvorova:"

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Kako Bitcoin radi — interaktivni vodič",
          text,
          url,
        })
        return
      }
    } catch {
      // Fall back to clipboard.
    }

    try {
      await navigator.clipboard.writeText(`${text} ${url}`)
      setSharedFeedback(true)
      window.setTimeout(() => setSharedFeedback(false), 2500)
    } catch {
      // Ignore clipboard failures.
    }
  }

  return (
    <section
      id="potvrda-bloka"
      className="scroll-mt-40 border-b border-border/70 bg-muted/25 py-12 sm:py-16"
    >
      <div className="hbw-shell">
        <div
          className={`hbw-card ${
            isComplete
              ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
              : ""
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="hbw-eyebrow">
                  {isComplete ? "Svi pečati urezani" : "Vaš blok u nastajanju"}
                </span>
                <span className="hbw-badge hbw-badge--copper">
                  <Shield className="size-3.5" aria-hidden="true" />
                  Razina {rank.level}: {rank.title}
                </span>
                <span
                  className={`hbw-badge ${
                    isComplete ? "hbw-badge--valid" : ""
                  }`}
                >
                  <Award className="size-3.5" aria-hidden="true" />
                  {completedCount} / {totalCount} pečata · {rank.scorePct} %
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {isComplete
                  ? "Prošli ste cijeli Bitcoin protokol — od otiska do konsenzusa."
                  : "Svaki riješeni korak ugrađuje se u vaš vlastiti blok."}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
                {isComplete
                  ? "Sada znate kako SHA-256, digitalni potpisi, UTXO model, mempool, Proof of Work, prilagodba težine i puni čvorovi rade kao jedna cjelina. Preuzmite potvrdu ili podijelite vodič s nekim tko želi razumjeti Bitcoin bez buke."
                  : "Kroz devet koraka vaša potpisana transakcija putuje u mempool, biva izrudarena u blok, povezana u 3D lanac i provjerena na punom čvoru. Dovršite preostale izazove za punu potvrdu."}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-3">
                {HOW_BITCOIN_CURRICULUM.map((chapter, index) => {
                  const done = progress.unlockedSeals.includes(chapter.id)
                  const quizDone = progress.completedQuizzes.includes(
                    chapter.id
                  )
                  const badgeClass = `flex min-h-11 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    done
                      ? "border-[var(--hbw-valid-border)] bg-card text-foreground"
                      : "border-border bg-card/60 text-muted-foreground hover:text-foreground"
                  }`
                  const content = (
                    <>
                      <span className="truncate">
                        {chapter.number} · {chapter.shortTitle}
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold">
                        {done && quizDone ? "2/2" : done || quizDone ? "1/2" : "0/2"}
                      </span>
                    </>
                  )
                  return useRouteLinks ? (
                    <a
                      key={chapter.id}
                      href={chapter.path}
                      className={badgeClass}
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => onJumpToStep?.(index)}
                      className={badgeClass}
                    >
                      {content}
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {showCourseBack ? (
                  useRouteLinks ? (
                    <Button asChild variant="outline" className="min-h-11 gap-2">
                      <a href={HOW_BITCOIN_CURRICULUM[HOW_BITCOIN_CURRICULUM.length - 1].path}>
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Natrag na 9. korak
                      </a>
                    </Button>
                  ) : onBackToLastStep ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onBackToLastStep}
                      className="min-h-11 gap-2"
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                      Natrag na 9. korak
                    </Button>
                  ) : null
                ) : null}
                <Button
                  type="button"
                  onClick={handleDownloadPng}
                  className="min-h-11 gap-2"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Preuzmite potvrdu (PNG)
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleShare}
                  className="min-h-11 gap-2"
                >
                  {sharedFeedback ? (
                    <>
                      <Check
                        className="size-4 text-[var(--hbw-valid)]"
                        aria-hidden="true"
                      />
                      Poruka i poveznica kopirane
                    </>
                  ) : (
                    <>
                      <Share2 className="size-4" aria-hidden="true" />
                      Pošaljite prijatelju
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Sažetak vašeg bloka
              </p>
              <dl className="mt-3 space-y-3 text-xs">
                <div>
                  <dt className="font-semibold text-muted-foreground">
                    Potpisana transakcija:
                  </dt>
                  <dd className="hbw-mono mt-0.5 text-sm text-foreground">
                    {progress.signedTxSummary}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">
                    UTXO i naknada:
                  </dt>
                  <dd className="mt-0.5 text-sm text-foreground">
                    {progress.utxoSummary} ({progress.userFeeRateSatVb} sat/vB)
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted-foreground">
                    Osobno izrudareni pečat:
                  </dt>
                  <dd className="hbw-mono mt-0.5 break-all text-sm text-[var(--hbw-copper)]">
                    {progress.minedBlock
                      ? `Nonce #${progress.minedBlock.nonce} · ${progress.minedBlock.hash.slice(0, 28)}...`
                      : "Čeka 6. korak (Rudarenje)"}
                  </dd>
                </div>
                {liveHeight ? (
                  <div>
                    <dt className="font-semibold text-muted-foreground">
                      Stvarna visina mreže:
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                      Blok #{liveHeight.toLocaleString("hr-HR")}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>

          <div className="mt-8 border-t border-border/80 pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-foreground">
                  Sljedeći korak za vašu osobnu situaciju
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Provjerite gdje vam u praksi nedostaje proračunski red, pravilo
                  odluke ili sigurnosni kontinuitet — ili zakažite individualni
                  uvodni razgovor.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="min-h-11 gap-2">
                  <a href="/provjera-bitcoin-standarda/">
                    <Compass className="size-4" aria-hidden="true" />
                    Provjera Bitcoin standarda
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="min-h-11 gap-2">
                  <a href="/razgovor/?tema=osobno">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    Individualni razgovor
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
