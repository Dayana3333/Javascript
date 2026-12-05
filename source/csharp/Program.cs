using System;

internal static class Program
{
    private static bool Eldontes(int[] tomb, int keresett)
    {
        bool talalat = false;
        int i = 0;

        while (i < tomb.Length && !talalat)
        {
            if (tomb[i] == keresett)
            {
                talalat = true;
            }
            i = i + 1;
        }

        return talalat;
    }

    private static void Main()
    {
        int[] szamok = { 4, 11, 7, 11, 2 };
        Console.WriteLine(Eldontes(szamok, 11));
    }
}
