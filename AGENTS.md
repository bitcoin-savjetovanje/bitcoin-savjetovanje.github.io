# AGENTS.md

- Kada korisnik piše na hrvatskom, odgovaraj hrvatskim jezikom i latinicom. Nikada ne koristi ćirilicu.
- `origin/main` je jedini izvor istine za produkcijsku stranicu. Prije početka rada u bilo kojem chatu, worktreeu ili automatizaciji provjeri `git status` i kreni isključivo s najsvježijeg `origin/main` (`git fetch origin && git pull --ff-only origin main`).
- Ako u glavnom repozitoriju (`/Users/pavao/Desktop/BitcoinSavjetovanje`) već postoje necommitane izmjene ili aktivna sesija na drugoj grani, ne briši ih i ne prebacuj granu na silu — radi u zasebnom worktreeu i na kraju čisto integriraj commitove na ažurni `main`.
- Ako radiš na sporednoj grani ili u worktreeu, prije objave najprije spoji ili cherry-pickaj svoje commitove na vrh `origin/main` i provjeri da nijedna tuđa novija izmjena nije izgubljena.
- Kada korisnik kaže "pushaj live" ili kada automatizacija objavljuje ažuriranje, koristi isključivo `npm run deploy:cloudflare` s grane `main` (nikada nemoj zaobilaziti zaštite sa `--allow-branch` ili `--no-push`, niti pokretati `wrangler pages deploy` izravno sa sporedne grane).
- `npm run deploy:cloudflare` automatski provjerava da si na `main` grani, da su svi commitovi s `origin/main` uključeni u `HEAD`, pokreće `build` i `verify:dist`, radi atomski `git push origin main` (kako bi spriječio međusobno prepisivanje paralelnih chatova i automatizacije) te tek potom objavljuje `dist` na Cloudflare Pages. Nikada nemoj koristiti `git push --force` na `main`.
