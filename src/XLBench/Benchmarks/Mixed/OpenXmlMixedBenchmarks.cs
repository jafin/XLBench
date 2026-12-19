using System.Globalization;
using BenchmarkDotNet.Attributes;
using DocumentFormat.OpenXml;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using XLBench.Data;

namespace XLBench.Benchmarks.Mixed;

/// <summary>
/// The Mixed steps that fit <c>OpenXmlWriteBenchmarks.CreateAndSave</c>'s forward-only SAX
/// <see cref="OpenXmlWriter"/>, written the same way and saved to a <c>MemoryStream</c>:
/// <list type="bullet">
/// <item><see cref="WriteFormulaInlineAndSave"/>: each row's column D <see cref="CellFormula"/> written
/// right after that row's three values.</item>
/// <item><see cref="WriteStyledAndSave"/>: every cell written with a <c>StyleIndex</c> into a stylesheet
/// holding a bold font, a solid fill and the date format in each combination.</item>
/// </list>
/// The other three steps need a sheet that already exists: a second pass over written rows
/// (<c>WriteFormulaColumnAndSave</c>), reading cells back (<c>WriteReadBackAndSave</c>) and shifting
/// rows (<c>WriteInsertRowAndSave</c>). The writer keeps no sheet, so those would have to switch to
/// the SDK's DOM, a different write path from the <c>CreateAndSave</c> they are compared with.
/// Each <c>[GlobalSetup]</c> runs its benchmark once and checks the saved bytes (<see cref="MixedCheck"/>).
/// </summary>
public class OpenXmlMixedBenchmarks
{
    private const string Library = "OpenXML SDK";

    // Style indexes: bit 0 bold, bit 1 fill, bit 2 date format. Index 0 is the default style.
    private const uint Bold = 1, Filled = 2, Date = 4;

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

    private static void FormulaInline(Stream output) =>
        WriteWorkbook(output, (writer, i) =>
        {
            WriteInlineString(writer, TestData.Strings[i], 0);
            WriteNumber(writer, TestData.Numbers[i], 0);
            WriteNumber(writer, TestData.Dates[i].ToOADate(), Date);
            WriteFormula(writer, MixedData.Formula(i + 2));
        });

    private static void Styled(Stream output) =>
        WriteWorkbook(output, (writer, i) =>
        {
            var row = i + 2;
            var style = (MixedData.IsBoldRow(row) ? Bold : 0) | (MixedData.IsFilledRow(row) ? Filled : 0);
            WriteInlineString(writer, TestData.Strings[i], style);
            WriteNumber(writer, TestData.Numbers[i], style);
            WriteNumber(writer, TestData.Dates[i].ToOADate(), style | Date);
        });

    /// <summary>
    /// <c>OpenXmlWriteBenchmarks.CreateAndSave</c> with <paramref name="writeDataRow"/> writing the cells
    /// of data row <c>i</c>, and a stylesheet whose cell formats are indexed by the style bits above.
    /// </summary>
    private static void WriteWorkbook(Stream output, Action<OpenXmlWriter, int> writeDataRow)
    {
        using var doc = SpreadsheetDocument.Create(output, SpreadsheetDocumentType.Workbook);
        var wbPart = doc.AddWorkbookPart();

        var stylesPart = wbPart.AddNewPart<WorkbookStylesPart>();
        stylesPart.Stylesheet = Stylesheet();
        stylesPart.Stylesheet.Save();

        var wsPart = wbPart.AddNewPart<WorksheetPart>();
        using (var writer = OpenXmlWriter.Create(wsPart))
        {
            writer.WriteStartElement(new Worksheet());
            writer.WriteStartElement(new SheetData());

            writer.WriteStartElement(new Row());
            WriteInlineString(writer, "Name", 0);
            WriteInlineString(writer, "Amount", 0);
            WriteInlineString(writer, "Date", 0);
            writer.WriteEndElement();

            for (var i = 0; i < TestData.WriteRowCount; i++)
            {
                writer.WriteStartElement(new Row());
                writeDataRow(writer, i);
                writer.WriteEndElement();
            }

            writer.WriteStartElement(new Row());
            WriteInlineString(writer, "Total", 0);
            WriteFormula(writer, MixedData.TotalFormula);
            writer.WriteEndElement();

            writer.WriteEndElement(); // SheetData
            writer.WriteEndElement(); // Worksheet
        }

        wbPart.Workbook = new Workbook();
        var sheets = wbPart.Workbook.AppendChild(new Sheets());
        sheets.AppendChild(new Sheet { Id = wbPart.GetIdOfPart(wsPart), SheetId = 1, Name = "Data" });
        wbPart.Workbook.Save();
    }

    private static Stylesheet Stylesheet()
    {
        var formats = new CellFormats();
        for (uint style = 0; style < 8; style++)
        {
            var format = new CellFormat
            {
                FontId = (style & Bold) != 0 ? 1u : 0u,
                FillId = (style & Filled) != 0 ? 2u : 0u,
                NumberFormatId = (style & Date) != 0 ? 14u : 0u,
            };
            if ((style & Bold) != 0) format.ApplyFont = true;
            if ((style & Filled) != 0) format.ApplyFill = true;
            if ((style & Date) != 0) format.ApplyNumberFormat = true;
            formats.AppendChild(format);
        }

        // Fills 0 and 1 are reserved by the spec (none and gray125); the row fill is fill 2.
        return new Stylesheet(
            new Fonts(new Font(), new Font(new DocumentFormat.OpenXml.Spreadsheet.Bold())),
            new Fills(
                new Fill(new PatternFill { PatternType = PatternValues.None }),
                new Fill(new PatternFill { PatternType = PatternValues.Gray125 }),
                new Fill(new PatternFill(new ForegroundColor { Rgb = MixedData.FillArgb.ToString("X8", CultureInfo.InvariantCulture) })
                {
                    PatternType = PatternValues.Solid,
                })),
            new Borders(new Border()),
            formats);
    }

    private static void WriteInlineString(OpenXmlWriter w, string text, uint style)
    {
        var cell = new Cell { DataType = CellValues.InlineString };
        if (style != 0) cell.StyleIndex = style;
        w.WriteStartElement(cell);
        w.WriteStartElement(new InlineString());
        w.WriteElement(new Text(text));
        w.WriteEndElement(); // InlineString
        w.WriteEndElement(); // Cell
    }

    private static void WriteNumber(OpenXmlWriter w, double value, uint style)
    {
        var cell = new Cell { DataType = CellValues.Number };
        if (style != 0) cell.StyleIndex = style;
        w.WriteStartElement(cell);
        w.WriteElement(new CellValue(value.ToString(CultureInfo.InvariantCulture)));
        w.WriteEndElement();
    }

    private static void WriteFormula(OpenXmlWriter w, string formula)
    {
        w.WriteStartElement(new Cell());
        w.WriteElement(new CellFormula(formula));
        w.WriteEndElement();
    }
}
