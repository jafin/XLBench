using BenchmarkDotNet.Attributes;
using XLBench.Data;
using XLibur.Excel;

namespace XLBench.Benchmarks.Template;

/// <summary>
/// XLibur fill-template-and-save: full scenario support.
///
/// The API is ClosedXML-shaped, so this mirrors <see cref="ClosedXmlTemplateBenchmarks"/> —
/// <c>Range(name)</c> for the named cells, <c>IXLTable.Resize</c> for the table. The rows' values are
/// written with <c>IXLWorksheet.SetCellValue</c>, which ClosedXML does not have: it sets a value
/// without creating a cell object.
/// </summary>
public class XLiburTemplateBenchmarks
{
    private byte[] _bytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        TemplateData.EnsureLoaded();
        _bytes = TemplateData.TemplateXlsx;
    }

    /// <inheritdoc cref="ClosedXmlTemplateBenchmarks.FillTemplateAndSave"/>
    [Benchmark]
    public long FillTemplateAndSave()
    {
        using var output = new MemoryStream();
        Fill(new MemoryStream(_bytes), output);
        return output.Length;
    }

    [GlobalCleanup]
    public void SaveArtifact() => WriteArtifact();

    /// <inheritdoc cref="ClosedXmlTemplateBenchmarks.WriteArtifact"/>
    internal static bool WriteArtifact() =>
        TemplateOutput.Save("xlibur", output => Fill(new MemoryStream(TemplateData.TemplateXlsx), output));

    private static void Fill(Stream input, Stream output)
    {
        using var wb = new XLWorkbook(input);

        wb.Range(TemplateData.TitleName)!.FirstCell().Value = TemplateData.Title;
        wb.Range(TemplateData.DateName)!.FirstCell().Value = TemplateData.ReportDate;
        wb.Range(TemplateData.RegionName)!.FirstCell().Value = TemplateData.Region;

        var ws = wb.Worksheet(TemplateData.SheetName);
        var rows = TemplateData.Rows;
        for (var i = 0; i < rows.Length; i++)
        {
            var r = TemplateData.FirstDataRow + i;
            var line = rows[i];
            ws.SetCellValue(r, TemplateData.DateCol, line.Date);
            ws.SetCellValue(r, TemplateData.ProductCol, line.Product);
            ws.SetCellValue(r, TemplateData.CategoryCol, line.Category);
            ws.SetCellValue(r, TemplateData.QuantityCol, line.Quantity);
            ws.SetCellValue(r, TemplateData.UnitPriceCol, line.UnitPrice);
            ws.Cell(r, TemplateData.AmountCol).FormulaA1 = TemplateData.AmountFormula(r);
        }

        ws.Table(TemplateData.TableName).Resize(ws.Range(TemplateData.TableRef));

        wb.SaveAs(output);
    }
}
