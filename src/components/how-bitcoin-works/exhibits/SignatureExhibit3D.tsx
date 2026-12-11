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
  createPaperScrollTexture,
  createSealMedallionTexture,
  createTravertineTextures,
  createWoodOakTextures,
} from "../museumMaterials"

export type SignatureVisualState = {
  hasKeys: boolean
  isSigned: boolean
  isValid: boolean | null
  isTampered: boolean
  recipient: string
  amountBtc: number
  keyGenSeq: number
}

const PARTS: readonly MuseumPartSpec[] = [
  {
    id: "mailbox",
    label: "Javna adresa",
    badge: "Stakleni sandučić",
    description:
      "Svaki sudionik može ubaciti sredstva kroz otvoreni prorez vaše javne adrese, no izlazak zahtijeva otključavanje privatnim ključem.",
    isolatePos: [0, 0.02, 0],
    isolateScale: 1.25,
    inlineIsolateScale: 1.06,
    callouts: [
      {
        id: "mb-slot",
        title: "Prorez za uplate",
        tag: "Javna adresa",
        detail:
          "Javna adresa izvedena je jednosmjerno iz javnog ključa — slobodno je možete podijeliti bilo kome.",
        anchor: [0, 0.62, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "mb-glass",
        title: "Prozirno staklo mreže",
        tag: "Javni pregled",
        detail:
          "Svi vide stanja i transakcije u knjizi, ali promatranje staklene kutije nikada ne otkriva oblik vašeg ključa.",
        anchor: [-0.46, 0.25, -0.2],
        side: "left",
        slot: 0,
      },
      {
        id: "mb-plaque",
        title: "Oznaka spremnika",
        tag: "JAVNA ADRESA",
        detail:
          "U stvarnom Bitcoinu adresa je hash javnog ključa ili zaključne skripte (Taproot / SegWit).",
        anchor: [0, -0.34, 0.54],
        side: "left",
        slot: 1,
      },
      {
        id: "mb-frame",
        title: "Mjedena brava izlaza",
        tag: "scriptPubKey",
        detail:
          "Otvara se isključivo kad mrežni čvorovi potvrde valjani digitalni potpis.",
        anchor: [0.46, 0.05, 0.35],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "privateKey",
    label: "Privatni ključ",
    badge: "Ostaje kod vlasnika",
    description:
      "Isklesani mjedeni ključ nikada ne putuje mrežom — stvara jedinstveni potpis iz tajnog broja i teksta vaše poruke.",
    isolatePos: [0, 0.14, 0],
    isolateScale: 1.38,
    inlineIsolateScale: 1.18,
    callouts: [
      {
        id: "pk-teeth",
        title: "Jedinstveni zupci ključa",
        tag: "256-bitna tajna",
        detail:
          "Nasumični 256-bitni broj iz kojeg se eliptičkom krivuljom secp256k1 izvode javni ključ i sve adrese.",
        anchor: [0.32, 0.18, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "pk-cradle",
        title: "Sigurna pohrana (hladni ključ)",
        tag: "Nikad online",
        detail:
          "Privatni ključ nikada se ne šalje kroz internet — potpis se izrađuje lokalno i šalje se samo matematički dokaz.",
        anchor: [-0.36, 0.08, -0.15],
        side: "left",
        slot: 0,
      },
      {
        id: "pk-plaque",
        title: "Tajna kontrola sredstava",
        tag: "PRIVATNI KLJUČ",
        detail:
          "Gumb „Novi ključevi” u laboratoriju generira potpuno nov kriptografski par u pregledniku.",
        anchor: [0, -0.06, 0.44],
        side: "left",
        slot: 1,
      },
      {
        id: "pk-bow",
        title: "Eliptička krivulja",
        tag: "Jednosmjerno",
        detail:
          "Iz privatnog ključa lako računamo javni, no iz javnog ključa ili potpisa nitko ne može izračunati privatni.",
        anchor: [-0.28, 0.18, 0.22],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "envelope",
    label: "Poruka i pečat",
    badge: "Potpisana transakcija",
    description:
      "Lanena pločica s porukom transakcije zapečaćena dvodijelnim kriptografskim pečatom. Izmijeni li napadač makar jedno slovo, pečat puca!",
    isolatePos: [0, 0.12, 0],
    isolateScale: 1.24,
    inlineIsolateScale: 1.06,
    callouts: [
      {
        id: "env-seal",
        title: "Dvodijelni voštano-bakreni pečat",
        tag: "ECDSA / Schnorr",
        detail:
          "Vezuje se za točan SHA-256 otisak ove poruke — ne može se prelijepiti na drugu transakciju.",
        anchor: [0, 0.25, 0.05],
        side: "right",
        slot: 0,
      },
      {
        id: "env-parchment",
        title: "Sadržaj transakcije",
        tag: "Iznos + Primatelj",
        detail:
          "Bilo kakvo prepravljanje primatelja ili iznosa na mreži trenutno razara valjanost pečata.",
        anchor: [-0.45, 0.16, -0.25],
        side: "left",
        slot: 0,
      },
      {
        id: "env-plaque",
        title: "Integritet poruke",
        tag: "TRANSAKCIJA",
        detail:
          "Digitalni potpis dokazuje i tko je autor i da tekst nije mijenjan u prijenosu.",
        anchor: [0, -0.06, 0.62],
        side: "left",
        slot: 1,
      },
      {
        id: "env-fracture",
        title: "Detekcija krivotvorenja",
        tag: "Valjano / Puknuto",
        detail:
          "Kliknite „Krivotvorite primatelja/iznos” da biste uživo vidjeli fizičko pucanje pečata na pola.",
        anchor: [0.42, 0.18, 0.25],
        side: "right",
        slot: 1,
      },
    ],
  },
  {
    id: "verifier",
    label: "Provjera na mreži",
    badge: "Zeleni prolaz / Crveni odbitak",
    description:
      "Mjedeni mehanizam predstavlja tisuće čvorova koji bez poznavanja tajne trenutno provjeravaju slaže li se potpis s porukom.",
    isolatePos: [0, 0.08, 0],
    isolateScale: 1.32,
    inlineIsolateScale: 1.12,
    callouts: [
      {
        id: "ver-rings",
        title: "Kriptografske leće provjere",
        tag: "Javna verifikacija",
        detail:
          "Svaki čvor koristi isključivo javni ključ, poruku i potpis za jednostavnu matematičku provjeru.",
        anchor: [0, 0.62, 0],
        side: "right",
        slot: 0,
      },
      {
        id: "ver-beacon",
        title: "Statusna zraka presude",
        tag: "VALJAN / NEVALJAN",
        detail:
          "Zeleni sjaj pušta transakciju u mempool; crveni signal trajno odbija krivotvoreni zapis.",
        anchor: [-0.36, 0.35, -0.15],
        side: "left",
        slot: 0,
      },
      {
        id: "ver-plaque",
        title: "Oznaka suca",
        tag: "PROVJERA",
        detail:
          "Bez središnje banke — pravila provjerava matematika dostupna svakom računalu.",
        anchor: [0, -0.26, 0.45],
        side: "left",
        slot: 1,
      },
      {
        id: "ver-column",
        title: "Brzina provjere",
        tag: "< 1 ms",
        detail:
          "Provjera jednog potpisa traje djelić milisekunde i potpuno je deterministička.",
        anchor: [0.38, 0.08, 0.2],
        side: "right",
        slot: 1,
      },
    ],
  },
]

export function SignatureExhibit3D({
  visualState,
}: {
  visualState: SignatureVisualState
}) {
  const fallbackImage = useMemo(
    () => ({
      src: "/images/how-bitcoin-works/03-kljucevi-i-potpis.webp",
      alt: "Staklena i mjedena kutijica s prorezom za poštu, starinski ključ i zapečaćena lanena kuverta",
    }),
    []
  )

  const statusBadge = useMemo<MuseumStatusBadge>(() => {
    if (visualState.isValid === true) {
      return {
        label: `Potpis valjan (${visualState.amountBtc.toLocaleString("hr-HR")} BTC → ${visualState.recipient}) ✓`,
        tone: "valid",
      }
    }
    if (visualState.isValid === false) {
      return {
        label: "Poruka izmijenjena — digitalni pečat slomljen ✕",
        tone: "invalid",
      }
    }
    return {
      label: "Čeka potpisivanje privatnim ključem",
      tone: "copper",
    }
  }, [visualState.amountBtc, visualState.isValid, visualState.recipient])

  return (
    <MuseumStage3D<SignatureVisualState>
      eyebrow="3D Eksponat 03 · Ključevi i digitalni potpis"
      parts={PARTS}
      defaultSelectedPartId="envelope"
      visualState={visualState}
      statusBadge={statusBadge}
      fallbackImage={fallbackImage}
      overviewCamera={{ pos: [0.25, 3.1, 5.75], target: [0, -0.15, 0.05] }}
      isolatedCamera={{ pos: [2.4, 2.05, 3.3], target: [0, 0.14, 0], inlineScale: 1.18 }}
      buildScene={(ctx, initialState): MuseumSceneController<SignatureVisualState> => {
        const { THREE, RoundedBoxGeometry, group, trackGeo, trackMat, trackTex, trackBundle, registerPart } =
          ctx

        buildExhibitionDais(THREE, RoundedBoxGeometry, ctx, group, -0.96, 3.2)

        const travertine = createTravertineTextures(THREE, 3101)
        const basalt = createBasaltSlateTextures(THREE, 3102)
        const oak = createWoodOakTextures(THREE, 3103)
        const sealTex = createSealMedallionTexture(THREE, "prev-seal")
        trackBundle(travertine)
        trackBundle(basalt)
        trackBundle(oak)
        trackTex(sealTex)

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
              color: 0x1a2836,
              bumpMap: basalt.bumpMap,
              bumpScale: 0.02,
              roughness: 0.72,
              metalness: 0.16,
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

        // 1. GLASS & BRASS PUBLIC MAILBOX (Back-Left)
        const mbGroup = new THREE.Group()
        const mbBasalt = makeBasaltMat("mailbox")
        const mbBrass = makeBrassMat("mailbox")
        const glassMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xddebe8,
            transparent: true,
            opacity: 0.36,
            roughness: 0.08,
            metalness: 0.05,
            transmission: 0.45,
          }),
          "mailbox"
        )

        const mbBase = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.06, 0.2, 1.06, 3, 0.03)),
          mbBasalt
        )
        mbBase.position.y = -0.36
        mbBase.castShadow = true
        mbGroup.add(mbBase)

        const glassBox = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.86, 0.8, 0.86)),
          glassMat
        )
        glassBox.position.y = 0.14
        mbGroup.add(glassBox)

        const postGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.84, 14))
        for (const [cx, cz] of [
          [-0.44, -0.44],
          [0.44, -0.44],
          [-0.44, 0.44],
          [0.44, 0.44],
        ] as const) {
          const post = new THREE.Mesh(postGeo, mbBrass)
          post.position.set(cx, 0.14, cz)
          post.castShadow = true
          mbGroup.add(post)
        }

        const mbRoof = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.98, 0.1, 0.98, 3, 0.02)),
          mbBrass
        )
        mbRoof.position.y = 0.58
        mbRoof.castShadow = true
        mbGroup.add(mbRoof)

        const mailSlot = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.52, 0.03, 0.1, 2, 0.008)),
          mbBasalt
        )
        mailSlot.position.y = 0.635
        mbGroup.add(mailSlot)

        const mbPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "JAVNA ADRESA"))
        const mbPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: mbPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "mailbox"
        )
        const mbPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.7, 0.14)),
          mbPlaqueMat
        )
        mbPlaque.position.set(0, -0.36, 0.534)
        mbGroup.add(mbPlaque)

        group.add(mbGroup)
        registerPart({
          id: "mailbox",
          group: mbGroup,
          restPosition: [-1.45, -0.38, -0.42],
          awayOffset: [-1.2, 0, -0.5],
          accentMaterials: [mbBrass],
        })

        // 2. PRIVATE KEY & BASALT CRADLE (Front-Left)
        const pkGroup = new THREE.Group()
        const pkBasalt = makeBasaltMat("privateKey")
        const pkBrass = makeBrassMat("privateKey")

        const cradle = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.06, 0.18, 0.82, 4, 0.03)),
          pkBasalt
        )
        cradle.castShadow = true
        cradle.receiveShadow = true
        pkGroup.add(cradle)

        const keyObj = new THREE.Group()
        keyObj.position.set(0, 0.18, 0)
        const keyBow = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.14, 0.032, 12, 32)),
          pkBrass
        )
        keyBow.rotation.x = Math.PI / 2
        keyBow.position.x = -0.26
        const keyShaft = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.56, 16)),
          pkBrass
        )
        keyShaft.rotation.z = Math.PI / 2
        keyShaft.position.x = 0.08
        const tooth1 = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.05, 0.03, 0.12, 2, 0.005)),
          pkBrass
        )
        tooth1.position.set(0.26, 0, 0.06)
        const tooth2 = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.04, 0.03, 0.09, 2, 0.005)),
          pkBrass
        )
        tooth2.position.set(0.17, 0, 0.045)
        keyBow.castShadow = keyShaft.castShadow = true
        keyObj.add(keyBow, keyShaft, tooth1, tooth2)
        pkGroup.add(keyObj)

        const pkPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "PRIVATNI KLJUČ"))
        const pkPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: pkPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "privateKey"
        )
        const pkPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.7, 0.12)),
          pkPlaqueMat
        )
        pkPlaque.position.set(0, 0, 0.414)
        pkGroup.add(pkPlaque)

        group.add(pkGroup)
        registerPart({
          id: "privateKey",
          group: pkGroup,
          restPosition: [-1.45, -0.75, 0.88],
          awayOffset: [-1.1, -0.5, 0.7],
          accentMaterials: [pkBrass],
        })

        // 3. PARCHMENT TRANSACTION TABLET + 2-HALF CRACKABLE WAX SEAL (Center)
        const envGroup = new THREE.Group()
        const envTrav = makeTravMat("envelope")
        const envOak = trackMat(
          new THREE.MeshStandardMaterial({
            map: oak.map,
            bumpMap: oak.bumpMap,
            bumpScale: 0.025,
            roughness: 0.74,
          }),
          "envelope"
        )
        const envBrass = makeBrassMat("envelope")

        const lectern = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.32, 0.2, 1.18, 4, 0.035)),
          envTrav
        )
        lectern.castShadow = true
        lectern.receiveShadow = true
        envGroup.add(lectern)

        const oakTrim = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.18, 0.05, 1.04, 3, 0.015)),
          envOak
        )
        oakTrim.position.y = 0.115
        envGroup.add(oakTrim)

        let lastKeySummary = `${initialState.recipient}|${initialState.amountBtc}|${initialState.isSigned}|${initialState.isValid}`
        const makeTabletTex = (st: SignatureVisualState) =>
          createPaperScrollTexture(
            THREE,
            st.isValid === true
              ? "POTPISANA TRANSAKCIJA"
              : st.isValid === false
                ? "KRIVOTVORENA PORUKA!"
                : "NACRT TRANSAKCIJE",
            [
              `Iznos: ${st.amountBtc.toLocaleString("hr-HR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} BTC`,
              `Primatelj: ${st.recipient}`,
              st.isSigned
                ? st.isValid === false
                  ? "Status: PEČAT SLOMLJEN"
                  : "Status: VALJANO"
                : "Status: Čeka potpis",
            ],
            st.isValid === false ? "#a63a2b" : st.isValid === true ? "#24674d" : "#b86b24"
          )

        let tabletTex = trackTex(makeTabletTex(initialState))
        const tabletMat = trackMat(
          new THREE.MeshStandardMaterial({
            map: tabletTex,
            roughness: 0.65,
            metalness: 0.04,
          }),
          "envelope"
        )
        const parchmentSlab = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(1.06, 0.04, 0.9, 2, 0.01)),
          tabletMat
        )
        parchmentSlab.position.y = 0.145
        parchmentSlab.receiveShadow = true
        envGroup.add(parchmentSlab)

        // Two-half physical terracotta-copper cryptographic wax seal
        const sealHalfMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xb6552f,
            emissive: 0x000000,
            roughness: 0.36,
            metalness: 0.25,
            clearcoat: 0.35,
          }),
          "envelope"
        )
        const leftHalfGeo = trackGeo(
          new THREE.CylinderGeometry(0.24, 0.25, 0.06, 24, 1, false, Math.PI / 2, Math.PI)
        )
        const rightHalfGeo = trackGeo(
          new THREE.CylinderGeometry(0.24, 0.25, 0.06, 24, 1, false, -Math.PI / 2, Math.PI)
        )
        const sealLeftHalf = new THREE.Mesh(leftHalfGeo, sealHalfMat)
        const sealRightHalf = new THREE.Mesh(rightHalfGeo, sealHalfMat)
        sealLeftHalf.position.set(0, 0.2, 0.14)
        sealRightHalf.position.set(0, 0.2, 0.14)
        sealLeftHalf.castShadow = sealRightHalf.castShadow = true
        envGroup.add(sealLeftHalf, sealRightHalf)

        const fractureCoreMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xd93829,
            emissive: 0xb82416,
            emissiveIntensity: 1.2,
          }),
          "envelope"
        )
        const fractureCore = new THREE.Mesh(
          trackGeo(new RoundedBoxGeometry(0.05, 0.05, 0.42, 2, 0.01)),
          fractureCoreMat
        )
        fractureCore.position.set(0, 0.19, 0.14)
        fractureCore.visible = false
        envGroup.add(fractureCore)

        const envPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "TRANSAKCIJA"))
        const envPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: envPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "envelope"
        )
        const envPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.72, 0.14)),
          envPlaqueMat
        )
        envPlaque.position.set(0, 0, 0.594)
        envGroup.add(envPlaque)

        group.add(envGroup)
        registerPart({
          id: "envelope",
          group: envGroup,
          restPosition: [0.22, -0.74, 0.22],
          awayOffset: [0, -1.1, 0],
          accentMaterials: [envBrass],
        })

        // 4. VERIFIER LENS TOWER (Right)
        const verGroup = new THREE.Group()
        const verBasalt = makeBasaltMat("verifier")
        const verBrass = makeBrassMat("verifier")

        const verPedestal = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.46, 0.52, 0.54, 32)),
          verBasalt
        )
        verPedestal.position.y = -0.1
        verPedestal.castShadow = true
        verGroup.add(verPedestal)

        const outerGimbal = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.38, 0.026, 12, 40)),
          verBrass
        )
        outerGimbal.position.y = 0.56
        outerGimbal.castShadow = true
        verGroup.add(outerGimbal)

        const innerGimbal = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.28, 0.022, 10, 36)),
          verBrass
        )
        innerGimbal.position.y = 0.56
        verGroup.add(innerGimbal)

        const verBeaconMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x8b8378,
            emissive: 0x000000,
            emissiveIntensity: 0.95,
            roughness: 0.22,
          }),
          "verifier"
        )
        const verBeacon = new THREE.Mesh(
          trackGeo(new THREE.OctahedronGeometry(0.14, 1)),
          verBeaconMat
        )
        verBeacon.position.y = 0.56
        verGroup.add(verBeacon)

        const verPlaqueTex = trackTex(createBrassPlaqueTexture(THREE, "PROVJERA"))
        const verPlaqueMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            map: verPlaqueTex,
            metalness: 0.78,
            roughness: 0.3,
          }),
          "verifier"
        )
        const verPlaque = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(0.58, 0.12)),
          verPlaqueMat
        )
        verPlaque.position.set(0, -0.22, 0.505)
        verGroup.add(verPlaque)

        group.add(verGroup)
        registerPart({
          id: "verifier",
          group: verGroup,
          restPosition: [1.74, -0.48, -0.15],
          awayOffset: [1.2, -0.4, 0],
          accentMaterials: [verBrass],
        })

        let lastKeyGenSeq = initialState.keyGenSeq
        let spinImpulse = 0

        return {
          update: (dt, t, state) => {
            const nextSummary = `${state.recipient}|${state.amountBtc}|${state.isSigned}|${state.isValid}`
            if (nextSummary !== lastKeySummary) {
              lastKeySummary = nextSummary
              const nextTex = makeTabletTex(state)
              tabletMat.map = nextTex
              tabletMat.needsUpdate = true
              tabletTex.dispose()
              tabletTex = trackTex(nextTex)
            }

            if (state.keyGenSeq !== lastKeyGenSeq) {
              lastKeyGenSeq = state.keyGenSeq
              spinImpulse = 1
            }
            if (spinImpulse > 0) {
              spinImpulse = Math.max(0, spinImpulse - dt * 1.8)
            }

            // Private key gentle hover & forge spin
            keyObj.position.y = 0.18 + Math.sin(t * 2) * 0.025 + (state.isSigned ? 0.04 : 0)
            keyObj.rotation.y = Math.sin(t * 0.9) * 0.18 + spinImpulse * Math.PI * 2

            // Two-half seal intact vs physically cracked apart!
            const cracked = state.isSigned && state.isValid === false
            const valid = state.isSigned && state.isValid === true
            const targetSplit = cracked ? 0.17 : 0
            const targetTilt = cracked ? 0.28 : 0
            const targetSealY = state.isSigned ? 0.195 : 0.26

            sealLeftHalf.position.x += (-targetSplit - sealLeftHalf.position.x) * 0.14
            sealRightHalf.position.x += (targetSplit - sealRightHalf.position.x) * 0.14
            sealLeftHalf.rotation.z += (targetTilt - sealLeftHalf.rotation.z) * 0.14
            sealRightHalf.rotation.z += (-targetTilt - sealRightHalf.rotation.z) * 0.14
            sealLeftHalf.position.y += (targetSealY - sealLeftHalf.position.y) * 0.14
            sealRightHalf.position.y = sealLeftHalf.position.y
            fractureCore.visible = cracked

            if (valid) {
              sealHalfMat.color.setHex(0x287856)
              sealHalfMat.emissive.setHex(0x164a34)
            } else if (cracked) {
              sealHalfMat.color.setHex(0xb83526)
              sealHalfMat.emissive.setHex(0x6e180f)
            } else {
              sealHalfMat.color.setHex(0xb6552f)
              sealHalfMat.emissive.setHex(0x000000)
            }

            // Verifier gimbals & verdict beacon
            outerGimbal.rotation.y = t * 0.65
            innerGimbal.rotation.x = t * 0.9
            verBeacon.rotation.y = t * 1.1
            if (valid) {
              verBeaconMat.color.setHex(0x2ea06f)
              verBeaconMat.emissive.setHex(0x24674d)
            } else if (cracked) {
              verBeaconMat.color.setHex(0xd93829)
              verBeaconMat.emissive.setHex(0xa63a2b)
            } else {
              verBeaconMat.color.setHex(0x8b8378)
              verBeaconMat.emissive.setHex(0x000000)
            }
          },
          dispose: () => {
            tabletTex.dispose()
          },
        }
      }}
    />
  )
}
