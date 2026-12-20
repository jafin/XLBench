using BenchmarkDotNet.Attributes;
using XLBench.Data;
using XLibur.Excel.Streaming;

namespace XLBench.Benchmarks.Write;

/// <summary>
/// Writes through <c>XLStreamingWorkbook</c>, XLibur's forward-only writer: each row is serialised into
/// the package as it is added, so the sheet is never held in memory. Dates get a date format from the
/// writer, and the total's formula is stored as written, with no cached result, as an ordinary save
/// stores it.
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
