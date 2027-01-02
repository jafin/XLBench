# Changelog

Significant performance swings between published full-fidelity runs. A swing is a change of
10% or more in mean time (beyond the two runs' combined Error) or in allocation. A swing counts
as caused by a version bump only when it is larger than the drift seen in libraries whose version
did not change in the same run.

## 2027-01-02 — Add NanoXLSX 3.2.2, bump OfficeIMO to 4.1.0

Measured with `run-benchmarks.ps1 -FullFidelity -Library NanoXLSX,OfficeIMO,OpenXML -SlowThresholdMs 0
-TimeLimitMinutes 15`. OpenXML SDK did not change version; it is the drift control.

**Versions:** NanoXLSX 3.2.2 (new), OfficeIMO.Excel 4.0.1 → 4.1.0. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
XLibur 0.961.1-rc.39, XLibur OpenXML 3.5.102 and Telerik 2026.4.1214, carried over from snapshots with
the same versions. IronXL is replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** unchanged (same host, OS build, .NET SDK and runtime).

**Host drift.** The control ran 6–134% slower than at the last publish, with no change in allocation
above 0.1%. The host was in a much slower state for this run. NanoXLSX, OfficeIMO and the OpenXML SDK
therefore look slower next to the carried-over rows than they are, and their time rankings against
those libraries are not reliable. A full-suite run is the fix.

**New library.** NanoXLSX runs the read, properties, multi-sheet, write and Mixed benchmarks. It has no
earlier result to compare against.

### Significant swings

No OfficeIMO time swing (−15% to +75%) is attributable to the bump, because the control moved by more.
Allocation does not depend on host speed. OfficeIMO allocates less in every write benchmark:

| Benchmark | Library | Version | Allocated |
| --- | --- | --- | --- |
| CreateAndSave | OfficeIMO | 4.0.1 → 4.1.0 | 9.29 → 4.58 MB (−51%) |
| WriteInsertRowAndSave | OfficeIMO | 4.0.1 → 4.1.0 | 11.54 → 6.84 MB (−41%) |
| WriteStyledAndSave | OfficeIMO | 4.0.1 → 4.1.0 | 11.65 → 7.07 MB (−39%) |
| WriteFormulaInlineAndSave | OfficeIMO | 4.0.1 → 4.1.0 | 14.53 → 10.34 MB (−29%) |
| WriteReadBackAndSave | OfficeIMO | 4.0.1 → 4.1.0 | 18.04 → 13.34 MB (−26%) |
| WriteFormulaColumnAndSave | OfficeIMO | 4.0.1 → 4.1.0 | 18.35 → 14.15 MB (−23%) |

Three rows have an Error above 5% of their Mean: OpenXML SDK `CreateStockReport` (6.6%) and
`OpenRecalculateAndSave` (5.4%), and OfficeIMO `FillTemplateAndSave` (6.4%).

## 2026-12-27 — Bump XLibur to 0.961.1-rc.39

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library XLibur,"XLibur OpenXML",OpenXML`.
OpenXML SDK did not change version; it is the drift control. XLibur OpenXML did not change version
either. It was re-measured for the three Mixed tests it gained in this release.

**Versions:** XLibur.Bundle 0.961.1-rc.35 → 0.961.1-rc.39 (pre-release). The XLibur OpenXML fork stays
at 3.5.102. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
OfficeIMO 4.0.1 and Telerik 2026.4.1214, carried over from snapshots with the same versions. IronXL is
replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET SDK 10.0.405).

**Host drift.** The control ran 11–19% faster than at the last publish in seven scenarios, with
identical allocations and no change to the OS, SDK or runtime. The host was in a faster state for
this run. The rows carried over from snapshots were measured in the slower state, so this run's
libraries (XLibur, XLibur OpenXML, OpenXML SDK) look up to about 19% faster next to them than a run
of the whole suite would show. A full-suite run is the fix. These results were published from the
partial run by choice.

**New tests.** The OpenXML SDK and XLibur OpenXML now run `WriteFormulaColumnAndSave`,
`WriteReadBackAndSave` and `WriteInsertRowAndSave` on the SDK's DOM. They have no earlier result to
compare against.

### Significant swings

Only swings larger than the control's drift (18.9%) in time, or 10% or more in allocation, are listed.

| Benchmark | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| CreateAndSave | XLibur | 0.961.1-rc.35 → rc.39 | 30.03 → 18.38 ms (−39%) | 13.01 → 3.41 MB (−74%) |
| WriteStyledAndSave | XLibur | 0.961.1-rc.35 → rc.39 | 33.20 → 21.87 ms (−34%) | 13.02 → 3.49 MB (−73%) |
| WriteFormulaInlineAndSave | XLibur | 0.961.1-rc.35 → rc.39 | 38.57 → 25.84 ms (−33%) | 15.22 → 5.92 MB (−61%) |
| ChangePricesAndRecalculate | XLibur | 0.961.1-rc.35 → rc.39 | 23.27 → 16.68 ms (−28%) | 4.70 → 4.70 MB (0%) |
| EditAndRecalculate | XLibur | 0.961.1-rc.35 → rc.39 | 5.70 → 4.20 ms (−26%) | 1.92 → 1.79 MB (−7%) |
| InsertColumnsAndRecalculate | XLibur | 0.961.1-rc.35 → rc.39 | 5.35 → 3.98 ms (−26%) | 1.99 → 1.40 MB (−30%) |
| WriteFormulaColumnAndSave | XLibur | 0.961.1-rc.35 → rc.39 | 30.25 → 23.65 ms (−22%) | 19.32 → 19.32 MB (0%) |

The largest drift in the control was −18.9% (OpenXML SDK `CreateAndSave`, 184.77 → 149.85 ms). The
time swings above include up to that much drift, so the part caused by the bump is smaller. The
allocation drops do not depend on host speed. XLibur swings within the drift, so not attributed to the
bump: OpenAndReadAll −15%, OpenRecalculateAndSave −11%, FillTemplateAndSave −14%,
WriteReadBackAndSave −15% and WriteInsertRowAndSave −19%.

## 2026-12-27 — Bump XLibur to 0.961.1-rc.35

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library XLibur,OpenXML`. OpenXML SDK did not
change version; it is the drift control.

**Versions:** XLibur.Bundle 0.961.1-rc.31 → 0.961.1-rc.35 (pre-release). The XLibur OpenXML fork stays
at 3.5.102. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
OfficeIMO 4.0.1, Telerik 2026.4.1214 and XLibur OpenXML 3.5.102, carried over from snapshots with the
same versions. IronXL is replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET SDK 10.0.405).

### Significant swings

| Benchmark | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| WriteFormulaColumnAndSave | XLibur | 0.961.1-rc.31 → rc.35 | 57.54 → 30.25 ms (−47%) | 19.32 → 19.32 MB (0%) |
| WriteStyledAndSave | XLibur | 0.961.1-rc.31 → rc.35 | 61.14 → 33.20 ms (−46%) | 13.02 → 13.02 MB (0%) |
| OpenRecalculateAndSave | XLibur | 0.961.1-rc.31 → rc.35 | 565.64 → 476.83 ms (−16%) | 127.19 → 124.55 MB (−2%) |
| ChangePricesAndRecalculate | XLibur | 0.961.1-rc.31 → rc.35 | 20.56 → 23.27 ms (+13%)¹ | 7.21 → 4.70 MB (−35%) |
| EditAndRecalculate | XLibur | 0.961.1-rc.31 → rc.35 | 4.97 → 5.70 ms (+15%)¹ | 1.94 → 1.92 MB (−1%) |

¹ Low confidence: the new row's Error is 10.3% (ChangePricesAndRecalculate) and 6.0%
(EditAndRecalculate) of its Mean. The ChangePricesAndRecalculate allocation drop is attributable;
the time rise may be noise.

The largest drift in the unchanged OpenXML SDK control was −9.8% (OpenAndReadAll), with +6.5% on
WriteStyledAndSave. No XLibur swing fell within that band and was flagged. The two write-path
speedups are about five times the drift and have Error under 3.5%.

## 2026-12-27 — Bump XLibur to 0.961.1-rc.31

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library XLibur,OpenXML,OfficeIMO`. OpenXML SDK and
OfficeIMO did not change version; they are the drift controls.

**Versions:** XLibur.Bundle 0.961.1-rc.12 → 0.961.1-rc.31 (pre-release). The XLibur OpenXML fork stays
at 3.5.102. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
Telerik 2026.4.1214 and XLibur OpenXML 3.5.102, carried over from snapshots with the same versions.
IronXL is replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET 10.0.16, SDK 10.0.405), but the
host ran slower than in the 2026-12-26 publish: see below.

### Significant swings

| Benchmark | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| OpenRecalculateAndSave | XLibur | 0.961.1-rc.12 → rc.31 | 572.97 → 565.64 ms (−1.3%) | 295.62 → 127.19 MB (−57%) |
| OpenAmendPropertiesAndSave | XLibur | 0.961.1-rc.12 → rc.31 | 0.31 → 0.15 ms (−52%) | 0.61 → 0.37 MB (−39%) |
| FillTemplateAndSave | XLibur | 0.961.1-rc.12 → rc.31 | 9.30 → 9.17 ms (−1.4%) | 4.59 → 3.31 MB (−28%) |
| ChangePricesAndRecalculate | XLibur | 0.961.1-rc.12 → rc.31 | 24.71 → 20.56 ms (−17%) | 9.40 → 7.21 MB (−23%) |
| WriteFormulaColumnAndSave | XLibur | 0.961.1-rc.12 → rc.31 | 60.07 → 57.54 ms (−4.2%) | 24.84 → 19.32 MB (−22%) |
| CreateStockReport | XLibur | 0.961.1-rc.12 → rc.31 | 4.44 → 3.25 ms (−27%) | 1.85 → 1.54 MB (−17%) |
| InsertColumnsAndRecalculate | XLibur | 0.961.1-rc.12 → rc.31 | 5.24 → 5.52 ms (+5.3%) | 2.32 → 2.01 MB (−13%) |
| EditAndRecalculate | XLibur | 0.961.1-rc.12 → rc.31 | 4.64 → 4.97 ms (+7.1%) | 2.20 → 1.94 MB (−12%) |
| WriteInsertRowAndSave | XLibur | 0.961.1-rc.12 → rc.31 | 30.34 → 22.18 ms (−27%) | 10.21 → 10.40 MB (+1.9%) |
| WriteReadBackAndSave | XLibur | 0.961.1-rc.12 → rc.31 | 33.82 → 27.98 ms (−17%) | 14.76 → 14.96 MB (+1.4%) |

The unchanged controls ran slower than in the 2026-12-26 publish: OpenXML SDK +11% to +28% and
OfficeIMO +15% to +58% in time, with identical allocation. A second run agreed with the first to
within about 5%, so this is a steady host state, not a disturbance. Against the 2026-12-25 publish the
same controls are mostly within ±10%, so the 2026-12-26 run was the fast outlier. Allocation does not
drift, so every allocation cut above is credited to rc.31. The time cuts in the table run against
drift of +13% to +31% in the same scenarios, so they are credited too.

XLibur's streaming-writer benchmarks lean slower than both controls, with no change in allocation:
CreateAndSave +45% (controls +28%, +30%), WriteFormulaInlineAndSave +50% (+12%, +35%) and
WriteStyledAndSave +41% (+11%, +35%). They are not in the table because the drift on this host is too
wide to confirm them; re-check them on the next run. OpenAndReadAll (+24%) and the remaining rows are
within the drift.

## 2026-12-26 — Bump XLibur to 0.961.1-rc.12

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library XLibur,OpenXML,OfficeIMO`. OpenXML SDK and
OfficeIMO did not change version; they are the drift controls. XLibur's swings are credited to the
combined change, rc.12 + [#101](https://github.com/jafin/xlbench/issues/101). #101 changed most XLibur
benchmarks to write value-only cells with `SetCellValue`, and it merged after the 2026-12-25 baseline,
so this run cannot separate the two.

**Versions:** XLibur.Bundle 0.961.0 → 0.961.1-rc.12 (pre-release). The XLibur OpenXML fork stays at
3.5.102. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
Telerik 2026.4.1214 and XLibur OpenXML 3.5.102, carried over from snapshots with the same versions.
IronXL is replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET 10.0.16, SDK 10.0.405), but the
host has drifted faster: see below.

### Significant swings

| Benchmark | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| WriteInsertRowAndSave | XLibur | 0.961.0 → 0.961.1-rc.12 + #101 | 64.57 → 30.34 ms (−53%) | 25.00 → 10.21 MB (−59%) |
| WriteReadBackAndSave | XLibur | 0.961.0 → 0.961.1-rc.12 + #101 | 50.73 → 33.82 ms (−33%) | 23.83 → 14.76 MB (−38%) |
| WriteFormulaColumnAndSave | XLibur | 0.961.0 → 0.961.1-rc.12 + #101 | 88.77 → 60.07 ms (−32%) | 36.58 → 24.84 MB (−32%) |
| FillTemplateAndSave | XLibur | 0.961.0 → 0.961.1-rc.12 + #101 | 15.16 → 9.30 ms (−39%) | 5.07 → 4.59 MB (−9.5%) |

The unchanged controls ran faster than in the 2026-12-25 publish: OfficeIMO −11% to −36% and OpenXML
SDK −12% to −33% in time, with identical allocation. The rows above beat the same-scenario OfficeIMO
drift (−21%, −19%, −24% and −23%), and the three write rows also cut allocation, which drift does
not move. XLibur's other time swings (−14% to −38%) are within the drift. Against OfficeIMO in the
same scenario, OpenRecalculateAndSave (−24% vs −11%), WriteStyledAndSave (−25% vs −13%) and
CreateStockReport (−29% vs −18%) lean better. EditAndRecalculate (−16% vs −24%) and
InsertColumnsAndRecalculate (−15% vs −21%) lean worse. All of these are inside the drift band.

No live row has an Error above 5% of its Mean. An earlier XLibur-only attempt the same day was
discarded: other test and benchmark processes were loading the host during it.

## 2026-12-25 — Bump OfficeIMO to 4.0.1 and XLibur to 0.961.0

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library OfficeIMO,XLibur,OpenXML`. OfficeIMO 4.0
drops the `Set` prefix from its fluent API, so the OfficeIMO benchmarks were ported: `SetValue`,
`SetFormula` and `SetLegend` became `Value`, `Formula` and `Legend`. Bold and number formats are set
through the `Bold` and `NumberFormat` properties, and range fills through `FillColor(...)`.
`ResizeTable` became `Table(name).Resize(...)`, and `ExcelConditionalFormattingInfo` became
`ExcelConditionalFormat`. Every scenario check (report, template, edit, insert, calc, sheets) passes
on 4.0.1.

**Versions:** OfficeIMO.Excel 3.6.2 → 4.0.1, XLibur.Bundle 0.960.0 → 0.961.0. The XLibur OpenXML fork
stays at 3.5.102. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
Telerik 2026.4.1214 and XLibur OpenXML 3.5.102, carried over from snapshots with the same versions.
IronXL is replayed from the 2026.8.1 snapshot (no licence key); the pinned version is 2026.12.1.
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET 10.0.16), but the host has
drifted: see below.

### Significant swings

| Benchmark | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| WriteReadBackAndSave | OfficeIMO | 3.6.2 → 4.0.1 | 3,153.46 → 36.56 ms (−99%) | 4,569.18 → 18.04 MB (−100%) |
| WriteStyledAndSave | OfficeIMO | 3.6.2 → 4.0.1 | 2,104.74 → 37.49 ms (−98%) | 6,274.04 → 11.65 MB (−100%) |
| WriteInsertRowAndSave | OfficeIMO | 3.6.2 → 4.0.1 | 920.58 → 22.96 ms (−98%) | 275.56 → 11.54 MB (−96%) |
| WriteFormulaColumnAndSave | OfficeIMO | 3.6.2 → 4.0.1 | 927.85 → 38.18 ms (−96%) | 287.00 → 18.35 MB (−94%) |
| OpenAmendPropertiesAndSave | OfficeIMO | 3.6.2 → 4.0.1 | 0.47 → 0.15 ms (−68%) | 0.47 → 0.31 MB (−34%) |
| EditAndRecalculate | OfficeIMO | 3.6.2 → 4.0.1 | 8.08 → 3.57 ms (−56%) | 3.63 → 1.71 MB (−53%) |
| OpenRecalculateAndSave | OfficeIMO | 3.6.2 → 4.0.1 | 1,138.91 → 538.24 ms (−53%) | 386.08 → 156.87 MB (−59%) |
| ChangePricesAndRecalculate | OfficeIMO | 3.6.2 → 4.0.1 | 45.44 → 24.50 ms (−46%) | 15.25 → 4.78 MB (−69%) |
| FillTemplateAndSave | OfficeIMO | 3.6.2 → 4.0.1 | 17.84 → 10.00 ms (−44%) | 6.49 → 3.58 MB (−45%) |
| OpenAndReadAllSheets | OfficeIMO | 3.6.2 → 4.0.1 | 68.94 → 38.92 ms (−44%) | 12.03 → 6.42 MB (−47%) |
| InsertColumnsAndRecalculate | OfficeIMO | 3.6.2 → 4.0.1 | 7.51 → 4.37 ms (−42%) | 3.48 → 1.64 MB (−53%) |
| CreateStockReport | OfficeIMO | 3.6.2 → 4.0.1 | 4.89 → 3.55 ms (−27%) | 2.92 → 1.62 MB (−45%) |
| OpenAndReadAll | OfficeIMO | 3.6.2 → 4.0.1 | 185.92 → 180.23 ms (−3%) | 50.58 → 39.13 MB (−23%) |

The unchanged OpenXML SDK control ran −23% to +5% in time against the 2026-12-21 publish (most rows
−10% to −23%, each Error 2–3%), with identical allocation. The OS build and .NET runtime did not
change, so the host itself was faster on this run. Carried-over rows were measured on the slower
host, so they read about 10–20% slow next to the live rows. The OfficeIMO baseline is its 2026-12-19
snapshot.

Within drift: every XLibur time change (−11% to −27%, led by WriteReadBackAndSave 69.23 → 50.73 ms),
and OfficeIMO CreateAndSave (−11%) and WriteFormulaInlineAndSave (−18%). XLibur allocation moved by
2% or less on every benchmark.

Low confidence (Error above 5% of Mean): OfficeIMO ChangePricesAndRecalculate (5.9%), XLibur
FillTemplateAndSave (5.8%), OpenXML SDK FillTemplateAndSave (5.5%), OfficeIMO FillTemplateAndSave
(5.0%).

## 2026-12-21 — Bump XLibur to 0.960.0

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library XLibur,OpenXML`. XLibur 0.960 changes
calculation and load performance only, so no benchmark code changed.

**Versions:** XLibur.Bundle 0.952.0 → 0.960.0. The XLibur OpenXML fork stays at 3.5.102. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
OfficeIMO 3.6.2, Telerik 2026.4.1214 and XLibur OpenXML 3.5.102, carried over from snapshots with the
same versions. IronXL is replayed from the 2026.8.1 snapshot (no licence key); the pinned version is
2026.12.1.
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET 10.0.16).

### Significant swings

| Benchmark | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| ChangePricesAndRecalculate | XLibur | 0.952.0 → 0.960.0 | 60.86 → 37.06 ms (−39%) | 10.46 → 9.33 MB (−11%) |
| InsertColumnsAndRecalculate | XLibur | 0.952.0 → 0.960.0 | 10.91 → 7.05 ms (−35%) | 2.41 → 2.33 MB (−3%) |
| EditAndRecalculate | XLibur | 0.952.0 → 0.960.0 | 8.75 → 5.99 ms (−32%) | 2.45 → 2.38 MB (−3%) |
| OpenRecalculateAndSave | XLibur | 0.952.0 → 0.960.0 | 1,034.49 → 918.63 ms (−11%) | 308.40 → 305.14 MB (−1%) |
| WriteReadBackAndSave | XLibur | 0.952.0 → 0.960.0 | 55.00 → 69.23 ms (+26%) | 23.83 → 23.83 MB (0%) |

The unchanged OpenXML SDK control moved −3% to +11% in time with identical allocation
(`InsertColumnsAndRecalculate` 38.98 → 43.19 ms). The three recalculation gains match 0.960's
calculation work and come with lower allocation. `OpenRecalculateAndSave` (−11%) is only just outside
the drift. `WriteReadBackAndSave` (+26%) is outside the drift, but its allocation is unchanged and the
release notes list no change on that path, so it needs a re-measure before it is treated as a
regression. XLibur's `CreateStockReport` (+10%) falls within drift.

## 2026-12-20 — Bump XLibur to 0.952.0 and stream its write and read tests

XLibur 0.952 made `XLStreamingWorkbook` faster than `XLWorkbook.SaveAs` (XLibur #1473) and added
`XLStreamingReader`, a forward-only reader that reads values without building the cell model
(XLibur #1467). Both change the method as well as the version:

* `CreateAndSave` now writes through `XLStreamingWorkbook`. Under 0.951 it stayed on `XLWorkbook`,
  which was faster then (48 ms against 63 ms).
* `OpenAndReadAll` and `OpenAndReadAllSheets` now read through `XLStreamingReader`, row by row. The
  checksums are unchanged (8,595,371; 120,240 cells and 2,027,821 characters), and column O still reads
  the stored `SUM(D:H)` results.

The three Mixed tests that go back to rows already written, and the tests that edit a workbook, still
use `XLWorkbook`.

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library XLibur,OpenXML`.
**Versions:** XLibur.Bundle 0.951.0 → 0.952.0. The XLibur OpenXML fork stays at 3.5.102, which 0.952
depends on. Held back: none.
**Not measured:** ClosedXML 0.105.1, EPPlus 8.7.4, NPOI 2.8.2, MiniExcel 2.0.1, Sylvan 0.5.8,
OfficeIMO 3.6.2, Telerik 2026.4.1214 and XLibur OpenXML 3.5.102, carried over from snapshots taken on
2026-12-19 and 2026-12-20 with the same versions. IronXL is replayed from the 2026.8.1 snapshot (no
licence key); the pinned version is 2026.12.1.
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET 10.0.16).

### Significant swings

| Benchmark | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| OpenAndReadAllSheets | XLibur | 0.951.0 → 0.952.0 | 448.82 → 47.67 ms (−89%) | 131.30 → 7.81 MB (−94%) |
| OpenAndReadAll | XLibur | 0.951.0 → 0.952.0 | 478.73 → 219.19 ms (−54%) | 93.77 → 30.36 MB (−68%) |
| WriteFormulaInlineAndSave | XLibur | 0.951.0 → 0.952.0 | 73.59 → 40.64 ms (−45%) | 15.38 → 15.22 MB (−1%) |
| CreateAndSave | XLibur | 0.951.0 → 0.952.0 | 46.11 → 31.33 ms (−32%) | 19.25 → 13.01 MB (−32%) |
| WriteStyledAndSave | XLibur | 0.951.0 → 0.952.0 | 83.65 → 64.38 ms (−23%) | 13.18 → 13.02 MB (−1%) |
| CreateStockReport | XLibur | 0.951.0 → 0.952.0 | 4.54 → 5.65 ms (+24%) | 1.86 → 1.86 MB (0%) |

The first two rows and `CreateAndSave` measure the switch to the streaming reader and writer. The two
Mixed rows already streamed, so their gain comes from 0.952's faster writer. The unchanged OpenXML SDK
control moved −4% to +21% in time with identical allocation (`WriteFormulaInlineAndSave` 191.43 →
230.67 ms). `WriteStyledAndSave` (−23%) and `CreateStockReport` (+24%) are only just outside that
range. `WriteStyledAndSave` uses the same writer as the −45% inline test. `CreateStockReport` has no
allocation change and no matching change in the 0.952 release notes, so treat it as likely drift.
XLibur's `InsertColumnsAndRecalculate` (+11%) and `FillTemplateAndSave` (+14%) fall within drift.

## 2026-12-20 — Stream NPOI and XLibur writes where the test allows it

A method change, not a version bump (#88). NPOI's `CreateAndSave`, `WriteFormulaInlineAndSave` and
`WriteStyledAndSave` now write through its streaming `SXSSFWorkbook`. XLibur's
`WriteFormulaInlineAndSave` and `WriteStyledAndSave` now write through its streaming
`XLStreamingWorkbook`. XLibur's `CreateAndSave` stays on `XLWorkbook`: measured in one run, the
streaming writer took 63 ms against 48 ms, at half the allocation. Mixed tests that go back to rows
already written keep the in-memory workbook.

Re-measured with `run-benchmarks.ps1 -FullFidelity -Library NPOI,XLibur,OpenXML`, then XLibur again
after its `CreateAndSave` was restored. The other libraries are carried over from their snapshots.
**Versions:** unchanged (NPOI 2.8.2, XLibur 0.951.0, OpenXML SDK 3.5.1).
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET 10.0.16).

### Significant swings

| Benchmark | Library | Time | Allocated |
| --- | --- | --- | --- |
| CreateAndSave | NPOI | 758.73 → 259.92 ms (−66%) | 246.26 → 93.04 MB (−62%) |
| WriteFormulaInlineAndSave | NPOI | 936.10 → 299.15 ms (−68%) | 404.43 → 132.24 MB (−67%) |
| WriteStyledAndSave | NPOI | 699.11 → 244.13 ms (−65%) | 248.58 → 89.45 MB (−64%) |
| WriteFormulaInlineAndSave | XLibur | 95.00 → 73.59 ms (−23%) | 36.61 → 15.38 MB (−58%) |
| WriteStyledAndSave | XLibur | 125.48 → 83.65 ms (−33%) | 40.18 → 13.18 MB (−67%) |

The unchanged OpenXML SDK control moved −16% to +23% in time with identical allocation, so only the
swings above, which come with matching allocation drops, are attributed to the change. Unchanged NPOI
and XLibur tests moved by at most ±12%, with identical allocation.

## 2026-12-19 — Bump XLibur, EPPlus, NPOI and Telerik

The first bump published from a partial run. Only the four bumped libraries were re-measured
(`run-benchmarks.ps1 -FullFidelity -Library EPPlus,NPOI,Telerik,XLibur`, 54 benchmarks in 55 min).
The others were carried over from their snapshots, taken earlier the same day on the same host.
No unchanged control library was run, so this run has no drift measurement of its own.

**Versions:** XLibur 0.910.0 → 0.951.0, EPPlus 8.7.3 → 8.7.4, NPOI 2.8.1 → 2.8.2,
Telerik.Documents.Spreadsheet and .FormatProviders.OpenXml 2026.4.1207 → 2026.4.1214. Held back: none.
**Not measured:** ClosedXML 0.105.1, OpenXML SDK 3.5.1, MiniExcel 2.0.1, Sylvan 0.5.8 and OfficeIMO
3.6.2, carried over from snapshots taken on 2026-12-19 with the same versions. IronXL is replayed from
the 2026.8.1 snapshot (no licence key); the pinned version is 2026.12.1.
**Environment:** unchanged (same host, Windows 10.0.26300.10253, .NET 10.0.16, SDK 10.0.405).

### Significant swings

None attributable to a bump. Ten rows on bumped libraries moved 10–25% in time, from NPOI
`CreateStockReport` −18% to NPOI `ChangePricesAndRecalculate` +25%, with no change in allocation.
Earlier the same day, re-measuring unchanged versions moved timings by up to ±27% on this host, and
EPPlus and NPOI `ChangePricesAndRecalculate` swung −26% and −22% then, against +22% and +25% now.
All ten are within that noise.

## 2026-12-11 — Bump XLibur, MiniExcel, Telerik and IronXL

This is the first publish since #76. It adds the five Mixed scenarios (`WriteFormulaColumnAndSave`,
`WriteFormulaInlineAndSave`, `WriteReadBackAndSave`, `WriteStyledAndSave`,
`WriteInsertRowAndSave`), which have no baseline.

**Versions:** XLibur 0.901.0 → 0.910.0, MiniExcel 2.0.0 → 2.0.1, Telerik.Documents.Spreadsheet and
.FormatProviders.OpenXml 2026.4.1127 → 2026.4.1207, IronXL.Excel 2026.11.1 → 2026.12.1, and the
System.Security.Cryptography.Xml pin 11.0.0 → 11.0.1. Held back: none.
**Not measured:** IronXL is replayed from the 2026.8.1 snapshot (no licence key). The pinned
version is 2026.12.1.
**Environment:** same host (Ryzen 9 5950X). The OS changed from Windows 11 23H2 (10.0.22631.6199) to
10.0.26300.10248, the .NET runtime from 10.0.15 to 10.0.16, and the SDK from 10.0.404 to 10.0.405.
The run took 1 h 44 min.

### Significant swings

| Scenario | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| OpenAmendPropertiesAndSave | XLibur | 0.901.0 → 0.910.0 | 4.48 → 0.38 ms (−92%) | 1.32 → 0.62 MB (−53%) |
| CreateAndSave | XLibur | 0.901.0 → 0.910.0 | 179.17 → 46.34 ms (−74%) | 57.92 → 19.41 MB (−66%) |
| CreateStockReport | XLibur | 0.901.0 → 0.910.0 | 7.53 → 5.47 ms (−27%) | 3.00 → 2.05 MB (−32%) |
| FillTemplateAndSave | XLibur | 0.901.0 → 0.910.0 | 18.07 → 13.73 ms (−24%) | 6.91 → 7.63 MB (+10%) |
| OpenRecalculateAndSave | XLibur | 0.901.0 → 0.910.0 | 1396.87 → 1164.69 ms (−17%) | 308.17 → 343.33 MB (+11%) |

Every library whose version did not change was slower in time, by +11% to +31%. The largest drift
was +30.8% (ClosedXML, `InsertColumnsAndRecalculate`). No unchanged library moved in allocation,
so the drift comes from the host change and not from the benchmarks. The five XLibur rows above
moved against the drift, and each also moved in allocation.

These swings on bumped libraries fall within the drift:

- Telerik: every row was +12% to +22% in time, with allocation unchanged.
- XLibur: `OpenAndReadAll` (+18%), `OpenAndReadAllSheets` (+16%), `EditAndRecalculate` (+24%),
  `InsertColumnsAndRecalculate` (+20%) and `ChangePricesAndRecalculate` (+26%). Allocation moved
  less than 10% on each.
- MiniExcel: `OpenAndReadAll` (+28%).

MiniExcel `OpenAndReadAllSheets` was +32.6% in time (1153.19 → 1528.60 ms), with allocation
unchanged. This is just past the largest drift, so the run cannot attribute it to 2.0.1.

## 2026-11-29 — Bump XLibur 0.900.0 → 0.901.0

This is the first publish since #70 and #71. #70 now saves the read workbook with its formula
results, so `OpenAndReadAll` read a different input in the baseline. #71 adds
`OpenRecalculateAndSave`, which has no baseline.

**Versions:** XLibur 0.900.0 → 0.901.0. Held back: none.
**Not measured:** IronXL is replayed from the 2026.8.1 snapshot (no licence key). The pinned
version is 2026.11.1. Its `OpenAndReadAll` snapshot is from before #70, and it has no
`OpenRecalculateAndSave` result.
**Environment:** unchanged. CPU load on the host was 47% before the run started.

### Significant swings

| Scenario | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| InsertColumnsAndRecalculate | XLibur | 0.900.0 → 0.901.0 | 7.96 → 7.94 ms (−0.3%) | 2.70 → 2.42 MB (−10%) |

The largest drift in an unchanged library was +18% in time (OpenXML SDK,
`InsertColumnsAndRecalculate`). The comparison also flagged XLibur `OpenAndReadAll` at 663.53 →
480.09 ms (−28%) and 136.58 → 97.67 MB (−29%). This swing is not attributed to the bump. It
coincides with the #70 input change, which also moved ClosedXML (unchanged version) by −68% in
time and −22% in allocation. Before #70, both libraries calculated the 50,000 SUM formulas on read.

## 2026-11-28 — Publish OfficeIMO 3.6.2, MiniExcel 2.0.0, XLibur 0.900.0, EPPlus 8.7.3, Telerik 2026.4.1127

The versions were bumped in #63 and #67 without a full-fidelity run. This run publishes them.

**Versions:** OfficeIMO 3.5.3 → 3.6.2, MiniExcel 1.46.0 → 2.0.0, XLibur 0.800.0 → 0.900.0,
EPPlus 8.7.2 → 8.7.3, Telerik 2026.3.1027 → 2026.4.1127. Held back: none.
**Not measured:** IronXL is replayed from the 2026.8.1 snapshot (no licence key). The pinned
version is 2026.11.1.
**Environment:** .NET runtime 10.0.14 → 10.0.15 and SDK 10.0.403 → 10.0.404, same host.

### Significant swings

| Scenario | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| OpenAmendPropertiesAndSave | OfficeIMO | 3.5.3 → 3.6.2 | 24.72 → 0.35 ms (−99%) | 7.01 → 0.47 MB (−93%) |
| OpenAndReadAll | OfficeIMO | 3.5.3 → 3.6.2 | 3039.47 → 135.63 ms (−96%) | 822.85 → 49.67 MB (−94%) |
| OpenAndReadAllSheets | OfficeIMO | 3.5.3 → 3.6.2 | 1166.46 → 50.99 ms (−96%) | 509.39 → 12.03 MB (−98%) |
| CreateAndSave | OfficeIMO | 3.5.3 → 3.6.2 | 1034.28 → 19.84 ms (−98%) | 406.69 → 9.38 MB (−98%) |
| CreateStockReport | OfficeIMO | 3.5.3 → 3.6.2 | 208.36 → 3.80 ms (−98%) | 905.82 → 2.92 MB (−100%) |
| EditAndRecalculate | OfficeIMO | 3.5.3 → 3.6.2 | 2734.66 → 6.62 ms (−100%) | 494.08 → 3.63 MB (−99%) |
| InsertColumnsAndRecalculate | OfficeIMO | 3.5.3 → 3.6.2 | 149.61 → 7.76 ms (−95%) | 70.13 → 3.48 MB (−95%) |
| FillTemplateAndSave | OfficeIMO | 3.5.3 → 3.6.2 | 82.62 → 15.46 ms (−81%) | 31.34 → 6.49 MB (−79%) |
| OpenAndReadAll | MiniExcel | 1.46.0 → 2.0.0 | 696.43 → 558.19 ms (−20%) | 806.67 → 221.18 MB (−73%) |
| OpenAndReadAllSheets | MiniExcel | 1.46.0 → 2.0.0 | 1333.84 → 1200.06 ms (−10%) | 1081.32 → 499.72 MB (−54%) |

The OfficeIMO rows also reflect #63. That PR rewrote OfficeIMO's adapters for the 3.6 cell-handle
API (`Cell(row, col).SetValue`, `Properties`, `AddSheet`, `ExcelChartOptions`). Each row measures the
3.6.2 library together with its new API, not the library alone. OfficeIMO is back in
ChangePricesAndRecalculate for the first time since its exclusion: 36.11 ms and 15.25 MB, the fastest
engine there. That row has no previous result to compare.

The largest drift in unchanged libraries was −6.0% in time (OpenXML SDK, InsertColumnsAndRecalculate).
Allocation in unchanged libraries moved by at most 3.2%. The OfficeIMO and MiniExcel swings are well
beyond that drift. The XLibur, EPPlus and Telerik bumps moved time by at most 6.6% (XLibur,
InsertColumnsAndRecalculate) and allocation by at most 0.8%, which is within drift.

## 2026-11-02 — XLibur 0.800.0

**Versions:** XLibur 0.730.0 → 0.800.0. IronXL is pinned at 2026.11.1 in its new project (see #54); it is
not part of these numbers. Held back: none.
**Not measured:** IronXL is replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** unchanged, same host (.NET 10.0.14).

### Significant swings

| Scenario | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| OpenAndReadAllSheets | XLibur | 0.730.0 → 0.800.0 | 906.04 → 419.44 ms (−54%) | 830.44 → 177.16 MB (−79%) |
| ChangePricesAndRecalculate | XLibur | 0.730.0 → 0.800.0 | 56.54 → 55.44 ms (−2%) | 11.97 → 10.76 MB (−10%) |

The largest drift in unchanged libraries was +17.9% in time (NPOI, InsertColumnsAndRecalculate) and
−15.6% (EPPlus, OpenAndReadAll). Allocation in unchanged libraries moved by at most 2.9%. The
OpenAndReadAllSheets time and allocation swings are well beyond that drift, so they come from the bump.
The ChangePricesAndRecalculate time change is within drift; only its allocation change is attributable.

## 2026-11-01 — OfficeIMO 3.5.3, Telerik 2026.3.1027, XLibur 0.730.0

**Versions:** OfficeIMO 3.5.1 → 3.5.3, Telerik 2026.3.1014 → 2026.3.1027, XLibur 0.720.0 → 0.730.0.
Held back: IronXL at 2026.10.1. 2026.11.1 needs SixLabors.Fonts ≥ 3.2, and ClosedXML 0.105.1 needs a
version below 3.0, so the packages cannot be restored together.
**Not measured:** IronXL is replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** unchanged, same host.

### Significant swings

None attributable to the bumps. The only flagged row on a bumped library is Telerik
`InsertColumnsAndRecalculate`, +10% in time (182.91 → 201.91 ms) and +0.2% in allocation. That is
inside the drift in unchanged libraries: EPPlus +15% on `OpenAndReadAll`, NPOI −20% and OpenXML SDK
+11% on `InsertColumnsAndRecalculate`. OfficeIMO and XLibur showed no flagged swings.

## 2026-10-20 — XLibur 0.720.0, EPPlus 8.7.2, OfficeIMO 3.5.1, Telerik 2026.3.1014

**Versions:** XLibur 0.630.1-rc.18 → 0.720.0, EPPlus 8.7.1 → 8.7.2, OfficeIMO 3.4.4 → 3.5.1,
Telerik 2026.3.923 → 2026.3.1014. Held back: IronXL at 2026.10.1. 2026.10.5 needs
SixLabors.Fonts ≥ 3.2, and ClosedXML 0.105.1 needs a version below 3.0, so the packages cannot be
restored together.
**Not measured:** IronXL is replayed from the 2026.8.1 snapshot (no licence key).
**Environment:** .NET runtime 10.0.12 → 10.0.13 (SDK 10.0.401 → 10.0.402), same host.

### Significant swings

| Scenario | Library | Version | Time | Allocated |
| --- | --- | --- | --- | --- |
| CreateAndSave | OfficeIMO | 3.4.4 → 3.5.1 | 938.79 → 1075.46 ms (+15%) | 361.06 → 406.69 MB (+13%) |

The OfficeIMO write regression is the only swing that rises above drift. Its allocation rise
matters most, because allocation barely moves in libraries whose version did not change.

Unchanged libraries drifted by up to 20% in time: ClosedXML −21% on `EditAndRecalculate`, Sylvan
−14% and OpenXML SDK +13% on `OpenAndReadAll`, and OpenXML SDK −12% on
`InsertColumnsAndRecalculate`. These swings on bumped libraries are therefore within drift and
are not counted as caused by the bump:

- XLibur `OpenAndReadAll` −13%.
- EPPlus `EditAndRecalculate` −19%. This returns to the 2026-09-27 level (88 ms).
- Telerik `EditAndRecalculate` −21% and `InsertColumnsAndRecalculate` −16%. The insert result
  returns to the 2026-09-27 level. Telerik's allocations fell 5–6% on `OpenAndReadAll` and
  `CreateAndSave`, which is a small but real reduction.
