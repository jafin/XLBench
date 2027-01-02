using BenchmarkDotNet.Attributes;
using NanoXLSX;
using NanoXLSX.Extensions;
using XLBench.Data;

namespace XLBench.Benchmarks.MultiSheet;

/// <summary>
/// NanoXLSX multi-sheet read: every sheet through <c>Worksheets</c>, every cell through
/// <c>CellValues</c>. Rich text arrives as plain text. See <see cref="Read.NanoXlsxReadBenchmarks"/>
/// for why <c>Load</c> is given a <c>ReaderOptions</c>.
/// </summary>
public class NanoXlsxSheetsBenchmarks
{
    private byte[] _bytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        SheetsData.EnsureLoaded();
        _bytes = SheetsData.SourceXlsx;
    }

    [Benchmark]
    public long OpenAndReadAllSheets() => Read(_bytes);

    internal static long Read(byte[] bytes)
    {
        var wb = WorkbookReader.Load(new MemoryStream(bytes), new NanoXLSX.ReaderOptions());
        long cells = 0;
        long textChars = 0;
        foreach (var ws in wb.Worksheets)
        foreach (var cell in ws.CellValues)
        {
            if (cell.DataType == Cell.CellType.Empty) continue;
            cells++;
            if (cell.DataType == Cell.CellType.String)
                textChars += cell.Value.ToString()!.Length;
        }
        return SheetsData.Checksum(cells, textChars);
    }
}
