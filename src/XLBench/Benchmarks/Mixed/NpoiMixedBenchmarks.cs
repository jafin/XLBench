using BenchmarkDotNet.Attributes;
using NPOI.SS.UserModel;
using NPOI.XSSF.Streaming;
using NPOI.XSSF.UserModel;
using XLBench.Data;

namespace XLBench.Benchmarks.Mixed;

/// <summary>
/// Each benchmark writes the sheet exactly as <c>NpoiWriteBenchmarks.CreateAndSave</c> does, adds one
/// ordinary operation on the large sheet, then saves to a <c>MemoryStream</c>:
/// <list type="bullet">
/// <item><see cref="WriteFormulaColumnAndSave"/>: <c>SetCellFormula</c> in column D of every data row.</item>
/// <item><see cref="WriteFormulaInlineAndSave"/>: the same <c>SetCellFormula</c> calls and the same saved
/// content as <see cref="WriteFormulaColumnAndSave"/>. It differs only in when the formulas are
/// written: each row's column D formula is set in the same loop pass as that row's three values,
/// not in a second pass after all rows.</item>
/// <item><see cref="WriteReadBackAndSave"/>: <c>StringCellValue</c>, <c>NumericCellValue</c> and
/// <c>DateCellValue</c> on every written data cell.</item>
/// <item><see cref="WriteStyledAndSave"/>: while writing, a bold font on every 10th data row and a solid
/// fill on alternate rows. NPOI styles are workbook-level objects meant to be shared, so the
/// handful of bold/fill/date combinations are created once and assigned per cell.</item>
/// <item><see cref="WriteInsertRowAndSave"/>: <c>ShiftRows</c> moves everything below the header down
/// one row, then the new row's three cells are created.</item>
/// </list>
/// <see cref="WriteFormulaInlineAndSave"/> and <see cref="WriteStyledAndSave"/> write each row once, in
/// order, so they stream through <c>SXSSFWorkbook</c> like <c>CreateAndSave</c>. The other three go back
/// to rows already written, which the streaming writer has flushed, so they build an <c>XSSFWorkbook</c>.
/// Each <c>[GlobalSetup]</c> runs its benchmark once and checks the saved bytes (<see cref="MixedCheck"/>).
/// </summary>
public class NpoiMixedBenchmarks
{
    private const string Library = "NPOI";
    private const string DateFormat = "yyyy-mm-dd";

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
        using var wb = new XSSFWorkbook();
        var sheet = WriteData(wb);

        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
            sheet.GetRow(row - 1).CreateCell(MixedData.FormulaColumn - 1).SetCellFormula(MixedData.Formula(row));

        wb.Write(output, leaveOpen: true);
    }

    private static void FormulaInline(Stream output)
    {
        using var wb = new SXSSFWorkbook();
        var sheet = wb.CreateSheet("Data");
        var dateStyle = DateStyle(wb);
        WriteHeader(sheet);

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = sheet.CreateRow(i + 1);
            row.CreateCell(0).SetCellValue(TestData.Strings[i]);
            row.CreateCell(1).SetCellValue(TestData.Numbers[i]);
            var dateCell = row.CreateCell(2);
            dateCell.SetCellValue(TestData.Dates[i]);
            dateCell.CellStyle = dateStyle;
            row.CreateCell(MixedData.FormulaColumn - 1).SetCellFormula(MixedData.Formula(i + 2));
        }

        WriteTotal(sheet);
        wb.Write(output, leaveOpen: true);
    }

    private static MixedData.ReadBackChecksum ReadBack(Stream output)
    {
        using var wb = new XSSFWorkbook();
        var sheet = WriteData(wb);

        var checksum = new MixedData.ReadBackChecksum();
        for (var row = MixedData.FirstDataRow; row <= MixedData.LastDataRow; row++)
        {
            var cells = sheet.GetRow(row - 1);
            checksum.Add(
                cells.GetCell(0).StringCellValue,
                cells.GetCell(1).NumericCellValue,
                cells.GetCell(2).DateCellValue!.Value);
        }

        wb.Write(output, leaveOpen: true);
        return checksum;
    }

    private static void Styled(Stream output)
    {
        using var wb = new SXSSFWorkbook();
        var sheet = wb.CreateSheet("Data");

        var boldFont = wb.CreateFont();
        boldFont.IsBold = true;
        var dateFormat = wb.CreateDataFormat().GetFormat(DateFormat);

        // Indexed by [isDate, bold | fill << 1]; slot [0, 0] is the default style, left unset.
        var styles = new ICellStyle?[2, 4];
        for (var date = 0; date < 2; date++)
        for (var variant = date == 0 ? 1 : 0; variant < 4; variant++)
        {
            var style = (XSSFCellStyle)wb.CreateCellStyle();
            if (date == 1) style.DataFormat = dateFormat;
            if ((variant & 1) != 0) style.SetFont(boldFont);
            if ((variant & 2) != 0)
            {
                style.SetFillForegroundColor(new XSSFColor([0xFF, 0xF2, 0xF2, 0xF2], null));
                style.FillPattern = FillPattern.SolidForeground;
            }
            styles[date, variant] = style;
        }

        WriteHeader(sheet);

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var rowNumber = i + 2;
            var variant = (MixedData.IsBoldRow(rowNumber) ? 1 : 0) | (MixedData.IsFilledRow(rowNumber) ? 2 : 0);
            var textStyle = styles[0, variant];

            var row = sheet.CreateRow(i + 1);
            var name = row.CreateCell(0);
            name.SetCellValue(TestData.Strings[i]);
            var amount = row.CreateCell(1);
            amount.SetCellValue(TestData.Numbers[i]);
            if (textStyle is not null)
            {
                name.CellStyle = textStyle;
                amount.CellStyle = textStyle;
            }
            var dateCell = row.CreateCell(2);
            dateCell.SetCellValue(TestData.Dates[i]);
            dateCell.CellStyle = styles[1, variant];
        }

        WriteTotal(sheet);
        wb.Write(output, leaveOpen: true);
    }

    private static void InsertRow(Stream output)
    {
        using var wb = new XSSFWorkbook();
        var sheet = WriteData(wb);

        var index = MixedData.InsertAtRow - 1;
        sheet.ShiftRows(index, sheet.LastRowNum, 1);
        var row = sheet.CreateRow(index);
        row.CreateCell(0).SetCellValue(MixedData.InsertedName);
        row.CreateCell(1).SetCellValue(MixedData.InsertedAmount);
        var dateCell = row.CreateCell(2);
        dateCell.SetCellValue(MixedData.InsertedDate);
        dateCell.CellStyle = sheet.GetRow(index + 1).GetCell(2).CellStyle;

        wb.Write(output, leaveOpen: true);
    }

    /// <summary>The body of <c>NpoiWriteBenchmarks.CreateAndSave</c>, up to the save, in an in-memory workbook.</summary>
    private static ISheet WriteData(XSSFWorkbook wb)
    {
        var sheet = wb.CreateSheet("Data");
        var dateStyle = DateStyle(wb);
        WriteHeader(sheet);

        for (var i = 0; i < TestData.WriteRowCount; i++)
        {
            var row = sheet.CreateRow(i + 1);
            row.CreateCell(0).SetCellValue(TestData.Strings[i]);
            row.CreateCell(1).SetCellValue(TestData.Numbers[i]);
            var dateCell = row.CreateCell(2);
            dateCell.SetCellValue(TestData.Dates[i]);
            dateCell.CellStyle = dateStyle;
        }

        WriteTotal(sheet);
        return sheet;
    }

    private static ICellStyle DateStyle(IWorkbook wb)
    {
        var style = wb.CreateCellStyle();
        style.DataFormat = wb.CreateDataFormat().GetFormat(DateFormat);
        return style;
    }

    private static void WriteHeader(ISheet sheet)
    {
        var header = sheet.CreateRow(0);
        header.CreateCell(0).SetCellValue("Name");
        header.CreateCell(1).SetCellValue("Amount");
        header.CreateCell(2).SetCellValue("Date");
    }

    private static void WriteTotal(ISheet sheet)
    {
        var total = sheet.CreateRow(MixedData.TotalRow - 1);
        total.CreateCell(0).SetCellValue("Total");
        total.CreateCell(1).SetCellFormula(MixedData.TotalFormula);
    }
}
