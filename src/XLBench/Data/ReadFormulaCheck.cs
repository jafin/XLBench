using System.Globalization;

namespace XLBench.Data;

/// <summary>
/// Setup-time check that a library's read returns the <i>results</i> of the read workbook's SUM
/// formulas (column O), not the formula text and not an empty value.
/// </summary>
/// <remarks>
/// The read scenario compares libraries by how fast they read every cell. That only means
/// something if each returns the same thing for a formula cell. The workbook stores the results
/// (see <see cref="TestData"/>), so a correct reader never calculates; this check fails setup for
/// one that hands back <c>SUM(D1:H1)</c>, <c>=SUM(D1:H1)</c> or nothing. Each adapter feeds it
/// column O through the accessor its <c>OpenAndReadAll</c> uses, so the check covers the value the
/// benchmark measures. It runs once per benchmark class, outside the measured region.
/// </remarks>
public static class ReadFormulaCheck
{
    // Libraries print a double with up to 15 significant digits; the values here are below 20,000.
    private const double RelativeTolerance = 1e-9;

    /// <summary>Whether <paramref name="actual"/> equals <paramref name="expected"/> within the shared tolerance.</summary>
    public static bool Matches(double actual, double expected) =>
        Math.Abs(actual - expected) <= RelativeTolerance * Math.Max(1, Math.Abs(expected));

    /// <summary>
    /// Throws unless <paramref name="columnO"/> holds one text per row 1..<see cref="TestData.ReadRowCount"/>
    /// that parses, with <paramref name="culture"/>, to <see cref="TestData.ExpectedReadSum"/>.
    /// </summary>
    /// <param name="library">Name used in the failure message.</param>
    /// <param name="columnO">(row, text) pairs, in any order, as the library's accessor returns them.</param>
    /// <param name="culture">The culture the library formats numbers with.</param>
    public static void Verify(string library, IEnumerable<(int Row, string? Text)> columnO, CultureInfo culture)
    {
        var seen = new bool[TestData.ReadRowCount + 1];
        var count = 0;
        foreach (var (row, text) in columnO)
        {
            if (row < 1 || row > TestData.ReadRowCount || seen[row])
                throw new InvalidOperationException($"{library}: column O returned an unexpected row {row}.");

            var expected = TestData.ExpectedReadSum(row);
            if (!double.TryParse(text, NumberStyles.Float, culture, out var actual)
                || !Matches(actual, expected))
            {
                throw new InvalidOperationException(
                    $"{library}: column O row {row} reads as \"{text}\", expected the stored " +
                    $"SUM result {expected.ToString("R", CultureInfo.InvariantCulture)}. " +
                    "The read benchmark would not be reading the formula's value.");
            }

            seen[row] = true;
            count++;
        }

        if (count != TestData.ReadRowCount)
            throw new InvalidOperationException(
                $"{library}: column O returned {count} of {TestData.ReadRowCount} rows.");
    }
}
