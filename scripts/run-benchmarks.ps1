#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Runs the XLBench suite in Release and publishes the markdown results into docs/.

.PARAMETER Filter
    BenchmarkDotNet glob(s) selecting which benchmarks to run. Default: everything.
    Examples: '*Read*', '*Write*', '*Report*', '*Edit*', '*ClosedXml*'.
    Cannot be combined with -Library.

.PARAMETER Library
    Re-run only these libraries, by name (case-insensitive): ClosedXML, EPPlus, OpenXML
    (also OpenXmlSdk or "OpenXML SDK"), NPOI, MiniExcel, Sylvan, XLibur, "XLibur OpenXML",
    OfficeIMO, NanoXLSX, Telerik, IronXL. Every library not listed is carried over from its last measurement in snapshots/
    and marked in the results, so a library bump does not need the full suite (about 2.5 hours at -FullFidelity).

    Include at least one library that did not change as a control: the main project needs a
    live run for the environment block, and the control's drift shows whether the host moved
    since the snapshots were taken. Publishing refuses carried-over rows that are stale (another
    host, .NET runtime or job, or a library version that no longer matches the csproj). Re-run
    those libraries, or the whole suite, or pass -AllowStale.

.PARAMETER AllowStale
    Publish carried-over rows even when they are stale. Sets XLBENCH_ALLOW_STALE=1 for the run.

.PARAMETER SlowThresholdMs
    A benchmark whose snapshot mean is at or above this many milliseconds, or whose snapshot is a
    DNF, runs as SlowJob: warmup 1-3, iterations 5-8. Default 1000; 0 turns SlowJob off.
    Sets XLBENCH_SLOW_THRESHOLD_MS. SlowJob applies only when no -Job and no iteration counts are
    in effect, so it needs -FullFidelity here.

.PARAMETER TimeLimitMinutes
    Wall-clock limit for one benchmark. A benchmark still running at the limit is stopped and
    published as DNF (did not finish), and the run goes on. Default 5; 0 turns the limit off;
    decimals are allowed. Sets XLBENCH_TIME_LIMIT_MINUTES. Applies with or without -FullFidelity.

.PARAMETER Job
    Optional BenchmarkDotNet job preset to trade fidelity for speed, e.g. 'short' or 'dry'.
    A preset pins the warmup/iteration counts outright, so it takes precedence over the
    -*Count parameters below. Omit it to use the tuned counts.

.PARAMETER MinWarmupCount
.PARAMETER MaxWarmupCount
.PARAMETER MinIterationCount
.PARAMETER MaxIterationCount
    Bounds on BenchmarkDotNet's two adaptive stages. Both stages still stop early once the
    measurements settle — these only move the floor and ceiling, so a stable benchmark
    finishes at the minimum and only a noisy one runs to the maximum.

    The defaults here (warmup 3-10, iterations 5-15) sit below BenchmarkDotNet's own
    (warmup 6-50, iterations 15-100), which keeps a full run to roughly ten minutes. The
    libraries differ by 2-10x, far outside any plausible confidence interval, so the stock
    floors would cost minutes per benchmark for accuracy this comparison does not need.

    The ceilings matter more than the floors. Because both stages stop early once they
    settle, a low minimum costs nothing - but a low maximum caps a benchmark that has NOT
    settled, so it reports an unconverged mean with a very wide Error. The previous
    defaults (warmup 1-3, iterations 5-10) did exactly that: ten rows came back with Error
    above 9% of Mean, seven of them biased high by 14-46%, which put two library rankings
    in the wrong order. At the current values those seven converge to <= 4.6% and agree
    within 1-2% with separate 20-30 iteration runs, for +22% wall clock.

    Read the Error column as the convergence check: any row much above ~5% of its Mean has
    not settled and should be re-run with a higher -MaxIterationCount before it is trusted
    or published. Detecting a few-percent regression between versions of one library still
    wants -FullFidelity.

    Note that BenchmarkDotNet validates Max > Min and fails the run otherwise, so lowering a
    maximum below the stock minimum (6 / 15) means lowering the minimum too.

.PARAMETER FullFidelity
    Drops all four count parameters and runs BenchmarkDotNet's stock defaults - the slowest
    and most trustworthy setting. Use this for the numbers you publish after a library bump.

.NOTES
    The report and edit benchmarks also write output/*.xlsx for manual review (git-ignored,
    overwritten each run). To refresh just those without measuring, run:
        dotnet run -c Release --project src/XLBench -- report
        dotnet run -c Release --project src/XLBench -- edit

    IronXL is commercial and is only measured when $env:XLBENCH_IRONXL_KEY holds a licence key.
    It runs from its own project, src/XLBench.IronXL, because its dependencies cannot restore
    alongside ClosedXML's (NU1107 on SixLabors.Fonts). That project reads the scenario inputs
    from inputs/, which this script has the main project generate first. A run that has a key
    refreshes snapshots/ironxl.json; runs without one replay that snapshot into the results,
    marked with the carried-over symbol. A -Library run that leaves IronXL out does not run it.
    Commit the refreshed snapshots/*.json together with docs/.

.EXAMPLE
    ./scripts/run-benchmarks.ps1
    ./scripts/run-benchmarks.ps1 -Filter '*Write*'
    ./scripts/run-benchmarks.ps1 -FullFidelity
    ./scripts/run-benchmarks.ps1 -FullFidelity -TimeLimitMinutes 10 -SlowThresholdMs 2000
    ./scripts/run-benchmarks.ps1 -FullFidelity -Library XLibur,MiniExcel,OpenXML
    ./scripts/run-benchmarks.ps1 -Library Sylvan,OpenXML -Job short -AllowStale
    ./scripts/run-benchmarks.ps1 -Filter '*Read*' -Job short
    ./scripts/run-benchmarks.ps1 -MinIterationCount 10 -MaxIterationCount 20
#>
param(
    [string[]]$Filter = @('*'),
    [string[]]$Library = @(),
    [string]$Job = '',
    [int]$MinWarmupCount = 3,
    [int]$MaxWarmupCount = 10,
    [int]$MinIterationCount = 5,
    [int]$MaxIterationCount = 15,
    [switch]$FullFidelity,
    [switch]$AllowStale,
    [double]$SlowThresholdMs,
    [double]$TimeLimitMinutes
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot

# Friendly name -> benchmark class-name prefix (see LibraryNames.FromTypeName). Keys are
# lower-cased with spaces, dashes and underscores removed, so "OpenXML SDK" and "openxml-sdk" agree.
$libraryPrefixes = [ordered]@{
    'closedxml'  = @{ Name = 'ClosedXML';   Prefix = 'ClosedXml' }
    'epplus'     = @{ Name = 'EPPlus';      Prefix = 'EpPlus' }
    'openxml'    = @{ Name = 'OpenXML SDK'; Prefix = 'OpenXml' }
    'openxmlsdk' = @{ Name = 'OpenXML SDK'; Prefix = 'OpenXml' }
    'npoi'       = @{ Name = 'NPOI';        Prefix = 'Npoi' }
    'miniexcel'  = @{ Name = 'MiniExcel';   Prefix = 'MiniExcel' }
    'sylvan'     = @{ Name = 'Sylvan';      Prefix = 'Sylvan' }
    'xlibur'     = @{ Name = 'XLibur';      Prefix = 'XLibur' }
    'officeimo'  = @{ Name = 'OfficeIMO';   Prefix = 'OfficeImo' }
    'nanoxlsx'   = @{ Name = 'NanoXLSX';    Prefix = 'NanoXlsx' }
    'telerik'    = @{ Name = 'Telerik';     Prefix = 'Telerik' }
    'xliburopenxml' = @{ Name = 'XLibur OpenXML'; Prefix = 'XlOpenXml' }
    'ironxl'     = @{ Name = 'IronXL';      Prefix = 'IronXl' }
}

$filterGlobs = @($Filter)
$selected = @()
# `pwsh -File` hands a comma list over as one string, so split it here.
$Library = @($Library | ForEach-Object { $_ -split ',' } | Where-Object { $_.Trim() } | ForEach-Object { $_.Trim() })
if ($Library.Count -gt 0) {
    if ($PSBoundParameters.ContainsKey('Filter') -and -not ($filterGlobs.Count -eq 1 -and $filterGlobs[0] -eq '*')) {
        throw '-Library and -Filter cannot be combined: -Library already builds the filter.'
    }

    $selected = @(foreach ($name in $Library) {
        $key = ($name -replace '[\s_-]', '').ToLowerInvariant()
        if (-not $libraryPrefixes.Contains($key)) {
            $valid = ($libraryPrefixes.Values | ForEach-Object { $_.Name } | Select-Object -Unique) -join ', '
            throw "Unknown library '$name'. Valid names: $valid (OpenXML also accepts OpenXmlSdk)."
        }
        $libraryPrefixes[$key]
    }) | Sort-Object { $_.Name } -Unique

    if (-not ($selected | Where-Object { $_.Name -ne 'IronXL' })) {
        throw 'Include at least one library besides IronXL as a control: the main project needs a live run for the environment block.'
    }
    # Anchored on the class name: a bare *OpenXml* would also select XlOpenXml*.
    $filterGlobs = @($selected | ForEach-Object { "*.$($_.Prefix)*" })
}
$runIronXl = $env:XLBENCH_IRONXL_KEY -and ($selected.Count -eq 0 -or ($selected | Where-Object { $_.Name -eq 'IronXL' }))

$previousAllowStale = $env:XLBENCH_ALLOW_STALE
$previousSlowThreshold = $env:XLBENCH_SLOW_THRESHOLD_MS
$previousTimeLimit = $env:XLBENCH_TIME_LIMIT_MINUTES
Push-Location $repoRoot
try {
    if ($AllowStale) { $env:XLBENCH_ALLOW_STALE = '1' }
    if ($PSBoundParameters.ContainsKey('SlowThresholdMs')) { $env:XLBENCH_SLOW_THRESHOLD_MS = "$SlowThresholdMs" }
    if ($PSBoundParameters.ContainsKey('TimeLimitMinutes')) { $env:XLBENCH_TIME_LIMIT_MINUTES = "$TimeLimitMinutes" }

    $runArgs = @('--filter') + $filterGlobs
    if ($Job) { $runArgs += @('--job', $Job) }

    if (-not $FullFidelity) {
        # Fail fast with a readable message rather than letting BenchmarkDotNet reject the
        # run after it has already spun up (its own error names the characteristic, not the
        # parameter you passed).
        if ($MaxWarmupCount -le $MinWarmupCount) {
            throw "MaxWarmupCount ($MaxWarmupCount) must be greater than MinWarmupCount ($MinWarmupCount)."
        }
        if ($MaxIterationCount -le $MinIterationCount) {
            throw "MaxIterationCount ($MaxIterationCount) must be greater than MinIterationCount ($MinIterationCount)."
        }

        $runArgs += @(
            '--minWarmupCount', $MinWarmupCount,
            '--maxWarmupCount', $MaxWarmupCount,
            '--minIterationCount', $MinIterationCount,
            '--maxIterationCount', $MaxIterationCount)
    }

    # IronXL is measured by its own project (it cannot share a package graph with ClosedXML) and
    # goes first, so the snapshot it writes is the one the main run replays into the tables.
    if ($runIronXl) {
        Write-Host 'Measuring IronXL (XLBench.IronXL)...' -ForegroundColor Cyan
        dotnet run -c Release --project src/XLBench -- inputs
        if ($LASTEXITCODE -ne 0) { throw 'Generating the scenario inputs failed.' }
        dotnet run -c Release --project src/XLBench.IronXL -- @runArgs
        if ($LASTEXITCODE -ne 0) { throw 'The IronXL run failed.' }
    }
    elseif ($env:XLBENCH_IRONXL_KEY) {
        Write-Host 'IronXL not selected by -Library: replayed from snapshots/ironxl.json.' -ForegroundColor DarkYellow
    }
    else {
        Write-Host 'XLBENCH_IRONXL_KEY not set: IronXL is replayed from snapshots/ironxl.json.' -ForegroundColor DarkYellow
    }

    Write-Host "Running: dotnet run -c Release --project src/XLBench -- $($runArgs -join ' ')" -ForegroundColor Cyan
    if (-not $FullFidelity -and -not $Job) {
        Write-Host 'Reduced warmup/iteration counts are in effect; pass -FullFidelity for publication numbers.' -ForegroundColor DarkYellow
    }
    dotnet run -c Release --project src/XLBench -- @runArgs
    if ($LASTEXITCODE -ne 0) { throw "The benchmark run exited with code $LASTEXITCODE; nothing was published." }

    Write-Host ''
    Write-Host 'Done. Results written to docs/results.md.' -ForegroundColor Green
    Write-Host 'Commit and push docs/ and the refreshed snapshots/*.json to update GitHub Pages.' -ForegroundColor Green
}
finally {
    $env:XLBENCH_ALLOW_STALE = $previousAllowStale
    $env:XLBENCH_SLOW_THRESHOLD_MS = $previousSlowThreshold
    $env:XLBENCH_TIME_LIMIT_MINUTES = $previousTimeLimit
    Pop-Location
}
