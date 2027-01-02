using BenchmarkDotNet.Attributes;
using NanoXLSX;
using NanoXLSX.Extensions;
using NanoXLSX.Styles;
using XLBench.Data;

namespace XLBench.Benchmarks.Mixed;

/// <summary>
/// The Mixed scenarios on NanoXLSX's in-memory workbook, built as in
/// <see cref="Write.NanoXlsxWriteBenchmarks"/>. Styles are shared <c>Style</c> objects passed with each
/// cell; NanoXLSX merges its date format into them for date cells. Cell addresses are zero-based.
/// Each <c>[GlobalSetup]</c> runs its benchmark once and checks the saved bytes (<see cref="MixedCheck"/>).
/// </summary>
public class NanoXlsxMixedBenchmarks
{
    private const string Library = "NanoXLSX";

    [GlobalSetup(Target = nameof(WriteFormulaColumnAndSave))]
    public void SetupFormulaColumn()
    {
        using var output = new MemoryStream();
        FormulaColumn(output);
        MixedCheck.VerifyFormulaColumn(Library, output.ToArray());
    }

    [Benchmark]
    public long WriteFormulaColumnAndSave()
    {
        using var output = new MemoryStream();
        FormulaColumn(output);
        return output.Length;
    }

    [GlobalSetup(Target = nameof(WriteFormulaInlineAndSave))]
    public void SetupFormulaInline()
    {
        using var output = new MemoryStream();
        FormulaInline(output);
        MixedCheck.VerifyFormulaColumn(Library, output.ToArray());
    }

    [Benchmark]
    public long WriteFormulaInlineAndSave()
    {
        using var output = new MemoryStream();
        FormulaInline(output);
        return output.Length;
    }

    [GlobalSetup(Target = nameof(WriteStyledAndSave))]
    public void SetupStyled()
    {
        using var output = new MemoryStream();
        Styled(output);
        MixedCheck.VerifyStyled(Library, output.ToArray());
    }

    [Benchmark]
    public long WriteStyledAndSave()
    {
        using var output = new MemoryStream();
        Styled(output);
        return output.Length;
    }

    [GlobalSetup(Target = nameof(WriteInsertRowAndSave))]
    public void SetupInsertRow()
    {
        using var output = new MemoryStream();
        InsertRow(output);
        MixedCheck.VerifyInsertedRow(Library, output.ToArray());
    }

    [Benchmark]
    public long WriteInsertRowAndSave()
    {
        using var output = new MemoryStream();
        InsertRow(output);
        return output.Length;
    }

    [GlobalSetup(Target = nameof(WriteReadBackAndSave))]
    public void SetupReadBack()
    {
        using var output = new MemoryStream();
        var checksum = ReadBack(output);
        MixedCheck.VerifyReadBack(Library, checksum, output.ToArray());
    }

    [Benchmark]
    public MixedData.ReadBackChecksum WriteReadBackAndSave()
    {
        using var output = new MemoryStream();
        return ReadBack(output);
    }

    private static void FormulaColumn(Stream output)
    {
        var wb = WriteData();
        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
            wb.CurrentWorksheet.AddCellFormula(MixedData.Formula(row), MixedData.FormulaColumn - 1, row - 1);
        wb.SaveAsStream(output, leaveOpen: true);
    }

    private static void FormulaInline(Stream output) =>
        WriteData(formulas: true).SaveAsStream(output, leaveOpen: true);

    private static MixedData.ReadBackChecksum ReadBack(Stream output)
    {
        var wb = WriteData();
        var ws = wb.CurrentWorksheet;
        var checksum = new MixedData.ReadBackChecksum();
        for (var row = MixedData.FirstDataRow - 1; row < MixedData.LastDataRow; row++)
            checksum.Add((string)ws.GetCell(0, row).Value, (double)ws.GetCell(1, row).Value, (DateTime)ws.GetCell(2, row).Value);
        wb.SaveAsStream(output, leaveOpen: true);
        return checksum;
    }

    private static void Styled(Stream output)
    {
        var bold = BasicStyles.Bold;
        var fill = BasicStyles.ColorizedBackground(MixedData.FillHex[1..]);
        var both = BasicStyles.ColorizedBackground(MixedData.FillHex[1..]);
        both.Append(BasicStyles.Bold);
        WriteData(styleFor: row => (MixedData.IsBoldRow(row), MixedData.IsFilledRow(row)) switch
        {
            (true, true) => both,
            (true, false) => bold,
            (false, true) => fill,
            _ => null,
        }).SaveAsStream(output, leaveOpen: true);
    }

    private static void InsertRow(Stream output)
    {
        var wb = WriteData();
        var ws = wb.CurrentWorksheet;
        // InsertRow inserts below the given zero-based row. It moves the total row but does not
        // adjust formulas, so the SUM range is rewritten here.
        ws.InsertRow(MixedData.InsertAtRow - 2, 1);
        ws.AddCell(MixedData.InsertedName, 0, MixedData.InsertAtRow - 1);
        ws.AddCell(MixedData.InsertedAmount, 1, MixedData.InsertAtRow - 1);
        ws.AddCell(MixedData.InsertedDate, 2, MixedData.InsertAtRow - 1);
        ws.AddCellFormula($"SUM(B{MixedData.FirstDataRow + 1}:B{MixedData.LastDataRow + 1})", 1, MixedData.TotalRow);
        wb.SaveAsStream(output, leaveOpen: true);
    }

    private static Workbook WriteData(bool formulas = false, Func<int, Style?>? styleFor = null)
    {
        var wb = new Workbook("Data") { WorkbookTheme = null };
        var ws = wb.CurrentWorksheet;
        ws.AddNextCell("Name");
        ws.AddNextCell("Amount");
        ws.AddNextCell("Date");
        ws.GoToNextRow();
        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + MixedData.FirstDataRow;
            var style = styleFor?.Invoke(row);
            ws.AddNextCell(TestData.Strings[i], style);
            ws.AddNextCell(TestData.Numbers[i], style);
            ws.AddNextCell(TestData.Dates[i], style);
            if (formulas) ws.AddNextCellFormula(MixedData.Formula(row));
            ws.GoToNextRow();
        }
        ws.AddNextCell("Total");
        ws.AddNextCellFormula(MixedData.TotalFormula);
        return wb;
    }
}
