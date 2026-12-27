#if !XLBENCH_IRONXL
using ClosedXML.Excel;

namespace XLBench.Data;

/// <summary>
/// Checks what a Mixed benchmark saved, by reopening the bytes with ClosedXML as the neutral reader
/// (as <see cref="TestData"/> uses it to produce the read workbook). Each benchmark class runs the
/// check for its scenario once in <c>[GlobalSetup]</c>, outside the measured region, so a library
/// that skipped the extra work fails before it is timed.
/// </summary>
public static class MixedCheck
{
    public static void VerifyFormulaColumn(string library, byte[] saved)
    {
        using var wb = new XLWorkbook(new MemoryStream(saved));
        var ws = wb.Worksheet(1);
        foreach (var row in new[] { MixedData.FirstDataRow, MixedData.LastDataRow })
        {
            var formula = ws.Cell(row, MixedData.FormulaColumn).FormulaA1;
            if (formula != MixedData.Formula(row))
                Fail(library, $"D{row} holds formula \"{formula}\", expected \"{MixedData.Formula(row)}\"");
        }

        var total = ws.Cell(MixedData.TotalRow, 2).FormulaA1;
        if (total != MixedData.TotalFormula)
            Fail(library, $"B{MixedData.TotalRow} holds formula \"{total}\", expected \"{MixedData.TotalFormula}\"");
    }

    public static void VerifyReadBack(string library, MixedData.ReadBackChecksum checksum, byte[] saved)
    {
        if (checksum != MixedData.ExpectedReadBack)
            Fail(library, $"read back {checksum}, expected {MixedData.ExpectedReadBack}");

        using var wb = new XLWorkbook(new MemoryStream(saved));
        var ws = wb.Worksheet(1);
        var last = TestData.WriteRowCount - 1;
        if (ws.Cell(MixedData.LastDataRow, 1).GetString() != TestData.Strings[last])
            Fail(library, $"A{MixedData.LastDataRow} is \"{ws.Cell(MixedData.LastDataRow, 1).GetString()}\" after the save");
    }

    public static void VerifyStyled(string library, byte[] saved)
    {
        using var wb = new XLWorkbook(new MemoryStream(saved));
        var ws = wb.Worksheet(1);
        for (var column = 1; column <= 3; column++)
        {
            if (!ws.Cell(11, column).Style.Font.Bold)
                Fail(library, $"{A1.ColumnLetter(column)}11 is not bold");
            if (ws.Cell(12, column).Style.Font.Bold)
                Fail(library, $"{A1.ColumnLetter(column)}12 is bold, but only every 10th data row should be");

            var fill = ws.Cell(2, column).Style.Fill;
            if (fill.PatternType != XLFillPatternValues.Solid
                || fill.BackgroundColor.ColorType != XLColorType.Color
                || (uint)fill.BackgroundColor.Color.ToArgb() != MixedData.FillArgb)
                Fail(library, $"{A1.ColumnLetter(column)}2 has fill {fill.PatternType} {fill.BackgroundColor}, expected solid {MixedData.FillHex}");
            if (ws.Cell(3, column).Style.Fill.PatternType != XLFillPatternValues.None)
                Fail(library, $"{A1.ColumnLetter(column)}3 is filled, but only alternate rows should be");
        }

        if (ws.Cell(11, 3).DataType != XLDataType.DateTime || ws.Cell(2, 3).DataType != XLDataType.DateTime)
            Fail(library, "the styled date cells C2 and C11 lost their date number format");
    }

    public static void VerifyInsertedRow(string library, byte[] saved)
    {
        using var wb = new XLWorkbook(new MemoryStream(saved));
        var ws = wb.Worksheet(1);
        ExpectRow(library, ws, MixedData.InsertAtRow, MixedData.InsertedName, MixedData.InsertedAmount, MixedData.InsertedDate);
        ExpectRow(library, ws, MixedData.InsertAtRow + 1, TestData.Strings[0], TestData.Numbers[0], TestData.Dates[0]);

        var sum = ws.Cell(MixedData.TotalRow + 1, 2).FormulaA1;
        var expectedSum = $"SUM(B{MixedData.FirstDataRow + 1}:B{MixedData.LastDataRow + 1})";
        if (sum != expectedSum)
            Fail(library, $"B{MixedData.TotalRow + 1} holds formula \"{sum}\", expected \"{expectedSum}\"");

        var total = ws.Cell(MixedData.TotalRow + 1, 1).GetString();
        if (total != "Total")
            Fail(library, $"A{MixedData.TotalRow + 1} is \"{total}\", expected the total row to move down one row");
    }

    private static void ExpectRow(string library, IXLWorksheet ws, int row, string name, double amount, DateTime date)
    {
        var a = ws.Cell(row, 1);
        var b = ws.Cell(row, 2);
        var c = ws.Cell(row, 3);
        if (a.GetString() != name
            || !b.TryGetValue(out double actualAmount) || actualAmount != amount
            || !c.TryGetValue(out DateTime actualDate) || actualDate != date)
        {
            Fail(library, $"row {row} is (\"{a.GetString()}\", {b.Value}, {c.Value}), " +
                          $"expected (\"{name}\", {amount}, {date:yyyy-MM-dd})");
        }
    }

    private static void Fail(string library, string message) =>
        throw new InvalidOperationException($"{library}: Mixed scenario check failed: {message}.");
}
#endif
