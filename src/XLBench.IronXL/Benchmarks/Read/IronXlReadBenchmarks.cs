using System.Globalization;
using BenchmarkDotNet.Attributes;
using IronXL;
using XLBench.Data;
using XLBench.Libraries;

namespace XLBench.Benchmarks.Read;

public class IronXlReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        IronXlLicense.Ensure();
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("IronXL", ColumnO(), CultureInfo.CurrentCulture);
    }

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it: <c>StringValue</c> over <c>FilledCells</c>.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        var wb = WorkBook.Load(new MemoryStream(_bytes));
        foreach (var cell in wb.DefaultWorkSheet.FilledCells)
            if (cell.ColumnIndex == TestData.ReadFormulaColumn - 1)
                yield return (cell.RowIndex + 1, cell.StringValue);
    }

    /// <inheritdoc cref="ClosedXmlReadBenchmarks.OpenAmendPropertiesAndSave"/>
    /// <remarks>
    /// IronXL exposes the document properties as <c>WorkBook.Metadata</c>. There is also no
    /// <c>SaveAs(Stream)</c> overload, so <c>ToStream()</c> materializes the workbook and that
    /// stream's length is what the round trip produced.
    ///
    /// <para>WorkBook is not IDisposable — unlike every other eager-model library here, there is
    /// no deterministic release of the loaded workbook; it is left to the GC.</para>
    /// </remarks>
    [Benchmark]
    public long OpenAmendPropertiesAndSave()
    {
        var wb = WorkBook.Load(new MemoryStream(_propertiesBytes));

        wb.Metadata.Title = PropertiesData.Title;
        wb.Metadata.Category = PropertiesData.Category;

        using var output = wb.ToStream();
        return output.Length;
    }

    [GlobalSetup(Target = nameof(OpenRecalculateAndSave))]
    public void SetupRecalculate()
    {
        Setup();
        using var saved = new MemoryStream();
        RecalculateAndSave(_bytes, saved);
        RecalcCheck.Verify("IronXL", "ironxl", saved);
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
        var wb = WorkBook.Load(new MemoryStream(input));
        var ws = wb.DefaultWorkSheet;

        // IronXL row and column indexes are 0-based.
        for (var row = 1; row <= TestData.ReadRowCount; row++)
            for (var column = TestData.ReadFirstInputColumn; column <= TestData.ReadLastInputColumn; column++)
                ws.SetCellValue(row - 1, column - 1, TestData.RecalcInput(row, column));

        wb.EvaluateAll();

        // No SaveAs(Stream) overload; ToStream() materializes the workbook itself.
        using var saved = wb.ToStream();
        saved.CopyTo(output);
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        var wb = WorkBook.Load(new MemoryStream(_bytes));
        var ws = wb.DefaultWorkSheet;

        // FilledCells is IronXL's populated-cell enumeration — the equivalent of ClosedXML's
        // CellsUsed(), and the idiomatic alternative to random GetCellAt(row, col) access.
        long checksum = 0;
        foreach (var cell in ws.FilledCells)
            checksum += (cell.StringValue ?? string.Empty).Length;
        return checksum;
    }
}
