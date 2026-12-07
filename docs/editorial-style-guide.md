# Urednički standard Bitcoin savjetovanja

## Glas i obraćanje

- Čitatelju se uvijek obraćamo formalnim oblikom **vi**. Oblici „ti”, „tvoj” i „klikni” ne pripadaju javnom copyju.
- Ton je miran, izravan i praktičan. Ne koristimo pritisak, umjetnu hitnost ni obećanja rezultata.
- Jasno odvajamo edukaciju i praktični okvir od investicijskog, poreznog, pravnog ili računovodstvenog savjeta.

## Hrvatski nazivi i tehnički pojmovi

Prednost imaju prirodni hrvatski izrazi: hardverski novčanik, model prijetnji, sigurnosna kopija, samostalno skrbništvo, kompromis i opseg rada.

Engleski naziv ostaje kada je tehnički standard ili prepoznatljiv naziv proizvoda: Bitcoin Core, Lightning, seed phrase, PSBT, descriptor, xpub, HWI i coin control. Pri prvom pojavljivanju treba dodati kratko hrvatsko objašnjenje ako bez njega značenje nije jasno.

## Arhitektura ponude i poziva na radnju

- Kanonska stranica usluge je početna stranica `/`.
- Glavni poziv na radnju je **Rezervirajte razgovor** i vodi na `/razgovor/`.
- Sekundarni poziv je **Podržite rad** i vodi na `/podrzite-rad/`.
- Procjena ostaje javni alat, ali nije obvezan prvi korak niti globalni prodajni lijevak.
- Opseg individualnog rada nastaje iz stvarne situacije, bez obveznog trajanja ili nastavka.

## Value for Value

Razgovor ne traži plaćanje unaprijed. Nakon razgovora osoba sama procjenjuje vrijednost i, ako želi, uzvraća u skladu s njom. Ovaj model opisujemo bez krivnje, oskudice i prikrivenog cjenika.

## Urednička svježina vodiča

Polje `freshness` opisuje koliko se brzo mogu promijeniti činjenice u vodiču. Za sadržaj označen s `često se mijenja` obvezno je i polje `editorialReview`:

```ts
editorialReview: {
  status: "review-needed" | "reviewed"
  reviewedAt?: "YYYY-MM-DD"
  note?: string
}
```

- `review-needed` znači da aktualnost još nije potvrđena i ne smije dobiti izmišljeni datum.
- `reviewed` se postavlja tek nakon stvarne uredničke provjere; tada je `reviewedAt` obvezan.
- Datum objave ili izmjene nije zamjena za datum provjere činjenica.

## Licenca javnog sadržaja

Javni pristup i dijeljenje poveznica dopušteni su, ali stranica zasad ne daje dodatna prava na preradu ili ponovno objavljivanje. Prije navođenja Creative Commons ili druge formalne licence vlasnik sadržaja treba donijeti izričitu odluku o vrsti licence i opsegu prava.
