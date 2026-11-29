using System.Globalization;

namespace XLBench.Data;

/// <summary>
/// Setup-time check for <c>OpenRecalculateAndSave</c>: that the bytes a library saved after
/// rewriting columns D to H hold the new inputs and, in column O, the formulas with the new sums
/// stored beside them.
/// </summary>
/// <remarks>
/// It reads the saved package with <see cref="SavedSheet"/> rather than re-opening it with a
/// library, so a reader that calculates cannot report the answer the check wanted in place of the
/// one the file stores. A library that skips the recalculation, or recalculates but saves the old
/// cached value, fails on the first row.
/// </remarks>
public static class RecalcCheck
{
    private const string SheetName = "Data";

    /// <summary>
    /// Throws unless every row 1..<see cref="TestData.ReadRowCount"/> of the saved <c>Data</c> sheet
    /// has D to H equal to <see cref="TestData.RecalcInput"/> and column O still a formula whose cached
    /// value is <see cref="TestData.ExpectedRecalcSum"/>. Also writes the saved bytes to
    /// <c>output/read-recalculated-{slug}.xlsx</c> for review.
    /// </summary>
    /// <param name="library">Name used in the failure message.</param>
    /// <param name="slug">Lower-case library identifier used in the artifact name, e.g. "epplus".</param>
    /// <param name="savedXlsx">The saved workbook, positioned anywhere; it is read from the start.</param>
    public static void Verify(string library, string slug, Stream savedXlsx)
    {
        savedXlsx.Position = 0;
        var inputColumns = Enumerable.Range(
            TestData.ReadFirstInputColumn, TestData.ReadLastInputColumn - TestData.ReadFirstInputColumn + 1).ToArray();
        var columns = SavedSheet.ReadColumns(
            savedXlsx, SheetName, [.. inputColumns, TestData.ReadFormulaColumn]);
        var totals = columns[^1];

        for (var row = 1; row <= TestData.ReadRowCount; row++)
        {
            for (var i = 0; i < inputColumns.Length; i++)
            {
                var expectedInput = TestData.RecalcInput(row, inputColumns[i]);
                columns[i].TryGetValue(row, out var input);
                if (input.Number is not { } value || !ReadFormulaCheck.Matches(value, expectedInput))
                {
                    throw new InvalidOperationException(
                        $"{library}: saved {A1.ColumnLetter(inputColumns[i])}{row} is {Describe(input)}, " +
                        $"expected the new input {expectedInput.ToString("R", CultureInfo.InvariantCulture)}.");
                }
            }

            totals.TryGetValue(row, out var total);
            if (total.Formula is not { } formula)
            {
                throw new InvalidOperationException(
                    $"{library}: saved O{row} is {Describe(total)}, expected the formula to survive the save.");
            }

            // A shared-formula follower stores an empty <f>, so only text that is present is compared.
            if (formula.Length > 0 && formula != TestData.ReadSumFormula(row))
            {
                throw new InvalidOperationException(
                    $"{library}: saved O{row} holds formula \"{formula}\", expected \"{TestData.ReadSumFormula(row)}\".");
            }

            var expectedTotal = TestData.ExpectedRecalcSum(row);
            if (total.Number is not { } actual || !ReadFormulaCheck.Matches(actual, expectedTotal))
            {
                throw new InvalidOperationException(
                    $"{library}: saved O{row} caches {Describe(total)}, expected the recalculated sum " +
                    $"{expectedTotal.ToString("R", CultureInfo.InvariantCulture)}.");
            }
        }

        ArtifactOutput.Save($"read-recalculated-{slug}.xlsx", file =>
        {
            savedXlsx.Position = 0;
            savedXlsx.CopyTo(file);
        });
    }

    private static string Describe(SavedSheet.Cell cell) =>
        cell == default ? "missing" : $"\"{cell.RawValue}\" (formula: {cell.Formula ?? "none"})";
}
