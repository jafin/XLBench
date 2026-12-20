using BenchmarkDotNet.Attributes;
using XLBench.Data;
using XLibur.Excel.Streaming;

namespace XLBench.Benchmarks.MultiSheet;

/// <summary>
/// XLibur multi-sheet read through its forward-only <c>XLStreamingReader</c> (new in 0.952): <c>Worksheets</c>,
/// then <c>OpenWorksheet</c> and <c>ReadRow()</c> per sheet. A text cell's <c>Value</c> holds its plain text, so
/// rich text arrives as its runs joined together.
/// </summary>
public class XLiburSheetsBenchmarks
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

    /// <inheritdoc cref="ClosedXmlSheetsBenchmarks.Read"/>
    internal static long Read(byte[] bytes)
    {
        using var reader = XLStreamingReader.Open(new MemoryStream(bytes));

        long cells = 0;
        long textChars = 0;
        foreach (var info in reader.Worksheets)
        {
            using var sheet = reader.OpenWorksheet(info.Name);
            while (sheet.ReadRow())
                foreach (var cell in sheet.Cells)
                {
                    cells++;
                    if (cell.Value.IsText)
                        textChars += cell.Value.GetText().Length;
                }
        }
        return SheetsData.Checksum(cells, textChars);
    }
}
