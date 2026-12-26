// The bar panels (small multiples) and the raw data table.
import { useMemo, useState } from 'react'
import { createColumnHelper, tableFeatures, useTable } from '@tanstack/react-table'
import { useApp } from './ctx'
import { DNF, fmtBehind, fmtMB, fmtVal, isNum, labelOf, type Cell, type Measure, type Op } from './model'
import { TipHead, TipLine, TipSub, useTip } from './tooltip'

const valOf = (m: Measure, c: Cell) => (m === 'time' ? c.time : c.mem)

export function Swatch({ color }: { color: string }) {
  return <i className="mr-1.5 inline-block size-2.5 rounded-[3px] align-baseline shadow-[0_0_0_1px_var(--line)_inset]" style={{ background: color }} />
}

/** Small multiples: one panel per operation, bars sorted best to worst, each on its own scale. */
export function BarPanels() {
  const { model, search, active, colorOf } = useApp()
  const tip = useTip()
  const m = search.measure
  const [hover, setHover] = useState<string | null>(null)   // "op|lib": every other row dims, as on the current page
  const rowProps = (key: string, content: () => React.ReactNode) => ({
    onMouseEnter: () => setHover(key),
    onMouseMove: (e: React.MouseEvent) => tip.show(e, content()),
    onMouseLeave: () => { setHover(null); tip.hide() },
  })
  const dim = (key: string) => (hover !== null && hover !== key ? 'opacity-[.28]' : '')
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {model.ops.map((op) => {
        const cells = model.byOp[op.key] ?? {}
        const rows = active.map((l) => cells[l]).filter((c): c is Cell => !!c && isNum(valOf(m, c)))
          .sort((a, b) => valOf(m, a)! - valOf(m, b)!)
        if (!rows.length) return null
        const max = Math.max(...rows.map((c) => valOf(m, c)!))
        const best = valOf(m, rows[0]!)!
        const missing = active.filter((l) => !rows.some((c) => c.lib === l))
        return (
          <section key={op.key} className="rounded-2xl border border-line bg-surface p-4">
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-muted">{op.tag}</div>
            <h2 className="text-sm font-semibold">{op.title}</h2>
            <p className="mb-3 mt-2 text-xs text-ink2">
              {m === 'time' ? 'Fastest' : 'Leanest'} here: <b className="text-ink">{labelOf(model, rows[0]!.lib)}</b> · {fmtVal(m, best)}
            </p>
            <div className="flex flex-col gap-3">
              {rows.map((c) => {
                const v = valOf(m, c)!
                const behind = fmtBehind(v / best)
                const pct = Math.max((v / max) * 100, 2.2)
                const err = m === 'time' && isNum(c.err) ? c.err : null
                return (
                  <div key={c.lib} className={dim(`${op.key}|${c.lib}`)} {...rowProps(`${op.key}|${c.lib}`, () => <CellTip model={model} cell={c} op={op} />)}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium">{labelOf(model, c.lib)}</span>
                      <span className="tabular-nums text-ink2">{fmtVal(m, v)}{behind && <span className="ml-1 text-muted">({behind})</span>}</span>
                    </div>
                    <div className="relative h-3 rounded bg-track">
                      <div className="absolute inset-y-0 left-0 min-w-[3px] rounded transition-[width] duration-500" style={{ width: `${pct}%`, background: colorOf(c.lib) }} />
                      {err != null && <span className="absolute top-1/2 h-[7px] -translate-y-1/2 border-x-[1.5px] border-muted opacity-60"
                        style={{ left: `${Math.max(((v - err) / max) * 100, 0)}%`, width: `${Math.min(((v + err) / max) * 100, 100) - Math.max(((v - err) / max) * 100, 0)}%` }} />}
                    </div>
                  </div>
                )
              })}
              {missing.map((l) => (
                <div key={l} className={dim(`${op.key}|${l}`)} {...rowProps(`${op.key}|${l}`, () => (
                  <><TipHead swatch={colorOf(l)}>{labelOf(model, l)}</TipHead><TipSub>{op.title}{op.tag ? ` · ${op.tag}` : ''}</TipSub>
                    <div className="text-ink2">{cells[l]?.dnf ? 'Did not finish within the time limit.' : 'No result: this library cannot perform this benchmark.'}</div></>))}>
                  <div className="mb-1 flex justify-between text-xs"><span className="font-medium text-ink2">{labelOf(model, l)}</span><span className="text-[10.5px] font-bold tracking-wider text-muted">{cells[l]?.dnf ? DNF : 'BENCHMARK INCOMPLETE'}</span></div>
                  <div className="hatch h-3 rounded" />
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

// Table v9: features, columns and the table's type live at module scope so they stay referentially stable.
const features = tableFeatures({})
const helper = createColumnHelper<typeof features, Cell>()

/** Raw numbers through TanStack Table. */
export function DataTable() {
  const { model, active } = useApp()
  const data = useMemo(() => model.cells.filter((c) => active.includes(c.lib)), [model, active])
  const columns = useMemo(() => helper.columns([
    helper.accessor('lib', { header: 'Library', cell: (i) => labelOf(model, i.getValue()) }),
    helper.accessor('op', { header: 'Operation', cell: (i) => model.ops.find((o) => o.key === i.getValue())?.title ?? i.getValue() }),
    helper.accessor('time', { header: 'Mean (ms)', cell: (i) => i.getValue()?.toFixed(2) ?? (i.row.original.dnf ? DNF : '—') }),
    helper.accessor('err', { header: 'Error (ms)', cell: (i) => i.getValue()?.toFixed(2) ?? '—' }),
    helper.accessor('mem', { header: 'Allocated (MB)', cell: (i) => i.getValue()?.toFixed(2) ?? '—' }),
  ]), [model])
  const table = useTable({ features, columns, data })
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface p-4">
      <table className="w-full text-[13px]">
        <thead>{table.getHeaderGroups().map((g) => (
          <tr key={g.id}>{g.headers.map((h) => (
            <th key={h.id} className="whitespace-nowrap border-b border-baseline px-3 py-2 text-left font-semibold text-ink2">{h.isPlaceholder ? null : <table.FlexRender header={h} />}</th>))}</tr>))}
        </thead>
        <tbody>{table.getRowModel().rows.map((r) => (
          <tr key={r.id} className="hover:bg-track">{r.getAllCells().map((c) => (
            <td key={c.id} className="whitespace-nowrap border-b border-grid px-3 py-2 tabular-nums"><table.FlexRender cell={c} /></td>))}</tr>))}
        </tbody>
      </table>
    </div>
  )
}

/** What the current page's tooltip showed: mean, error (99.9% CI), standard deviation and allocation. */
function CellTip({ model, cell, op }: { model: import('./model').Model; cell: Cell; op: Op }) {
  const { colorOf } = useApp()
  return (
    <>
      <TipHead swatch={colorOf(cell.lib)}>{labelOf(model, cell.lib)}</TipHead>
      <TipSub>{op.title}{op.tag ? ` · ${op.tag}` : ''}</TipSub>
      <TipLine k="Mean time">{isNum(cell.time) ? `${cell.time.toLocaleString(undefined, { maximumFractionDigits: 0 })} ms` : cell.dnf ? DNF : '—'}</TipLine>
      {isNum(cell.err) && <TipLine k="± Error (99.9% CI)">{cell.err.toLocaleString(undefined, { maximumFractionDigits: 0 })} ms</TipLine>}
      {isNum(cell.sd) && <TipLine k="Std. dev.">{cell.sd.toLocaleString(undefined, { maximumFractionDigits: 1 })} ms</TipLine>}
      {isNum(cell.mem) && <TipLine k="Allocated">{fmtMB(cell.mem)}</TipLine>}
    </>
  )
}
