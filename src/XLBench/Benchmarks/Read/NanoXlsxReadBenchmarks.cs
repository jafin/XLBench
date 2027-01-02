using System.Globalization;
using BenchmarkDotNet.Attributes;
using NanoXLSX;
using NanoXLSX.Extensions;
using XLBench.Data;

namespace XLBench.Benchmarks.Read;

/// <summary>
/// NanoXLSX loads every cell into its workbook model; cells are enumerated through
/// <c>Worksheet.CellValues</c>, which its documentation prefers over <c>Cells</c> for iteration.
///
/// <para>It has no calculation engine and no public way to set a formula's cached value, so it
/// cannot run <c>OpenRecalculateAndSave</c>.</para>
/// </summary>
/// <remarks>
/// <c>Load</c> is always given a <c>ReaderOptions</c>. Without one, NanoXLSX 3.2.2 throws a
/// <c>NullReferenceException</c> on the empty number format code ClosedXML writes to styles.xml
/// (https://github.com/rabanti-github/NanoXLSX/issues/90).
/// </remarks>
public class NanoXlsxReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("NanoXLSX", ColumnO(), CultureInfo.CurrentCulture);
    }

    /// <summary>A formula cell's <c>Value</c> is the formula text; its stored result is <c>CachedValue</c>.</summary>
    private static string Text(Cell cell) =>
        (cell.Formula is { } formula ? formula.CachedValue : cell.Value)?.ToString() ?? string.Empty;

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it. NanoXLSX addresses are zero-based.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        var wb = WorkbookReader.Load(new MemoryStream(_bytes), new NanoXLSX.ReaderOptions());
        foreach (var cell in wb.Worksheets[0].CellValues)
            if (cell.ColumnNumber == TestData.ReadFormulaColumn - 1)
                yield return (cell.RowNumber + 1, Text(cell));
    }

    [Benchmark]
    public long OpenAmendPropertiesAndSave()
    {
        var wb = WorkbookReader.Load(new MemoryStream(_propertiesBytes), new NanoXLSX.ReaderOptions());
        wb.WorkbookTheme = null; // See NanoXlsxWriteBenchmarks.
        wb.WorkbookMetadata.Title = PropertiesData.Title;
        wb.WorkbookMetadata.Category = PropertiesData.Category;

        using var output = new MemoryStream();
        wb.SaveAsStream(output, leaveOpen: true);
        return output.Length;
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        var wb = WorkbookReader.Load(new MemoryStream(_bytes), new NanoXLSX.ReaderOptions());
        long checksum = 0;
        foreach (var cell in wb.Worksheets[0].CellValues)
            checksum += Text(cell).Length;
        return checksum;
    }
}
