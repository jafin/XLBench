using BenchmarkDotNet.Reports;

namespace XLBench.Data;

internal enum StaleKind { Host, Runtime, Job, Version }

/// <summary>One way a snapshot entry is not comparable with the run that would replay it.</summary>
internal sealed record StaleReason(StaleKind Kind, string Detail)
{
    public override string ToString() => $"{Kind.ToString().ToLowerInvariant()} ({Detail})";
}

/// <summary>What a snapshot entry has to match to be mixed into this run's numbers.</summary>
internal sealed record RunEnvironment(string Host, string Runtime, string Job)
{
    public static RunEnvironment From(IReadOnlyList<Summary> summaries) => new(
        SnapshotRecorder.HostOf(summaries),
        summaries.Select(s => s.HostEnvironmentInfo.RuntimeVersion).FirstOrDefault() ?? string.Empty,
        JobOf(summaries.SelectMany(s => s.BenchmarksCases).Select(c => c.Job.ResolvedId).ToList()));

    // SlowJob changes the iteration count, not what is measured. It only exists beside the default
    // job, so a run of nothing but slow benchmarks is still a default-job run.
    private static string JobOf(IReadOnlyList<string> ids) =>
        ids.FirstOrDefault(id => id != BenchmarkLimits.SlowJobId)
        ?? (ids.Count > 0 ? BenchmarkDotNet.Jobs.Job.Default.ResolvedId : string.Empty);
}

internal static class SnapshotStaleness
{
    /// <summary>
    /// Why <paramref name="entry"/> cannot be compared like-for-like with <paramref name="run"/>;
    /// empty when it can. <paramref name="currentVersion"/> is the version the csproj references now,
    /// or <c>null</c> for a library this project does not reference (IronXL), which skips that check.
    /// </summary>
    public static IReadOnlyList<StaleReason> Check(
        LibrarySnapshot.SnapshotEntry entry, RunEnvironment run, string? currentVersion)
    {
        var reasons = new List<StaleReason>();

        if (!string.Equals(entry.Host, run.Host, StringComparison.Ordinal))
            reasons.Add(new(StaleKind.Host, $"{Quoted(entry.Host)} vs this run's {Quoted(run.Host)}"));

        if (string.IsNullOrEmpty(entry.Runtime))
            reasons.Add(new(StaleKind.Runtime, "not recorded in the snapshot"));
        else if (!string.Equals(entry.Runtime, run.Runtime, StringComparison.Ordinal))
            reasons.Add(new(StaleKind.Runtime, $"{Quoted(entry.Runtime)} vs this run's {Quoted(run.Runtime)}"));

        if (!string.Equals(entry.Job, run.Job, StringComparison.Ordinal))
            reasons.Add(new(StaleKind.Job, $"{Quoted(entry.Job)} vs this run's {Quoted(run.Job)}"));

        if (currentVersion is not null && !string.Equals(entry.Version, currentVersion, StringComparison.Ordinal))
            reasons.Add(new(StaleKind.Version, $"snapshot {entry.Version} vs referenced {currentVersion}"));

        return reasons;
    }

    private static string Quoted(string value) => value.Length == 0 ? "unknown" : $"\"{value}\"";
}
