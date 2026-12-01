using BenchmarkDotNet.Attributes;
using OfficeIMO;
using OfficeIMO.Excel;
using XLBench.Data;

namespace XLBench.Benchmarks.Mixed;

/// <summary>
/// Each benchmark writes the sheet exactly as <c>CreateAndSave</c> does, adds one ordinary operation
/// on the large sheet, then saves to a <c>MemoryStream</c>. The calls are the ones OfficeIMO's README
/// and samples show:
/// <list type="bullet">
/// <item><see cref="WriteFormulaColumnAndSave"/>: <c>ExcelCell.SetFormula</c> in column D of every data row.</item>
/// <item><see cref="WriteFormulaInlineAndSave"/>: the same <c>SetFormula</c> calls and the same saved
/// content as <see cref="WriteFormulaColumnAndSave"/>. It differs only in when the formulas are
/// written: each row's column D formula is set in the same loop pass as that row's three values,
/// not in a second pass after all rows.</item>
/// <item><see cref="WriteReadBackAndSave"/>: <c>ExcelCell.GetValue&lt;T&gt;()</c> on every written data cell.
/// A date reads back as its serial number, because <c>GetValue&lt;DateTime&gt;()</c> cannot convert one,
/// so the benchmark reads a <c>double</c> and converts it with <c>DateTime.FromOADate</c>.</item>
/// <item><see cref="WriteStyledAndSave"/>: <c>Range(row, 1, row, 3).SetBold()</c> on every 10th data row
/// and <c>.SetFillColor(...)</c> on alternate rows, while writing. The README asks for a block to be
/// formatted through its range rather than cell by cell.</item>
/// <item><see cref="WriteInsertRowAndSave"/>: <c>ExcelSheet.InsertRows(2, 1)</c>, then the new row's
/// three cells.</item>
/// </list>
/// Each <c>[GlobalSetup]</c> runs its benchmark once and checks the saved bytes (<see cref="MixedCheck"/>).
/// </summary>
public class OfficeImoMixedBenchmarks
{
    private const string Library = "OfficeIMO";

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
        using var doc = ExcelDocument.Create();
        var ws = WriteData(doc);

        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
            ws.Cell(row, MixedData.FormulaColumn).SetFormula(MixedData.Formula(row));

        doc.Save(output);
    }

    private static void FormulaInline(Stream output)
    {
        using var doc = ExcelDocument.Create();
        var ws = doc.AddSheet("Data");

        ws.Cell(1, 1).SetValue("Name");
        ws.Cell(1, 2).SetValue("Amount");
        ws.Cell(1, 3).SetValue("Date");

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + 2;
            ws.Cell(row, 1).SetValue(TestData.Strings[i]);
            ws.Cell(row, 2).SetValue(TestData.Numbers[i]);
            ws.Cell(row, 3).SetValue(TestData.Dates[i]);
            ws.Cell(row, MixedData.FormulaColumn).SetFormula(MixedData.Formula(row));
        }

        ws.Cell(MixedData.TotalRow, 1).SetValue("Total");
        ws.Cell(MixedData.TotalRow, 2).SetFormula(MixedData.TotalFormula);

        doc.Save(output);
    }

    private static MixedData.ReadBackChecksum ReadBack(Stream output)
    {
        using var doc = ExcelDocument.Create();
        var ws = WriteData(doc);

        var checksum = new MixedData.ReadBackChecksum();
        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
        {
            checksum.Add(
                ws.Cell(row, 1).GetValue<string>() ?? string.Empty,
                ws.Cell(row, 2).GetValue<double>(),
                DateTime.FromOADate(ws.Cell(row, 3).GetValue<double>()));
        }

        doc.Save(output);
        return checksum;
    }

    private static void Styled(Stream output)
    {
        using var doc = ExcelDocument.Create();
        var ws = doc.AddSheet("Data");
        var fill = OfficeColor.Parse(MixedData.FillHex);

        ws.Cell(1, 1).SetValue("Name");
        ws.Cell(1, 2).SetValue("Amount");
        ws.Cell(1, 3).SetValue("Date");

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + 2;
            ws.Cell(row, 1).SetValue(TestData.Strings[i]);
            ws.Cell(row, 2).SetValue(TestData.Numbers[i]);
            ws.Cell(row, 3).SetValue(TestData.Dates[i]);

            if (MixedData.IsBoldRow(row))
                ws.Range(row, 1, row, 3).SetBold();
            if (MixedData.IsFilledRow(row))
                ws.Range(row, 1, row, 3).SetFillColor(fill);
        }

        ws.Cell(MixedData.TotalRow, 1).SetValue("Total");
        ws.Cell(MixedData.TotalRow, 2).SetFormula(MixedData.TotalFormula);

        doc.Save(output);
    }

    private static void InsertRow(Stream output)
    {
        using var doc = ExcelDocument.Create();
        var ws = WriteData(doc);

        ws.InsertRows(MixedData.InsertAtRow, 1);
        ws.Cell(MixedData.InsertAtRow, 1).SetValue(MixedData.InsertedName);
        ws.Cell(MixedData.InsertAtRow, 2).SetValue(MixedData.InsertedAmount);
        ws.Cell(MixedData.InsertAtRow, 3).SetValue(MixedData.InsertedDate);

        doc.Save(output);
    }

    /// <summary>The body of <c>OfficeImoWriteBenchmarks.CreateAndSave</c>, up to the save.</summary>
    private static ExcelSheet WriteData(ExcelDocument doc)
    {
        var ws = doc.AddSheet("Data");

        ws.Cell(1, 1).SetValue("Name");
        ws.Cell(1, 2).SetValue("Amount");
        ws.Cell(1, 3).SetValue("Date");

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = i + 2;
            ws.Cell(row, 1).SetValue(TestData.Strings[i]);
            ws.Cell(row, 2).SetValue(TestData.Numbers[i]);
            ws.Cell(row, 3).SetValue(TestData.Dates[i]);
        }

        ws.Cell(MixedData.TotalRow, 1).SetValue("Total");
        ws.Cell(MixedData.TotalRow, 2).SetFormula(MixedData.TotalFormula);
        return ws;
    }
}
