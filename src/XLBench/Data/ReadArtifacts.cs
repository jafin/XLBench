using XLBench.Benchmarks.Read;

namespace XLBench.Data;

/// <summary>
/// <c>dotnet run -- read</c>: runs each library's <c>OpenAndReadAll</c> setup check once, without
/// BenchmarkDotNet, and prints the verdict, the first column O text each library reads and the
/// checksum <c>OpenAndReadAll</c> returns. A failing check is reported, not thrown, so one
/// library cannot hide the rest. Exit code 1 when any library fails.
/// </summary>
internal static class ReadArtifacts
{
    private sealed record Library(
        string Name, Action Setup, Func<IEnumerable<(int Row, string? Text)>> ColumnO, Func<long> Read, Action? Recalculate);

    public static int WriteAll()
    {
        var closedXml = new ClosedXmlReadBenchmarks();
        var xlibur = new XLiburReadBenchmarks();
        var epPlus = new EpPlusReadBenchmarks();
        var npoi = new NpoiReadBenchmarks();
        var officeImo = new OfficeImoReadBenchmarks();
        var nanoXlsx = new NanoXlsxReadBenchmarks();
        var openXml = new OpenXmlReadBenchmarks();
        var xlOpenXml = new XlOpenXmlReadBenchmarks();
        var sylvan = new SylvanReadBenchmarks();
        var miniExcel = new MiniExcelReadBenchmarks();
        var telerik = new TelerikReadBenchmarks();

        Library[] libraries =
        [
            new("ClosedXML", closedXml.Setup, closedXml.ColumnO, closedXml.OpenAndReadAll, closedXml.SetupRecalculate),
            new("XLibur", xlibur.Setup, xlibur.ColumnO, xlibur.OpenAndReadAll, xlibur.SetupRecalculate),
            new("EPPlus", epPlus.Setup, epPlus.ColumnO, epPlus.OpenAndReadAll, epPlus.SetupRecalculate),
            new("NPOI", npoi.Setup, npoi.ColumnO, npoi.OpenAndReadAll, npoi.SetupRecalculate),
            new("OfficeIMO", officeImo.Setup, officeImo.ColumnO, officeImo.OpenAndReadAll, officeImo.SetupRecalculate),
            new("OpenXML SDK", openXml.Setup, openXml.ColumnO, openXml.OpenAndReadAll, openXml.SetupRecalculate),
            new("XLibur OpenXML", xlOpenXml.Setup, xlOpenXml.ColumnO, xlOpenXml.OpenAndReadAll, xlOpenXml.SetupRecalculate),
            new("Sylvan", sylvan.Setup, sylvan.ColumnO, sylvan.OpenAndReadAll, null),
            new("MiniExcel", miniExcel.Setup, miniExcel.ColumnO, miniExcel.OpenAndReadAll, null),
            new("NanoXLSX", nanoXlsx.Setup, nanoXlsx.ColumnO, nanoXlsx.OpenAndReadAll, null),
            new("Telerik", telerik.Setup, telerik.ColumnO, telerik.OpenAndReadAll, telerik.SetupRecalculate),
        ];

        var failed = 0;
        Console.WriteLine($"[XLBench] Column O of the read workbook, row 1 expects {TestData.ExpectedReadSum(1):R}");
        foreach (var library in libraries)
        {
            var verdict = Run(library.Setup, ref failed);
            var recalculated = library.Recalculate is null ? "n/a" : Run(library.Recalculate, ref failed);

            var first = library.ColumnO().FirstOrDefault(c => c.Row == 1).Text;
            Console.WriteLine(
                $"[XLBench] {library.Name,-12} O1=\"{first}\"  checksum={library.Read()}  {verdict}  recalc={recalculated}");
        }

        return failed == 0 ? 0 : 1;
    }

    private static string Run(Action check, ref int failed)
    {
        try
        {
            check();
            return "pass";
        }
        catch (InvalidOperationException e)
        {
            failed++;
            return $"FAIL ({e.Message})";
        }
    }
}
