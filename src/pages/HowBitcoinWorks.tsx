import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react"
import { ArrowLeft, ArrowRight, Award, Box, Check, Cpu, Map as MapIcon } from "lucide-react"

import { Seo } from "@/components/Seo"
import { Blockchain3DLab } from "@/components/how-bitcoin-works/Blockchain3DLab"
import { ChapterShell } from "@/components/how-bitcoin-works/ChapterShell"
import { CompletionCard } from "@/components/how-bitcoin-works/CompletionCard"
import { CuratedResources } from "@/components/how-bitcoin-works/CuratedResources"
import { DifficultyHalvingLab } from "@/components/how-bitcoin-works/DifficultyHalvingLab"
import { DoubleSpendLab } from "@/components/how-bitcoin-works/DoubleSpendLab"
import { HashLab } from "@/components/how-bitcoin-works/HashLab"
import { MempoolLab } from "@/components/how-bitcoin-works/MempoolLab"
import { MiningLab } from "@/components/how-bitcoin-works/MiningLab"
import { NodeConsensusLab } from "@/components/how-bitcoin-works/NodeConsensusLab"
import { ProgressRail } from "@/components/how-bitcoin-works/ProgressRail"
import { SignatureLab } from "@/components/how-bitcoin-works/SignatureLab"
import { UtxoLab } from "@/components/how-bitcoin-works/UtxoLab"
import type { ProblemVisualState } from "@/components/how-bitcoin-works/exhibits/ProblemExhibit3D"
import type { HashVisualState } from "@/components/how-bitcoin-works/exhibits/HashExhibit3D"
import type { SignatureVisualState } from "@/components/how-bitcoin-works/exhibits/SignatureExhibit3D"
import type { UtxoVisualState } from "@/components/how-bitcoin-works/exhibits/UtxoExhibit3D"
import type { MempoolVisualState } from "@/components/how-bitcoin-works/exhibits/MempoolExhibit3D"
import type { MiningVisualState } from "@/components/how-bitcoin-works/exhibits/MiningExhibit3D"
import type { BlockchainVisualState } from "@/components/how-bitcoin-works/exhibits/BlockchainExhibit3D"
import type { DifficultyHalvingVisualState } from "@/components/how-bitcoin-works/exhibits/DifficultyHalvingExhibit3D"
import type { NodeConsensusVisualState } from "@/components/how-bitcoin-works/exhibits/NodeConsensusExhibit3D"
import type { VitrineVisualState } from "@/components/how-bitcoin-works/exhibits/VitrineExhibit3D"
import { Button } from "@/components/ui/button"
import {
  getHowBitcoinWorksLessonRoute,
  howBitcoinWorksRoute,
} from "@/content/clientRoutes"
import {
  HOW_BITCOIN_CURRICULUM,
  HOW_BITCOIN_POTVRDA_PATH,
  HOW_BITCOIN_POTVRDA_SLUG,
  findHowBitcoinWorksLesson,
  type CurriculumStep,
} from "@/content/howBitcoinWorksCurriculum"
import { HOW_BITCOIN_WORKS_PATH } from "@/content/site"
import {
  fetchBitcoinSnapshot,
  type BitcoinSnapshot,
} from "@/lib/bitcoinSnapshot"
import { sha256Bits, sha256Hex } from "@/lib/howBitcoinWorks"
import {
  DEFAULT_PROGRESS,
  HOW_BITCOIN_CHAPTERS,
  getMasteryRank,
  loadProgress,
  playTactileTone,
  resetProgressStorage,
  saveProgress,
  type HowBitcoinWorksProgress,
  type MinedBlockRecord,
  type SealId,
} from "@/lib/howBitcoinWorksProgress"

const ProblemExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/ProblemExhibit3D").then(
    (m) => ({ default: m.ProblemExhibit3D })
  )
)

const HashExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/HashExhibit3D").then(
    (m) => ({ default: m.HashExhibit3D })
  )
)

const SignatureExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/SignatureExhibit3D").then(
    (m) => ({ default: m.SignatureExhibit3D })
  )
)

const UtxoExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/UtxoExhibit3D").then(
    (m) => ({ default: m.UtxoExhibit3D })
  )
)

const MempoolExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/MempoolExhibit3D").then(
    (m) => ({ default: m.MempoolExhibit3D })
  )
)

const MiningExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/MiningExhibit3D").then(
    (m) => ({ default: m.MiningExhibit3D })
  )
)

const BlockchainExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/BlockchainExhibit3D").then(
    (m) => ({ default: m.BlockchainExhibit3D })
  )
)

const DifficultyHalvingExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/DifficultyHalvingExhibit3D").then(
    (m) => ({ default: m.DifficultyHalvingExhibit3D })
  )
)

const NodeConsensusExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/NodeConsensusExhibit3D").then(
    (m) => ({ default: m.NodeConsensusExhibit3D })
  )
)

const VitrineExhibit3D = lazy(() =>
  import("@/components/how-bitcoin-works/exhibits/VitrineExhibit3D").then(
    (m) => ({ default: m.VitrineExhibit3D })
  )
)

const HeroBlock3D = lazy(() =>
  import("@/components/how-bitcoin-works/HeroBlock3D").then((m) => ({
    default: m.HeroBlock3D,
  }))
)

const DEFAULT_HASH_TEXT = "Plaćam Ani 1,00 BTC #1"
const DEFAULT_BASE_HASH = sha256Hex("Plaćam Ani 1,00 BTC #0")
const DEFAULT_HASH = sha256Hex(DEFAULT_HASH_TEXT)

function getDeepDiveContent(id: SealId) {
  switch (id) {
    case "double-spend":
      return (
        <div className="space-y-3">
          <p>
            U računalnoj znanosti ovaj je izazov desetljećima bio poznat kao{" "}
            <strong>problem bizantskih generala</strong>: kako skupina
            nepoznatih sudionika na otvorenom internetu može postići dogovor o
            istom redoslijedu događaja ako među njima ima i varalica.
          </p>
          <p>
            Prijašnji projekti digitalnog novca (poput DigiCasha u 1990-ima)
            uvijek su zapinjali na središnjem poslužitelju koji je morao
            provjeravati je li kovanica već potrošena. Bitcoinov proboj iz 2008.
            spojio je postojeću kriptografiju, P2P mrežu i Proof of Work u jedan
            samoodrživi mehanizam konsenzusa.
          </p>
        </div>
      )
    case "hash":
      return (
        <div className="space-y-3">
          <p>
            SHA-256 uvijek proizvodi izlaz duljine točno 256 bitova (što se
            zapisuje kao 64 heksadecimalne znamenke). Ukupan broj mogućih
            otisaka iznosi 2²⁵⁶ — broj veći od procijenjenog broja atoma u
            poznatom svemiru.
          </p>
          <p>
            Zato je šansa da dva različita ulaza slučajno proizvedu isti otisak
            praktički nula (otpornost na kolizije). Efekt lavine osigurava da
            promjena jednog ulaznog bita okrene u prosjeku 50 % izlaznih bitova.
          </p>
        </div>
      )
    case "signature":
      return (
        <div className="space-y-3">
          <p>
            Ovaj laboratorij u vašem pregledniku koristi stvarnu asimetričnu
            kriptografiju na eliptičkoj krivulji (P-256 u Web Cryptou), dok sam
            Bitcoin protokol koristi eliptičku krivulju <code>secp256k1</code> —
            s ECDSA potpisima za starije adrese i bržim, čišćim{" "}
            <strong>Schnorr potpisima</strong> (BIP340) za Taproot adrese.
          </p>
          <p>
            Iz privatnog ključa javni se ključ računa lako u jednom smjeru.
            Obrnut put zahtijevao bi rješavanje problema diskretnog logaritma na
            eliptičkoj krivulji, što je za današnja računala neizvedivo.
          </p>
        </div>
      )
    case "utxo":
      return (
        <div className="space-y-3">
          <p>
            Svaki puni čvor na disku čuva aktualni <strong>UTXO set</strong> —
            popis svih trenutno slobodnih komadića bitcoina i zaključnih uvjeta
            (<code>scriptPubKey</code>) koji određuju tko ih smije potrošiti.
          </p>
          <p>
            Dobra higijena UTXO-a (<em>coin control</em>) važna je i za
            privatnost i za buduće naknade: mnogo sitnih pločica skuplje je
            kasnije trošiti kad je mreža zagušena jer svaki ulaz dodaje bajte
            veličini transakcije.
          </p>
        </div>
      )
    case "mempool":
      return (
        <div className="space-y-3">
          <p>
            Svaki blok ima strogo ograničenje težine od{" "}
            <strong>4 milijuna jedinica težine (4 MWU)</strong>, što u praksi
            znači prostor od oko 1,5 do 2,5 MB podataka ovisno o udjelu SegWit i
            Taproot transakcija (svjedoci plaćaju četvrtinu težine po bajtu).
          </p>
          <p>
            Ako vaša transakcija zapne zbog preniske naknade, postoje dva
            standardna načina ubrzanja: <strong>RBF (Replace-By-Fee)</strong>{" "}
            kojim pošaljete istu transakciju s višom naknadom ili{" "}
            <strong>CPFP (Child-Pays-For-Parent)</strong> kojim primatelj ili
            pošiljatelj potroši izlaz novom transakcijom visoke naknade.
          </p>
        </div>
      )
    case "mining":
      return (
        <div className="space-y-3">
          <p>
            U stvarnom Bitcoinu rudari hashiraju zaglavlje od samo{" "}
            <strong>80 bajtova</strong> (dvostrukim SHA-256 postupkom). Umjesto
            da ručno upisuju „tri nule”, traže 256-bitni broj manji od
            trenutačnog cilja (<em>target</em>) — trenutačno je to oko 19
            vodećih heksadecimalnih nula, što zahtijeva trilijune pokušaja svake
            sekunde na razini cijelog planeta.
          </p>
          <p>
            Upravo ta veza sa stvarnom energijom sprječava da bilo tko bez
            golemog fizičkog rada stvara alternativne povijesti lanca.
          </p>
        </div>
      )
    case "blockchain":
      return (
        <div className="space-y-3">
          <p>
            Pravilo konsenzusa ne bira „najdulji lanac” po broju blokova, nego{" "}
            <strong>lanac s najvećim kumulativnim radom</strong> (
            <em>chainwork</em> — ukupni zbroj očekivanog rada uloženog u sve
            blokove).
          </p>
          <p>
            Zato napadač koji pokuša promijeniti transakciju staru 6 blokova
            mora ponovno odraditi sav posao tih 6 blokova <em>i pritom</em>{" "}
            prestignuti ostatak svjetskih rudara koji već grade 7., 8. i 9.
            blok. Zato se 6 potvrda smatra praktičnim standardom konačnosti za
            veće iznose.
          </p>
        </div>
      )
    case "difficulty-halving":
      return (
        <div className="space-y-3">
          <p>
            Za razliku od zlata — gdje viša cijena dovodi više rudara koji onda
            iskopaju <em>više</em> zlata — u Bitcoinu viša cijena i više
            hashratea podižu samo težinu i sigurnost mreže, a ne broj
            novostvorenih bitcoina.
          </p>
          <p>
            Kako subvencija kroz desetljeća pada prema nuli (oko 2140. godine),
            sigurnost mreže postupno prelazi s novih novčića na naknade za
            prostor u blokovima.
          </p>
        </div>
      )
    case "nodes":
      return (
        <div className="space-y-3">
          <p>
            Prava moć u Bitcoinu leži u načelu{" "}
            <em>„Don&apos;t trust, verify”</em> (Ne vjerujte na riječ,
            provjerite sami). Kada koristite vlastiti{" "}
            <strong>Bitcoin Core</strong> čvor, ne pitate tuđi poslužitelj
            koliki vam je saldo ni je li pravilo od 21 milijun poštovano — vaše
            vlastito računalo prošlo je svaku transakciju od genesis bloka.
          </p>
          <p>
            Softver novčanika koji ne komunicira s vlastitim čvorom nužno
            vjeruje tuđem čvoru o stanju mreže i otkriva mu koje adrese
            istražuje.
          </p>
        </div>
      )
  }
}

function ExhibitFallbackCard({ chapter }: { chapter: CurriculumStep }) {
  return (
    <div className="hbw-card flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="hbw-eyebrow">3D Eksponat {chapter.number}</span>
        <span className="hbw-badge">Priprema 3D pozornice...</span>
      </div>
      <div className="hbw-stage-3d flex items-center justify-center p-4">
        <img
          src={chapter.metaphorImage.src}
          alt={chapter.metaphorImage.alt}
          width={1200}
          height={800}
          className="aspect-[3/2] max-h-[24rem] w-full rounded-xl object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
      </div>
    </div>
  )
}

function VitrineFallbackCard() {
  return (
    <div className="hbw-card flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="hbw-eyebrow">3D Eksponat 10 · Muzejska vitrina</span>
        <span className="hbw-badge">Priprema 3D vitrine...</span>
      </div>
      <div className="hbw-stage-3d flex items-center justify-center p-4">
        <img
          src="/images/how-bitcoin-works/07-lanac-suhozid.webp"
          alt="Staklena i mjedena muzejska vitrina s osobnim izrudarenim blokom i devet kriptografskih pečata"
          width={1200}
          height={800}
          className="aspect-[3/2] max-h-[24rem] w-full rounded-xl object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
      </div>
    </div>
  )
}

function HeroBlockFallbackCard() {
  return (
    <div className="hbw-card flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="hbw-eyebrow">Anatomija jednog Bitcoin bloka</span>
        <span className="hbw-badge">Priprema 3D modela...</span>
      </div>
      <div className="hbw-stage-3d flex items-center justify-center p-4">
        <img
          src="/images/how-bitcoin-works/07-lanac-suhozid.webp"
          alt="Četiri arhitektonska sloja Bitcoin bloka u mediteranskom vapnencu, mjedi i bakru"
          width={1200}
          height={800}
          className="aspect-[3/2] max-h-[24rem] w-full rounded-xl object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
      </div>
    </div>
  )
}

export function HowBitcoinWorks({ lessonSlug }: { lessonSlug?: string }) {
  const [progress, setProgress] =
    useState<HowBitcoinWorksProgress>(DEFAULT_PROGRESS)
  const [hydrated, setHydrated] = useState(false)
  const [clientMounted, setClientMounted] = useState(false)
  const [snapshot, setSnapshot] = useState<BitcoinSnapshot | null>(null)
  const [resetVersion, setResetVersion] = useState(0)
  const [signedTxDraft, setSignedTxDraft] = useState<{
    recipient: string
    amountBtc: number
  } | null>(null)

  const [problemVisualState, setProblemVisualState] =
    useState<ProblemVisualState>({
      mode: "file",
      sentToAna: false,
      sentToMarko: false,
      bankBlocked: false,
      rejectedDoubleSpend: false,
    })

  const [hashVisualState, setHashVisualState] = useState<HashVisualState>({
    text: DEFAULT_HASH_TEXT,
    hash: DEFAULT_HASH,
    bits: sha256Bits(DEFAULT_HASH),
    baseBits: sha256Bits(DEFAULT_BASE_HASH),
    changedBits: 0,
    startsWithZero: false,
    pressSeq: 0,
  })

  const [signatureVisualState, setSignatureVisualState] =
    useState<SignatureVisualState>({
      hasKeys: false,
      isSigned: false,
      isValid: null,
      isTampered: false,
      recipient: "Ana",
      amountBtc: 0.25,
      keyGenSeq: 0,
    })

  const [utxoVisualState, setUtxoVisualState] = useState<UtxoVisualState>({
    selectedAmountsBtc: [0.35],
    inputBtc: 0.35,
    recipientBtc: 0.5,
    changeBtc: 0,
    feeSats: 2632,
    includeChange: true,
    status: "insufficient",
    recipientLabel: "Primatelj",
  })

  const [mempoolVisualState, setMempoolVisualState] =
    useState<MempoolVisualState>({
      userFeeRateSatVb: 14,
      userVbytes: 188,
      userBlockNumber: 2,
      minRateForBlock1: 18,
      block1FillRatio: 0.9,
      block2FillRatio: 0.7,
      txAmountBtc: "0,01 BTC",
      block1Count: 5,
      block2Count: 4,
    })

  const [miningVisualState, setMiningVisualState] = useState<MiningVisualState>({
    difficulty: 3,
    nonce: 0,
    attempts: 0,
    mining: false,
    isValid: false,
    verifiedValid: null,
    currentHashPrefix: "000000",
  })

  const [blockchainVisualState, setBlockchainVisualState] =
    useState<BlockchainVisualState>({
      validFlags: [true, true, true, true],
      firstBrokenIndex: -1,
      allValid: true,
      networkBlocksAhead: 0,
      blockHashes: ["00...", "00...", "00...", "00..."],
    })

  const [difficultyHalvingVisualState, setDifficultyHalvingVisualState] =
    useState<DifficultyHalvingVisualState>({
      hashrateFactor: 1,
      preRetargetBlockMinutes: 10,
      postRetargetBlockMinutes: 10,
      adjustmentPercent: 0,
      selectedEpoch: 4,
      subsidyBtc: 3.125,
      percentOfCap: 93.75,
      approxYear: 2024,
    })

  const [nodeConsensusVisualState, setNodeConsensusVisualState] =
    useState<NodeConsensusVisualState>({
      lastWave: null,
      lastCorrect: null,
      lastBlockId: null,
      solvedCount: 0,
      totalCandidates: 3,
      allSolved: false,
    })

  const vitrineVisualState = useMemo<VitrineVisualState>(() => {
    const rank = getMasteryRank(progress.unlockedSeals, progress.completedQuizzes)
    return {
      unlockedSeals: progress.unlockedSeals,
      completedQuizzes: progress.completedQuizzes,
      masteryLevel: rank.level,
      masteryTitle: rank.title,
      scorePct: rank.scorePct,
      hasMinedBlock: progress.minedBlock !== null,
      minedNonce: progress.minedBlock?.nonce ?? null,
      blockLayersUnlocked: rank.blockLayersUnlocked,
    }
  }, [progress])

  const matchedLesson = findHowBitcoinWorksLesson(lessonSlug)
  const isPotvrda = lessonSlug === HOW_BITCOIN_POTVRDA_SLUG

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setClientMounted(true)
      const saved = loadProgress()
      let nextActive = saved.activeStepIndex
      if (isPotvrda) {
        nextActive = HOW_BITCOIN_CHAPTERS.length
      } else if (matchedLesson) {
        nextActive = matchedLesson.index
      }
      setProgress({ ...saved, activeStepIndex: nextActive })
      if (saved.unlockedSeals.includes("signature")) {
        const amountMatch = saved.signedTxSummary.match(/(\d+(?:[.,]\d+)?)\s*BTC/i)
        const recipientMatch = saved.signedTxSummary.match(/(?:->|→)\s*([^·\n]+)$/)
        const amountBtc = amountMatch
          ? Number.parseFloat(amountMatch[1].replace(",", "."))
          : 0.25
        const recipient = recipientMatch?.[1]?.trim() || "Ana"
        if (Number.isFinite(amountBtc) && amountBtc > 0) {
          setSignedTxDraft({ recipient, amountBtc })
        }
      }
      setHydrated(true)
    })
    return () => window.cancelAnimationFrame(id)
  }, [isPotvrda, matchedLesson])

  useEffect(() => {
    if (!hydrated) return
    saveProgress(progress)
  }, [progress, hydrated])

  useEffect(() => {
    let active = true
    void fetchBitcoinSnapshot()
      .then((data) => {
        if (active) setSnapshot(data)
      })
      .catch(() => {
        // Live snapshot is optional; educational labs work offline with defaults.
      })
    return () => {
      active = false
    }
  }, [])

  const unlockSeal = useCallback((sealId: SealId) => {
    setProgress((prev) => {
      if (prev.unlockedSeals.includes(sealId)) return prev
      playTactileTone("seal", prev.soundEnabled)
      return {
        ...prev,
        unlockedSeals: [...prev.unlockedSeals, sealId],
      }
    })
  }, [])

  const completeQuiz = useCallback((sealId: SealId) => {
    setProgress((prev) => {
      if (prev.completedQuizzes.includes(sealId)) return prev
      playTactileTone("click", prev.soundEnabled)
      return {
        ...prev,
        completedQuizzes: [...prev.completedQuizzes, sealId],
      }
    })
  }, [])

  const handleToggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled
      if (nextSound) {
        playTactileTone("click", true)
      }
      return { ...prev, soundEnabled: nextSound }
    })
  }

  const handleReset = () => {
    setProgress(resetProgressStorage())
    setSignedTxDraft(null)
    setResetVersion((prev) => prev + 1)
  }

  const handleValidSignedTx = useCallback(
    (
      signedTxSummary: string,
      details?: { recipient: string; amountBtc: number }
    ) => {
      if (details) {
        setSignedTxDraft(details)
      }
      setProgress((prev) => ({ ...prev, signedTxSummary }))
    },
    []
  )

  const handleUtxoConfigured = useCallback(
    ({
      summary,
      vbytes,
      feeRateSatVb,
    }: {
      summary: string
      vbytes: number
      feeRateSatVb: number
    }) => {
      setProgress((prev) => ({
        ...prev,
        utxoSummary: summary,
        userVbytes: vbytes,
        userFeeRateSatVb: feeRateSatVb,
      }))
    },
    []
  )

  const handleFeeRateChange = useCallback((rate: number) => {
    setProgress((prev) => ({ ...prev, userFeeRateSatVb: rate }))
  }, [])

  const handleMinedBlock = useCallback((minedBlock: MinedBlockRecord) => {
    setProgress((prev) => {
      playTactileTone("mine", prev.soundEnabled)
      return { ...prev, minedBlock }
    })
  }, [])

  const isUnlocked = (id: SealId) => progress.unlockedSeals.includes(id)
  const isQuizSolved = (id: SealId) => progress.completedQuizzes.includes(id)

  const renderExhibit3D = (chapter: CurriculumStep) => {
    if (!chapter.has3DExhibit) return undefined
    if (!clientMounted) {
      return <ExhibitFallbackCard chapter={chapter} />
    }
    switch (chapter.id) {
      case "double-spend":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <ProblemExhibit3D visualState={problemVisualState} />
          </Suspense>
        )
      case "hash":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <HashExhibit3D visualState={hashVisualState} />
          </Suspense>
        )
      case "signature":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <SignatureExhibit3D visualState={signatureVisualState} />
          </Suspense>
        )
      case "utxo":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <UtxoExhibit3D visualState={utxoVisualState} />
          </Suspense>
        )
      case "mempool":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <MempoolExhibit3D visualState={mempoolVisualState} />
          </Suspense>
        )
      case "mining":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <MiningExhibit3D visualState={miningVisualState} />
          </Suspense>
        )
      case "blockchain":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <BlockchainExhibit3D visualState={blockchainVisualState} />
          </Suspense>
        )
      case "difficulty-halving":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <DifficultyHalvingExhibit3D visualState={difficultyHalvingVisualState} />
          </Suspense>
        )
      case "nodes":
        return (
          <Suspense fallback={<ExhibitFallbackCard chapter={chapter} />}>
            <NodeConsensusExhibit3D visualState={nodeConsensusVisualState} />
          </Suspense>
        )
      default:
        return undefined
    }
  }

  const renderLab = (id: SealId) => {
    switch (id) {
      case "double-spend":
        return (
          <DoubleSpendLab
            unlocked={isUnlocked("double-spend")}
            onUnlock={() => unlockSeal("double-spend")}
            onVisualStateChange={setProblemVisualState}
            hideDiagram
          />
        )
      case "hash":
        return (
          <HashLab
            unlocked={isUnlocked("hash")}
            onUnlock={() => unlockSeal("hash")}
            onVisualStateChange={setHashVisualState}
          />
        )
      case "signature":
        return (
          <SignatureLab
            unlocked={isUnlocked("signature")}
            initialTxSummary={progress.signedTxSummary}
            onValidSignedTx={handleValidSignedTx}
            onUnlock={() => unlockSeal("signature")}
            onVisualStateChange={setSignatureVisualState}
            hideDiagram
          />
        )
      case "utxo":
        return (
          <UtxoLab
            unlocked={isUnlocked("utxo")}
            recipient={signedTxDraft?.recipient}
            amountBtc={signedTxDraft?.amountBtc}
            onTxConfigured={handleUtxoConfigured}
            onUnlock={() => unlockSeal("utxo")}
            onVisualStateChange={setUtxoVisualState}
          />
        )
      case "mempool":
        return (
          <MempoolLab
            unlocked={isUnlocked("mempool")}
            userVbytes={progress.userVbytes}
            userFeeRateSatVb={progress.userFeeRateSatVb}
            onFeeRateChange={handleFeeRateChange}
            snapshot={snapshot}
            onUnlock={() => unlockSeal("mempool")}
            onVisualStateChange={setMempoolVisualState}
          />
        )
      case "mining":
        return (
          <MiningLab
            unlocked={isUnlocked("mining")}
            blockPayload={progress.signedTxSummary}
            savedMinedBlock={progress.minedBlock}
            onMinedBlock={handleMinedBlock}
            onUnlock={() => unlockSeal("mining")}
            onVisualStateChange={setMiningVisualState}
          />
        )
      case "blockchain":
        return (
          <Blockchain3DLab
            unlocked={isUnlocked("blockchain")}
            customTxData={progress.signedTxSummary}
            onUnlock={() => unlockSeal("blockchain")}
            onVisualStateChange={setBlockchainVisualState}
            hideInlineStage
          />
        )
      case "difficulty-halving":
        return (
          <DifficultyHalvingLab
            unlocked={isUnlocked("difficulty-halving")}
            snapshot={snapshot}
            onUnlock={() => unlockSeal("difficulty-halving")}
            onVisualStateChange={setDifficultyHalvingVisualState}
          />
        )
      case "nodes":
        return (
          <NodeConsensusLab
            unlocked={isUnlocked("nodes")}
            onUnlock={() => unlockSeal("nodes")}
            onVisualStateChange={setNodeConsensusVisualState}
          />
        )
    }
  }

  const getStoryRibbon = (sealId: SealId) => {
    switch (sealId) {
      case "utxo":
        return {
          label: "Nit vodilja · Vaša potpisana namjera iz 3. lekcije",
          value: progress.signedTxSummary,
        }
      case "mempool":
        return {
          label: "Nit vodilja · Vaš UTXO paket iz 4. lekcije",
          value: `${progress.utxoSummary} (${progress.userVbytes} vB)`,
        }
      case "mining":
        return {
          label: "Nit vodilja · Transakcija spremna za blok #891.204",
          value: `${progress.signedTxSummary} · ${progress.userFeeRateSatVb} sat/vB`,
        }
      case "blockchain":
        return {
          label: "Nit vodilja · Ugrađeno u 3D suhozid (Blok #3)",
          value: progress.minedBlock
            ? `${progress.signedTxSummary} · Nonce #${progress.minedBlock.nonce}`
            : progress.signedTxSummary,
        }
      default:
        return undefined
    }
  }

  // Standalone Confirmation & Certificate Route (/kako-bitcoin-radi/potvrda/)
  if (isPotvrda) {
    const lessonRoute = getHowBitcoinWorksLessonRoute(HOW_BITCOIN_POTVRDA_SLUG)
    return (
      <>
        {lessonRoute ? <Seo {...lessonRoute} /> : <Seo {...howBitcoinWorksRoute} />}

        <div className="how-bitcoin-works-page" key={resetVersion}>
          <ProgressRail
            unlockedSeals={progress.unlockedSeals}
            completedQuizzes={progress.completedQuizzes}
            activeStepIndex={HOW_BITCOIN_CHAPTERS.length}
            activeSlug={HOW_BITCOIN_POTVRDA_SLUG}
            mode="lesson"
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onReset={handleReset}
          />

          <header className="border-b border-border/70 bg-background py-10 sm:py-12">
            <div className="hbw-shell">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="mb-4 min-h-10 gap-1.5 rounded-full px-3.5 text-xs"
              >
                <a href={HOW_BITCOIN_WORKS_PATH}>
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  Natrag na pregled tečaja
                </a>
              </Button>
              <p className="hbw-eyebrow">Završnica tečaja · Pregled pečata</p>
              <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
                Potvrda razumijevanja
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Provjerite otključane pečate kroz svih devet modula, sažetak
                vlastitog bloka i preuzmite potvrdu o završenom tečaju.
              </p>
            </div>
          </header>

          <section
            aria-label="3D muzejska vitrina vaših pečata"
            className="border-b border-border/70 bg-background py-8 sm:py-10"
          >
            <div className="hbw-shell">
              {clientMounted ? (
                <Suspense fallback={<VitrineFallbackCard />}>
                  <VitrineExhibit3D visualState={vitrineVisualState} />
                </Suspense>
              ) : (
                <VitrineFallbackCard />
              )}
            </div>
          </section>

          <CompletionCard
            progress={progress}
            snapshot={snapshot}
            showCourseBack
            useRouteLinks
          />
        </div>
      </>
    )
  }

  // Standalone Lesson Route (/kako-bitcoin-radi/<slug>/)
  if (matchedLesson) {
    const { chapter, index } = matchedLesson
    const lessonRoute = getHowBitcoinWorksLessonRoute(chapter.slug)
    const prevChapter =
      index > 0 ? HOW_BITCOIN_CURRICULUM[index - 1] : undefined
    const nextChapter =
      index < HOW_BITCOIN_CURRICULUM.length - 1
        ? HOW_BITCOIN_CURRICULUM[index + 1]
        : undefined

    return (
      <>
        {lessonRoute ? <Seo {...lessonRoute} /> : <Seo {...howBitcoinWorksRoute} />}

        <div className="how-bitcoin-works-page" key={resetVersion}>
          <ProgressRail
            unlockedSeals={progress.unlockedSeals}
            completedQuizzes={progress.completedQuizzes}
            activeStepIndex={index}
            activeSlug={chapter.slug}
            mode="lesson"
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onReset={handleReset}
          />

          <ChapterShell
            chapter={chapter}
            stepIndex={index}
            totalSteps={HOW_BITCOIN_CURRICULUM.length}
            viewMode="course"
            standalone
            stage3d={renderExhibit3D(chapter)}
            unlocked={isUnlocked(chapter.id)}
            quizCompleted={isQuizSolved(chapter.id)}
            onQuizComplete={completeQuiz}
            prevStepTitle={
              prevChapter ? `${prevChapter.number} · ${prevChapter.title}` : undefined
            }
            prevStepHref={prevChapter?.path}
            nextStepTitle={
              nextChapter
                ? `${nextChapter.number} · ${nextChapter.title}`
                : "Potvrda razumijevanja i certifikat"
            }
            nextStepHref={nextChapter ? nextChapter.path : HOW_BITCOIN_POTVRDA_PATH}
            deepDiveContent={getDeepDiveContent(chapter.id)}
            storyRibbon={getStoryRibbon(chapter.id)}
          >
            {renderLab(chapter.id)}
          </ChapterShell>
        </div>
      </>
    )
  }

  // Museum Hub Route (/kako-bitcoin-radi/)
  const firstUnfinishedLesson = HOW_BITCOIN_CURRICULUM.find(
    (ch) => !isUnlocked(ch.id) || !isQuizSolved(ch.id)
  )
  const hasAnyProgress =
    hydrated &&
    (progress.unlockedSeals.length > 0 || progress.completedQuizzes.length > 0)

  return (
    <>
      <Seo {...howBitcoinWorksRoute} />

      <div className="how-bitcoin-works-page" key={resetVersion}>
        <header className="border-b border-border/70 bg-background">
          <div className="hbw-shell grid items-center gap-8 py-10 sm:py-14 xl:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] xl:gap-12">
            <div className="max-w-2xl min-w-0">
              <p className="hbw-eyebrow">
                Interaktivni 3D tečaj · 9 modula u vlastitim sobama
              </p>
              <h1 className="mt-3 text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-5xl lg:text-6xl">
                Kako Bitcoin radi
              </h1>
              <p className="mt-5 text-lg leading-8 text-pretty text-muted-foreground sm:text-xl sm:leading-9">
                Od prvog kriptografskog otiska do vlastitog punog čvora — svaka
                lekcija ima svoju stranicu, živi laboratorij u stvarnom kodu i
                interaktivni 3D prikaz mehanizma.
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Kliknite bilo koji sloj na 3D bloku desno za izdvajanje i pregled
                dijelova, ili odmah zakoračite u prvu lekciju ispod.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {hasAnyProgress ? (
                  firstUnfinishedLesson ? (
                    <>
                      <Button asChild size="lg" className="min-h-11 gap-2 px-5">
                        <a href={firstUnfinishedLesson.path}>
                          Nastavite: {firstUnfinishedLesson.number} ·{" "}
                          {firstUnfinishedLesson.shortTitle}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </a>
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="min-h-11 gap-2 px-5"
                      >
                        <a href={HOW_BITCOIN_CURRICULUM[0].path}>
                          Pregledajte od 1. lekcije
                        </a>
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button asChild size="lg" className="min-h-11 gap-2 px-5">
                        <a href={HOW_BITCOIN_POTVRDA_PATH}>
                          <Award className="size-4" aria-hidden="true" />
                          Otvorite svoju 3D vitrinu (9/9)
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </a>
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="min-h-11 gap-2 px-5"
                      >
                        <a href={HOW_BITCOIN_CURRICULUM[0].path}>
                          Pregledajte od 1. lekcije
                        </a>
                      </Button>
                    </>
                  )
                ) : (
                  <>
                    <Button asChild size="lg" className="min-h-11 gap-2 px-5">
                      <a href={HOW_BITCOIN_CURRICULUM[0].path}>
                        Započnite od 1. lekcije
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="min-h-11 gap-2 px-5"
                    >
                      <a href={HOW_BITCOIN_CURRICULUM[5].path}>
                        <Cpu className="size-4" aria-hidden="true" />
                        Skočite na rudarenje
                      </a>
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="min-w-0">
              {clientMounted ? (
                <Suspense fallback={<HeroBlockFallbackCard />}>
                  <HeroBlock3D />
                </Suspense>
              ) : (
                <HeroBlockFallbackCard />
              )}
            </div>
          </div>
        </header>

        <ProgressRail
          unlockedSeals={progress.unlockedSeals}
          completedQuizzes={progress.completedQuizzes}
          activeStepIndex={progress.activeStepIndex}
          mode="hub"
          soundEnabled={progress.soundEnabled}
          onToggleSound={handleToggleSound}
          onReset={handleReset}
        />

        {/* Course Museum Rooms Grid */}
        <section
          id="mapa-tecaja"
          aria-labelledby="mapa-tecaja-naslov"
          className="border-b border-border/70 bg-background py-14 sm:py-20"
        >
          <div className="hbw-shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-3xl">
                <span className="hbw-eyebrow flex items-center gap-2">
                  <MapIcon className="size-3.5" aria-hidden="true" />
                  Interaktivne lekcije · 9 samostalnih stranica + potvrda
                </span>
                <h2
                  id="mapa-tecaja-naslov"
                  className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                >
                  Odaberite lekciju ili krenite redom
                </h2>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                  Svaka lekcija otvara vlastitu stranicu bez ometanja. Napredak
                  pečata i kvizova pamti se automatski kroz sve stranice.
                </p>
              </div>
              <Button asChild variant="outline" className="min-h-11 gap-2">
                <a href={HOW_BITCOIN_POTVRDA_PATH}>
                  <Award className="size-4" aria-hidden="true" />
                  Otvorite 3D vitrinu i potvrdu
                </a>
              </Button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {HOW_BITCOIN_CURRICULUM.map((chapter, index) => {
                const sealDone = isUnlocked(chapter.id)
                const quizDone = isQuizSolved(chapter.id)
                const isCurrent = progress.activeStepIndex === index
                return (
                  <a
                    key={chapter.id}
                    href={chapter.path}
                    className={`hbw-syllabus-card group text-left ${
                      isCurrent ? "hbw-syllabus-card--active" : ""
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
                      <img
                        src={chapter.metaphorImage.src}
                        alt={chapter.metaphorImage.alt}
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      {chapter.has3DExhibit ? (
                        <span className="hbw-badge hbw-badge--copper absolute top-2.5 right-2.5 bg-background/90 backdrop-blur-sm">
                          <Box className="size-3" aria-hidden="true" />
                          3D studio
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-3.5 flex items-center justify-between gap-2">
                      <span className="hbw-eyebrow">
                        Korak {chapter.number} · {chapter.durationLabel}
                      </span>
                      <span
                        className={`hbw-badge ${
                          sealDone && quizDone
                            ? "hbw-badge--valid"
                            : sealDone || quizDone
                              ? "hbw-badge--copper"
                              : ""
                        }`}
                      >
                        {sealDone ? (
                          <>
                            <Check className="size-3" aria-hidden="true" />
                            {quizDone ? "2/2" : "1/2"}
                          </>
                        ) : quizDone ? (
                          "1/2"
                        ) : (
                          "0/2"
                        )}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold text-foreground group-hover:text-primary">
                      {chapter.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">
                      {chapter.metaphorBody}
                    </p>
                  </a>
                )
              })}
            </div>

            <a
              href={HOW_BITCOIN_POTVRDA_PATH}
              className="hbw-card group mt-5 flex flex-col justify-between gap-4 border-[var(--hbw-copper-border)] bg-[var(--hbw-copper-soft)]/55 transition-[border-color,background-color] hover:border-[var(--hbw-copper)] sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="hbw-eyebrow">
                    Završna soba 10 · 3D Muzejska vitrina i certifikat
                  </span>
                  <span className="hbw-badge hbw-badge--copper">
                    <Box className="size-3" aria-hidden="true" />
                    3D studio
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-primary sm:text-xl">
                  Vaš izrudareni blok i {HOW_BITCOIN_CHAPTERS.length} kriptografskih pečata
                </h3>
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  {progress.unlockedSeals.length} / {HOW_BITCOIN_CHAPTERS.length}{" "}
                  pečata · {progress.completedQuizzes.length} /{" "}
                  {HOW_BITCOIN_CHAPTERS.length} kvizova · Razina{" "}
                  {vitrineVisualState.masteryLevel}:{" "}
                  <strong className="text-foreground">
                    {vitrineVisualState.masteryTitle}
                  </strong>
                </p>
              </div>
              <span className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[var(--hbw-copper-border)] bg-card px-4 text-sm font-semibold text-foreground transition-colors group-hover:bg-[var(--hbw-copper)] group-hover:text-white">
                <Award className="size-4" aria-hidden="true" />
                Uđite u 3D vitrinu
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>

        <CuratedResources />

        <section className="border-t border-border/70 bg-muted/30">
          <div className="hbw-shell py-10">
            <p className="max-w-5xl text-sm leading-7 text-pretty text-muted-foreground">
              <strong className="font-semibold text-foreground">
                Napomena:
              </strong>{" "}
              ovaj interaktivni vodič služi isključivo u edukativne svrhe kako
              biste intuitivno i tehnički razumjeli kako Bitcoin protokol
              funkcionira. Kriptografski laboratoriji koriste stvarne algoritme u
              vašem pregledniku, ali simulirane blokove i adrese — za stvarno
              čuvanje sredstava nikada ne unosite svoje stvarne{" "}
              <em>seed</em> riječi ni privatne ključeve na bilo koju web
              stranicu.
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
