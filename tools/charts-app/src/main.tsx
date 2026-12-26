// The XLBench interactive charts page. Built by Vite into one self-contained docs/charts.html
// (see vite.config.ts); the benchmark data is baked in at build time from docs/results-data.js.
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Link, Outlet, RouterProvider, createHashHistory, createRootRoute, createRoute, createRouter, useNavigate, useRouterState,
} from '@tanstack/react-router'
import './index.css'
import payload from './generated/results.json'
import { AppCtx, MAX_PINS, type Search } from './ctx'
import { SNAP_MARK, buildModel, isNum, labelOf, type Measure, type Model, type Payload } from './model'
import { BarPanels, DataTable, Swatch } from './views'
import { Heatmap } from './heatmap'
import { HeadToHead } from './h2h'
import { DotPlot, bySpeed } from './dotplot'
import { TradeOff } from './tradeoff'
import { TooltipProvider } from './tooltip'

// scripts/prepare-data.mjs has already checked the payload's shape, so the cast is the boundary.
const data = payload as unknown as Payload
const model: Model | null = data.scenarios.length ? buildModel(data) : null
const libsBySpeed = model ? bySpeed(model) : []

// ---- routing: views are routes, view state is in the URL ----
// Only non-default values reach the URL, so a plain visit stays a plain URL.
type RawSearch = Partial<Search>
function parseSearch(s: Record<string, unknown>): RawSearch {
  const str = (v: unknown) => (typeof v === 'string' && v ? v : undefined)
  const raw: RawSearch = {}
  if (s['measure'] === 'mem') raw.measure = 'mem'
  const hide = str(s['hide']), pin = str(s['pin']), a = str(s['a']), b = str(s['b'])
  if (hide) raw.hide = hide
  if (pin) raw.pin = pin
  if (a) raw.a = a
  if (b) raw.b = b
  return raw
}

const prefersDark = () => matchMedia('(prefers-color-scheme: dark)').matches

function Shell() {
  const raw = rootRoute.useSearch()
  const search: Search = { measure: raw.measure ?? 'time', hide: raw.hide ?? '', pin: raw.pin ?? '', a: raw.a ?? '', b: raw.b ?? '' }
  const navigate = useNavigate()
  const onCharts = useRouterState({ select: (s) => s.location.pathname === '/' })
  const [dark, setDark] = useState(prefersDark)
  useEffect(() => { document.documentElement.dataset['theme'] = dark ? 'dark' : 'light' }, [dark])

  if (!model) {
    return (
      <p className="mx-auto max-w-[1180px] px-6 py-12 text-sm text-muted">
        No results yet. Run <code className="rounded bg-track px-1.5 py-0.5">scripts/run-benchmarks.ps1</code> to generate <code className="rounded bg-track px-1.5 py-0.5">results-data.js</code>.
      </p>
    )
  }

  const hidden = new Set(search.hide.split(',').filter(Boolean))
  const active = model.libs.filter((l) => !hidden.has(l))
  const pinned = search.pin.split(',').filter((l) => model.libs.includes(l)).slice(0, MAX_PINS)
  const colorOf = (lib: string) => { const i = pinned.indexOf(lib); return i < 0 ? 'var(--unpinned)' : `var(--pin${i + 1})` }
  const togglePin = (lib: string) => {
    if (pinned.includes(lib)) setSearch({ pin: pinned.filter((l) => l !== lib).join(',') })
    else if (pinned.length < MAX_PINS) setSearch({ pin: [...pinned, lib].join(',') })
  }
  // Changing view state (measure, hidden libraries, the head-to-head pair) must not scroll the page:
  // the router resets scroll to the top on every navigation unless told otherwise.
  const setSearch = (patch: Partial<Search>) =>
    void navigate({ to: '.', search: (prev) => ({ ...prev, ...patch }), resetScroll: false })
  const toggle = (lib: string) => {
    const next = new Set(hidden)
    if (next.has(lib)) next.delete(lib); else if (active.length > 1) next.add(lib)   // always keep one library shown
    setSearch({ hide: [...next].join(',') })
  }
  // The payload names which libraries are commercial; nothing is hard-coded here.
  const commercial = model.commercial.filter((l) => model.libs.includes(l))
  const commercialShown = commercial.filter((l) => !hidden.has(l)).length
  const toggleCommercial = () => {
    if (commercialShown > 0) {
      // Hide the group, but never leave nothing shown.
      if (!model.libs.some((l) => !hidden.has(l) && !commercial.includes(l))) return
      setSearch({ hide: [...new Set([...hidden, ...commercial])].join(',') })
    } else {
      setSearch({ hide: [...hidden].filter((l) => !commercial.includes(l)).join(',') })
    }
  }
  const seg = (m: Measure, text: string) => (
    <button type="button" aria-pressed={search.measure === m} onClick={() => setSearch({ measure: m })}
      className="rounded-[7px] px-3.5 py-1.5 text-[13px] font-medium text-ink2 aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:shadow-sm">{text}</button>)
  const nav = 'rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-ink2 hover:text-ink [&.active]:text-ink [&.active]:border-baseline'
  const snapshots = Object.entries(model.snaps)
  const hasErr = model.cells.some((c) => isNum(c.err))

  return (
    <AppCtx.Provider value={{ model, search, active, pinned, colorOf, setSearch }}>
      <TooltipProvider>
        <TopBar dark={dark} onToggleTheme={() => setDark(!dark)} />
        <div className="mx-auto max-w-[1440px] px-6 pb-14 pt-6">
          <header className="mb-1.5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[22px] font-semibold tracking-tight">XLBench - benchmark for dotnet Excel libraries</h1>
              <p className="mt-1.5 text-sm text-ink2">
                Read/write performance and memory across .NET Excel libraries. Lower is better on both measures — shorter bars are faster / leaner.
                See the <a className="text-link hover:underline" href="results.html">full result tables</a> and the <a className="text-link hover:underline" href="./">project overview</a>.
              </p>
              <p className="mt-2 text-[12.5px] text-muted">Last run: {model.updated}</p>
              <p className="mt-2 text-[12.5px] text-muted">Versions: {model.libs.map((l) => `${l} ${model.versions[l]}`).join('  ·  ')}</p>
              {snapshots.length > 0 && (
                <p className="mt-2 text-[12.5px] text-muted">{SNAP_MARK} Carried over from an earlier run, not measured here: {snapshots.map(([k, v]) => `${k} (${v})`).join('  ·  ')}</p>)}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-[9px] border border-line bg-track p-[3px]" role="group" aria-label="Measure">{seg('time', 'Speed (ms)')}{seg('mem', 'Memory (MB)')}</div>
              <Link to="/" search={(p) => p} className={nav}>Charts</Link>
              <Link to="/heat" search={(p) => p} className={nav}>Heatmap</Link>
              <Link to="/table" search={(p) => p} className={nav}>Table</Link>
            </div>
          </header>
          {onCharts && (
            <p className="mb-5 mt-3.5 text-[12.5px] text-muted">
              Bars are sorted best → worst within each operation, each panel on its own scale. {hasErr && <>The faint whisker marks the benchmark <b className="text-ink2">error</b> (99.9% CI). </>}
              Hover any bar for detail. Click a library in the list to hide or show it, and pin up to three to colour them; every chart rescales to the libraries still shown.
            </p>)}
          <div className="mt-3 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-6">
            <aside className="mb-4 lg:mb-0">
              <div className="flex flex-wrap items-center gap-1.5 lg:sticky lg:top-16 lg:flex-col lg:items-stretch" role="group" aria-label="Libraries shown">
                <span className="text-[12.5px] text-muted" title="Ordered by overall speed, fastest first">Libraries:</span>
                {libsBySpeed.map((l) => {
                  const isPinned = pinned.includes(l), full = !isPinned && pinned.length >= MAX_PINS
                  return (
                    <div key={l} className="flex items-stretch gap-1">
                      <button type="button" aria-pressed={!hidden.has(l)} onClick={() => toggle(l)}
                        title={hidden.has(l) ? 'Click to show' : active.length <= 1 ? 'At least one library must stay shown' : 'Click to hide'}
                        className="flex-1 rounded-full border border-line bg-surface px-3 py-1 text-left text-[13px] font-medium aria-[pressed=false]:bg-transparent aria-[pressed=false]:text-muted aria-[pressed=false]:line-through lg:rounded-lg">
                        <Swatch color={colorOf(l)} />{labelOf(model, l)}
                      </button>
                      <button type="button" aria-pressed={isPinned} disabled={full} onClick={() => togglePin(l)}
                        aria-label={`Pin ${l}`} title={isPinned ? 'Unpin' : full ? `Unpin one first (up to ${MAX_PINS})` : 'Pin to give it a colour'}
                        className="rounded-lg border border-line px-2 text-[12px] text-muted hover:text-ink disabled:opacity-30 aria-pressed:border-transparent aria-pressed:text-white"
                        style={isPinned ? { background: colorOf(l) } : undefined}>
                        {isPinned ? '●' : '○'}
                      </button>
                    </div>)
                })}
                {commercial.length > 0 && (
                  <button type="button" onClick={toggleCommercial} title={`Show or hide all commercial libraries: ${commercial.join(', ')}`}
                    className="rounded px-1.5 py-1 text-left text-[12.5px] text-link hover:underline">
                    Commercial: <b>{commercialShown === 0 ? 'hidden' : commercialShown === commercial.length ? 'shown' : `${commercialShown}/${commercial.length} shown`}</b>
                  </button>)}
                {pinned.length > 0 && (
                  <button type="button" onClick={() => setSearch({ pin: '' })} className="rounded px-1.5 py-1 text-left text-[12.5px] text-link hover:underline">Unpin all</button>)}
                {hidden.size > 0 && (
                  <button type="button" onClick={() => setSearch({ hide: '' })} className="rounded px-1.5 py-1 text-left text-[12.5px] text-link hover:underline">Show all</button>)}
              </div>
            </aside>
            <main className="min-w-0"><Outlet /></main>
          </div>
        </div>
      </TooltipProvider>
    </AppCtx.Provider>
  )
}

const REPO_URL = 'https://github.com/jafin/XLBench'

function TopBar({ dark, onToggleTheme }: { dark: boolean; onToggleTheme: () => void }) {
  const icon = 'grid size-9 place-items-center rounded-lg text-ink2 hover:bg-track hover:text-ink'
  const themeLabel = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <div className="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-6">
        <a href="./" className="text-[15px] font-semibold tracking-tight hover:text-link">XLBench</a>
        <div className="flex items-center gap-1">
          <a href={REPO_URL} className={icon} aria-label="XLBench on GitHub" title="XLBench on GitHub">
            <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
          </a>
          <button type="button" onClick={onToggleTheme} className={icon} aria-label={themeLabel} title={themeLabel}>
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {dark
                ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></>
                : <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />}
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

/** The note under the bar panels, which differs by measure. */
function Footnote() {
  const measure = rootRoute.useSearch({ select: (s) => s.measure ?? 'time' })
  return (
    <p className="mt-3.5 border-t border-grid pt-3 text-[11.5px] text-muted">
      {measure === 'time'
        ? 'Note: each panel is scaled independently, so a single very slow run (e.g. ClosedXML reading every cell) doesn’t crush the smaller bars. A library marked BENCHMARK INCOMPLETE cannot perform that operation (e.g. a streaming API has no workbook to edit), so it has no result and is always listed last.'
        : 'Note: memory is total managed bytes allocated over the run (not peak working set). A library marked BENCHMARK INCOMPLETE cannot perform that operation, so it has no result and is always listed last.'}
    </p>
  )
}

const rootRoute = createRootRoute({ component: Shell, validateSearch: parseSearch })
const chartsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: () => (<><BarPanels /><Footnote /><DotPlot /><HeadToHead /><TradeOff /></>) })
const heatRoute = createRoute({ getParentRoute: () => rootRoute, path: '/heat', component: Heatmap })
const tableRoute = createRoute({ getParentRoute: () => rootRoute, path: '/table', component: DataTable })

// Hash history: a static host (GitHub Pages) needs no rewrite rules, and the page also opens from file://.
const router = createRouter({
  routeTree: rootRoute.addChildren([chartsRoute, heatRoute, tableRoute]),
  history: createHashHistory(),
})
declare module '@tanstack/react-router' { interface Register { router: typeof router } }

document.documentElement.dataset['theme'] = prefersDark() ? 'dark' : 'light'   // before first paint, so no flash
createRoot(document.getElementById('root')!).render(
  <StrictMode><RouterProvider router={router} /></StrictMode>,
)
