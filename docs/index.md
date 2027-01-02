---
title: XLBench
logo: /xlbench-logo.png
---

# .NET Excel Library Performance Benchmarks

<p>
Independent performance and memory benchmarks comparing
ClosedXML, EPPlus, OpenXML SDK, NPOI, MiniExcel, Sylvan, XLibur, XLibur OpenXML, OfficeIMO, NanoXLSX, IronXL and Telerik.
</p>

Independent read/write **performance and memory** benchmarks comparing popular .NET Excel
libraries, run on **.NET 10** with
[BenchmarkDotNet](https://benchmarkdotnet.org/).

## 📈 [Interactive charts →](charts.html)
## 📊 [Latest results (tables) →](results.md)

## Libraries under test

| Library | Package | Version |
| --- | --- | --- |
| [ClosedXML](https://github.com/ClosedXML/ClosedXML) | [`ClosedXML`](https://www.nuget.org/packages/ClosedXML) | 0.105.1 |
| [EPPlus](https://github.com/EPPlusSoftware/EPPlus) | [`EPPlus`](https://www.nuget.org/packages/EPPlus) | 8.7.4 |
| [OpenXML SDK](https://github.com/dotnet/Open-XML-SDK) | [`DocumentFormat.OpenXml`](https://www.nuget.org/packages/DocumentFormat.OpenXml) | 3.5.1 |
| [NPOI](https://github.com/nissl-lab/npoi) | [`NPOI`](https://www.nuget.org/packages/NPOI) | 2.8.2 |
| [MiniExcel](https://github.com/mini-software/MiniExcel) | [`MiniExcel`](https://www.nuget.org/packages/MiniExcel) | 2.0.1 |
| [Sylvan](https://github.com/MarkPflug/Sylvan.Data.Excel) | [`Sylvan.Data.Excel`](https://www.nuget.org/packages/Sylvan.Data.Excel) | 0.5.8 |
| [XLibur](https://github.com/XLibur/XLibur) | [`XLibur.Bundle`](https://www.nuget.org/packages/XLibur.Bundle) | 0.961.1-rc.39 |
| [XLibur OpenXML](https://github.com/XLibur/Open-XML-SDK) | [`XLibur.DocumentFormat.OpenXml`](https://www.nuget.org/packages/XLibur.DocumentFormat.OpenXml) | 3.5.102 |
| [OfficeIMO](https://github.com/EvotecIT/OfficeIMO) | [`OfficeIMO.Excel`](https://www.nuget.org/packages/OfficeIMO.Excel) | 4.0.1 |
| [NanoXLSX](https://github.com/rabanti-github/NanoXLSX) | [`NanoXLSX`](https://www.nuget.org/packages/NanoXLSX) | 3.2.2 |
| [IronXL](https://ironsoftware.com/csharp/excel/) | [`IronXL.Excel`](https://www.nuget.org/packages/IronXL.Excel) | 2026.12.1 |
| [Telerik](https://www.telerik.com/document-processing-libraries) | [`Telerik.Documents.Spreadsheet`](https://www.nuget.org/packages/Telerik.Documents.Spreadsheet) | 2026.4.1214 |

Library links point at each project's source repository, except IronXL and Telerik, which are
closed source — those go to their product pages.

XLibur OpenXML is XLibur's fork of the OpenXML SDK. It runs the OpenXML SDK's benchmarks unchanged, so the two differ only in the package underneath.

EPPlus, NPOI, IronXL and Telerik are commercial. EPPlus is free only for non-commercial use. NPOI's
source is Apache-2.0, but its NuGet binaries carry a maintenance fee for revenue-generating users. IronXL needs a
licence key to run at all and is otherwise replayed from a committed snapshot (marked ⧗); Telerik runs
unlicensed but watermarks every workbook it writes, so it is excluded from keyless runs rather than
measured. See the [README](https://github.com/jafin/XLBench#libraries-under-test).

## Scenarios

- **Read** — `OpenAndReadAll` (open + read every cell) over a 50,000 × 15 sheet; every library
  reads the exact same `.xlsx` bytes. Alongside it, `OpenAmendPropertiesAndSave` is a metadata
  round trip on a smaller purpose-built 1,000 × 8 numeric sheet: open, set the document `Title`
  and `Category`, save back out. It uses the smaller workbook on purpose — at 750,000 cells the
  serialization would bury the part being measured. `OpenRecalculateAndSave` opens the same
  50,000-row workbook, replaces columns D to H of every row, recalculates the column O sums and
  saves; the saved file is checked for the new inputs and totals. MiniExcel and Sylvan cannot
  edit, so they sit it out.
- **Read (multi-sheet)** — `OpenAndReadAllSheets` opens a 20-sheet workbook (501 × 12 per sheet)
  whose cost is in the shared parts — about 39,000 unique shared strings, 8,600 of them rich text,
  and about 2,400 cell formats — and reads every populated cell of every sheet.
- **Write** — `CreateAndSave` builds a 50,000-row sheet (string / number / date columns
  plus a `SUM` total) and serializes it to a stream.
- **Report** — `CreateStockReport` imports 20 tickers × 260 weekly closing prices from JSON
  (five years, 5,200 records), lays them out as a 261 × 22 sheet, conditionally formats every
  price green or red against the prior week's close, auto-fits the week-ending column, and
  plots all 20 symbols as a line chart. Feature-bound, not volume-bound.
- **Edit** — `EditAndRecalculate` opens a prepared 500 × 20 workbook (each row totalled by a
  `SUM(A:T)` in column U, every second row bold), deletes every third data row, sets column A to
  `20` on every survivor, and recalculates the row totals. Deleting a row means shifting
  everything below it *and* rewriting their `SUM` ranges, so this is where the cost of
  maintaining a cell model shows up. Every library produces the same 335-row result.
- **Insert** — `InsertColumnsAndRecalculate` opens that same prepared workbook, deletes nothing,
  inserts 2 columns before column B, writes `10` into both on all 500 data rows, and recalculates.
  The new columns land *inside* the totalled range, so every `SUM(A:T)` has to come back as
  `SUM(A:V)` and take them in. Where the edit scenario re-points every formula 166 times, this is
  one structural edit with a single workbook-wide reference fixup — read the two together.
- **Calc** — `ChangePricesAndRecalculate` opens a generated sales workbook (200 products, 1,000
  orders with `VLOOKUP`, `INDEX`/`MATCH` and `IFERROR`, and a `SUMIFS`/`COUNTIFS` summary), raises
  every price, recalculates and reads the grand total. Only libraries with their own calculation
  engine take part.
- **Template** — `FillTemplateAndSave` opens an Excel-authored sales-report template (named
  cells, an Excel Table, validation, conditional formatting, a structured-reference summary block
  and a chart), writes 2,000 rows into the table, grows it, and saves. The data is checked
  pass/fail; what of the template survives is reported per library.

## Report scenario — capability matrix

Not every library can express this scenario; a library that skips a feature is doing strictly
less work, so read its timing against this table.

| Library | Import + grid | Conditional formatting | Auto-fit column | Chart |
| --- | :-: | :-: | :-: | :-: |
| ClosedXML | ✅ | ✅ | ✅ | ❌ no public API |
| EPPlus | ✅ | ✅ | ✅ | ✅ |
| OpenXML SDK | ✅ | ⚠️ hand-authored | ⚠️ estimated width | ⚠️ hand-authored |
| NPOI | ✅ | ✅ | ✅ | ⚠️ titled, invalid XML |
| MiniExcel | ✅ | ❌ | ❌ | ❌ (not benchmarked) |
| Sylvan | ❌ | ❌ | ❌ | ❌ (not benchmarked) |
| XLibur | ✅ | ✅ | ✅ | ✅ |
| OfficeIMO | ✅ | ✅ | ✅ | ✅ |
| NanoXLSX | ✅ | ❌ | ❌ | ❌ (not benchmarked) |
| IronXL | ✅ | ⚠️ font colour only | ✅ | ✅ |
| Telerik | ✅ | ✅ | ✅ | ✅ |

## Edit scenario — capability matrix

| Library | Open + edit in place | Delete row (shift + reference fixup) | Calculation engine |
| --- | :-: | :-: | :-: |
| ClosedXML | ✅ | ✅ `IXLRow.Delete()` | ✅ |
| EPPlus | ✅ | ✅ `DeleteRow()` | ✅ |
| OpenXML SDK | ⚠️ hand-authored | ⚠️ hand-authored | ❌ sums computed by the benchmark |
| NPOI | ✅ | ⚠️ `RemoveRow` + `ShiftRows` | ✅ |
| MiniExcel | ❌ | ❌ | ❌ (not benchmarked) |
| Sylvan | ❌ | ❌ | ❌ (not benchmarked) |
| XLibur | ✅ | ✅ `IXLRow.Delete()` | ✅ |
| OfficeIMO | ✅ | ✅ `DeleteRows()`, once per row | ✅ lightweight engine |
| NanoXLSX | ✅ | ❌ | ❌ (not benchmarked) |
| IronXL | ✅ | ✅ `RemoveRow()` | ✅ |
| Telerik | ✅ | ✅ `RowSelection.Remove()` | ✅ |

## Insert scenario — capability matrix

| Library | Open + edit in place | Insert columns (shift + reference fixup) | Calculation engine |
| --- | :-: | :-: | :-: |
| ClosedXML | ✅ | ✅ `IXLColumn.InsertColumnsBefore()` | ✅ |
| EPPlus | ✅ | ✅ `InsertColumn(from, count)` | ✅ |
| OpenXML SDK | ⚠️ hand-authored | ⚠️ hand-authored | ❌ sums computed by the benchmark |
| NPOI | ✅ | ✅ `XSSFSheet.ShiftColumns()` | ✅ |
| MiniExcel | ❌ | ❌ | ❌ (not benchmarked) |
| Sylvan | ❌ | ❌ | ❌ (not benchmarked) |
| XLibur | ✅ | ✅ `IXLColumn.InsertColumnsBefore()` | ✅ |
| OfficeIMO | ✅ | ✅ `InsertColumns(first, count)` | ✅ lightweight engine |
| NanoXLSX | ✅ | ⚠️ no reference fixup | ❌ (not benchmarked) |
| IronXL | ✅ | ✅ `InsertColumns(index, count)` | ✅ |
| Telerik | ✅ | ✅ `ColumnSelection.Insert()` | ✅ |

All 500 row totals in every saved artifact are checked against the source CSV on each
`dotnet run -- insert`, read out of the package XML rather than through a library.

## Calc scenario — capability matrix

| Library | Lookups + `IFERROR` | `SUMIFS` / `COUNTIFS` | Correct result |
| --- | :-: | :-: | :-: |
| ClosedXML | ✅ | ✅ | ✅ |
| EPPlus | ✅ | ✅ | ✅ |
| OpenXML SDK | ❌ | ❌ | ❌ (not benchmarked — no engine) |
| NPOI | ✅ | ✅ | ✅ |
| MiniExcel | ❌ | ❌ | ❌ (not benchmarked — no engine) |
| Sylvan | ❌ | ❌ | ❌ (not benchmarked — no engine) |
| XLibur | ✅ | ✅ | ✅ |
| OfficeIMO | ✅ | ✅ | ✅ |
| NanoXLSX | ❌ | ❌ | ❌ (not benchmarked — no engine) |
| IronXL | ? | ? | not yet verified |
| Telerik | ❌ no `IFERROR` | ❌ | ❌ (not benchmarked) |

## Template scenario — fidelity

The data is the same in every saved file; what differs is how much of the template survives.

| Library | Fill + grow table | Template features kept |
| --- | :---: | --- |
| ClosedXML | ✅ | ✅ all |
| EPPlus | ✅ | ✅ all (validation/CF ranges grow) |
| OpenXML SDK | ⚠️ hand-authored | ✅ all |
| NPOI | ✅ | ⚠️ chart rewritten with schema errors |
| MiniExcel | ❌ | ❌ (not benchmarked — `{{tag}}` templates only) |
| Sylvan | ❌ | ❌ (not benchmarked) |
| XLibur | ✅ | ✅ all |
| OfficeIMO | ✅ | ✅ all |
| NanoXLSX | ❌ | ❌ (not benchmarked — drops unsupported content on load) |
| IronXL | ⚠️ no table resize | not yet run |
| Telerik | ❌ table dropped | ❌ structured refs become text |

## Caveats

- **Timings are hardware-specific.** The allocation and GC columns are the most portable
  signal when comparing across machines.
- MiniExcel and Sylvan cannot edit an existing workbook, so they are not in the properties round
  trip. The OpenXML SDK is: it edits the package's core properties directly and never parses the
  worksheets, which is less work than loading the whole workbook as the others do.
- Telerik's `Workbook.DocumentInfo` has no `Category`, so its properties round trip writes the
  Title only — one property fewer than the other seven.
- The other seven libraries in the properties round trip persist both properties, but not to the
  same place. Six write the OPC core-properties part the package already pointed at (`.psmdcp`);
  EPPlus writes the conventional `docProps/core.xml` and leaves the inherited relationship
  behind, so its output declares two core-properties relationships where OPC allows one. Excel
  reads it; a strict relationship-following reader gets the part without the title. See the
  [README](https://github.com/jafin/XLBench#fairness-notes).
- MiniExcel has no formula engine; its write total is a pre-computed value rather than a
  `SUM()` formula. It supports neither conditional formatting nor charts, so it sits out the
  report scenario entirely, and it has no cell model to open and mutate, so it sits out the
  edit and insert scenarios too. Sylvan is the same shape: a `DbDataReader`/`DbDataWriter` pair
  with no formulas, styling or editing, so it only runs read-all and write, and its write total
  is pre-computed too. All other differences are noted inline in the source.
- NanoXLSX has no calculation engine, charts or conditional formatting, and does not update formula
  references, so it runs only the read, properties, write and mixed benchmarks.
- Sylvan reads a formula cell as the result saved in the file. It has no calculation engine, so
  a formula with no saved result reads as `Null`, and the formula text itself is not available.
  See the [README](https://github.com/jafin/XLBench#sylvan-1).
- Sylvan cannot write formulas. Its writer only writes values: numbers, dates, booleans and
  text. A string such as `=A2+B2` is saved as literal text, not as a formula. The write
  benchmark therefore stores a pre-computed total instead of `SUM()`, as MiniExcel does.
- Telerik's report row has a wide error bar by nature, not by undersampling: the scenario
  allocates ~430 MB per operation and two gen2 collections come with it, so iteration times
  scatter by ~16% however long the run. It is still roughly 5x the next slowest library there,
  so the ranking holds — read it as "around 160 ms, ±25".
- The OpenXML SDK has no calculation engine, so in the edit and insert scenarios its
  "recalculation" is a sum the benchmark computes and writes into the cached value itself. It is
  also the only library there doing a single ordered pass with no model to maintain — read its
  timing with both facts in mind.
- ClosedXML is the only library that does not persist what it recalculated: a plain `SaveAs`
  writes each formula cell with no cached value, leaving the totals to Excel on open. That
  affects the saved artifacts, not the timings — the insert scenario's artifact save opts into
  `evaluateFormulae: true` so its file carries the numbers like the others do.
- **IronXL is licence-gated.** It is commercial and cannot run without a key, so a run that
  lacks one replays its rows and chart points from a previously captured run instead — marked
  ⧗, and named with the version and capture date it came from. The current results carry no
  such marks: every number on the page, IronXL included, was measured in one run on one
  machine. See the
  [README](https://github.com/jafin/XLBench#ironxl--licence-gated-and-snapshotted) for detail.

Results are produced by running the suite locally and committing the generated markdown —
see the [repository README](https://github.com/jafin/XLBench) for how to reproduce.
