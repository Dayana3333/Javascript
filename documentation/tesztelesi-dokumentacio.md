# Tesztelési dokumentáció – eldöntés

## A tesztelés célja

Ellenőrizni, hogy az eldöntés algoritmus a weboldalon bemutatott JavaScript-megvalósításban helyesen ad-e logikai választ találat, találat hiánya és határesetek esetén. A futtatható C#-példát külön konzolos próba ellenőrzi.

## Környezet és módszer

- Operációs rendszer: Windows
- JavaScript: Node.js `v24.17.0`
- C#: .NET SDK `10.0.204`; a projekt célkeretrendszere .NET 8
- A JavaScript-algoritmust a `source/javascript/eldontes.js` függvényével, Node.js alatt futtattuk.
- A C#-minta futtatása: `dotnet run --project source/csharp/Eldontes.csproj`
- A táblázat JavaScript-eredményei a függvény tényleges visszatérési értékei. A C#-próba a programban megadott mintaadatot futtatja.

## Algoritmustesztek

| Azonosító | Bemenet: sorozat | Keresett érték | Elvárt eredmény | Tényleges eredmény | Eredmény |
|---|---|---:|---|---|---|
| T01 | `[4, 11, 7, 11, 2]` | `11` | `true` | `true` | Megfelelt |
| T02 | `[3, 8, 15]` | `10` | `false` | `false` | Megfelelt |
| T03 | `[5]` | `5` | `true` | `true` | Megfelelt |
| T04 | `[]` | `5` | `false` | `false` | Megfelelt |
| T05 | `[0, -2, 9]` | `-2` | `true` | `true` | Megfelelt |

### C# konzolpróba

| Azonosító | Bemenet | Elvárt eredmény | Tényleges eredmény | Eredmény |
|---|---|---|---|---|
| C01 | Sorozat: `[4, 11, 7, 11, 2]`; keresett érték: `11` | `True` | `True` | Megfelelt |

A C#-program mintabemenete a `source/csharp/Program.cs` fájlban található. A konzol `True` kimenete igazolja, hogy a mintaprojekt lefordul és lefut.

## Értékelés

Az öt JavaScript-eset és a C# konzolpróba a várt eredményt adta. A tesztek lefedik a sorozat közepén talált elemet, a hiányzó elemet, az egyelemű és üres sorozatot, valamint a negatív számot.

Ez a dokumentum az algoritmus és a C# mintaprogram futtatási eredményeit rögzíti. A weboldal megjelenését, mobilnézetét és böngészőn belüli űrlapkezelését külön, böngészőben kell ellenőrizni.
