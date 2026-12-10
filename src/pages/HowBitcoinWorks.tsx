import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowRight, Check, Cpu, Map as MapIcon } from "lucide-react"

import { Seo } from "@/components/Seo"
import { Blockchain3DLab } from "@/components/how-bitcoin-works/Blockchain3DLab"
import { ChapterShell } from "@/components/how-bitcoin-works/ChapterShell"
import { CompletionCard } from "@/components/how-bitcoin-works/CompletionCard"
import { CuratedResources } from "@/components/how-bitcoin-works/CuratedResources"
import { DifficultyHalvingLab } from "@/components/how-bitcoin-works/DifficultyHalvingLab"
import { DoubleSpendLab } from "@/components/how-bitcoin-works/DoubleSpendLab"
import { HashLab } from "@/components/how-bitcoin-works/HashLab"
import { HeroBlock3D } from "@/components/how-bitcoin-works/HeroBlock3D"
import { MempoolLab } from "@/components/how-bitcoin-works/MempoolLab"
import { MiningLab } from "@/components/how-bitcoin-works/MiningLab"
import { NodeConsensusLab } from "@/components/how-bitcoin-works/NodeConsensusLab"
import { ProgressRail } from "@/components/how-bitcoin-works/ProgressRail"
import { SignatureLab } from "@/components/how-bitcoin-works/SignatureLab"
import { UtxoLab } from "@/components/how-bitcoin-works/UtxoLab"
import { Button } from "@/components/ui/button"
import { howBitcoinWorksRoute } from "@/content/clientRoutes"
import {
  HOW_BITCOIN_CURRICULUM,
  type CurriculumStep,
} from "@/content/howBitcoinWorksCurriculum"
import {
  fetchBitcoinSnapshot,
  type BitcoinSnapshot,
} from "@/lib/bitcoinSnapshot"
import {
  DEFAULT_PROGRESS,
  HOW_BITCOIN_CHAPTERS,
  loadProgress,
  playTactileTone,
  resetProgressStorage,
  saveProgress,
  type HowBitcoinWorksProgress,
  type MinedBlockRecord,
  type SealId,
} from "@/lib/howBitcoinWorksProgress"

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

export function HowBitcoinWorks() {
  const [progress, setProgress] =
    useState<HowBitcoinWorksProgress>(DEFAULT_PROGRESS)
  const [hydrated, setHydrated] = useState(false)
  const [viewMode, setViewMode] = useState<"course" | "all">("course")
  const [snapshot, setSnapshot] = useState<BitcoinSnapshot | null>(null)
  const [resetVersion, setResetVersion] = useState(0)
  const [signedTxDraft, setSignedTxDraft] = useState<{
    recipient: string
    amountBtc: number
  } | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const saved = loadProgress()
      const hash = window.location.hash.replace(/^#/, "")
      let resolvedStep = saved.activeStepIndex
      if (hash === "potvrda-bloka") {
        resolvedStep = HOW_BITCOIN_CHAPTERS.length
      } else if (hash) {
        const idx = HOW_BITCOIN_CHAPTERS.findIndex((c) => c.anchor === hash)
        if (idx >= 0) resolvedStep = idx
      }
      setProgress({ ...saved, activeStepIndex: resolvedStep })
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
  }, [])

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

  useEffect(() => {
    if (viewMode !== "all" || typeof window === "undefined") return
    if (!("IntersectionObserver" in window)) return

    const sections = HOW_BITCOIN_CHAPTERS.map((chapter) =>
      document.getElementById(chapter.anchor)
    ).filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          const idx = HOW_BITCOIN_CHAPTERS.findIndex(
            (c) => c.anchor === visible[0].target.id
          )
          if (idx >= 0) {
            setProgress((prev) =>
              prev.activeStepIndex === idx
                ? prev
                : { ...prev, activeStepIndex: idx }
            )
          }
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [viewMode])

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
    setViewMode("course")
  }

  const goToStep = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(HOW_BITCOIN_CHAPTERS.length, index))
      setProgress((prev) => ({ ...prev, activeStepIndex: clamped }))

      if (typeof window !== "undefined") {
        const targetAnchor =
          clamped === HOW_BITCOIN_CHAPTERS.length
            ? "potvrda-bloka"
            : HOW_BITCOIN_CHAPTERS[clamped].anchor

        window.history.replaceState(null, "", `#${targetAnchor}`)

        if (viewMode === "all") {
          window.requestAnimationFrame(() => {
            document
              .getElementById(targetAnchor)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          })
        } else {
          window.requestAnimationFrame(() => {
            stageRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            })
          })
        }
      }
    },
    [viewMode]
  )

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

  const renderLab = (id: SealId) => {
    switch (id) {
      case "double-spend":
        return (
          <DoubleSpendLab
            unlocked={isUnlocked("double-spend")}
            onUnlock={() => unlockSeal("double-spend")}
          />
        )
      case "hash":
        return (
          <HashLab
            unlocked={isUnlocked("hash")}
            onUnlock={() => unlockSeal("hash")}
          />
        )
      case "signature":
        return (
          <SignatureLab
            unlocked={isUnlocked("signature")}
            initialTxSummary={progress.signedTxSummary}
            onValidSignedTx={handleValidSignedTx}
            onUnlock={() => unlockSeal("signature")}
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
          />
        )
      case "blockchain":
        return (
          <Blockchain3DLab
            unlocked={isUnlocked("blockchain")}
            customTxData={progress.signedTxSummary}
            onUnlock={() => unlockSeal("blockchain")}
          />
        )
      case "difficulty-halving":
        return (
          <DifficultyHalvingLab
            unlocked={isUnlocked("difficulty-halving")}
            snapshot={snapshot}
            onUnlock={() => unlockSeal("difficulty-halving")}
          />
        )
      case "nodes":
        return (
          <NodeConsensusLab
            unlocked={isUnlocked("nodes")}
            onUnlock={() => unlockSeal("nodes")}
          />
        )
    }
  }

  const renderStep = (chapter: CurriculumStep, index: number) => {
    const prevChapter =
      index > 0 ? HOW_BITCOIN_CURRICULUM[index - 1] : undefined
    const nextChapter =
      index < HOW_BITCOIN_CURRICULUM.length - 1
        ? HOW_BITCOIN_CURRICULUM[index + 1]
        : undefined

    return (
      <ChapterShell
        key={chapter.id}
        chapter={chapter}
        stepIndex={index}
        totalSteps={HOW_BITCOIN_CURRICULUM.length}
        viewMode={viewMode}
        unlocked={isUnlocked(chapter.id)}
        quizCompleted={isQuizSolved(chapter.id)}
        onQuizComplete={completeQuiz}
        prevStepTitle={
          prevChapter ? `${prevChapter.number} · ${prevChapter.title}` : undefined
        }
        nextStepTitle={
          nextChapter
            ? `${nextChapter.number} · ${nextChapter.title}`
            : "Potvrda razumijevanja i certifikat"
        }
        onPrevStep={prevChapter ? () => goToStep(index - 1) : undefined}
        onNextStep={() => goToStep(index + 1)}
        deepDiveContent={getDeepDiveContent(chapter.id)}
      >
        {renderLab(chapter.id)}
      </ChapterShell>
    )
  }

  const activeChapter =
    progress.activeStepIndex < HOW_BITCOIN_CURRICULUM.length
      ? HOW_BITCOIN_CURRICULUM[progress.activeStepIndex]
      : null

  return (
    <>
      <Seo {...howBitcoinWorksRoute} />

      <div className="how-bitcoin-works-page">
        <header className="border-b border-border/70 bg-background">
          <div className="hbw-shell grid items-center gap-8 py-10 sm:py-14 xl:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] xl:gap-12">
            <div className="max-w-2xl min-w-0">
              <p className="hbw-eyebrow">
                Interaktivni tečaj korak po korak · 9 modula
              </p>
              <h1 className="mt-3 text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-5xl lg:text-6xl">
                Kako Bitcoin radi
              </h1>
              <p className="mt-5 text-lg leading-8 text-pretty text-muted-foreground sm:text-xl sm:leading-9">
                Od prvog kriptografskog otiska do vlastitog punog čvora — korak
                po korak, bez žargona i bez napamet naučenih definicija. Svaki
                mehanizam možete osobno isprobati u stvarnom kodu.
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Svaki korak spaja vizualnu metaforu, stvarni laboratorij i brzu
                provjeru intuicije (~15 min · bez prijave).
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => goToStep(0)}
                  className="min-h-11 gap-2 px-5"
                >
                  Započnite od 1. koraka
                  <ArrowDown className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() => goToStep(5)}
                  className="min-h-11 gap-2 px-5"
                >
                  <Cpu className="size-4" aria-hidden="true" />
                  Skočite na rudarenje
                </Button>
              </div>
            </div>

            <div className="min-w-0">
              <HeroBlock3D />
            </div>
          </div>
        </header>

        <ProgressRail
          unlockedSeals={progress.unlockedSeals}
          completedQuizzes={progress.completedQuizzes}
          activeStepIndex={progress.activeStepIndex}
          viewMode={viewMode}
          soundEnabled={progress.soundEnabled}
          onSelectStep={goToStep}
          onToggleViewMode={setViewMode}
          onToggleSound={handleToggleSound}
          onReset={handleReset}
        />

        <div
          id="tecaj-pozornica"
          ref={stageRef}
          key={resetVersion}
          className="scroll-mt-40"
        >
          {viewMode === "course" ? (
            activeChapter ? (
              renderStep(activeChapter, progress.activeStepIndex)
            ) : (
              <CompletionCard
                progress={progress}
                snapshot={snapshot}
                showCourseBack
                onBackToLastStep={() =>
                  goToStep(HOW_BITCOIN_CURRICULUM.length - 1)
                }
                onJumpToStep={goToStep}
              />
            )
          ) : (
            <>
              {HOW_BITCOIN_CURRICULUM.map((chapter, index) =>
                renderStep(chapter, index)
              )}
              <CompletionCard
                progress={progress}
                snapshot={snapshot}
                onJumpToStep={goToStep}
              />
            </>
          )}
        </div>

        {/* Visual Course Map (always visible & SSR prerendered for all 9 steps) */}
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
                  Pregled cijelog tečaja
                </span>
                <h2
                  id="mapa-tecaja-naslov"
                  className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                >
                  Svih devet koraka na jednom mjestu
                </h2>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                  Odaberite bilo koji modul za izravni skok ili pratite tečaj
                  redom od prvog do devetog koraka.
                </p>
              </div>
              {viewMode === "course" && activeChapter ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => goToStep(HOW_BITCOIN_CHAPTERS.length)}
                  className="min-h-11 gap-2"
                >
                  Otvorite potvrdu i sažetak
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : null}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {HOW_BITCOIN_CURRICULUM.map((chapter, index) => {
                const sealDone = isUnlocked(chapter.id)
                const quizDone = isQuizSolved(chapter.id)
                const isCurrent =
                  viewMode === "course" && progress.activeStepIndex === index
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => goToStep(index)}
                    className={`hbw-syllabus-card group text-left ${
                      isCurrent ? "hbw-syllabus-card--active" : ""
                    }`}
                  >
                    <div className="overflow-hidden rounded-lg">
                      <img
                        src={chapter.metaphorImage.src}
                        alt={chapter.metaphorImage.alt}
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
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
                  </button>
                )
              })}
            </div>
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
