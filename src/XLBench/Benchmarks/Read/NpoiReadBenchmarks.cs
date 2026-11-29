using BenchmarkDotNet.Attributes;
using System.Globalization;
using NPOI.SS.UserModel;
using NPOI.XSSF.UserModel;
using XLBench.Data;

namespace XLBench.Benchmarks.Read;

public class NpoiReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("NPOI", ColumnO(), CultureInfo.CurrentCulture);
    }

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it: <see cref="Text"/> over each row's cells.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        using var wb = new XSSFWorkbook(new MemoryStream(_bytes));
        foreach (IRow row in wb.GetSheetAt(0))
            foreach (var cell in row.Cells)
                if (cell.ColumnIndex == TestData.ReadFormulaColumn - 1)
                    yield return (row.RowNum + 1, Text(cell));
    }

    /// <inheritdoc cref="ClosedXmlReadBenchmarks.OpenAmendPropertiesAndSave"/>
    /// <remarks>
    /// NPOI reaches the document properties through the OOXML package rather than the workbook:
    /// <c>GetProperties().CoreProperties</c> is the <c>docProps/core.xml</c> part itself, which is
    /// why Title and Category are set on it directly rather than on <c>XSSFWorkbook</c>.
    /// </remarks>
    [Benchmark]
    public long OpenAmendPropertiesAndSave()
    {
        using var wb = new XSSFWorkbook(new MemoryStream(_propertiesBytes));

        var core = wb.GetProperties().CoreProperties;
        core.Title = PropertiesData.Title;
        core.Category = PropertiesData.Category;

        using var output = new MemoryStream();
        wb.Write(output, leaveOpen: true);
        return output.Length;
    }

    /// <summary>
    /// A cell's text. <c>ICell.ToString()</c> returns the formula (<c>SUM(D1:H1)</c>) for a formula
    /// cell even when its result is stored, so formula cells are read through the cached result
    /// instead, the way NPOI's own documentation reads them. Every other cell keeps
    /// <c>ToString()</c>.
    /// </summary>
    private static string Text(ICell cell) =>
        cell.CellType != CellType.Formula
            ? cell.ToString() ?? string.Empty
            : cell.CachedFormulaResultType switch
            {
                CellType.Numeric => cell.NumericCellValue.ToString(CultureInfo.CurrentCulture),
                CellType.String => cell.StringCellValue,
                CellType.Boolean => cell.BooleanCellValue.ToString(),
                _ => cell.ToString() ?? string.Empty,
            };

    [GlobalSetup(Target = nameof(OpenRecalculateAndSave))]
    public void SetupRecalculate()
    {
        Setup();
        using var saved = new MemoryStream();
        RecalculateAndSave(_bytes, saved);
        RecalcCheck.Verify("NPOI", "npoi", saved);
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
        using var wb = new XSSFWorkbook(new MemoryStream(input));
        var sheet = wb.GetSheetAt(0);

        for (var row = 1; row <= TestData.ReadRowCount; row++)
            for (var column = TestData.ReadFirstInputColumn; column <= TestData.ReadLastInputColumn; column++)
                sheet.GetRow(row - 1).GetCell(column - 1).SetCellValue(TestData.RecalcInput(row, column));

        wb.GetCreationHelper().CreateFormulaEvaluator().EvaluateAll();
        wb.Write(output, leaveOpen: true);
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        using var wb = new XSSFWorkbook(new MemoryStream(_bytes));
        var sheet = wb.GetSheetAt(0);

        // Iterate rows and their populated cells rather than random GetRow/GetCell access.
        long checksum = 0;
        foreach (IRow row in sheet)
        {
            foreach (var cell in row.Cells)
                checksum += Text(cell).Length;
        }
        return checksum;
    }
}
