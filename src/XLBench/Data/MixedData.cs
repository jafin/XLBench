namespace XLBench.Data;

/// <summary>
/// The shared definition of the Mixed scenario. Each benchmark writes the <see cref="TestData"/> sheet
/// exactly as <c>CreateAndSave</c> does, then does one more ordinary thing to the large sheet before
/// saving: a formula column, a read of every written cell, row styles, or a row insert.
/// </summary>
public static class MixedData
{
    /// <summary>First data row; row 1 is the header.</summary>
    public const int FirstDataRow = 2;

    public const int LastDataRow = TestData.WriteRowCount + 1;

    /// <summary>The row of the <c>SUM</c> total that <c>CreateAndSave</c> writes.</summary>
    public const int TotalRow = TestData.WriteRowCount + 2;

    /// <summary>Column D, which the formula scenario fills.</summary>
    public const int FormulaColumn = 4;

    /// <summary>Column D's formula in data row <paramref name="row"/>, without the leading '='.</summary>
    public static string Formula(int row) => $"B{row}*1.1";

    /// <summary>The <c>SUM</c> over column B that <c>CreateAndSave</c> writes in the total row.</summary>
    public static string TotalFormula => $"SUM(B{FirstDataRow}:B{LastDataRow})";

    /// <summary>Every 10th data row is bold: rows 11, 21, 31 …</summary>
    public static bool IsBoldRow(int row) => (row - 1) % 10 == 0;

    /// <summary>Alternate rows get a light fill, starting with the first data row.</summary>
    public static bool IsFilledRow(int row) => row % 2 == 0;

    /// <summary>The light fill, as HTML hex.</summary>
    public const string FillHex = "#F2F2F2";

    /// <summary>The ARGB value of <see cref="FillHex"/>.</summary>
    public const uint FillArgb = 0xFFF2F2F2;

    /// <summary>The row the insert scenario inserts, just below the header.</summary>
    public const int InsertAtRow = 2;

    public const string InsertedName = "Inserted row";
    public const double InsertedAmount = 1234.5;
    public static readonly DateTime InsertedDate = new(2024, 6, 1, 0, 0, 0, DateTimeKind.Unspecified);

    /// <summary>
    /// What reading back every data cell accumulates. The fields are summed separately so the
    /// expectation is exact: the numbers are added in the same order as <see cref="ExpectedReadBack"/>
    /// adds them, and the text lengths and day numbers are integers.
    /// </summary>
    public record struct ReadBackChecksum(double NumberSum, long TextLength, long DateDays)
    {
        public void Add(string text, double number, DateTime date)
        {
            TextLength += text.Length;
            NumberSum += number;
            DateDays += date.Ticks / TimeSpan.TicksPerDay;
        }
    }

    /// <summary>The checksum a read of every written data cell must produce.</summary>
    public static ReadBackChecksum ExpectedReadBack => LazyExpectedReadBack.Value;

    private static readonly Lazy<ReadBackChecksum> LazyExpectedReadBack = new(() =>
    {
        var checksum = new ReadBackChecksum();
        for (var i = 0; i < TestData.WriteRowCount; i++)
            checksum.Add(TestData.Strings[i], TestData.Numbers[i], TestData.Dates[i]);
        return checksum;
    }, isThreadSafe: true);
}
