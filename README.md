# Eldöntés – programozási tétel

Magyar nyelvű, statikus oktatóweboldal az eldöntés programozási tétel bemutatására. A weboldal HTML-ből, CSS-ből és JavaScriptből áll; npm- vagy buildeszköz nem szükséges.

## Indítás

Nyisd meg a projekt gyökérmappáját Visual Studio Code-ban, majd indíts Live Servert az `index.html` fájlról. Az oldalakat ne a `pages/` mappából külön indítsd, mert a kezdőlap és a közös erőforrások relatív útvonalai a gyökérhez igazodnak.

## Szerkezet

- `index.html` – kezdőlap és tanulási útvonal
- `pages/algoritmus.html` – definíció, pszeudokód és folyamatábra
- `pages/peldak.html` – JavaScript- és C#-kódpélda, kidolgozott példák, hibák és tesztesetek
- `pages/gyakorlas.html` – JavaScript-futtatás, tesztadat-generátor és önellenőrző kvíz
- `pages/forrasok.html` – szakmai hivatkozások
- `CSS/styles.css` – közös, reszponzív megjelenés és témák
- `JS/app.js` – navigáció, témaváltás és interaktív funkciók
- `source/javascript/` – böngészőben futtatható JavaScript-minta és útmutató
- `source/csharp/` – futtatható .NET konzolprojekt és útmutató
- `documentation/tesztelesi-dokumentacio.md` – tesztesetek bemenettel, elvárt és tényleges eredménnyel

Az interaktív algoritmus JavaScriptben fut. A `source/` mappában mindkét weboldali kódpélda külön is futtatható; az indítás részleteit az almappák `INSTRUCTIONS.md` fájljai tartalmazzák. A világos/sötét téma választását a böngésző `localStorage`-e őrzi meg.
