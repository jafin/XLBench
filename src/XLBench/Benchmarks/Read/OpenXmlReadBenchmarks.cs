using BenchmarkDotNet.Attributes;
using System.Globalization;
using DocumentFormat.OpenXml;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Spreadsheet;
using XLBench.Data;

namespace XLBench.Benchmarks.Read;

/// <summary>
/// OpenXML SDK is a low-level package API with no workbook object model. In
/// <see cref="OpenAndReadAll"/> values are read via a SAX-style <see cref="OpenXmlReader"/> with
/// the shared string table materialized once (the idiomatic performant pattern).
/// </summary>
public class OpenXmlReadBenchmarks
{
    private byte[] _bytes = null!;
    private byte[] _propertiesBytes = null!;

    [GlobalSetup]
    public void Setup()
    {
        _bytes = TestData.ReadXlsx;
        PropertiesData.EnsureLoaded();
        _propertiesBytes = PropertiesData.SourceXlsx;
        ReadFormulaCheck.Verify("OpenXML SDK", ColumnO(), CultureInfo.InvariantCulture);
    }

    /// <summary>Column O as <see cref="OpenAndReadAll"/> reads it: <see cref="ResolveValue"/> on each streamed cell.</summary>
    public IEnumerable<(int Row, string? Text)> ColumnO()
    {
        using var doc = SpreadsheetDocument.Open(new MemoryStream(_bytes), false);
        var wbPart = doc.WorkbookPart!;
        var shared = wbPart.SharedStringTablePart?.SharedStringTable is { } sst
            ? sst.Elements<SharedStringItem>().Select(si => si.InnerText).ToArray()
            : [];

        using var reader = OpenXmlReader.Create(wbPart.WorksheetParts.First());
        while (reader.Read())
        {
            if (reader.ElementType != typeof(Cell)) continue;
            var cell = (Cell)reader.LoadCurrentElement()!;
            var reference = cell.CellReference?.Value ?? string.Empty;
            if (reference.Length > 1 && reference[0] == 'O' && char.IsDigit(reference[1]))
                yield return (int.Parse(reference.AsSpan(1), CultureInfo.InvariantCulture), ResolveValue(cell, shared));
        }
    }

    /// <inheritdoc cref="ClosedXmlReadBenchmarks.OpenAmendPropertiesAndSave"/>
    /// <remarks>
    /// The SDK edits a package in place, so the input is first copied into an expandable stream
    /// and that stream becomes the output. Title and Category are set on
    /// <c>PackageProperties</c>, the OPC core-properties part the package already points at, and
    /// disposing the document writes the package back into the stream. The worksheet parts are
    /// never parsed, which is the SDK's advantage here: only the parts that change are touched.
    /// </remarks>
    [Benchmark]
    public long OpenAmendPropertiesAndSave()
    {
        var output = new MemoryStream();
        output.Write(_propertiesBytes);

        using (var doc = SpreadsheetDocument.Open(output, isEditable: true))
        {
            doc.PackageProperties.Title = PropertiesData.Title;
            doc.PackageProperties.Category = PropertiesData.Category;
        }

        return output.Length;
    }

    [GlobalSetup(Target = nameof(OpenRecalculateAndSave))]
    public void SetupRecalculate()
    {
        Setup();
        using var saved = new MemoryStream();
        RecalculateAndSave(_bytes, saved);
        RecalcCheck.Verify("OpenXML SDK", "openxml", saved);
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
        // The SDK edits the package in place, so it needs a stream it can grow, and
        // MemoryStream over a byte[] is fixed-length.
        using var package = new MemoryStream();
        package.Write(input);

        using (var doc = SpreadsheetDocument.Open(package, isEditable: true))
        {
            var wbPart = doc.WorkbookPart!;
            var worksheet = wbPart.WorksheetParts.First().Worksheet!;

            RewriteRows(worksheet.GetFirstChild<SheetData>()!);

            // The SDK has no calculation engine. The chain would list the formulas' old state, and
            // Excel rebuilds it when it is absent.
            if (wbPart.CalculationChainPart is { } calcChain)
                wbPart.DeletePart(calcChain);

            wbPart.Workbook!.CalculationProperties ??= new CalculationProperties();
            wbPart.Workbook.CalculationProperties.FullCalculationOnLoad = true;

            wbPart.Workbook.Save();
            worksheet.Save();
        }

        package.Position = 0;
        package.CopyTo(output);
    }

    /// <summary>
    /// Single ordered pass over <c>sheetData</c>: writes each row's inputs, sums the cells it
    /// just wrote and stores that sum as the cached result of the row's formula.
    /// </summary>
    private static void RewriteRows(SheetData sheetData)
    {
        foreach (var row in sheetData.Elements<Row>())
        {
            Cell? totalCell = null;
            var total = 0d;
            var rowIndex = (int)row.RowIndex!.Value;

            foreach (var cell in row.Elements<Cell>())
            {
                var column = SavedSheet.ColumnIndex(cell.CellReference!.Value!);
                if (column >= TestData.ReadFirstInputColumn && column <= TestData.ReadLastInputColumn)
                {
                    cell.DataType = CellValues.Number;
                    cell.CellValue = new CellValue(
                        TestData.RecalcInput(rowIndex, column).ToString("R", CultureInfo.InvariantCulture));
                    total += double.Parse(cell.CellValue.InnerText, NumberStyles.Float, CultureInfo.InvariantCulture);
                }
                else if (column == TestData.ReadFormulaColumn)
                {
                    totalCell = cell;
                }
            }

            totalCell!.CellValue = new CellValue(total.ToString("R", CultureInfo.InvariantCulture));
        }
    }

    [Benchmark]
    public long OpenAndReadAll()
    {
        using var doc = SpreadsheetDocument.Open(new MemoryStream(_bytes), false);
        var wbPart = doc.WorkbookPart!;

        var shared = wbPart.SharedStringTablePart?.SharedStringTable is { } sst
            ? sst.Elements<SharedStringItem>().Select(si => si.InnerText).ToArray()
            : [];

        var wsPart = wbPart.WorksheetParts.First();

        long checksum = 0;
        using var reader = OpenXmlReader.Create(wsPart);
        while (reader.Read())
        {
            if (reader.ElementType != typeof(Cell)) continue;
            var cell = (Cell)reader.LoadCurrentElement()!;
            checksum += ResolveValue(cell, shared).Length;
        }
        return checksum;
    }

    private static string ResolveValue(Cell cell, string[] shared)
    {
        var raw = cell.CellValue?.InnerText ?? cell.InnerText;
        if (cell.DataType?.Value == CellValues.SharedString
            && int.TryParse(raw, out var idx)
            && idx >= 0 && idx < shared.Length)
        {
            return shared[idx];
        }
        return raw ?? string.Empty;
    }
}
