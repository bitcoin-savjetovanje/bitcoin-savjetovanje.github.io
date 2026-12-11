import { useMemo } from "react"

import {
  MuseumStage3D,
  type MuseumPartSpec,
  type MuseumSceneController,
  type MuseumStatusBadge,
} from "../MuseumStage3D"
import {
  buildExhibitionDais,
  createBasaltSlateTextures,
  createBrassPlaqueTexture,
  createSealMedallionTexture,
  createTravertineTextures,
} from "../museumMaterials"

export type ProblemVisualState = {
  mode: "file" | "bank" | "bitcoin"
  sentToAna: boolean
  sentToMarko: boolean
  bankBlocked: boolean
  rejectedDoubleSpend: boolean
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "sender",
    label: "Pošiljatelj",
    badge: "1,00 BTC izvor",
    description:
      "Kameno postolje s vašim početnim zapisom. Kod obične datoteke izvornik ostaje i nakon slanja, dok u zajedničkoj knjizi vlasništvo doista prelazi drugome.",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.35,
    inlineIsolateScale: 1.15,
    callouts: [
      {
        id: "sender-token",
        title: "Digitalni žeton vrijednosti",
        tag: "1,00 BTC",
        detail:
          "Da bi nešto služilo kao novac, prijenos mora oduzeti sredstvo pošiljatelju u istom trenutku kad ga primatelj dobije.",
        anchor: [0, 0.56, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "sender-plinth",
        title: "Stanje pošiljatelja",
        tag: "Izvorni zapis",
        detail:
          "U modelu datoteke ostaje vam kopija; u banci ili Bitcoinu vaš saldo nakon valjanog slanja pada na 0,00.",
        anchor: [-0.46, 0.05, -0.32],
        side: "left",
        slot: 0,
      },
      {
        id: "sender-plaque",
        title: "Mjedena pločica izvora",
        tag: "POŠILJATELJ",
        detail:
          "Svaka transakcija jasno imenuje prethodni neiskorišteni izlaz iz kojeg sredstvo dolazi.",
        anchor: [0, -0.1, 0.52],
        side: "left",
        slot: 1,
      },
      {
        id: "sender-ring",
        title: "Prsten stanja prijenosa",
        tag: "Oduzeto / Kopija",
        detail:
          "Statusni prsten odmah pokazuje je li vrijednost zaista prenesena ili samo umnožena bez ograničenja.",
        anchor: [0.46, 0.16, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "mediator",
    label: "Mehanizam knjige",
    badge: "Datoteka / Banka / Mreža",
    description:
      "Središnji mehanizam određuje tko sprječava dvostruko trošenje: nitko (datoteka), jedan čuvar (banka) ili svi čvorovi zajedno (Bitcoin).",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.25,
    inlineIsolateScale: 1.06,
    callouts: [
      {
        id: "med-core",
        title: "Pravilo poretka zapisa",
        tag: "Konsenzus / Vratar",
        detail:
          "Obična datoteka nema arbitra; banka odlučuje sama (i može blokirati); Bitcoin mreža potvrđuje redoslijed kriptografskim konsenzusom.",
        anchor: [0, 0.52, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "med-nodes",
        title: "Krug neovisnih čvorova",
        tag: "Zajednička knjiga",
        detail:
          "Šest bazaltnih stupova predstavlja neovisne čvorove koji vide istu javnu knjigu bez središnjeg vlasnika.",
        anchor: [-0.72, 0.2, -0.45],
        side: "left",
        slot: 0,
      },
      {
        id: "med-gate",
        title: "Barijera dvostrukog trošenja",
        tag: "Dopušteno / Odbijeno",
        detail:
          "Kad pokušate istu jedinicu poslati dvaput, pošteni sustav odmah spušta branu za drugu transakciju.",
        anchor: [0, 0.0, 0.72],
        side: "left",
        slot: 1,
      },
      {
        id: "med-plaque",
        title: "Način rada modela",
        tag: "ARBITAR",
        detail:
          "Prebacivanjem načina rada u laboratoriju ispod vidite izravnu zamjenu mehanizma u 3D prostoru.",
        anchor: [0.68, -0.05, 0.42],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "ana",
    label: "Primatelj A (Ana)",
    badge: "ANA · 1. isplata",
    description:
      "Prvi primatelj kojem šaljete sredstvo. U svim modelima prva uplata stiže, no razlika nastaje u trenutku kad pokušate potrošiti isto po drugi put.",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.38,
    inlineIsolateScale: 1.15,
    callouts: [
      {
        id: "ana-slot",
        title: "Primljeni zapis (Ana)",
        tag: "1,00 BTC",
        detail:
          "Kada uplata prođe, jedinstveni žeton zaključava se na Aninu stranu zajedničke knjige.",
        anchor: [0, 0.46, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "ana-pillar",
        title: "Anino postolje",
        tag: "Prva adresa",
        detail:
          "Travertinski blok s mjedenim okvirom označava prvu odredišnu adresu u simulaciji.",
        anchor: [-0.42, 0.08, -0.25],
        side: "left",
        slot: 0,
      },
      {
        id: "ana-plaque",
        title: "Oznaka primatelja",
        tag: "ANA",
        detail:
          "Prva zakonita transakcija ostaje neupitna ako nije poništena dupliranjem vrijednosti.",
        anchor: [0, -0.08, 0.48],
        side: "left",
        slot: 1,
      },
      {
        id: "ana-ring",
        title: "Svjetlosna potvrda",
        tag: "Valjanost",
        detail:
          "Zeleni odsjaj znači jedinstvenu potvrdu; crveni u modelu datoteke upozorava da je novac obezvrijeđen kopiranjem.",
        anchor: [0.42, 0.14, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "marko",
    label: "Primatelj B (Marko)",
    badge: "MARKO · 2. pokušaj",
    description:
      "Drugi primatelj otkriva bit problema: u modelu datoteke Marko dobiva bezvrijednu kopiju, dok ga banka ili Bitcoin mreža štite odbijanjem duplog trošenja.",
    isolatePos: [0, 0.1, 0],
    isolateScale: 1.38,
    inlineIsolateScale: 1.15,
    callouts: [
      {
        id: "marko-slot",
        title: "Test dvostrukog trošenja",
        tag: "Kopija vs Odbijeno",
        detail:
          "Pokušaj drugog slanja iste jedinice odmah otkriva razliku između običnog kopiranja i pravog novca.",
        anchor: [0, 0.46, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "marko-shield",
        title: "Signal zaštite",
        tag: "Odbijanje duplikata",
        detail:
          "Ako je Ana već primila jedinicu, Bitcoin čvorovi odbijaju Markov ulaz prije nego što uđe u blok.",
        anchor: [-0.42, 0.08, -0.25],
        side: "left",
        slot: 0,
      },
      {
        id: "marko-plaque",
        title: "Oznaka drugog primatelja",
        tag: "MARKO",
        detail:
          "Drugo odredište koje čeka da vidi hoće li sustav spriječiti istodobno trošenje.",
        anchor: [0, -0.08, 0.48],
        side: "left",
        slot: 1,
      },
      {
        id: "marko-ring",
        title: "Prsten kolizije",
        tag: "Status",
        detail:
          "Crveni prsten označava ili odbijenu prijevaru (dobro) ili nastalu duplu kopiju u modelu datoteke (loše).",
        anchor: [0.42, 0.14, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function ProblemExhibit3D({
  visualState,
}: {
  visualState: ProblemVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/01-problem-dvostrukog-trosenja.webp",
      alt: "Dva jednaka crteža na lanenom papiru nasuprot jednom isklesanom kamenom žetonu na suncu",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    if (visualState.rejectedDoubleSpend) {
      return { label: "Dvostruko trošenje odbijeno ✓", tone: "valid" }
    }
    if (visualState.mode === "file" && visualState.sentToAna && visualState.sentToMarko) {
      return { label: "Datoteka kopirana dvaput — novac bezvrijedan ✕", tone: "invalid" }
    }
    if (visualState.mode === "bank" && visualState.bankBlocked) {
      return { label: "Središnji posrednik zamrznuo račun ✕", tone: "invalid" }
    }
    return {
      label:
        visualState.mode === "bitcoin"
          ? "Model: Zajednička knjiga mreže"
          : visualState.mode === "bank"
            ? "Model: Središnja banka"
            : "Model: Obična digitalna datoteka",
      tone: "copper",
    }
  }, [visualState])

  return (
    <MuseumStage3D<ProblemVisualState>
      eyebrow="3D Eksponat 01 · Problem dvostrukog trošenja"
      parts={PARTS}
      defaultSelectedPartId="mediator"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [0.3, 3.25, 5.75], target: [0, -0.18, 0] }}
      isolatedCamera={{ pos: [2.45, 2.0, 3.35], target: [0, 0.15, 0], inlineScale: 1.15 }}
      buildScene={(ctx): MuseumSceneController<ProblemVisualState> => {
        const { THREE, RoundedBoxGeometry, group, trackGeo, trackMat, trackTex, trackBundle, registerPart } =
          ctx

        buildExhibitionDais(THREE, RoundedBoxGeometry, ctx, group, -0.96, 3.2)

        const travertine = createTravertineTextures(THREE, 1101)
        const basalt = createBasaltSlateTextures(THREE, 1102)
        const coinTex = createSealMedallionTexture(THREE, "bitcoin")
        trackBundle(travertine)
        trackBundle(basalt)
        trackTex(coinTex)

        const makeTravMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              map: travertine.map,
              bumpMap: travertine.bumpMap,
              bumpScale: 0.03,
              roughnessMap: travertine.roughnessMap,
              roughness: 0.78,
              metalness: 0.04,
            }),
            scope
          )
        const makeBasaltMat = (scope: string) =>
          trackMat(
            new THREE.MeshStandardMaterial({
              color: 0x1d2d3d,
              bumpMap: basalt.bumpMap,
              bumpScale: 0.02,
              roughness: 0.72,
              metalness: 0.15,
            }),
            scope
          )
        const makeBrassMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              color: 0xd0a14c,
              metalness: 0.9,
              roughness: 0.24,
              clearcoat: 0.25,
            }),
            scope
          )
        const makeCoinMat = (scope: string) =>
          trackMat(
            new THREE.MeshPhysicalMaterial({
              map: coinTex,
              metalness: 0.55,
              roughness: 0.28,
              clearcoat: 0.45,
            }),
            scope
          )

        // 1. SENDER PEDESTAL (Left)
        const senderGroup = new THREE.Group()
        const senderTrav = makeTravMat("sender")
        const senderBrass = makeBrassMat("sender")
        const senderBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.06, 0.36, 1.06, 4, 0.04)),
          senderTrav
        )
        senderBase.castShadow = true
        senderBase.receiveShadow = true
        senderGroup.add(senderBase)

        const senderStatusMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x2a7b58,
            emissive: 0x1b5c3f,
            emissiveIntensity: 0.65,
            roughness: 0.3,
          }),
          "sender"
        )
        const senderRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.36, 0.025, 12, 48)),
          senderStatusMat
        )
        senderRing.rotation.x = Math.PI / 2
        senderRing.position.y = 0.19
        senderGroup.add(senderRing)

        const senderPlaqueTex = trackTex(
          createBrassPlaqueTexture(THREE, "POŠILJATELJ")
        )
        const senderPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: senderPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "sender"
        )
        const senderPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.68, 0.14)),
          senderPlaqueMat
        )
        senderPlaque.position.set(0, 0, 0.534)
        senderGroup.add(senderPlaque)

        const coinFaceMat = makeCoinMat("sender")
        const coinGeo = trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.09, 40))
        const senderCoin = new THREE.Mesh(coinGeo, [senderBrass, coinFaceMat, senderBrass])
        senderCoin.rotation.x = Math.PI / 2.6
        senderCoin.position.y = 0.48
        senderCoin.castShadow = true
        senderGroup.add(senderCoin)

        group.add(senderGroup)
        registerPart({
          id: "sender",
          group: senderGroup,
          restPosition: [-1.72, -0.66, 0.12],
          awayOffset: [-1.2, -0.5, 0],
          accentMaterials: [senderBrass],
        })

        // 2. MEDIATOR MECHANISM (Center - File / Bank / Bitcoin)
        const medGroup = new THREE.Group()
        const medTrav = makeTravMat("mediator")
        const medBasalt = makeBasaltMat("mediator")
        const medBrass = makeBrassMat("mediator")

        const medPlatform = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.95, 1.02, 0.16, 48)),
          medBasalt
        )
        medPlatform.castShadow = true
        medPlatform.receiveShadow = true
        medGroup.add(medPlatform)

        const medPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "ARBITAR"))
        const medPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: medPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "mediator"
        )
        const medPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.68, 0.14)),
          medPlaqueMat
        )
        medPlaque.position.set(0, 0, 0.99)
        medGroup.add(medPlaque)

        // Sub-assembly A: File (Copy Mirror)
        const fileSub = new THREE.Group()
        const copyDeck = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.15, 0.1, 0.95, 3, 0.02)),
          medTrav
        )
        copyDeck.position.y = 0.14
        fileSub.add(copyDeck)
        const mirrorPlateMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xd4a44e,
            metalness: 0.92,
            roughness: 0.12,
            clearcoat: 0.6,
          }),
          "mediator"
        )
        const mirrorPane = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.05, 0.65, 0.75, 2, 0.015)),
          mirrorPlateMat
        )
        mirrorPane.position.y = 0.52
        mirrorPane.castShadow = true
        fileSub.add(mirrorPane)
        medGroup.add(fileSub)

        // Sub-assembly B: Bank Vault Gate
        const bankSub = new THREE.Group()
        const leftPillar = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.18, 0.88, 0.3, 3, 0.025)),
          medBasalt
        )
        leftPillar.position.set(-0.46, 0.5, 0)
        const rightPillar = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.18, 0.88, 0.3, 3, 0.025)),
          medBasalt
        )
        rightPillar.position.set(0.46, 0.5, 0)
        const archBeam = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.18, 0.18, 0.34, 3, 0.025)),
          medBrass
        )
        archBeam.position.set(0, 0.94, 0)
        leftPillar.castShadow = rightPillar.castShadow = archBeam.castShadow = true
        bankSub.add(leftPillar, rightPillar, archBeam)

        const bankGate = new THREE.Group()
        const barGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.74, 12))
        for (const bx of [-0.26, -0.09, 0.09, 0.26]) {
          const bar = new THREE.Mesh(barGeo, medBrass)
          bar.position.set(bx, 0.45, 0)
          bankGate.add(bar)
        }
        const lockBeaconMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x24674d,
            emissive: 0x24674d,
            emissiveIntensity: 0.9,
          }),
          "mediator"
        )
        const lockBeacon = new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(0.065, 16, 12)),
          lockBeaconMat
        )
        lockBeacon.position.set(0, 0.94, 0.19)
        bankSub.add(bankGate, lockBeacon)
        medGroup.add(bankSub)

        // Sub-assembly C: Bitcoin 6 Consensus Nodes + Shared Ledger Core
        const btcSub = new THREE.Group()
        const ledgerDisc = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.42, 0.46, 0.12, 32)),
          medTrav
        )
        ledgerDisc.position.y = 0.15
        ledgerDisc.castShadow = true
        btcSub.add(ledgerDisc)

        const btcCoreMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x287856,
            emissive: 0x287856,
            emissiveIntensity: 0.85,
            roughness: 0.25,
          }),
          "mediator"
        )
        const btcCoreRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.32, 0.024, 10, 40)),
          btcCoreMat
        )
        btcCoreRing.rotation.x = Math.PI / 2
        btcCoreRing.position.y = 0.22
        btcSub.add(btcCoreRing)

        const nodePillarGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.1, 0.56, 16))
        const nodeCapGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.08, 0.06, 16))
        for (let i = 0; i < 6; i++) {
          const theta = (i / 6) * Math.PI * 2
          const nx = Math.cos(theta) * 0.72
          const nz = Math.sin(theta) * 0.72
          const np = new THREE.Mesh(nodePillarGeo, medBasalt)
          np.position.set(nx, 0.34, nz)
          np.castShadow = true
          const nc = new THREE.Mesh(nodeCapGeo, medBrass)
          nc.position.set(nx, 0.65, nz)
          btcSub.add(np, nc)
        }
        medGroup.add(btcSub)

        group.add(medGroup)
        registerPart({
          id: "mediator",
          group: medGroup,
          restPosition: [0, -0.76, -0.05],
          awayOffset: [0, -1.2, 0],
          accentMaterials: [medBrass],
        })

        // 3 & 4. RECIPIENT PEDESTALS (Ana back-right, Marko front-right)
        function createRecipient(
          id: string,
          plaqueText: string,
          restPosition: readonly [number, number, number]
        ) {
          const g = new THREE.Group()
          const rTrav = makeTravMat(id)
          const rBrass = makeBrassMat(id)
          const base = new THREE.Mesh(
            trackGeo(new RoundedBoxGeometry(0.98, 0.34, 0.98, 4, 0.04)),
            rTrav
          )
          base.castShadow = true
          base.receiveShadow = true
          g.add(base)

          const ringMat = trackMat(
            new THREE.MeshStandardMaterial({
              color: 0x6b655c,
              emissive: 0x000000,
              emissiveIntensity: 0.75,
              roughness: 0.35,
            }),
            id
          )
          const ring = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.33, 0.024, 12, 48)),
            ringMat
          )
          ring.rotation.x = Math.PI / 2
          ring.position.y = 0.18
          g.add(ring)

          const pTex = trackTex(createBrassPlaqueTexture(THREE, plaqueText))
          const pMat = trackMat(
            new THREE.MeshPhysicalMaterial({
              map: pTex,
              metalness: 0.78,
              roughness: 0.3,
            }),
            id
          )
          const plaque = new THREE.Mesh(
            trackGeo(new THREE.PlaneGeometry(0.6, 0.13)),
            pMat
          )
          plaque.position.set(0, 0, 0.494)
          g.add(plaque)

          const cFace = makeCoinMat(id)
          const coin = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.25, 0.25, 0.08, 36)),
            [rBrass, cFace, rBrass]
          )
          coin.rotation.x = Math.PI / 2.6
          coin.position.y = 0.42
          coin.castShadow = true
          coin.visible = false
          g.add(coin)

          group.add(g)
          registerPart({
            id,
            group: g,
            restPosition,
            awayOffset: [1.2, -0.5, 0],
            accentMaterials: [rBrass],
          })

          return { ringMat, coin }
        }

        const anaObj = createRecipient("ana", "ANA · A", [1.66, -0.67, -0.78])
        const markoObj = createRecipient("marko", "MARKO · B", [1.66, -0.67, 0.84])

        // Rejection pulse ghost coin in context
        const ghostCoinMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xc83e2b,
            emissive: 0xa62c1c,
            emissiveIntensity: 1.1,
            roughness: 0.25,
          }),
          "context"
        )
        const ghostCoin = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 32)),
          ghostCoinMat
        )
        ghostCoin.visible = false
        group.add(ghostCoin)

        return {
          update: (_dt, t, state, isolatedId) => {
            fileSub.visible = state.mode === "file"
            bankSub.visible = state.mode === "bank"
            btcSub.visible = state.mode === "bitcoin"

            // Bank gate animation
            const targetGateY = state.bankBlocked ? 0.0 : 0.42
            bankGate.position.y += (targetGateY - bankGate.position.y) * 0.12
            lockBeaconMat.color.setHex(state.bankBlocked ? 0xb83526 : 0x24674d)
            lockBeaconMat.emissive.setHex(state.bankBlocked ? 0xb83526 : 0x24674d)

            // Bitcoin consensus ring pulse
            btcCoreRing.rotation.z = t * 0.6
            if (state.rejectedDoubleSpend) {
              btcCoreMat.color.setHex(0xb83526)
              btcCoreMat.emissive.setHex(0xb83526)
            } else {
              btcCoreMat.color.setHex(0x287856)
              btcCoreMat.emissive.setHex(0x287856)
            }

            // Sender coin visibility & rotation
            const senderSpent =
              state.mode !== "file" && (state.sentToAna || state.sentToMarko)
            senderCoin.visible = !senderSpent
            senderCoin.rotation.z = t * 0.7
            senderStatusMat.color.setHex(
              state.mode === "bank" && state.bankBlocked
                ? 0xb83526
                : senderSpent
                  ? 0x7c756c
                  : 0x2a7b58
            )
            senderStatusMat.emissive.setHex(
              state.mode === "bank" && state.bankBlocked
                ? 0x8f2217
                : senderSpent
                  ? 0x000000
                  : 0x1b5c3f
            )

            // Ana token & status
            const fileDouble =
              state.mode === "file" && state.sentToAna && state.sentToMarko
            anaObj.coin.visible = state.sentToAna
            anaObj.coin.rotation.z = t * 0.7
            anaObj.ringMat.color.setHex(
              state.sentToAna ? (fileDouble ? 0xc23e2c : 0x287856) : 0x6b655c
            )
            anaObj.ringMat.emissive.setHex(
              state.sentToAna ? (fileDouble ? 0x9c2818 : 0x1b5c3f) : 0x000000
            )

            // Marko token & status
            markoObj.coin.visible = state.sentToMarko
            markoObj.coin.rotation.z = t * 0.7
            if (state.rejectedDoubleSpend || fileDouble) {
              markoObj.ringMat.color.setHex(0xc23e2c)
              markoObj.ringMat.emissive.setHex(0x9c2818)
            } else if (state.sentToMarko) {
              markoObj.ringMat.color.setHex(0x287856)
              markoObj.ringMat.emissive.setHex(0x1b5c3f)
            } else {
              markoObj.ringMat.color.setHex(0x6b655c)
              markoObj.ringMat.emissive.setHex(0x000000)
            }

            // Rejected bounce coin between mediator and Marko when in overview
            if (state.rejectedDoubleSpend && !isolatedId) {
              ghostCoin.visible = true
              const bounce = Math.abs(Math.sin(t * 2.8))
              ghostCoin.position.set(
                0.75 + bounce * 0.55,
                -0.12 + bounce * 0.25,
                0.35 + bounce * 0.35
              )
              ghostCoin.rotation.x += 0.08
            } else {
              ghostCoin.visible = false
            }
          },
        }
      }}
    />
  )
}
