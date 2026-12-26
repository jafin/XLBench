using System.Collections.Concurrent;
using System.Globalization;

namespace XLBench.Data;

/// <summary>How long a benchmark may take, read from the environment.</summary>
/// <param name="SlowThresholdMs">A benchmark last measured at or above this runs fewer iterations; 0 disables that.</param>
/// <param name="TimeLimitMinutes">A benchmark still running after this is stopped and published as DNF; 0 disables that.</param>
internal sealed record BenchmarkLimits(double SlowThresholdMs, double TimeLimitMinutes)
{
    public const string SlowJobId = "SlowJob";

    public static BenchmarkLimits FromEnvironment() => new(
        Read("XLBENCH_SLOW_THRESHOLD_MS", 1000),
        Read("XLBENCH_TIME_LIMIT_MINUTES", 5));

    private static double Read(string name, double fallback)
    {
        var text = Environment.GetEnvironmentVariable(name);
        if (string.IsNullOrWhiteSpace(text)) return fallback;

        return double.TryParse(text, NumberStyles.Float, CultureInfo.InvariantCulture, out var value)
               && double.IsFinite(value) && value >= 0
            ? value
            : throw new InvalidOperationException($"{name} must be a number of 0 or more, not \"{text}\".");
    }

    /// <summary>
    /// The benchmarks <paramref name="snapshots"/> show to be slow. A DNF counts: it has no time, and
    /// running it as a normal benchmark again would only repeat the DNF.
    /// </summary>
    public IReadOnlySet<(string Library, string Method)> SlowBenchmarks(IEnumerable<LibrarySnapshot> snapshots) =>
        SlowThresholdMs <= 0
            ? new HashSet<(string, string)>()
            : snapshots
                .SelectMany(s => s.Methods
                    .Where(m => m.Value.Dnf || m.Value.TimeMs >= SlowThresholdMs)
                    .Select(m => (s.Library, m.Key)))
                .ToHashSet();
}

/// <summary>The benchmarks this run stopped at the time limit.</summary>
internal static class DidNotFinish
{
    private static readonly ConcurrentDictionary<(string Library, string Method), double> Stopped = new();

    public static void Add(string library, string method, double limitMinutes) =>
        Stopped[(library, method)] = limitMinutes;

    /// <summary>The limit, in minutes, that stopped this benchmark, or <c>null</c> if it was not stopped.</summary>
    public static double? LimitMinutes(string library, string method) =>
        Stopped.TryGetValue((library, method), out var minutes) ? minutes : null;
}
