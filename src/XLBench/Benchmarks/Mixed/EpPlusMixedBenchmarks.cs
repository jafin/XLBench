using System.Drawing;
using BenchmarkDotNet.Attributes;
using OfficeOpenXml;
using OfficeOpenXml.Style;
using XLBench.Data;
using XLBench.Libraries;

namespace XLBench.Benchmarks.Mixed;

/// <summary>
/// Each benchmark writes the sheet exactly as <c>EpPlusWriteBenchmarks.CreateAndSave</c> does, adds one
/// ordinary operation on the large sheet, then saves to a <c>MemoryStream</c>:
/// <list type="bullet">
/// <item><see cref="WriteFormulaColumnAndSave"/>: <c>Formula</c> in column D of every data row.</item>
/// <item><see cref="WriteFormulaInlineAndSave"/>: the same <c>Formula</c> assignments and the same saved
/// content as <see cref="WriteFormulaColumnAndSave"/>. It differs only in when the formulas are
/// written: each row's column D formula is set in the same loop pass as that row's three values,
/// not in a second pass after all rows.</item>
/// <item><see cref="WriteReadBackAndSave"/>: <c>GetValue&lt;string&gt;()</c>, <c>GetValue&lt;double&gt;()</c>
/// and <c>GetValue&lt;DateTime&gt;()</c> on every written data cell.</item>
/// <item><see cref="WriteStyledAndSave"/>: <c>Cells[row, 1, row, 3].Style</c> while writing, setting
/// <c>Font.Bold</c> on every 10th data row and a solid <c>Fill</c> on alternate rows.</item>
/// <item><see cref="WriteInsertRowAndSave"/>: <c>InsertRow(2, 1)</c>, then the new row's three cells.</item>
/// </list>
/// Each <c>[GlobalSetup]</c> runs its benchmark once and checks the saved bytes (<see cref="MixedCheck"/>).
/// </summary>
public class EpPlusMixedBenchmarks
{
    private const string Library = "EPPlus";
    private const string DateFormat = "yyyy-mm-dd";

    [GlobalSetup(Target = nameof(WriteFormulaColumnAndSave))]
    public void SetupFormulaColumn()
    {
        EpPlusLicense.Ensure();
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
        EpPlusLicense.Ensure();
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
        EpPlusLicense.Ensure();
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
        EpPlusLicense.Ensure();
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
        EpPlusLicense.Ensure();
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
        using var pkg = new ExcelPackage();
        var ws = WriteData(pkg);

        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
            ws.Cells[row, MixedData.FormulaColumn].Formula = MixedData.Formula(row);

        pkg.SaveAs(output);
    }

    private static void FormulaInline(Stream output)
    {
        using var pkg = new ExcelPackage();
        var ws = pkg.Workbook.Worksheets.Add("Data");
        WriteHeader(ws);

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + 2;
            ws.Cells[row, 1].Value = TestData.Strings[i];
            ws.Cells[row, 2].Value = TestData.Numbers[i];
            ws.Cells[row, 3].Value = TestData.Dates[i];
            ws.Cells[row, 3].Style.Numberformat.Format = DateFormat;
            ws.Cells[row, MixedData.FormulaColumn].Formula = MixedData.Formula(row);
        }

        WriteTotal(ws);
        pkg.SaveAs(output);
    }

    private static MixedData.ReadBackChecksum ReadBack(Stream output)
    {
        using var pkg = new ExcelPackage();
        var ws = WriteData(pkg);

        var checksum = new MixedData.ReadBackChecksum();
        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
        {
            checksum.Add(
                ws.Cells[row, 1].GetValue<string>(),
                ws.Cells[row, 2].GetValue<double>(),
                ws.Cells[row, 3].GetValue<DateTime>());
        }

        pkg.SaveAs(output);
        return checksum;
    }

    private static void Styled(Stream output)
    {
        using var pkg = new ExcelPackage();
        var ws = pkg.Workbook.Worksheets.Add("Data");
        var fill = ColorTranslator.FromHtml(MixedData.FillHex);
        WriteHeader(ws);

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + 2;
            ws.Cells[row, 1].Value = TestData.Strings[i];
            ws.Cells[row, 2].Value = TestData.Numbers[i];
            ws.Cells[row, 3].Value = TestData.Dates[i];
            ws.Cells[row, 3].Style.Numberformat.Format = DateFormat;

            if (MixedData.IsBoldRow(row))
                ws.Cells[row, 1, row, 3].Style.Font.Bold = true;
            if (MixedData.IsFilledRow(row))
            {
                var style = ws.Cells[row, 1, row, 3].Style;
                style.Fill.PatternType = ExcelFillStyle.Solid;
                style.Fill.BackgroundColor.SetColor(fill);
            }
        }

        WriteTotal(ws);
        pkg.SaveAs(output);
    }

    private static void InsertRow(Stream output)
    {
        using var pkg = new ExcelPackage();
        var ws = WriteData(pkg);

        ws.InsertRow(MixedData.InsertAtRow, 1);
        ws.Cells[MixedData.InsertAtRow, 1].Value = MixedData.InsertedName;
        ws.Cells[MixedData.InsertAtRow, 2].Value = MixedData.InsertedAmount;
        ws.Cells[MixedData.InsertAtRow, 3].Value = MixedData.InsertedDate;
        ws.Cells[MixedData.InsertAtRow, 3].Style.Numberformat.Format = DateFormat;

        pkg.SaveAs(output);
    }

    /// <summary>The body of <c>EpPlusWriteBenchmarks.CreateAndSave</c>, up to the save.</summary>
    private static ExcelWorksheet WriteData(ExcelPackage pkg)
    {
        var ws = pkg.Workbook.Worksheets.Add("Data");
        WriteHeader(ws);

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + 2;
            ws.Cells[row, 1].Value = TestData.Strings[i];
            ws.Cells[row, 2].Value = TestData.Numbers[i];
            ws.Cells[row, 3].Value = TestData.Dates[i];
            ws.Cells[row, 3].Style.Numberformat.Format = DateFormat;
        }

        WriteTotal(ws);
        return ws;
    }

    private static void WriteHeader(ExcelWorksheet ws)
    {
        ws.Cells[1, 1].Value = "Name";
        ws.Cells[1, 2].Value = "Amount";
        ws.Cells[1, 3].Value = "Date";
    }

    private static void WriteTotal(ExcelWorksheet ws)
    {
        ws.Cells[MixedData.TotalRow, 1].Value = "Total";
        ws.Cells[MixedData.TotalRow, 2].Formula = MixedData.TotalFormula;
    }
}
