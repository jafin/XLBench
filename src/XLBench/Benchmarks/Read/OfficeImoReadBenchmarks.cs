using BenchmarkDotNet.Attributes;
using System.Globalization;
using OfficeIMO.Excel;
using XLBench.Data;

namespace XLBench.Benchmarks.Read;

/// <summary>
/// Both benchmarks open the workbook as an editable <c>ExcelDocument</c>, like the other
/// object-model libraries. <see cref="OpenAndReadAll"/> walks the sheet with
/// <c>ExcelSheet.EnumerateCells()</c>, which streams the non-empty cells without probing every
/// coordinate in the used range — the counterpart of ClosedXML's <c>CellsUsed()</c>.
///
/// <para>OfficeIMO also has a forward-only <c>ExcelDocument.OpenDataReader</c>, closer in kind to
/// MiniExcel's reader. It is not used here because it answers a different question: rows through
/// an <c>IDataReader</c>, not the cells of an opened workbook.</para>
/// </summary>
public class OfficeImoReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("OfficeIMO", ColumnO(), CultureInfo.CurrentCulture);
    }

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it: <c>Value?.ToString()</c> over <c>EnumerateCells()</c>.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        using var doc = ExcelDocument.Load(new MemoryStream(_bytes));
        foreach (var cell in doc.Sheets[0].EnumerateCells())
            if (cell.Column == TestData.ReadFormulaColumn)
                yield return (cell.Row, cell.Value?.ToString());
    }

    /// <inheritdoc cref="Benchmarks.Read.ClosedXmlReadBenchmarks.OpenAmendPropertiesAndSave"/>
    [Benchmark]
    public long OpenAmendPropertiesAndSave()
    {
        using var doc = ExcelDocument.Load(new MemoryStream(_propertiesBytes));

        doc.Properties.Title = PropertiesData.Title;
        doc.Properties.Category = PropertiesData.Category;

        using var output = new MemoryStream();
        doc.Save(output);
        return output.Length;
    }

    [GlobalSetup(Target = nameof(OpenRecalculateAndSave))]
    public void SetupRecalculate()
    {
        Setup();
        using var saved = new MemoryStream();
        RecalculateAndSave(_bytes, saved);
        RecalcCheck.Verify("OfficeIMO", "officeimo", saved);
    }

    /// <inheritdoc cref="ClosedXmlReadBenchmarks.OpenRecalculateAndSave"/>
    [Benchmark]
    public long OpenRecalculateAndSave()
    {
        using var output = new MemoryStream();
        RecalculateAndSave(_bytes, output);
        return output.Length;
    }

    internal static void RecalculateAndSave(byte[] input, Stream output)
    {
        using var doc = ExcelDocument.Load(new MemoryStream(input));
        var ws = doc.Sheets[0];

        for (var row = 1; row <= TestData.ReadRowCount; row++)
            for (var column = TestData.ReadFirstInputColumn; column <= TestData.ReadLastInputColumn; column++)
                ws.Cell(row, column).SetValue(TestData.RecalcInput(row, column));

        doc.Calculate();
        doc.Save(output);
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        using var doc = ExcelDocument.Load(new MemoryStream(_bytes));
        var ws = doc.Sheets[0];

        long checksum = 0;
        foreach (var cell in ws.EnumerateCells())
            checksum += (cell.Value?.ToString() ?? string.Empty).Length;
        return checksum;
    }
}
