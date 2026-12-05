# C#-minta futtatása

## Előfeltétel

Telepítsd a .NET 8 SDK-t. A telepítés ellenőrzéséhez futtasd terminálban:

```text
dotnet --version
```

## Terminálból

1. Nyiss terminált a `source/csharp` mappában.
2. Futtasd:

   ```text
   dotnet run
   ```

3. A konzol kiírja az eredményt (`True`).

Az első futtatás szükség esetén letölti és előkészíti a projekt függőségeit. A `bin/` és `obj/` mappákat a .NET automatikusan létrehozza; ezeket nem kell beadni.

## Visual Studio vagy Visual Studio Code

- **Visual Studio:** nyisd meg az `Eldontes.csproj` projektfájlt, majd indítsd el a projektet.
- **Visual Studio Code:** telepítsd a C# Dev Kit bővítményt, nyisd meg a `source/csharp` mappát, és futtasd az `Eldontes.csproj` projektet. Terminálból a `dotnet run` parancs bővítmény nélkül is működik.

A `Program.cs` fájl tartalmazza a weboldalon bemutatott C# algoritmust és egy mintafuttatást.
