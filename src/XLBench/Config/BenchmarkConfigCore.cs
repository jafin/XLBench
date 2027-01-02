using System.ComponentModel;
using System.Diagnostics;
using System.Globalization;
using BenchmarkDotNet.Analysers;
using BenchmarkDotNet.Columns;
using BenchmarkDotNet.Configs;
using BenchmarkDotNet.ConsoleArguments;
using BenchmarkDotNet.Diagnosers;
using BenchmarkDotNet.Engines;
using BenchmarkDotNet.Exporters;
using BenchmarkDotNet.Filters;
using BenchmarkDotNet.Jobs;
using BenchmarkDotNet.Loggers;
using BenchmarkDotNet.Reports;
using BenchmarkDotNet.Running;
using BenchmarkDotNet.Validators;
using XLBench.Data;

namespace XLBench.Config;

/// <summary>
/// The part of the benchmark config shared by every project that runs benchmarks (the main
/// project and <c>XLBench.IronXL</c>), so both render identical tables.
/// </summary>
public static class BenchmarkConfigCore
{
    public static ManualConfig Create(string[] args)
    {
        var config = ManualConfig.Create(DefaultConfig.Instance)
            .WithOption(ConfigOptions.JoinSummary, true)
            .AddColumn(new LibraryNameColumn())
            .AddDiagnoser(MemoryDiagnoser.Default)
            .AddExporter(MarkdownExporter.GitHub)
            // Pin the table units. BenchmarkDotNet otherwise picks one unit for the whole joined
            // table from the fastest row, so a single sub-millisecond result switches every row to
            // μs and KB. That also makes snapshotted rows, recorded in ms, unusable in the table.
            .WithSummaryStyle(SummaryStyle.Default
                .WithTimeUnit(Perfolizer.Horology.TimeUnit.Millisecond)
                .WithSizeUnit(Perfolizer.Metrology.SizeUnit.MB));

        // The Namespace column is always "XLBench.Benchmarks.Read/Write" — redundant, and it
        // widens the results table. Hide it (the Library + Type + Method columns identify each row).
        config.HideColumns("Namespace");

        var limits = BenchmarkLimits.FromEnvironment();
        if (limits.TimeLimitMinutes > 0)
            config.AddDiagnoser(new TimeLimitDiagnoser(limits.TimeLimitMinutes));
        if (!ChoosesJob(args))
            AddSlowJob(config, limits.SlowBenchmarks(LibrarySnapshot.LoadAll()));
        return config;
    }

    // --job and the count flags add a job of their own. Beside ours, --job short would run every
    // benchmark twice, and the count flags would rename the default job.
    private static bool ChoosesJob(string[] args)
    {
        var (parsed, fromArgs, _) = ConfigParser.Parse(args, NullLogger.Instance);
        return parsed && fromArgs.GetJobs().Any();
    }

    private static void AddSlowJob(ManualConfig config, IReadOnlySet<(string Library, string Method)> slow)
    {
        if (slow.Count == 0) return;

        config.AddJob(
            Job.Default,
            Job.Default
                .WithMinWarmupCount(1)
                .WithMaxWarmupCount(3)
                .WithMinIterationCount(5)
                .WithMaxIterationCount(8)
                .WithId(BenchmarkLimits.SlowJobId));
        config.AddFilter(new SimpleFilter(c =>
            slow.Contains((LibraryNames.FromTypeName(c.Descriptor.Type.Name), c.Descriptor.WorkloadMethod.Name))
            == (c.Job.ResolvedId == BenchmarkLimits.SlowJobId)));
        config.HideColumns("Job", "MinIterationCount", "MaxIterationCount", "MinWarmupIterationCount", "MaxWarmupIterationCount");
    }
}

/// <summary>
/// Kills a benchmark's process once it has run for the time limit, and records it in
/// <see cref="DidNotFinish"/>. BenchmarkDotNet reports the case as <c>NA</c> and goes on to the next.
/// </summary>
internal sealed class TimeLimitDiagnoser(double limitMinutes) : IDiagnoser
{
    private Timer? _timer;

    public IEnumerable<string> Ids => [nameof(TimeLimitDiagnoser)];
    public IEnumerable<IExporter> Exporters => [];
    public IEnumerable<IAnalyser> Analysers => [];

    public BenchmarkDotNet.Diagnosers.RunMode GetRunMode(BenchmarkCase benchmarkCase) =>
        BenchmarkDotNet.Diagnosers.RunMode.NoOverhead;

    public void Handle(HostSignal signal, DiagnoserActionParameters parameters)
    {
        if (signal is HostSignal.AfterProcessStart)
        {
            var (process, benchmarkCase) = (parameters.Process, parameters.BenchmarkCase);
            _timer = new Timer(_ => Stop(process, benchmarkCase), null,
                TimeSpan.FromMinutes(limitMinutes), Timeout.InfiniteTimeSpan);
        }
        else if (signal is HostSignal.AfterProcessExit)
        {
            _timer?.Dispose();
            _timer = null;
        }
    }

    private void Stop(Process process, BenchmarkCase benchmarkCase)
    {
        var library = LibraryNames.FromTypeName(benchmarkCase.Descriptor.Type.Name);
        var method = benchmarkCase.Descriptor.WorkloadMethod.Name;
        try
        {
            // An in-process toolchain (--inProcess) hands over this process, which must survive.
            if (process.Id == Environment.ProcessId || process.HasExited) return;

            // Recorded before the kill, which releases the thread that goes on to publish.
            DidNotFinish.Add(library, method, limitMinutes);
            process.Kill(entireProcessTree: true);
            Console.WriteLine(string.Create(CultureInfo.InvariantCulture,
                $"[XLBench] {library}.{method} did not finish within {limitMinutes} min; stopped."));
        }
        catch (Exception ex) when (ex is InvalidOperationException or Win32Exception)
        {
            // An exception escaping a timer callback ends the whole run.
            Console.WriteLine($"[XLBench] Could not stop {library}.{method}: {ex.Message}");
        }
    }

    public IEnumerable<Metric> ProcessResults(DiagnoserResults results) => [];
    public void DisplayResults(ILogger logger) { }
    public IEnumerable<ValidationError> Validate(ValidationParameters validationParameters) => [];
}

/// <summary>Maps a benchmark class name to the friendly library name shown in reports.</summary>
public static class LibraryNames
{
    public static string FromTypeName(string typeName) => typeName switch
    {
        var n when n.StartsWith("ClosedXml") => "ClosedXML",
        var n when n.StartsWith("EpPlus") => "EPPlus",
        var n when n.StartsWith("OpenXml") => "OpenXML SDK",
        var n when n.StartsWith("Npoi") => "NPOI",
        var n when n.StartsWith("MiniExcel") => "MiniExcel",
        var n when n.StartsWith("Sylvan") => "Sylvan",
        var n when n.StartsWith("XLibur") => "XLibur",
        var n when n.StartsWith("OfficeImo") => "OfficeIMO",
        var n when n.StartsWith("NanoXlsx") => "NanoXLSX",
        var n when n.StartsWith("IronXl") => "IronXL",
        var n when n.StartsWith("Telerik") => "Telerik",
        var n when n.StartsWith("XlOpenXml") => "XLibur OpenXML",
        _ => typeName,
    };
}

/// <summary>
/// Derives a friendly library name from the benchmark class name so the joined summary
/// can be grouped/sorted by the library under test.
/// </summary>
public sealed class LibraryNameColumn : IColumn
{
    public string Id => "Library";
    public string ColumnName => "Library";
    public bool IsDefault(Summary summary, BenchmarkCase benchmarkCase) => false;

    public string GetValue(Summary summary, BenchmarkCase benchmarkCase) =>
        LibraryNames.FromTypeName(benchmarkCase.Descriptor.Type.Name);

    public string GetValue(Summary summary, BenchmarkCase benchmarkCase, SummaryStyle style) => GetValue(summary, benchmarkCase);
    public bool IsAvailable(Summary summary) => true;
    public bool AlwaysShow => true;
    public ColumnCategory Category => ColumnCategory.Job;
    public int PriorityInCategory => -10;
    public bool IsNumeric => false;
    public UnitType UnitType => UnitType.Dimensionless;
    public string Legend => "Excel library under test";
}
