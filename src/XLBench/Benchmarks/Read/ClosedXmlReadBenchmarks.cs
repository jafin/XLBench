using BenchmarkDotNet.Attributes;
using System.Globalization;
using ClosedXML.Excel;
using XLBench.Data;

namespace XLBench.Benchmarks.Read;

public class ClosedXmlReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("ClosedXML", ColumnO(), CultureInfo.CurrentCulture);
    }

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it: <c>GetString()</c> over <c>CellsUsed()</c>.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        using var wb = new XLWorkbook(new MemoryStream(_bytes));
        foreach (var cell in wb.Worksheets.First().CellsUsed())
            if (cell.Address.ColumnNumber == TestData.ReadFormulaColumn)
                yield return (cell.Address.RowNumber, cell.GetString());
    }

    /// <summary>
    /// Round trip: open the workbook, set its Title and Category, save it back out. Returns the
    /// serialized length so the save cannot be optimized away.
    /// </summary>
    [Benchmark]
    public long OpenAmendPropertiesAndSave()
    {
        using var wb = new XLWorkbook(new MemoryStream(_propertiesBytes));

        wb.Properties.Title = PropertiesData.Title;
        wb.Properties.Category = PropertiesData.Category;

        using var output = new MemoryStream();
        wb.SaveAs(output);
        return output.Length;
    }

    [GlobalSetup(Target = nameof(OpenRecalculateAndSave))]
    public void SetupRecalculate()
    {
        Setup();
        using var saved = new MemoryStream();
        RecalculateAndSave(_bytes, saved);
        RecalcCheck.Verify("ClosedXML", "closedxml", saved);
    }

    /// <summary>
    /// Round trip: open the workbook, replace every number column O sums, recalculate and save it
    /// back out. Returns the serialized length so the save cannot be optimized away.
    /// </summary>
    [Benchmark]
    public long OpenRecalculateAndSave()
    {
        using var output = new MemoryStream();
        RecalculateAndSave(_bytes, output);
        return output.Length;
    }

    /// <remarks>
    /// The save needs <c>EvaluateFormulasBeforeSaving</c> as well as the recalculation: without it
    /// ClosedXML writes the formula with no cached value.
    /// </remarks>
    internal static void RecalculateAndSave(byte[] input, Stream output)
    {
        using var wb = new XLWorkbook(new MemoryStream(input));
        var ws = wb.Worksheets.First();

        for (var row = 1; row <= TestData.ReadRowCount; row++)
            for (var column = TestData.ReadFirstInputColumn; column <= TestData.ReadLastInputColumn; column++)
                ws.Cell(row, column).Value = TestData.RecalcInput(row, column);

        wb.RecalculateAllFormulas();
        wb.SaveAs(output, new SaveOptions { EvaluateFormulasBeforeSaving = true });
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        using var wb = new XLWorkbook(new MemoryStream(_bytes));
        var ws = wb.Worksheets.First();

        // Idiomatic iteration over populated cells (random Cell(row,col) access is
        // pathologically slow in ClosedXML and not how sheets are read in practice).
        long checksum = 0;
        foreach (var cell in ws.CellsUsed())
            checksum += cell.GetString().Length;
        return checksum;
    }
}
