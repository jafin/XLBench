# XLBench

Independent **performance and memory benchmarks** for .NET Excel libraries.

📊 **Interactive chart results:** are publish here https://jafin.github.io/XLBench/

📝 **Changelog:** significant performance swings between published runs are logged in [CHANGELOG.md](CHANGELOG.md).

## Libraries under test

| Library                                                                                | NuGet package                                                                                                                                                                                                        | Version    | License                                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------ |
| [ClosedXML](https://github.com/ClosedXML/ClosedXML)                                    | [`ClosedXML`](https://www.nuget.org/packages/ClosedXML)                                                                                                                                                              | 0.105.1    | [MIT](https://licenses.nuget.org/MIT)                                                                  |
| [EPPlus](https://github.com/EPPlusSoftware/EPPlus)                                     | [`EPPlus`](https://www.nuget.org/packages/EPPlus)                                                                                                                                                                    | 8.7.4      | [Polyform Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) ᴬ             |
| [OpenXML SDK](https://github.com/dotnet/Open-XML-SDK)                                  | [`DocumentFormat.OpenXml`](https://www.nuget.org/packages/DocumentFormat.OpenXml)                                                                                                                                    | 3.5.1      | [MIT](https://licenses.nuget.org/MIT)                                                                  |
| [NPOI](https://github.com/nissl-lab/npoi)                                              | [`NPOI`](https://www.nuget.org/packages/NPOI)                                                                                                                                                                        | 2.8.2      | [Apache-2.0](https://licenses.nuget.org/Apache-2.0) ᴮ                                                  |
| [MiniExcel](https://github.com/mini-software/MiniExcel)                                | [`MiniExcel`](https://www.nuget.org/packages/MiniExcel)                                                                                                                                                              | 2.0.1      | [Apache-2.0](https://licenses.nuget.org/Apache-2.0)                                                    |
| [Sylvan](https://github.com/MarkPflug/Sylvan.Data.Excel)                               | [`Sylvan.Data.Excel`](https://www.nuget.org/packages/Sylvan.Data.Excel)                                                                                                                                              | 0.5.8      | [MIT](https://licenses.nuget.org/MIT)                                                                  |
| [XLibur](https://github.com/XLibur/XLibur)                                             | [`XLibur.Bundle`](https://www.nuget.org/packages/XLibur.Bundle)                                                                                                                                                      | 0.961.1-rc.39 | [MIT](https://licenses.nuget.org/MIT)                                                                  |
| [XLibur OpenXML](https://github.com/XLibur/Open-XML-SDK) | [`XLibur.DocumentFormat.OpenXml`](https://www.nuget.org/packages/XLibur.DocumentFormat.OpenXml) | 3.5.102 | [MIT](https://licenses.nuget.org/MIT) |
| [OfficeIMO](https://github.com/EvotecIT/OfficeIMO)                                     | [`OfficeIMO.Excel`](https://www.nuget.org/packages/OfficeIMO.Excel)                                                                                                                                                  | 4.1.0      | [MIT](https://licenses.nuget.org/MIT)                                                                  |
| [NanoXLSX](https://github.com/rabanti-github/NanoXLSX)                                 | [`NanoXLSX`](https://www.nuget.org/packages/NanoXLSX)                                                                                                                                                                | 3.2.2      | [MIT](https://licenses.nuget.org/MIT)                                                                  |
| [IronXL](https://ironsoftware.com/csharp/excel/)                                       | [`IronXL.Excel`](https://www.nuget.org/packages/IronXL.Excel)                                                                                                                                                        | 2026.12.1  | [Proprietary EULA](https://ironsoftware.com/csharp/excel/licensing/)                                   |
| [Telerik](https://www.telerik.com/document-processing-libraries) (RadSpreadProcessing) | [`Telerik.Documents.Spreadsheet`](https://www.nuget.org/packages/Telerik.Documents.Spreadsheet) + [`.FormatProviders.OpenXml`](https://www.nuget.org/packages/Telerik.Documents.Spreadsheet.FormatProviders.OpenXml) | 2026.4.1214 | [Proprietary EULA](https://www.telerik.com/purchase/license-agreement/document-processing-libraries) ᶜ |

Library links point to source repositories where available. IronXL and Telerik are closed source, so their links go to product pages.

XLibur OpenXML is XLibur's fork of the OpenXML SDK, which XLibur.Bundle uses internally. Its benchmarks are generated at build time from the OpenXML SDK ones, so both run the same code and differ only in the package underneath. Every note on the OpenXML SDK below applies to it too. See `src/XLBench/XLiburOpenXml.targets`.

Versions are pinned in `src/XLBench/XLBench.csproj`, except IronXL, which is pinned in `src/XLBench.IronXL/XLBench.IronXL.csproj`. Generated results also show the exact package versions loaded at runtime.

Licences are taken from the pinned packages themselves, not from third-party package indexes.

Important licence notes:

* **ᴬ EPPlus:** free use is limited to non-commercial use under Polyform Noncommercial. Commercial use requires a paid licence.
* **ᴮ NPOI:** the source is Apache-2.0, but the NuGet package also includes an Open Source Maintenance Fee agreement. The fee applies to revenue-generating users with annual gross revenue of at least US$10,000. Building directly from the Apache-licensed source does not require accepting that extra agreement.
* **ᶜ Telerik:** commercial software with a 30-day trial. Without a valid licence it still runs, but exported workbooks contain an extra `License` worksheet.
* **IronXL:** proprietary commercial software with a trial and no permanent free tier.

This is only a summary of the terms shipped with the versions used by XLBench. Check the current licence before choosing a library for your own project.

Libraries are installed from NuGet and tested on **.NET 10** using [BenchmarkDotNet](https://benchmarkdotnet.org/). 

## Scenarios

### Read

The main read workbook contains **50,000 rows × 15 columns**. Every library reads the same `.xlsx` bytes.

#### `OpenAmendPropertiesAndSave`

Tests a metadata round trip:

1. Open a workbook.
2. Change `Title` and `Category`.
3. Save it back to a stream.

This uses a smaller **1,000 × 8** workbook because the test is about opening, changing metadata and saving, not large-sheet throughput.

The returned result is the serialized workbook length so the save cannot be optimized away.

MiniExcel and Sylvan do not take part in this test, because they cannot edit an existing workbook. The OpenXML SDK has no workbook object model, but it edits the package directly: it changes `PackageProperties` and does not parse the worksheets.

#### `OpenAndReadAll`

Opens the workbook and reads every populated cell as text.

Column O holds 50,000 `SUM(D:H)` formulas, and the file stores their results next to the formulas, as Excel saves a file. Every library returns the stored result (for example `2232.0228`), not the formula text and not an empty value, so no library calculates in this scenario. Recalculation is measured in the Calc scenario.

Each library's `[GlobalSetup]` checks this once, outside the measured region. It reads column O with the same call the benchmark uses and fails with the library, row and text seen unless every row parses as the expected sum. NPOI and Telerik read formula cells through their cached-result call, because `ToString()` and `RawValue` return the formula; this is noted in their benchmark classes.

Each library uses its normal API:

* ClosedXML: `CellsUsed()`
* XLibur: `XLStreamingReader`, row by row
* OfficeIMO: `ExcelSheet.EnumerateCells()`
* NanoXLSX: `Worksheet.CellValues`, and `Formula.CachedValue` for formula cells
* EPPlus: `Cells`
* NPOI: row enumeration
* OpenXML SDK/MiniExcel/Sylvan: streaming

Random `Cell(row, col)` access is avoided where it is not the library's normal usage pattern.

OfficeIMO's result measures a streaming read, not an editable workbook. `ExcelDocument.Load` keeps the package unopened, and `EnumerateCells()` streams the values from a read-only snapshot of the worksheet XML. Its editable cell model is never built. Compare it with MiniExcel, Sylvan, the OpenXML SDK and XLibur, whose `XLStreamingReader` also reads values without building its cell model. ClosedXML, EPPlus, NPOI, NanoXLSX and Telerik load every cell into an editable model before the read. Once an OfficeIMO workbook is edited, enumeration reads the edited cells instead. A ShortRun probe of OfficeIMO 3.6.2 on 2026-12-19 measured one `SetValue` followed by `EnumerateCells()` at about 1.45 s and 549 MB, against about 210 ms and 51 MB for this benchmark. The same applies to `OpenAndReadAllSheets`.

#### `OpenRecalculateAndSave`

Opens the same workbook as `OpenAndReadAll` and measures the whole round trip:

1. Open the workbook.
2. Replace the numbers in columns D to H of every row, 250,000 cells in all.
3. Recalculate the 50,000 column O formulas.
4. Save the workbook to a stream.

The new numbers are negative and exactly representable in binary, so every input and every column O total changes. `TestData.RecalcInput` defines them and `TestData.ExpectedRecalcSum` defines the totals they must produce. The returned result is the serialized length so the save cannot be optimized away.

Each library's `[GlobalSetup]` runs the round trip once, outside the measured region, and `RecalcCheck` reads the saved package. It fails with the library, cell and value seen unless every row of the `Data` sheet holds the new D to H, and column O still has its `SUM(D:H)` formula with the new total stored next to it. A library that skips the recalculation, or saves the old total, fails on row 1. The saved workbook is written to `output/read-recalculated-<library>.xlsx`.

Each library recalculates its own way:

| Library | Recalculation |
|---|---|
| ClosedXML | `RecalculateAllFormulas()`, and `EvaluateFormulasBeforeSaving` on the save so the totals are stored |
| XLibur | `RecalculateAllFormulas()` |
| EPPlus | `Workbook.Calculate()` |
| NPOI | `FormulaEvaluator.EvaluateAll()` |
| OfficeIMO | `Calculate()` |
| Telerik | Its dependency graph, which recalculates as each cell is written |
| IronXL | `WorkBook.EvaluateAll()` |
| OpenXML SDK | None. The benchmark adds up the five cells it wrote and stores the sum |

MiniExcel and Sylvan do not take part in this test, because they cannot edit an existing workbook. NanoXLSX can, but it has no calculation engine and no public way to store a formula's result.

#### `OpenAndReadAllSheets`

Opens a workbook with **20 sheets × 501 rows × 12 columns** and reads every populated cell of every sheet.

The grid is smaller than the main read workbook. The cost is in the workbook-level parts:

* about 39,000 unique shared strings, with heavy reuse of a small hot set,
* about 8,600 of those strings are rich text with 2–4 differently formatted runs,
* about 2,400 cell formats built from fonts, fills, borders and number formats.

Nine columns hold text. The other three hold a number, a date and a number.

Libraries render numbers and dates differently, so the checksum uses only text. It combines the number of populated cells with the total length of the text cells' plain text. Rich text counts as its runs joined together.

Each library uses its normal API for listing sheets:

* ClosedXML: `Worksheets` and `CellsUsed()`
* XLibur: `XLStreamingReader.Worksheets`, then `OpenWorksheet` and `ReadRow()` per sheet
* EPPlus: `Workbook.Worksheets` and `Cells`
* NPOI: the workbook's sheet enumerator, then rows
* OfficeIMO: `Sheets` and `EnumerateCells()`
* NanoXLSX: `Worksheets` and `CellValues`
* Telerik: `Worksheets`, then the used range by index
* OpenXML SDK: every worksheet part, streamed
* MiniExcel: `GetSheetNames()`, then one `Query` per sheet
* Sylvan: one reader for the whole workbook, with `NextResult()` moving to the next sheet

MiniExcel reopens the package for every sheet it queries. This is its API for reading a named sheet, so the cost is included.

Telerik has no rich-text cell value. Rich text arrives as plain text.

`dotnet run -- sheets` checks every library's cell count and text length against the generated data, and prints the shared-string and style counts from the package.

### Write

#### `CreateAndSave`

Creates a 50,000-row workbook containing strings, numbers, dates and a final `SUM`.

Each library builds the workbook and saves it to a `MemoryStream`.

Libraries with a streaming writer use it, because each row is written once, in order, and never revisited:

* OpenXML SDK: `OpenXmlWriter`
* NPOI: `SXSSFWorkbook`, which flushes rows outside its 100-row window to a temporary file
* XLibur: `XLStreamingWorkbook`. Before XLibur 0.952 its in-memory save was faster on this sheet (48 ms against 63 ms), so that was measured instead; 0.952 made the streaming writer the faster of the two.
* MiniExcel and Sylvan: their row writers, which are the only way they write

ClosedXML, EPPlus, OfficeIMO, NanoXLSX, IronXL and Telerik build the whole sheet in their workbook model and then save it. Telerik sells a separate streaming package, RadSpreadStreamProcessing, which this suite does not reference.

### Report

#### `CreateStockReport`

Creates a small workbook that tests Excel features rather than raw volume.

It loads `src/XLBench/Data/stock_data.json` containing:

* 20 stock symbols
* 260 weekly prices per symbol
* 5,200 price records

The result is a **261-row × 22-column** sheet with:

* `Week`
* `Week Ending`
* one price column per symbol

It then:

* adds conditional formatting for weekly price changes,
* auto-fits the week-ending column,
* adds a line chart for all 20 symbols.

This scenario has only 5,742 cells, so its timing mostly reflects the cost of styles, conditional formatting, chart APIs and text measurement rather than bulk cell throughput.

### Edit

#### `EditAndRecalculate`

Tests editing an existing workbook.

**Setup, not measured**

A shared workbook is built from the first 500 rows of `numbers.csv`:

* 20 numeric columns,
* a `SUM(A:T)` total in column U,
* every second sheet row in bold.

Every library opens the same workbook bytes.

**Measured**

Each library:

1. Opens the workbook.
2. Deletes every third data row.
3. Sets column A to `20` on the remaining rows.
4. Recalculates the formulas.

The benchmark reads the total from the last remaining row and checks it against the value calculated directly from the CSV.

Saving is not included in the benchmark because write performance is already covered by `CreateAndSave`.

Deleting rows is intentionally expensive. Each delete may require rows and formulas below it to be updated, so libraries that process each delete separately can become much slower.

### Insert

#### `InsertColumnsAndRecalculate`

Uses the same source workbook as the Edit scenario.

Each library:

1. Opens the workbook.
2. Inserts two columns before column B.
3. Writes `10` into both new columns for all 500 rows.
4. Recalculates.

The original formula:

`SUM(A2:T2)`

must become:

`SUM(A2:V2)`

so that the two new columns are included.

Saving is not measured.

This scenario complements Edit:

* Edit performs 166 separate row deletions.
* Insert performs one structural change across the workbook.

`dotnet run -- insert` also verifies all 500 totals in the saved workbook by reading the OOXML directly.

### Calc

#### `ChangePricesAndRecalculate`

Tests the formula engine itself.

**Setup, not measured**

A shared workbook is generated from a fixed seed. It has three sheets:

* `Products`: 200 products with a category, a whole-dollar price and a discount rate.
* `Orders`: 1,000 order lines. Each has five formulas:
  * `IFERROR(VLOOKUP(…))` for the price,
  * `IFERROR(INDEX(…, MATCH(…)), "Unknown")` for the category,
  * gross, discount (`IF` + `VLOOKUP`) and `ROUND`ed net.
* `Summary`: a category × region grid of `SUMIFS`, a `COUNTIFS` per category, totals, and `SUM`/`AVERAGE`/`MAX` statistics.

Every 97th order names a product that does not exist, so its lookups must fail and be caught by `IFERROR`.

The file is saved without cached values, so every library must evaluate every formula.

**Measured**

Each library:

1. Opens the workbook.
2. Raises every product's price by 3.
3. Recalculates.
4. Reads the grand total.

The grand total depends on every order formula, so a lazy engine cannot skip work.

`dotnet run -- calc` checks all 2,048 formula results in the saved workbook against values calculated directly in C#.

To run only this scenario, filter with `--filter *CalcBenchmarks*`. The shorter `*Calc*` also matches `EditAndRecalculate` and `InsertColumnsAndRecalculate`.

### Template

#### `FillTemplateAndSave`

Tests filling a workbook that a person built in Excel.

The template is `src/XLBench/Data/sales_template.xlsx`. Excel itself wrote it (`dotnet run --project tools/TemplateGen`). No library under test produced it. It contains:

* a merged title and two header cells, reached through the defined names `ReportTitle`, `ReportDate` and `Region`,
* four named cell styles, and date and currency formats on the data columns,
* an Excel Table `Sales` with a header row and one empty row,
* list validation on the Category column and conditional formatting on the Amount column,
* a summary block of `SUMIFS(Sales[Amount],Sales[Category],…)` structured references,
* a column chart of that summary block.

Each library:

1. Opens the template.
2. Writes the three named cells.
3. Writes 2,000 sales rows into the table. Each Amount is an A1 formula such as `D6*E6`.
4. Grows the table to `A5:F2005`.
5. Saves to a stream.

Saving is measured, because saving is part of the job.

Nothing is recalculated. The structured references follow the table, and Excel recalculates them when the file is opened.

The chart plots the summary block, not the table. A chart over the table stores a fixed A1 range, and no library extends it when the table grows.

`dotnet run -- template` checks each saved file:

* **Data** (pass/fail): the named cells, all 2,000 rows and the table range.
* **Fidelity** (reported): the chart, validation, conditional formatting, merged title, defined names, named styles, summary formulas, and the column formats on the new rows.

It also counts schema errors beyond the template's own.

MiniExcel and Sylvan do not take part. MiniExcel fills templates through `{{placeholder}}` tags, which needs a different template. Sylvan cannot edit an existing workbook. NanoXLSX drops what its model does not hold, such as the chart, when it loads a file.

### Mixed

`CreateAndSave` measures one job: write values into a new sheet and save it. Real code often does one more thing to a large sheet before it saves. It adds a formula column, reads a value back, styles some rows or inserts a row. A library can store fresh values in a different way from cells it must later read or change, so the cost of that extra step can be very different from the cost of the write. These five benchmarks measure it.

Each benchmark writes the same 50,000 rows as `CreateAndSave`, with the same header and `SUM` total row. Then it does one more thing and saves to a `MemoryStream`:

| Benchmark | The extra step |
| --- | --- |
| `WriteFormulaColumnAndSave` | Writes the formula `B{row}*1.1` into column D of every data row. |
| `WriteFormulaInlineAndSave` | The same output as `WriteFormulaColumnAndSave`, written in one pass. Each row's column D formula is set right after that row's three values, in the same loop, instead of in a second pass after all rows. The two benchmarks differ only in when the formulas are written. |
| `WriteReadBackAndSave` | Reads every written data cell back through the per-cell API and adds up a checksum: the sum of the numbers, the total text length and the sum of the day numbers. The benchmark returns the checksum. |
| `WriteStyledAndSave` | While it writes, makes every 10th data row bold and gives alternate rows a light fill (`#F2F2F2`). The date column keeps its date format. |
| `WriteInsertRowAndSave` | Inserts one row at row 2, just below the header, and writes its three cells. |

Compare each result with the same library's `CreateAndSave`. The difference is the cost of the extra step. Each step adds little work: 50,000 formulas, 150,000 reads, 30,000 styled cells or one row. A result far above `CreateAndSave` plus that work shows that the step changed how the library handles the rest of the sheet.

ClosedXML, XLibur, OfficeIMO, NanoXLSX, NPOI, EPPlus and the OpenXML SDK run all five. The OpenXML SDK's `CreateAndSave` uses the forward-only `OpenXmlWriter`, which keeps no sheet in memory. `WriteFormulaInlineAndSave` and `WriteStyledAndSave` write each row once, in order, so they use the same writer. The other three go back to rows already written, which the writer cannot do. They build the sheet in the SDK's DOM instead, a `SheetData` of `Row` elements holding the same cells. As with NPOI and XLibur below, compare those three with each other and with the other libraries rather than with `CreateAndSave`.

The SDK's insert is lighter work than the other libraries' insert. `CreateAndSave` writes rows and cells without `r` attributes, so their position is their order in the file, and the DOM sheet does the same. The insert puts one `Row` element after the header, and nothing below it needs renumbering. A sheet saved by Excel carries `r` on every row and cell, and code that inserts into it must rewrite all of those. The SDK has no formula engine, so the benchmark rewrites the total row's `SUM` range itself. Every library must leave `SUM(B3:B50002)` there.

NPOI and XLibur have a streaming writer and an in-memory workbook, so they run all five. Their `CreateAndSave` and the two Mixed benchmarks that write each row once, in order, use the streaming writer:

* NPOI streams `CreateAndSave`, `WriteFormulaInlineAndSave` and `WriteStyledAndSave` through `SXSSFWorkbook`. Its `WriteFormulaColumnAndSave`, `WriteReadBackAndSave` and `WriteInsertRowAndSave` go back to rows already written, which a streaming writer cannot do, so they build an `XSSFWorkbook`. Their difference from `CreateAndSave` is the extra step plus the cost of holding the sheet in memory, so compare them with each other and with the other libraries rather than with `CreateAndSave`.
* XLibur streams `CreateAndSave`, `WriteFormulaInlineAndSave` and `WriteStyledAndSave` through `XLStreamingWorkbook`. Its other three benchmarks go back to rows already written, so they build an `XLWorkbook`. As with NPOI, compare those three with each other and with the other libraries rather than with `CreateAndSave`. They write values with `IXLWorksheet.SetCellValue`, as the other `XLWorkbook` benchmarks do for a cell that needs only a value: it does not create a cell object, as `Cell(row, column).Value` does.

Each library uses its normal API:

| Library | Formula (both patterns) | Read back | Bold and fill | Insert row |
| --- | --- | --- | --- | --- |
| ClosedXML | `FormulaA1` | `GetString()`, `GetDouble()`, `GetDateTime()` | `Range(row, 1, row, 3).Style.Font.Bold`, `.Style.Fill.BackgroundColor` | `Row(2).InsertRowsAbove(1)` |
| XLibur | `FormulaA1` (second pass); `XLStreamingRow.Formula` (written with the row) | `GetString()`, `GetDouble()`, `GetDateTime()` | Shared streaming styles from `CreateStyle()` with `Font.Bold` and `Fill.BackgroundColor`, passed with each cell | `Row(2).InsertRowsAbove(1)` |
| OfficeIMO | `Formula` | `GetValue<string>()`, `GetValue<double>()` | `Range(row, 1, row, 3).Bold = true`, `.FillColor(...)` | `InsertRows(2, 1)` |
| NanoXLSX | `AddCellFormula` (second pass); `AddNextCellFormula` (written with the row) | `GetCell(column, row).Value`, cast to its type | Shared `Style` objects, passed with each cell | `InsertRow(0, 1)`, then the `SUM` range rewritten |
| EPPlus | `Formula` | `GetValue<string>()`, `GetValue<double>()`, `GetValue<DateTime>()` | `Cells[row, 1, row, 3].Style.Font.Bold`, `.Style.Fill` (solid) | `InsertRow(2, 1)` |
| OpenXML SDK | `CellFormula`: appended to each DOM `Row` (second pass); written with the row by `OpenXmlWriter` | `InlineString.Text`, `CellValue.Text` parsed with `double.Parse` and `DateTime.FromOADate` | A `StyleIndex` per cell into a stylesheet with each bold, fill and date combination | `SheetData.InsertAfter` after the header row, then the `SUM` range rewritten |
| NPOI | `SetCellFormula` (the inline pattern on `SXSSFWorkbook`) | `StringCellValue`, `NumericCellValue`, `DateCellValue` | Shared `ICellStyle`s with a bold `IFont` and a solid `XSSFColor` fill, assigned per cell on `SXSSFWorkbook` | `ShiftRows(1, LastRowNum, 1)`, then `CreateRow(1)` |

NanoXLSX's `InsertRow` moves cells but does not adjust formulas, so, as with the OpenXML SDK, the benchmark rewrites the total row's `SUM` range itself. It inserts below the given row, so the benchmark names the header row.

OfficeIMO's README asks for a block of cells to be styled through its range, not cell by cell. ClosedXML, OfficeIMO and EPPlus therefore style each row's three cells through one range. NPOI has no range styling: a cell style is a workbook-level object meant to be shared, so the benchmark creates one style per bold, fill and date-format combination up front and assigns it to each cell. XLibur's streaming writer has no ranges either, so the benchmark creates one style per bold and fill combination and passes it with each of the row's three cells; the writer adds the date format to date cells itself.

OfficeIMO reads a date back as its serial number. `GetValue<DateTime>()` cannot convert a serial number, so the benchmark reads a `double` and converts it with `DateTime.FromOADate`.

Each benchmark's `[GlobalSetup]` runs it once, outside the measured region, and reopens the saved bytes with ClosedXML. The setup fails with the library and the cell it found if:

* D2 or the last D cell does not hold its formula (both formula benchmarks, with the same check),
* the read-back checksum does not equal the value calculated from `TestData`,
* row 11 is not bold, row 2 is not filled, or the date cells lost their date format,
* row 2 does not hold the inserted values, or the old row 2 did not move to row 3.

The filter `*Write*` also matches these benchmarks, because their names start with `Write`. Use `*WriteBenchmarks*` to run only `CreateAndSave`, and `*Mixed*` to run only this scenario.

Every benchmark uses `[MemoryDiagnoser]`, so results include allocations and Gen0/1/2 collections as well as time.

## Report scenario — capability matrix

| Library     | Import + grid | Conditional formatting | Auto-fit column |   Chart   | Artifact valid?   |
| ----------- | :-----------: | :--------------------: | :-------------: | :-------: | ----------------- |
| ClosedXML   |       ✅       |            ✅           |        ✅        |     ❌     | ✅ schema-clean    |
| EPPlus      |       ✅       |            ✅           |        ✅        |     ✅     | ✅ schema-clean    |
| OpenXML SDK |       ✅       |        ⚠️ manual       |   ⚠️ estimated  | ⚠️ manual | ✅ schema-clean    |
| NPOI        |       ✅       |            ✅           |        ✅        |     ✅     | ⚠️ 1 schema error |
| MiniExcel   |       ✅       |            ❌           |        ❌        |     ❌     | — not benchmarked |
| Sylvan      |       ❌       |            ❌           |        ❌        |     ❌     | — not benchmarked |
| XLibur      |       ✅       |            ✅           |        ✅        |     ✅     | ✅ schema-clean    |
| OfficeIMO   |       ✅       |            ✅           |        ✅        |     ✅     | ✅ schema-clean    |
| NanoXLSX    |       ✅       |           ❌            |        ❌        |     ❌     | — not benchmarked |
| IronXL      |       ✅       |      ⚠️ font only      |        ✅        |     ✅     | ⚠️ 1 schema error |
| Telerik     |       ✅       |            ✅           |        ✅        |     ✅     | ✅ schema-clean    |

All generated charts include a legend on the right.

### ClosedXML

ClosedXML 0.105.x contains internal chart types, but there is no public worksheet API for adding charts.

Its report benchmark therefore includes data and conditional formatting, but no chart.

### OpenXML SDK

The SDK can create the full report, but most of it must be built manually:

* styles,
* differential formats,
* conditional formatting,
* drawing anchors,
* chart XML.

It also has no font measurement engine, so auto-fit is approximated from the longest string instead of measured.

### NPOI

NPOI can create the full chart, but `XDDFChart.SetTitleText` writes schema-invalid XML for the chart title. The workbook therefore has one validation error and Excel may offer to repair it.

Removing the title produces a clean workbook.

`XDDFLineChartData.SetGrouping` also throws on a chart created by NPOI, so the benchmark sets the grouping through the underlying CT model.

### MiniExcel

MiniExcel does not support conditional formatting or charts.

Benchmarking only its data-writing part against libraries doing the full report would be misleading, so it is excluded from this scenario.

### Sylvan

Sylvan.Data.Excel writes a whole `DbDataReader` to a worksheet. It has no cell styles, conditional formatting, column sizing or charts, so it is excluded from this scenario.

### XLibur

XLibur charts do not show a legend unless `Legend.Visible` is enabled, so the benchmark sets it explicitly.

Older versions also produced invalid chart series XML, but those issues have since been fixed in stable releases.

### OfficeIMO

OfficeIMO's conditional-format builder (`ConditionalFormat().Formula(...)`) only takes a fill colour. The benchmark passes an `ExcelConditionalFormat` to `AddConditionalFormattingRule` instead, so each rule gets both the fill and the font colour.

The chart is bound to the sheet with `ExcelChartDataRange`. Like Telerik, OfficeIMO sizes charts in pixels, so the benchmark converts the shared chart size into pixels.

There is no row style, so the header is made bold one cell at a time.

### Telerik

Telerik requires less chart setup than most libraries. `ChartCollection.Add` can infer series and names from the selected range.

However, the category column must be assigned separately or Telerik treats it as another series.

Telerik charts are sized using pixels rather than a second cell anchor, so the benchmark converts the shared chart size into an equivalent pixel size.

### NanoXLSX

NanoXLSX supports neither conditional formatting nor charts, so it is excluded from this scenario.

## Edit scenario — capability matrix

| Library     | Open + edit |  Delete row + fix references |   Calculation engine   | Artifact valid?   |
| ----------- | :---------: | :--------------------------: | :--------------------: | ----------------- |
| ClosedXML   |      ✅      |     ✅ `IXLRows.Delete()`     |            ✅           | ✅                 |
| EPPlus      |      ✅      |        ✅ `DeleteRow()`       |            ✅           | ✅                 |
| OpenXML SDK |  ⚠️ manual  |           ⚠️ manual          | ❌ benchmark calculates | ✅                 |
| NPOI        |      ✅      | ⚠️ `RemoveRow` + `ShiftRows` |            ✅           | ✅                 |
| MiniExcel   |      ❌      |               ❌              |            ❌           | — not benchmarked |
| Sylvan      |      ❌      |               ❌              |            ❌           | — not benchmarked |
| XLibur      |      ✅      |     ✅ `IXLRows.Delete()`     |            ✅           | ✅                 |
| OfficeIMO   |      ✅      |    ✅ `DeleteRows()` per row  |            ✅           | ✅                 |
| NanoXLSX    |      ✅      |              ❌               |           ❌            | — not benchmarked |
| IronXL      |      ✅      |        ✅ `RemoveRow()`       |            ✅           | ✅                 |
| Telerik     |      ✅      |   ✅ `RowSelection.Remove()`  |            ✅           | ✅                 |

All benchmarked libraries produce the same 335-row result:

* column A = 20,
* formulas updated to their new row numbers,
* bold formatting moved with the rows,
* totals matching the CSV.

`dotnet run -- edit` checks all of this.

### ClosedXML and XLibur

Both use:

`ws.Rows("4,7,10,…").Delete()`

ClosedXML processes the rows one by one internally.

XLibur builds a single deletion map, updates formulas once, then removes the rows. This avoids repeating a workbook-wide formula update for every deleted row.

### OfficeIMO

`ExcelSheet.DeleteRows(first, count)` deletes one contiguous block and updates formula references. The deleted rows are not contiguous, so the benchmark calls it once per row, from the bottom up.

`ExcelDocument.Calculate()` uses OfficeIMO's own lightweight formula engine. It supports `SUM`, and it writes the results into the cached values.

### Telerik

Telerik can delete all 166 scattered rows in one call.

It produces the correct result, but the operation is much slower and allocates much more memory than the other libraries.

Undo history is enabled by default and adds significant overhead, so the benchmark disables it with:

`workbook.History.IsEnabled = false`

### NPOI

`ISheet.RemoveRow` only removes the row contents. It does not close the gap.

The benchmark must therefore call `ShiftRows` after each removal. This also updates formulas.

There is no bulk delete API.

### OpenXML SDK

The SDK has no row-delete API.

The benchmark manually:

* removes rows,
* renumbers remaining rows,
* updates cell references,
* updates formula ranges.

The SDK also has no calculation engine, so the benchmark calculates the totals itself, writes them into the cached values, removes the stale calculation chain and asks Excel to fully recalculate when opened.

### MiniExcel

MiniExcel is a streaming reader/writer. It has no editable workbook model or formula calculation engine, so it cannot run this scenario.

### Sylvan

Sylvan.Data.Excel is also a streaming reader/writer with no editable workbook model or calculation engine, so it cannot run this scenario either.

Sylvan can read formula cells, but only the results that were saved in the file:

* If the file contains saved results, Sylvan returns them as normal values. Excel, EPPlus and most other libraries save these results.
* If the file has no saved results, every formula cell returns `Null`. For example, ClosedXML does not save results by default. Sylvan cannot calculate the values.
* A saved error, such as `#DIV/0!`, causes `GetString` to throw `ExcelFormulaException`. Use `GetFormulaError`, or set the `GetErrorAsNull` or `FormulaErrorHandling` option.
* The formula text, for example `SUM(A2:T2)`, is not available.

It cannot read back the totals of this scenario either, because the totals must be recalculated after the edit.

### NanoXLSX

NanoXLSX has an editable model, but no row delete, no reference updates and no calculation engine. The benchmark would have to do all the measured work itself, so NanoXLSX is excluded here and from the Insert scenario.

### Why only 500 rows?

Row deletion is roughly quadratic for several libraries.

Using all 4,000 source rows makes some tests extremely slow. NPOI, for example, takes around 178 seconds per operation.

500 rows keeps the same performance behaviour while making the benchmark practical to run.

The row count is controlled by `EditData.MaxRows`.

## Insert scenario — capability matrix

| Library     | Open + edit |   Insert columns + fix references   |   Calculation engine   |    Totals saved   |
| ----------- | :---------: | :---------------------------------: | :--------------------: | :---------------: |
| ClosedXML   |      ✅      | ✅ `IXLColumn.InsertColumnsBefore()` |            ✅           |     ⚠️ opt-in     |
| EPPlus      |      ✅      |    ✅ `InsertColumn(from, count)`    |            ✅           |         ✅         |
| OpenXML SDK |  ⚠️ manual  |              ⚠️ manual              | ❌ benchmark calculates |         ✅         |
| NPOI        |      ✅      |     ✅ `XSSFSheet.ShiftColumns()`    |            ✅           |         ✅         |
| MiniExcel   |      ❌      |                  ❌                  |            ❌           | — not benchmarked |
| Sylvan      |      ❌      |                  ❌                  |            ❌           | — not benchmarked |
| XLibur      |      ✅      | ✅ `IXLColumn.InsertColumnsBefore()` |            ✅           |         ✅         |
| OfficeIMO   |      ✅      |   ✅ `InsertColumns(first, count)`   |            ✅           |         ✅         |
| NanoXLSX    |      ✅      |         ⚠️ no reference fix         |           ❌            | — not benchmarked |
| IronXL      |      ✅      |   ✅ `InsertColumns(index, count)`   |            ✅           |         ✅         |
| Telerik     |      ✅      |     ✅ `ColumnSelection.Insert()`    |            ✅           |         ✅         |

All eight libraries produce the same **501-row × 23-column** workbook:

* columns B and C = 10,
* `SUM(A:T)` becomes `SUM(A:V)`,
* totals match the CSV.

`dotnet run -- insert` verifies all 500 rows directly from the saved OOXML.

### Saved formula values

A library can recalculate a formula in memory without saving the result into the file.

ClosedXML normally saves the formula without its cached `<v>` value. For the generated artifact, XLBench therefore saves with:

`evaluateFormulae: true`

This happens outside the measured benchmark.

The other libraries write the cached total without an extra option.

### NPOI

NPOI has no direct "insert columns" API.

`XSSFSheet.ShiftColumns()` moves the existing columns and updates formulas, named ranges, conditional formatting and hyperlinks.

Unlike row deletion, this can be done in one structural operation.

### OpenXML SDK

Column insertion is manual.

The benchmark:

* moves all cell references from column B onwards,
* inserts the new cells in the correct XML order,
* updates formula ranges,
* recalculates totals itself,
* writes cached values,
* removes the stale calculation chain.

### Styling

Libraries differ in how inserted columns inherit styles.

XLBench does not force them to match because doing so would require extra library-specific code inside the measured operation.

### MiniExcel

MiniExcel cannot edit an existing workbook in place, so it is excluded.

### Sylvan

Sylvan.Data.Excel cannot edit an existing workbook either, so it is excluded.

## Calc scenario — capability matrix

| Library     | Lookups + `IFERROR`  | `SUMIFS` / `COUNTIFS` |    Correct result   |
| ----------- | :------------------: | :-------------------: | :-----------------: |
| ClosedXML   |           ✅          |           ✅           |          ✅          |
| EPPlus      |           ✅          |           ✅           |          ✅          |
| OpenXML SDK |           ❌          |           ❌           | — not benchmarked   |
| NPOI        |           ✅          |           ✅           |          ✅          |
| MiniExcel   |           ❌          |           ❌           | — not benchmarked   |
| Sylvan      |           ❌          |           ❌           | — not benchmarked   |
| XLibur      |           ✅          |           ✅           |          ✅          |
| OfficeIMO   |           ✅          |           ✅           |          ✅          |
| NanoXLSX    |          ❌           |           ❌           | — not benchmarked   |
| IronXL      |           ?          |           ?           |   not yet verified  |
| Telerik     |    ❌ no `IFERROR`    |           ❌           | — not benchmarked   |

### OpenXML SDK, MiniExcel, Sylvan and NanoXLSX

None of these has a calculation engine. The Edit scenario calculates totals in the benchmark for the OpenXML SDK. Here that would measure C# arithmetic, not an engine, so these libraries are excluded.

### OfficeIMO

`ExcelDocument.Calculate()` uses OfficeIMO's own formula engine. Up to 3.5.3, an error passed to `INDEX`, such as the `#N/A` from a `MATCH` that found nothing, left the cell uncalculated, so `IFERROR` had nothing to catch and 56 of the 2,048 results were missing. Since 3.6.0 the error reaches `IFERROR`, and all 2,048 results match.

### Telerik

RadSpreadProcessing has a calculation engine, but it does not include `IFERROR`, `SUMIFS` or `COUNTIFS`. Each evaluates to `#NAME?`.

It cannot calculate this workbook, so it is excluded rather than timed producing errors.

### ClosedXML

As in the Insert scenario, the artifact is saved with `evaluateFormulae: true` so the file contains the calculated values. This is outside the measured benchmark.

## Template scenario — capability matrix

| Library     | Fill + grow table   | Chart kept    | Validation + CF kept | Structured refs kept | New rows formatted | Schema errors added |
| ----------- | :-----------------: | :-----------: | :------------------: | :------------------: | :----------------: | :-----------------: |
| ClosedXML   |          ✅          |       ✅       |           ✅          |           ✅          |          ✅         |          0          |
| EPPlus      |          ✅          |       ✅       |    ✅ ranges grow     |           ✅          |          ✅         |          0          |
| OpenXML SDK |      ⚠️ manual      |       ✅       |           ✅          |           ✅          |      ⚠️ manual     |          0          |
| NPOI        |          ✅          | ⚠️ rewritten  |           ✅          |           ✅          |          ✅         |          10         |
| MiniExcel   |          —          |       —       |           —          |           —          |          —         | — not benchmarked   |
| Sylvan      |          —          |       —       |           —          |           —          |          —         | — not benchmarked   |
| XLibur      |          ✅          |       ✅       |           ✅          |           ✅          |          ✅         |          0          |
| OfficeIMO   |          ✅          |       ✅       |           ✅          |           ✅          |          ✅         |          0          |
| NanoXLSX    |          —          |       —       |          —           |          —           |         —          | — not benchmarked   |
| IronXL      | ⚠️ no table resize  |       ?       |           ?          |           ?          |          ?         |          ?          |
| Telerik     |  ❌ table dropped    |       ✅       |           ✅          |    ❌ become text     |          ✅         |          1          |

Every runnable library writes the same 2,000 rows, formulas and named cells. Excel 16 opens every saved file.

### EPPlus

`ExcelTable.AddRow` inserts cells inside the table's own columns, so the summary block beside the table does not move.

Like an insert in Excel, it also stretches ranges that span the insert. The validation and conditional formatting come back as `C6:C6999` and `F6:F6999`. They still cover every row.

### OpenXML SDK

The SDK has no table or cell model, so the benchmark does the work itself:

* writes the rows into `sheetData` in column order, before the summary cells in rows 6–11,
* gives each new cell its column's style index, because Excel applies a column style only to cells that do not exist,
* rewrites the table and auto-filter ranges,
* sets `fullCalcOnLoad`, so Excel replaces the stale summary results.

### NPOI

NPOI does not change the chart, but it parses the chart on load and writes it back on save.

The title comes back as `<a:rich>` instead of `<c:rich>`. This is the same bug as in the report scenario. The chart part gets 10 schema errors. Excel still opens the file.

### OfficeIMO

New rows keep the template's date and currency formats.

### Telerik

RadSpreadProcessing has no Excel Table model. The `Sales` table is dropped when the template is imported.

The structured references in the summary block cannot be parsed. They are imported as text cells that look like the formulas. The totals and the chart are therefore empty in the saved file.

The chart, validation, conditional formatting, merged title and named styles survive.

### IronXL

IronXL can read and add a named table but cannot resize one. The table therefore stays at the template's `A5:F6`.

This benchmark has not yet run against a licence key.

## IronXL — licence-gated and snapshotted

IronXL is implemented for all benchmark scenarios, but only runs when `XLBENCH_IRONXL_KEY` contains a valid licence key.

### Why IronXL has its own project

IronXL lives in `src/XLBench.IronXL/`, not in `src/XLBench/`. It cannot share a package graph with the rest of the suite: IronXL 2026.11.1 needs SixLabors.Fonts 3.2 or newer, while ClosedXML 0.105.1 allows only versions below 3.0. NuGet picks one version per project, so referencing both fails restore with `NU1107`.

Two projects avoid the clash:

* `src/XLBench.IronXL` compiles the shared data and config from `src/XLBench` (linked source), so both projects run the same scenarios and print the same table layout. It never references ClosedXML.
* The scenario input workbooks are generated with ClosedXML, so `dotnet run --project src/XLBench -- inputs` writes them to `inputs/` (git-ignored) and the IronXL project loads those exact bytes.
* The IronXL project writes `snapshots/ironxl.json`. The main project replays it into the tables and charts.

The IronXL project has no artifact-check commands (`edit`, `report`, and so on); the main project's commands skip IronXL. Its benchmarks still save their review workbooks to `output/` from `[GlobalCleanup]`.

Without a key, XLBench uses the committed results in:

`snapshots/ironxl.json`

This keeps IronXL visible in the comparison without requiring every contributor to own a licence.

### How snapshots work

Every library has its own file in `snapshots/` (`closedxml.json`, `openxml-sdk.json`, `ironxl.json`, and so on). An authoritative run (one that writes `docs/results.md`) saves each library it measured. CI runs never write snapshots. IronXL is the exception to "the main project saves": it is measured by `src/XLBench.IronXL`, which writes `snapshots/ironxl.json`.

A snapshot entry stores:

* timings,
* allocations,
* BenchmarkDotNet table rows,
* the library version,
* machine information and the .NET runtime,
* job,
* capture time,
* for a DNF, the time limit instead of timings and allocations.

When a run does not measure a library or a method (it was filtered out, or needs a licence the run lacked), the published tables and charts replay its snapshot instead. Replayed values are marked **⧗**. This is what makes a partial run possible after a library bump: re-run only the bumped libraries and the rest are carried over.

Partial runs update only the methods that were measured.

Two checks prevent an incompatible snapshot row from being used in a table:

* the table columns must still match,
* the `Mean` unit must still match.

Publishing also refuses stale carried-over numbers. A replayed result is stale when its host, .NET runtime or job differs from this run, or its library version no longer matches the one in the csproj. The run then prints each stale library and method with the reasons, exits non-zero, and writes nothing. Re-run those libraries (or the full suite), or set `XLBENCH_ALLOW_STALE=1` (`-AllowStale`) to publish them anyway. It also refuses a run that leaves out a library with no snapshot yet, which would otherwise drop that library from the page, so the first run after a fresh clone must be a full one. IronXL, and Telerik without a licence, are exempt because they cannot be re-measured without a key. A CI run only warns.

Chart values are stored separately in milliseconds.

```pwsh
# Refresh the IronXL snapshot.
$env:XLBENCH_IRONXL_KEY = 'IRONXL.YOURCOMPANY.IRO######.####'
./scripts/run-benchmarks.ps1
```

With a key, the script generates `inputs/`, runs `src/XLBench.IronXL`, and then runs the main project, which replays the fresh snapshot. To run the steps by hand:

```pwsh
dotnet run -c Release --project src/XLBench -- inputs
dotnet run -c Release --project src/XLBench.IronXL -- --filter '*Read*'
dotnet run -c Release --project src/XLBench
```

Afterwards, commit both `docs/` and the refreshed `snapshots/*.json`.

IronXL snapshots may come from different hardware and may become stale after an IronXL version update. The generated page marks every carried-over number as a snapshot.

### Report findings

IronXL can build the full report, but validation found several issues.

#### Conditional-format fills are lost

`PatternFormatting.BackgroundColor` converts the requested colour to a legacy palette index.

The resulting workbook writes:

`<bgColor indexed="0"/>`

instead of the requested colour.

The font colour is applied correctly, so the generated rules can end up with coloured text on a black fill.

#### Colour formats are inconsistent

`FontFormatting.FontColor` can write a six-digit RGB value where OOXML requires eight-digit ARGB.

`PatternFormatting.BackgroundColor` has the opposite problem and can truncate an eight-digit value.

#### Bold text can produce invalid colour XML

Setting `Font.Bold = true` can also produce a six-digit `rgb` attribute.

This is the single validation error in the IronXL report artifact.

Other report features work correctly, including:

* 20 chart series,
* chart title,
* legend,
* column auto-fit,
* conditional-format ranges and formulas.

### IronXL API notes

* IronXL includes NPOI types internally, so some behaviour and generated XML closely resemble NPOI.
* `WorkBook` is not `IDisposable`.
* There is no `SaveAs(Stream)`. `ToStream()` creates and returns its own `MemoryStream`.
* `AddSeries(values)` fails for line charts unless a category range is supplied.
* IronXL pulls in several large dependencies for licensing and telemetry.
* XLBench disables IronXL application analytics so network activity cannot affect benchmark timings.

## Telerik — licence-gated

Telerik RadSpreadProcessing is implemented for all five scenarios.

It is commercial software and behaves differently from IronXL when no licence is available.

### Unlicensed behaviour

Nothing throws.

The project builds and runs, but every exported workbook gets an extra worksheet named `License` containing a licence-validation message.

That would make Telerik's benchmark unfair because it would be writing an extra worksheet.

XLBench therefore performs a small export at startup and checks for that sheet. If it appears, Telerik benchmarks are skipped.

### Licence handling

Telerik resolves its licence at build time.

It checks:

* `TELERIK_LICENSE`
* `TELERIK_LICENSE_PATH`
* `telerik-license.txt`
* `%AppData%\Telerik\telerik-license.txt`

The licence is then embedded into the built assembly.

Changing the licence therefore requires rebuilding the project.

The licensing task also contacts Telerik during the build.

### Snapshots

A licensed authoritative run stores Telerik in `snapshots/telerik.json` like any other library. An unlicensed run cannot re-measure it, so it replays that snapshot (marked **⧗**) without the stale-guard failure.

### Telerik API notes

* Rows and columns are **0-based**.
* `Workbook.DocumentInfo` has no `Category` property.
* File import/export is handled by `XlsxFormatProvider`, not by `Workbook`.
* The spreadsheet model and OpenXML format provider are separate packages.
* There is no direct equivalent of `CellsUsed()`. The benchmark loops through `UsedCellRange`, matching Telerik's own examples.
* Formula results are accessed through `FormulaCellValue.GetResultValueAsCellValue()`.
* Undo history is enabled by default and is expensive.

## Reviewable output

The report, edit, insert, calc and template scenarios also save their workbooks:

* `output/stock-report-<library>.xlsx`
* `output/numbers-edited-<library>.xlsx`
* `output/numbers-inserted-<library>.xlsx`
* `output/sales-template-<library>.xlsx`

These files are git-ignored and overwritten on the next run.

```pwsh
dotnet run -c Release --project src/XLBench -- report
dotnet run -c Release --project src/XLBench -- edit
dotnet run -c Release --project src/XLBench -- insert
dotnet run -c Release --project src/XLBench -- calc
dotnet run -c Release --project src/XLBench -- template
dotnet run -c Release --project src/XLBench -- sheets
dotnet run -c Release --project src/XLBench -- read
```

These commands generate the workbooks without running BenchmarkDotNet.

### Edit validation

`dotnet run -- edit` checks each recalculated total against the CSV and prints `OK` or `MISMATCH`.

The displayed elapsed time is only a single cold run and is not a benchmark result.

### Insert validation

`dotnet run -- insert` checks all 500 saved row totals.

It also checks that every formula has been widened correctly.

The validation reads the raw OOXML using `Data/SavedSheet.cs` instead of reopening the workbook through the library that created it.

This avoids a library recalculating the formula while being used to validate its own output.

### Template validation

`dotnet run -- template` checks the data in each saved file and reports which template features survived. See the Template scenario above.

### Read validation

`dotnet run -- read` runs the formula-result check of the `OpenAndReadAll` scenario once for every library. It prints the text each library reads from cell O1, the checksum `OpenAndReadAll` returns and `pass` or `FAIL`, and exits with 1 on a failure. The same check runs in each benchmark's setup.

`dotnet run -- read` also runs the `OpenRecalculateAndSave` check for every library that takes part and prints `recalc=pass`, `recalc=FAIL (...)` or `recalc=n/a`. A failure there also exits with 1.

### Multi-sheet read validation

`dotnet run -- sheets` reads the multi-sheet workbook once with every library and checks its cell count and text length. A read saves no file, so this command writes nothing to `output/`.

### Saving benchmark artifacts

Artifacts are saved during `[GlobalCleanup]`, outside the measured iterations.

This keeps file I/O out of the benchmark timings.

If an output workbook is already open in Excel, saving is skipped with a warning.

## Fairness notes

* MiniExcel and Sylvan are streaming reader/writers, so they do not take part in the properties round trip. The OpenXML SDK does take part: it edits the package's core properties without loading the worksheets, which is different work from the libraries that load the whole workbook.
* MiniExcel has no formula engine. Its write benchmark stores a pre-calculated total instead of a `SUM()` formula.
* MiniExcel cannot edit an existing workbook, so it is excluded from Edit and Insert.
* Sylvan's writer has no formula support, so, like MiniExcel, its write benchmark stores a pre-calculated total. The writer only accepts a `DbDataReader`, so the rows go through `Sylvan.Data`'s `AsDataReader()` adapter. Sylvan cannot style or edit a workbook, so it is excluded from Report, Edit and Insert.
* NanoXLSX is always given a `ReaderOptions` when it loads a file. Without one, version 3.2.2 crashes on the empty number format that ClosedXML writes ([issue 90](https://github.com/rabanti-github/NanoXLSX/issues/90)).
* NanoXLSX saves without a theme part (`WorkbookTheme = null`). Version 3.2.2 writes schema-invalid colours in its default theme, and ClosedXML cannot open the result ([issue 91](https://github.com/rabanti-github/NanoXLSX/issues/91)). Its default font also adds one schema error, which the benchmarks leave alone.
* NanoXLSX's properties round trip loads the whole workbook and writes a new package, so content its model does not hold is lost.
* Shared input workbooks are generated once with ClosedXML outside the measured code.
* Telerik has no document `Category` property, so its metadata test only changes `Title`.
* ClosedXML, XLibur, NPOI, IronXL, OfficeIMO and the OpenXML SDK keep the existing OPC core-properties location when changing metadata.
* EPPlus writes a new `docProps/core.xml` while leaving the original core-properties relationship in the package. This can produce two core-properties relationships. Excel reads the workbook, but strict readers may choose the wrong one.
* The main read sheet contains 750,000 cells. This is large enough to expose memory behaviour while still being practical to benchmark.
* Edit and Insert produce matching output across libraries, except that OpenXML SDK performs formula calculation in benchmark code because the SDK has no calculation engine. `OpenRecalculateAndSave` is the same: the OpenXML SDK adds up the five cells it wrote.
* `OpenRecalculateAndSave` times the save, unlike Edit and Calc, so serialization is part of its result. ClosedXML evaluates its formulas inside that save as well as in `RecalculateAllFormulas()`, and the setup check fails if its totals are not stored.
* ClosedXML uses `evaluateFormulae: true` only while saving the Insert artifact so cached totals are present in the file. This happens outside the measured benchmark.
* Report JSON is parsed once outside the benchmark.
* Report timings must be read together with the capability matrix. ClosedXML does not create a chart and OpenXML SDK does not perform real auto-fit.
* Auto-fit widths differ because each library uses a different text-measurement engine and padding rules.
* IronXL snapshot numbers may have been measured on another machine and are marked **⧗**.
* IronXL builds the conditional-format rule but fails to save the requested fill colour.
* Telerik's report benchmark has high variance because it allocates around 430 MB per operation and triggers Gen2 collections. Its result should be read as roughly **160 ms ±25 ms**, not as an exact value.
* Telerik is only measured when the run is licensed; otherwise its snapshot is replayed.
* XLBench uses the latest stable release of each library.

## Best-effort implementations

Each benchmark tries to use the library in the way its documentation recommends:

* streaming where available,
* bulk operations where available,
* normal iteration APIs instead of slow per-cell access,
* the cheapest public API that produces the required result.

Workarounds are documented instead of hidden.

These implementations are not guaranteed to be perfect. Library maintainers and experienced users may know faster or cleaner ways to perform the same operation.

If a benchmark can produce the same result with less time or memory, please open a PR.

A useful change should:

* **Produce the same result.** Do not remove features just to improve the timing.
* **Use public APIs only.** No reflection, internals or vendored source.
* **State the required version.** If the API only exists in a newer release, mention it.
* **Include regenerated results.** Run `./scripts/run-benchmarks.ps1` and commit `docs/`.

IronXL can continue using its existing snapshot if you do not have a licence key.

Documentation corrections are also welcome. If a capability or API note is wrong, an issue is enough.

## Prerequisites

* [.NET 10 SDK](https://dotnet.microsoft.com/download), pinned with `global.json`
* Linux only: `libfontconfig1` for XLibur's SkiaSharp font engine

## Running

```pwsh
# Full suite
./scripts/run-benchmarks.ps1

# Run part of the suite
./scripts/run-benchmarks.ps1 -Filter '*Write*'

# Re-run only some libraries (after a bump) and carry the rest over from snapshots/.
# Include one unchanged library as a control. Names: ClosedXML, EPPlus, OpenXML, NPOI,
# MiniExcel, Sylvan, XLibur, OfficeIMO, NanoXLSX, Telerik, IronXL.
./scripts/run-benchmarks.ps1 -FullFidelity -Library XLibur,MiniExcel,OpenXML
./scripts/run-benchmarks.ps1 -Filter '*Read*' -Job short

# BenchmarkDotNet's normal higher-accuracy settings
./scripts/run-benchmarks.ps1 -FullFidelity
```

Or run BenchmarkDotNet directly:

```pwsh
dotnet run -c Release --project src/XLBench -- --filter '*'
dotnet run -c Release --project src/XLBench -- --filter '*ClosedXml*' --job short
```

### Warmup and iteration counts

Some XLBench operations take up to 20 seconds each.

BenchmarkDotNet's default minimums make a complete run much slower than needed for broad library comparisons.

XLBench therefore uses smaller defaults:

| Stage    | BenchmarkDotNet default | XLBench default |
| -------- | ----------------------- | --------------- |
| Warmup   | 6–50                    | 1–3             |
| Workload | 15–100                  | 5–10            |

The stages are still adaptive. Stable benchmarks stop early, while noisy benchmarks run for longer.

For the Edit scenario, these settings reduced total run time from about **2m34s to 1m05s** while keeping means within about 5% and preserving the same overall performance differences.

These faster settings are useful for comparing libraries.

They are **not** ideal for measuring small performance changes between two versions of the same library. Use:

```pwsh
./scripts/run-benchmarks.ps1 -FullFidelity
```

for published results after dependency changes.

Individual limits can also be changed with options such as:

* `-MinIterationCount`
* `-MaxIterationCount`
* `-MaxWarmupCount`

A `-Job` preset overrides these values.

BenchmarkDotNet requires each maximum to be greater than its matching minimum. For example, setting `--maxIterationCount 10` without also lowering the default minimum of 15 will fail validation.

The script publishes the cleaned results to:

`docs/results.md`

Raw BenchmarkDotNet output under `BenchmarkDotNet.Artifacts/` is git-ignored.

Commit and push `docs/` to update GitHub Pages.

### Slow benchmarks and the time limit

Two rules keep a full-fidelity run short.

**Slow benchmarks run fewer iterations.** A benchmark is slow when its entry in `snapshots/` has a mean of 1000 ms or more, or is a DNF. It runs as `SlowJob`, with 1 to 3 warmups and 5 to 8 iterations. A benchmark with no snapshot entry runs as a normal benchmark. The published tables and snapshots do not change their columns or their job name.

Expect a wider `Error` on a `SlowJob` row. It has at most 8 iterations, and the 99.9% interval grows as the iteration count falls. To check such a row, run it again with `-SlowThresholdMs 0`.

**Every benchmark has a time limit.** The default is 5 minutes of wall-clock time for one benchmark, setup and warmup included. The run stops a benchmark that is still running at the limit, then starts the next one.

| Setting | Environment variable | Script parameter | Default | 0 means |
| --- | --- | --- | --- | --- |
| Slow threshold, ms | `XLBENCH_SLOW_THRESHOLD_MS` | `-SlowThresholdMs` | 1000 | no `SlowJob` |
| Time limit, minutes | `XLBENCH_TIME_LIMIT_MINUTES` | `-TimeLimitMinutes` | 5 | no limit |

The time limit accepts decimals, such as `0.5`.

`SlowJob` applies only when the command line names no job. With `--job` or an iteration count flag, every benchmark uses your settings. `run-benchmarks.ps1` passes count flags unless you give `-FullFidelity`, so `SlowJob` needs `-FullFidelity`. The time limit always applies.

A stopped benchmark is published as **DNF** (did not finish):

* The results page names each DNF and its limit near the top.
* The results table shows `DNF` in the `Mean` column and sorts the row last.
* The interactive charts show `DNF`.
* The snapshot entry has `"dnf": true`, the limit, and no numbers. It replaces the old numbers, so a later partial run shows `DNF ⧗`.

A DNF does not fail the run. To measure that benchmark again, run it with a higher limit.

## Publishing

GitHub Pages is served from:

**`main` → `/docs`**

Configure it under:

Settings → Pages → Deploy from a branch → `main` / `/docs`

CI machines can be noisy, so the benchmark numbers published on the site come from local runs that are committed to the repository.

CI only checks that the project builds and the benchmarks can run.

## Adding a library

1. Add its NuGet `PackageReference` to `src/XLBench/XLBench.csproj`.
2. Add benchmark classes under `Read`, `Write` and any other scenarios the library supports.
3. Keep the benchmark method names the same so results line up:

   * `OpenAmendPropertiesAndSave`
   * `OpenAndReadAll`
   * `OpenRecalculateAndSave`
   * `CreateAndSave`
   * `CreateStockReport`
   * `EditAndRecalculate`
   * `InsertColumnsAndRecalculate`
4. Add the library to `LibraryNameColumn` in `LibraryComparisonConfig.cs`.
5. Register any generated report/edit/insert artifacts.
6. Add the library to the relevant capability matrices.
7. If credentials are required, gate the benchmark and optionally add snapshot support like IronXL.

## Dependency updates

Check NuGet for newer versions:

```pwsh
# Show available updates
./scripts/update-libraries.ps1

# Apply updates
./scripts/update-libraries.ps1 -Apply

# Only benchmark libraries
./scripts/update-libraries.ps1 -Apply -LibrariesOnly

# One package
./scripts/update-libraries.ps1 -Package XLibur.Bundle -Apply
```

The script separates benchmark libraries from tooling dependencies so it is clear which updates may affect results.

Stable versions are used by default. Pre-release versions are only considered when:

* the package is already pinned to a pre-release version, or
* `-IncludePrerelease` is supplied.

[Dependabot](.github/dependabot.yml) also checks NuGet packages and GitHub Actions each week.

Minor and patch updates are grouped together. Major updates get separate PRs.

`build.yml` confirms that Dependabot updates build and pass a smoke run.

> Merging a dependency update does **not** refresh the published benchmark results.
>
> After updating a benchmarked library, run `scripts/run-benchmarks.ps1` again and commit the regenerated `docs/`.

## Project layout

```text
src/XLBench/
  Program.cs                     # command handling and results publishing
  Config/LibraryComparisonConfig # joined results, memory diagnostics, GitHub export
  Data/TestData.cs               # shared deterministic data
  Data/StockData.cs              # report data
  Data/EditData.cs               # edit data and source workbook
  Data/InsertData.cs             # insert scenario
  Data/SavedSheet.cs             # reads saved cells directly from OOXML
  Data/LibrarySnapshot.cs        # saved results per library, carried into runs that skip it
  Data/SnapshotStaleness.cs      # why a snapshot is not comparable with the current run

  Data/PregeneratedInputs.cs     # scenario workbooks handed to XLBench.IronXL via inputs/
  Data/SnapshotRecorder.cs       # writes snapshots (also used by XLBench.IronXL)

  Libraries/EpPlusLicense.cs
  Libraries/TelerikLicense.cs
  Libraries/TelerikWorkbooks.cs

  Benchmarks/Read/*
  Benchmarks/Write/*
  Benchmarks/Report/*
  Benchmarks/Edit/*
  Benchmarks/Insert/*
  Benchmarks/Mixed/*             # ClosedXML, XLibur, OfficeIMO, NPOI, EPPlus; OpenXML SDK; Data/MixedData.cs, Data/MixedCheck.cs

src/XLBench.IronXL/              # IronXL benchmarks, in a separate project (see above)
  Program.cs                     # runs the benchmarks and writes snapshots/ironxl.json
  Libraries/IronXlLicense.cs
  Benchmarks/*/IronXl*           # one class per scenario

tools/charts-app/                 # the interactive charts page (Preact + TypeScript), built to docs/charts.html
docs/                            # GitHub Pages content
snapshots/                       # last measurement of each library, replayed by partial runs
scripts/run-benchmarks.ps1       # run benchmarks and publish results
scripts/update-libraries.ps1     # check and update NuGet packages
```
