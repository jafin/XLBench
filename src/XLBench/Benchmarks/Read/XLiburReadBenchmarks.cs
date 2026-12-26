using BenchmarkDotNet.Attributes;
using System.Globalization;
using XLBench.Data;
using XLibur.Excel;
using XLibur.Excel.Streaming;

namespace XLBench.Benchmarks.Read;

/// <summary>
/// <see cref="OpenAndReadAll"/> reads through XLibur's forward-only <c>XLStreamingReader</c> (new in 0.952), which
/// reads each cell's value as <c>XLWorkbook</c> loads it without building the cell model. The other two tests
/// edit the workbook, so they load an <c>XLWorkbook</c>. <see cref="OpenRecalculateAndSave"/> writes its inputs
/// with <c>IXLWorksheet.SetCellValue</c>, which sets a value without creating a cell object.
/// </summary>
public class XLiburReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("XLibur", ColumnO(), CultureInfo.CurrentCulture);
    }

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it: <c>Value.ToString()</c> of each streamed cell.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        using var reader = XLStreamingReader.Open(new MemoryStream(_bytes));
        using var sheet = reader.OpenWorksheet(reader.Worksheets[0].Name);
        var column = new List<(int Row, string? Text)>();
        while (sheet.ReadRow())
            foreach (var cell in sheet.Cells)
                if (cell.ColumnNumber == TestData.ReadFormulaColumn)
                    column.Add((sheet.RowNumber, cell.Value.ToString()));
        return column;
    }

    /// <inheritdoc cref="Benchmarks.Read.ClosedXmlReadBenchmarks.OpenAmendPropertiesAndSave"/>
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
        RecalcCheck.Verify("XLibur", "xlibur", saved);
    }

    [Benchmark]
    public long OpenRecalculateAndSave()
    {
        using var output = new MemoryStream();
        RecalculateAndSave(_bytes, output);
        return output.Length;
    }

    internal static void RecalculateAndSave(byte[] input, Stream output)
    {
        using var wb = new XLWorkbook(new MemoryStream(input));
        var ws = wb.Worksheets.First();

        for (var row = 1; row <= TestData.ReadRowCount; row++)
            for (var column = TestData.ReadFirstInputColumn; column <= TestData.ReadLastInputColumn; column++)
                ws.SetCellValue(row, column, TestData.RecalcInput(row, column));

        wb.RecalculateAllFormulas();
        wb.SaveAs(output);
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        using var reader = XLStreamingReader.Open(new MemoryStream(_bytes));
        using var sheet = reader.OpenWorksheet(reader.Worksheets[0].Name);

        long checksum = 0;
        while (sheet.ReadRow())
            foreach (var cell in sheet.Cells)
                checksum += cell.Value.ToString().Length;
        return checksum;
    }
}
