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
    private sealed record Library(string Name, Action Setup, Func<IEnumerable<(int Row, string? Text)>> ColumnO, Func<long> Read);

    public static int WriteAll()
    {
        var closedXml = new ClosedXmlReadBenchmarks();
        var xlibur = new XLiburReadBenchmarks();
        var epPlus = new EpPlusReadBenchmarks();
        var npoi = new NpoiReadBenchmarks();
        var officeImo = new OfficeImoReadBenchmarks();
        var openXml = new OpenXmlReadBenchmarks();
        var sylvan = new SylvanReadBenchmarks();
        var miniExcel = new MiniExcelReadBenchmarks();
        var telerik = new TelerikReadBenchmarks();

        Library[] libraries =
        [
            new("ClosedXML", closedXml.Setup, closedXml.ColumnO, closedXml.OpenAndReadAll),
            new("XLibur", xlibur.Setup, xlibur.ColumnO, xlibur.OpenAndReadAll),
            new("EPPlus", epPlus.Setup, epPlus.ColumnO, epPlus.OpenAndReadAll),
            new("NPOI", npoi.Setup, npoi.ColumnO, npoi.OpenAndReadAll),
            new("OfficeIMO", officeImo.Setup, officeImo.ColumnO, officeImo.OpenAndReadAll),
            new("OpenXML SDK", openXml.Setup, openXml.ColumnO, openXml.OpenAndReadAll),
            new("Sylvan", sylvan.Setup, sylvan.ColumnO, sylvan.OpenAndReadAll),
            new("MiniExcel", miniExcel.Setup, miniExcel.ColumnO, miniExcel.OpenAndReadAll),
            new("Telerik", telerik.Setup, telerik.ColumnO, telerik.OpenAndReadAll),
        ];

        var failed = 0;
        Console.WriteLine($"[XLBench] Column O of the read workbook, row 1 expects {TestData.ExpectedReadSum(1):R}");
        foreach (var library in libraries)
        {
            string verdict;
            try
            {
                library.Setup();
                verdict = "pass";
            }
            catch (InvalidOperationException e)
            {
                verdict = $"FAIL ({e.Message})";
                failed++;
            }

            var first = library.ColumnO().FirstOrDefault(c => c.Row == 1).Text;
            Console.WriteLine($"[XLBench] {library.Name,-12} O1=\"{first}\"  checksum={library.Read()}  {verdict}");
        }

        return failed == 0 ? 0 : 1;
    }
}
