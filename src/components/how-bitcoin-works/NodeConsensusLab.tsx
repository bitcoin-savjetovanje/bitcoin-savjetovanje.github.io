import { useEffect, useState } from "react"
import { ArrowUpRight, CheckCircle2, Layers, Network, ShieldAlert, ShieldCheck, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { NodeConsensusVisualState } from "./exhibits/NodeConsensusExhibit3D"
import {
  CANDIDATE_BLOCKS,
  validateCandidateBlock,
} from "@/lib/howBitcoinWorks"

type NodeConsensusLabProps = {
  unlocked: boolean
  onUnlock: () => void
  onVisualStateChange?: (state: NodeConsensusVisualState) => void
}

const PEER_NODES = [
  { id: "n1", x: 180, y: 82, label: "Vaš čvor", isUser: true },
  { id: "n2", x: 80, y: 40, label: "Zagreb", isUser: false },
  { id: "n3", x: 280, y: 42, label: "Zurich", isUser: false },
  { id: "n4", x: 64, y: 124, label: "Tokyo", isUser: false },
  { id: "n5", x: 298, y: 122, label: "Austin", isUser: false },
  { id: "n6", x: 180, y: 145, label: "Reykjavik", isUser: false },
] as const

const PEER_LINKS: readonly [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 5],
  [4, 5],
]

export function NodeConsensusLab({
  unlocked,
  onUnlock,
  onVisualStateChange,
}: NodeConsensusLabProps) {
  const [decisions, setDecisions] = useState<
    Record<string, { decision: "accept" | "reject"; correct: boolean; message: string }>
  >({})
  const [lastWave, setLastWave] = useState<"accept" | "reject" | null>(null)
  const [lastCandidateId, setLastCandidateId] = useState<string | null>(null)

  const handleJudge = (
    blockId: (typeof CANDIDATE_BLOCKS)[number]["id"],
    decision: "accept" | "reject"
  ) => {
    const scenario = CANDIDATE_BLOCKS.find((b) => b.id === blockId)
    if (!scenario) return
    const result = validateCandidateBlock(scenario, decision)
    setLastWave(decision)
    setLastCandidateId(blockId)
    setDecisions((prev) => ({
      ...prev,
      [blockId]: { decision, ...result },
    }))
  }

  const solvedCount = CANDIDATE_BLOCKS.filter(
    (block) => decisions[block.id]?.correct === true
  ).length
  const allSolved = solvedCount === CANDIDATE_BLOCKS.length
  const lastCorrect = lastCandidateId
    ? (decisions[lastCandidateId]?.correct ?? null)
    : null

  useEffect(() => {
    onVisualStateChange?.({
      lastWave,
      lastCorrect,
      lastBlockId: lastCandidateId,
      solvedCount,
      totalCandidates: CANDIDATE_BLOCKS.length,
      allSolved,
    })
  }, [lastWave, lastCorrect, lastCandidateId, solvedCount, allSolved, onVisualStateChange])

  useEffect(() => {
    if (!unlocked && allSolved) {
      onUnlock()
    }
  }, [unlocked, allSolved, onUnlock])

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Network className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
              Decentralizirana mreža punih čvorova
            </span>
            {lastWave ? (
              <span
                className={`hbw-badge ${
                  lastWave === "accept" ? "hbw-badge--valid" : "hbw-badge--invalid"
                }`}
              >
                {lastWave === "accept"
                  ? "Blok proslijeđen susjedima"
                  : "Blok odbačen na rubu"}
              </span>
            ) : null}
          </div>

          <svg
            viewBox="0 0 360 170"
            className="mt-3 w-full rounded-xl border border-border bg-card"
            role="img"
            aria-label="Mreža međusobno povezanih punih čvorova bez središnjeg poslužitelja"
          >
            {PEER_LINKS.map(([a, b], idx) => {
              const nodeA = PEER_NODES[a]
              const nodeB = PEER_NODES[b]
              const stroke =
                lastWave === "accept"
                  ? "var(--hbw-valid)"
                  : lastWave === "reject" && (a === 0 || b === 0)
                    ? "var(--hbw-invalid)"
                    : "var(--border)"
              return (
                <line
                  key={idx}
                  x1={nodeA.x}
                  y1={nodeA.y}
                  x2={nodeB.x}
                  y2={nodeB.y}
                  stroke={stroke}
                  strokeWidth={a === 0 || b === 0 ? 2 : 1.3}
                  strokeDasharray={
                    lastWave === "reject" && (a === 0 || b === 0) ? "4 4" : undefined
                  }
                />
              )
            })}
            {lastWave ? (
              <circle
                cx={180}
                cy={82}
                r={lastWave === "accept" ? 54 : 28}
                fill="none"
                stroke={
                  lastWave === "accept"
                    ? "var(--hbw-valid)"
                    : "var(--hbw-invalid)"
                }
                strokeWidth="2"
                strokeDasharray={lastWave === "reject" ? "4 4" : undefined}
                opacity="0.55"
              />
            ) : null}
            {PEER_NODES.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.isUser ? 14 : 10}
                  fill={
                    node.isUser
                      ? lastWave === "reject"
                        ? "var(--hbw-invalid)"
                        : lastWave === "accept"
                          ? "var(--hbw-valid)"
                          : "var(--hbw-copper)"
                      : "var(--btcp-navy)"
                  }
                />
                <text
                  x={node.x}
                  y={node.y + (node.isUser ? 26 : 21)}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight={node.isUser ? "700" : "500"}
                  fill="currentColor"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>

          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            Rudari predlažu blokove, ali svaki <strong>puni čvor</strong>{" "}
            (poput Bitcoin Corea) neovisno provjerava svaku transakciju i svako
            monetarno pravilo. Čak ni 99 % hashratea ne može natjerati vaš čvor
            da prihvati krivotvoreni novac.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">
            Pregledajte 3 pristigla bloka i donesite presudu
          </p>
          {CANDIDATE_BLOCKS.map((block) => {
            const state = decisions[block.id]
            return (
              <div
                key={block.id}
                className={`rounded-xl border p-4 ${
                  state?.correct === true
                    ? "border-[var(--hbw-valid-border)] bg-[var(--hbw-valid-soft)]"
                    : state?.correct === false
                      ? "border-[var(--hbw-invalid-border)] bg-[var(--hbw-invalid-soft)]"
                      : "border-border bg-card"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <strong className="text-sm font-semibold text-foreground">
                      {block.title}
                    </strong>
                    <p className="hbw-mono text-xs text-muted-foreground">
                      {block.hashPreview}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={
                        state?.decision === "accept" ? "default" : "outline"
                      }
                      onClick={() => handleJudge(block.id, "accept")}
                      className="min-h-10 gap-1.5"
                    >
                      <ShieldCheck className="size-3.5" aria-hidden="true" />
                      Prihvati
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={
                        state?.decision === "reject" ? "destructive" : "outline"
                      }
                      onClick={() => handleJudge(block.id, "reject")}
                      className="min-h-10 gap-1.5"
                    >
                      <ShieldAlert className="size-3.5" aria-hidden="true" />
                      Odbaci
                    </Button>
                  </div>
                </div>

                <dl className="mt-2.5 grid gap-1.5 text-xs text-muted-foreground sm:grid-cols-3">
                  <div>
                    <dt className="font-semibold text-foreground/80">PoW dokaz:</dt>
                    <dd>{block.powOk ? "Zadovoljava težinu" : "Nevaljan"}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground/80">
                      Coinbase nagrada:
                    </dt>
                    <dd
                      className={
                        block.coinbaseBtc !== block.expectedSubsidyBtc
                          ? "font-semibold text-[var(--hbw-invalid)]"
                          : undefined
                      }
                    >
                      {block.coinbaseBtc.toLocaleString("hr-HR", {
                        maximumFractionDigits: 3,
                      })}{" "}
                      BTC (pravilo:{" "}
                      {block.expectedSubsidyBtc.toLocaleString("hr-HR", {
                        maximumFractionDigits: 3,
                      })}{" "}
                      BTC)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground/80">UTXO provjera:</dt>
                    <dd>{block.utxoStatus}</dd>
                  </div>
                </dl>

                {state ? (
                  <p
                    className="mt-2.5 flex items-start gap-2 text-xs leading-5 font-medium text-foreground"
                    aria-live="polite"
                  >
                    {state.correct ? (
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[var(--hbw-valid)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ShieldAlert
                        className="mt-0.5 size-4 shrink-0 text-[var(--hbw-invalid)]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{state.message}</span>
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Zap className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
            Slojevi: temeljni lanac (L1) i Lightning
          </div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Temeljni sloj (L1) namjerno je spor i oprezan — poput trezora u
            kamenu u kojem svaki čvor provjerava konačno poravnanje. Za brza,
            svakodnevna plaćanja koristi se <strong>Lightning Network</strong>:
            mreža kanala izgrađena iznad Bitcoina koja prebacuje prave bitcoine
            gotovo trenutačno, a konačni saldo uvijek se može zatvoriti i
            poravnati natrag na temeljnom sloju.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Layers className="size-4 text-[var(--hbw-copper)]" aria-hidden="true" />
            Što zapravo čuva Bitcoin novčanik?
          </div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Novčanik ne drži „kovanice” unutar uređaja — kovanice (UTXO) postoje
            isključivo u zajedničkoj knjizi mreže. Novčanik čuva{" "}
            <strong>privatne ključeve i pravila izvođenja (descriptore)</strong>{" "}
            kojima se ti izlazi mogu otključati i potrošiti. Zato ni sam niz
            riječi (<em>seed phrase</em>) bez pravila izvođenja i vlastite
            provjere preko punog čvora nije cijela slika ozbiljnog skrbništva.
          </p>
          <a
            href="/vodici/bitcoin-core-samostalna-pohrana/"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary underline underline-offset-4"
          >
            Nastavite na vodič za Bitcoin Core samostalnu pohranu
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
