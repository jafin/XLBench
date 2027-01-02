using BenchmarkDotNet.Attributes;
using NanoXLSX;
using NanoXLSX.Extensions;
using XLBench.Data;

namespace XLBench.Benchmarks.Write;

/// <summary>
/// NanoXLSX has no streaming writer, so the sheet is built in the workbook model, in order, with
/// <c>AddNextCell</c>.
/// </summary>
/// <remarks>
/// <c>WorkbookTheme = null</c> leaves the theme part out. NanoXLSX 3.2.2 writes its default theme
/// with 8-digit <c>srgbClr</c> values, where the schema allows 6, and ClosedXML cannot open the file
/// (https://github.com/rabanti-github/NanoXLSX/issues/91).
/// </remarks>
public class NanoXlsxWriteBenchmarks
{
    [Benchmark]
    public void CreateAndSave()
    {
        var wb = new Workbook("Data") { WorkbookTheme = null };
        var ws = wb.CurrentWorksheet;
        ws.AddNextCell("Name");
        ws.AddNextCell("Amount");
        ws.AddNextCell("Date");
        ws.GoToNextRow();
        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            ws.AddNextCell(TestData.Strings[i]);
            ws.AddNextCell(TestData.Numbers[i]);
            ws.AddNextCell(TestData.Dates[i]);
            ws.GoToNextRow();
        }
        ws.AddNextCell("Total");
        ws.AddNextCellFormula($"SUM(B2:B{TestData.WriteRowCount + 1})");

        using var ms = new MemoryStream();
        wb.SaveAsStream(ms, leaveOpen: true);
    }
}
