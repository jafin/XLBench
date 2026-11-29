using BenchmarkDotNet.Attributes;
using System.Globalization;
using OfficeOpenXml;
using XLBench.Data;
using XLBench.Libraries;

namespace XLBench.Benchmarks.Read;

public class EpPlusReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        EpPlusLicense.Ensure();
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("EPPlus", ColumnO(), CultureInfo.CurrentCulture);
    }

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it: <c>GetValue&lt;string&gt;()</c> over <c>Cells</c>.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        using var pkg = new ExcelPackage(new MemoryStream(_bytes));
        foreach (var cell in pkg.Workbook.Worksheets.First().Cells)
            if (cell.Start.Column == TestData.ReadFormulaColumn)
                yield return (cell.Start.Row, cell.GetValue<string>());
    }

    /// <inheritdoc cref="ClosedXmlReadBenchmarks.OpenAmendPropertiesAndSave"/>
    [Benchmark]
    public long OpenAmendPropertiesAndSave()
    {
        using var pkg = new ExcelPackage(new MemoryStream(_propertiesBytes));

        pkg.Workbook.Properties.Title = PropertiesData.Title;
        pkg.Workbook.Properties.Category = PropertiesData.Category;

        using var output = new MemoryStream();
        pkg.SaveAs(output);
        return output.Length;
    }

    [GlobalSetup(Target = nameof(OpenRecalculateAndSave))]
    public void SetupRecalculate()
    {
        Setup();
        using var saved = new MemoryStream();
        RecalculateAndSave(_bytes, saved);
        RecalcCheck.Verify("EPPlus", "epplus", saved);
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
        using var pkg = new ExcelPackage(new MemoryStream(input));
        var ws = pkg.Workbook.Worksheets.First();

        for (var row = 1; row <= TestData.ReadRowCount; row++)
            for (var column = TestData.ReadFirstInputColumn; column <= TestData.ReadLastInputColumn; column++)
                ws.Cells[row, column].Value = TestData.RecalcInput(row, column);

        pkg.Workbook.Calculate();
        pkg.SaveAs(output);
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        using var pkg = new ExcelPackage(new MemoryStream(_bytes));
        var ws = pkg.Workbook.Worksheets.First();

        // Iterate the populated cells of the used range (EPPlus's ws.Cells enumerates
        // only existing cells) rather than random indexer access.
        long checksum = 0;
        foreach (var cell in ws.Cells)
            checksum += (cell.GetValue<string>() ?? string.Empty).Length;
        return checksum;
    }
}
