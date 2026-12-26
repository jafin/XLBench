using BenchmarkDotNet.Attributes;
using XLibur.Excel;
using XLibur.Excel.Streaming;
using XLBench.Data;

namespace XLBench.Benchmarks.Mixed;

/// <summary>
/// Each benchmark writes the sheet exactly as <c>CreateAndSave</c> does, adds one ordinary operation
/// on the large sheet, then saves to a <c>MemoryStream</c>:
/// <list type="bullet">
/// <item><see cref="WriteFormulaColumnAndSave"/>: a <c>FormulaA1</c> in column D of every data row.</item>
/// <item><see cref="WriteFormulaInlineAndSave"/>: the same <c>FormulaA1</c> assignments and the same saved
/// content as <see cref="WriteFormulaColumnAndSave"/>. It differs only in when the formulas are
/// written: each row's column D formula is set in the same loop pass as that row's three values,
/// not in a second pass after all rows.</item>
/// <item><see cref="WriteReadBackAndSave"/>: <c>GetString()</c>, <c>GetDouble()</c> and <c>GetDateTime()</c>
/// on every written data cell.</item>
/// <item><see cref="WriteStyledAndSave"/>: <c>Range(row, 1, row, 3).Style</c> while writing, setting
/// <c>Font.Bold</c> on every 10th data row and <c>Fill.BackgroundColor</c> on alternate rows.</item>
/// <item><see cref="WriteInsertRowAndSave"/>: <c>Row(2).InsertRowsAbove(1)</c>, then the new row's three
/// cells.</item>
/// </list>
/// <see cref="WriteFormulaInlineAndSave"/> and <see cref="WriteStyledAndSave"/> write each row once, in
/// order, so they stream through <c>XLStreamingWorkbook</c>, styling each of a row's three cells; both
/// measured faster that way than through <c>XLWorkbook</c>. The other three go back to rows already
/// written, which the streaming writer cannot do, so they build an <c>XLWorkbook</c>. <c>CreateAndSave</c>
/// streams, so compare these three with each other rather than with it. They write values with
/// <c>IXLWorksheet.SetCellValue</c>, which sets a value without creating a cell object.
/// Each <c>[GlobalSetup]</c> runs its benchmark once and checks the saved bytes (<see cref="MixedCheck"/>).
/// </summary>
public class XLiburMixedBenchmarks
{
    private const string Library = "XLibur";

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

    private static void FormulaColumn(Stream output)
    {
        using var wb = new XLWorkbook();
        var ws = WriteData(wb);

        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
            ws.Cell(row, MixedData.FormulaColumn).FormulaA1 = MixedData.Formula(row);

        wb.SaveAs(output);
    }

    private static void FormulaInline(Stream output)
    {
        using var wb = XLStreamingWorkbook.Create(output);
        var ws = wb.AddWorksheet("Data");

        ws.AppendRow("Name", "Amount", "Date");

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            using var row = ws.AddRow();
            row.Cell(TestData.Strings[i]);
            row.Cell(TestData.Numbers[i]);
            row.Cell(TestData.Dates[i]);
            row.Formula(MixedData.Formula(row.RowNumber));
        }

        WriteTotal(ws);
        wb.Finish();
    }

    private static MixedData.ReadBackChecksum ReadBack(Stream output)
    {
        using var wb = new XLWorkbook();
        var ws = WriteData(wb);

        var checksum = new MixedData.ReadBackChecksum();
        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
            checksum.Add(ws.Cell(row, 1).GetString(), ws.Cell(row, 2).GetDouble(), ws.Cell(row, 3).GetDateTime());

        wb.SaveAs(output);
        return checksum;
    }

    private static void Styled(Stream output)
    {
        using var wb = XLStreamingWorkbook.Create(output);
        var ws = wb.AddWorksheet("Data");
        var fill = XLColor.FromHtml(MixedData.FillHex);

        // Indexed by bold | fill << 1; slot 0 is the default style.
        var styles = new IXLStyle?[4];
        for (var variant = 1; variant < 4; variant++)
        {
            var style = wb.CreateStyle();
            if ((variant & 1) != 0) style.Font.Bold = true;
            if ((variant & 2) != 0) style.Fill.BackgroundColor = fill;
            styles[variant] = style;
        }

        ws.AppendRow("Name", "Amount", "Date");

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            using var row = ws.AddRow();
            var style = styles[(MixedData.IsBoldRow(row.RowNumber) ? 1 : 0) | (MixedData.IsFilledRow(row.RowNumber) ? 2 : 0)];
            row.Cell(TestData.Strings[i], style);
            row.Cell(TestData.Numbers[i], style);
            row.Cell(TestData.Dates[i], style);
        }

        WriteTotal(ws);
        wb.Finish();
    }

    private static void WriteTotal(XLStreamingWorksheet ws)
    {
        using var total = ws.AddRow();
        total.Cell("Total");
        total.Formula(MixedData.TotalFormula);
    }

    private static void InsertRow(Stream output)
    {
        using var wb = new XLWorkbook();
        var ws = WriteData(wb);

        ws.Row(MixedData.InsertAtRow).InsertRowsAbove(1);
        ws.SetCellValue(MixedData.InsertAtRow, 1, MixedData.InsertedName);
        ws.SetCellValue(MixedData.InsertAtRow, 2, MixedData.InsertedAmount);
        ws.SetCellValue(MixedData.InsertAtRow, 3, MixedData.InsertedDate);

        wb.SaveAs(output);
    }

    /// <summary>The sheet <c>XLiburWriteBenchmarks.CreateAndSave</c> writes, built in an <c>XLWorkbook</c>.</summary>
    private static IXLWorksheet WriteData(XLWorkbook wb)
    {
        var ws = wb.AddWorksheet("Data");

        ws.SetCellValue(1, 1, "Name");
        ws.SetCellValue(1, 2, "Amount");
        ws.SetCellValue(1, 3, "Date");

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + 2;
            ws.SetCellValue(row, 1, TestData.Strings[i]);
            ws.SetCellValue(row, 2, TestData.Numbers[i]);
            ws.SetCellValue(row, 3, TestData.Dates[i]);
        }

        ws.SetCellValue(MixedData.TotalRow, 1, "Total");
        ws.Cell(MixedData.TotalRow, 2).FormulaA1 = MixedData.TotalFormula;
        return ws;
    }
}
