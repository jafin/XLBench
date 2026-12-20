using BenchmarkDotNet.Attributes;
using XLBench.Data;
using XLibur.Excel.Streaming;

namespace XLBench.Benchmarks.Write;

/// <summary>
/// Writes the sheet through XLibur's forward-only <c>XLStreamingWorkbook</c>, because each row is written once,
/// in order. Before XLibur 0.952 the in-memory <c>XLWorkbook</c> save was faster on this sheet (48 ms against
/// 63 ms), so it was the one measured; 0.952 made the streaming writer faster than <c>SaveAs</c>.
/// </summary>
public class XLiburWriteBenchmarks
{
    [Benchmark]
    public void CreateAndSave()
    {
        using var ms = new MemoryStream();
        using var wb = XLStreamingWorkbook.Create(ms);
        var ws = wb.AddWorksheet("Data");

        ws.AppendRow("Name", "Amount", "Date");

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            using var row = ws.AddRow();
            row.Cell(TestData.Strings[i]);
            row.Cell(TestData.Numbers[i]);
            row.Cell(TestData.Dates[i]);
        }

        using (var total = ws.AddRow())
        {
            total.Cell("Total");
            total.Formula($"SUM(B2:B{TestData.WriteRowCount + 1})");
        }

        wb.Finish();
    }
}
