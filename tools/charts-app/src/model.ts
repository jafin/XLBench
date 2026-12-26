// The payload's shape as types, and the derived model every view reads.
// scripts/prepare-data.mjs checks the payload at build time; these types keep the code that reads it honest.

export interface Scenario {
  key: string
  label: string
  libraries: string[]
  snapshotOf?: (string | null)[]
  timeMs: (number | null)[]
  allocMb: (number | null)[]
  errorMs?: (number | null)[]
  stdDevMs?: (number | null)[]
  dnf?: boolean[]
}

export interface Payload {
  updated: string
  versions: Record<string, string>
  commercial?: string[]
  snapshots?: Record<string, string>
  scenarios: Scenario[]
}

export type Measure = 'time' | 'mem'

export interface Op { key: string; tag: string; title: string }
export interface Cell { lib: string; op: string; time: number | null; mem: number | null; err: number | null; sd: number | null; dnf: boolean }

export interface Model {
  updated: string
  versions: Record<string, string>
  libs: string[]
  colors: Record<string, string>
  ops: Op[]
  cells: Cell[]
  byOp: Record<string, Record<string, Cell>>
  snaps: Record<string, string>
  commercial: string[]
}

export const SNAP_MARK = '⧗'
/** Stopped at the time limit: there is no number, which is not the same as being unable to run. */
export const DNF = 'DNF'

export function buildModel(p: Payload): Model {
  const libs = Object.keys(p.versions)
  const colors = Object.fromEntries(libs.map((l, i) => [l, `var(--s${(i % 10) + 1})`]))
  const ops: Op[] = p.scenarios.map((s) => {
    const parts = s.label.split('·')
    return parts.length > 1
      ? { key: s.key, tag: parts[0]!.trim(), title: parts.slice(1).join('·').trim() }
      : { key: s.key, tag: '', title: s.label }
  })
  const cells: Cell[] = p.scenarios.flatMap((s) =>
    s.libraries.map((lib, i) => ({
      lib, op: s.key, time: s.timeMs[i] ?? null, mem: s.allocMb[i] ?? null, err: s.errorMs?.[i] ?? null, sd: s.stdDevMs?.[i] ?? null,
      dnf: s.dnf?.[i] ?? false,
    })))
  const byOp: Model['byOp'] = {}
  for (const c of cells) (byOp[c.op] ??= {})[c.lib] = c
  return { updated: p.updated, versions: p.versions, libs, colors, ops, cells, byOp,
    snaps: p.snapshots ?? {}, commercial: p.commercial ?? [] }
}

export const isNum = (v: number | null | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0
export const labelOf = (m: Model, lib: string) => (lib in m.snaps ? `${lib} ${SNAP_MARK}` : lib)

export const fmtMs = (v: number) =>
  v >= 1000 ? `${(v / 1000).toLocaleString(undefined, { maximumFractionDigits: 2 })} s`
            : `${v.toLocaleString(undefined, { maximumFractionDigits: v < 10 ? 1 : 0 })} ms`
export const fmtMB = (v: number) => `${v.toLocaleString(undefined, { maximumFractionDigits: v < 100 ? 1 : 0 })} MB`
export const fmtX = (r: number) =>
  r < 1.005 ? '1×' : r < 10 ? `${r.toFixed(r < 1.95 ? 2 : 1)}×` : `${Math.round(r).toLocaleString()}×`
/** How far a result is behind the best one: a percentage below 2×, a multiple of the best from there up. */
export const fmtBehind = (r: number) => {
  const pct = (r - 1) * 100
  return r >= 2 ? fmtX(r) : pct < 0.05 ? null : `+${pct >= 10 ? Math.round(pct) : pct.toFixed(1)}%`
}
export const fmtVal = (m: Measure, v: number | null) => (v == null ? '—' : m === 'time' ? fmtMs(v) : fmtMB(v))
