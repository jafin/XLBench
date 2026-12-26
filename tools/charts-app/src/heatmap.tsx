// The heatmap: operations down, libraries across, each cell a multiple of the best result for its operation.
// Ranking and ratios come from the dot plot's model, so the two charts always agree.
import { Fragment, useState } from 'react'
import type { MouseEvent } from 'react'
import { useApp } from './ctx'
import { dotModel, fmtExact, type DotRow } from './dotplot'
import { DNF, SNAP_MARK, fmtX, isNum, labelOf } from './model'
import { TipHead, TipLine, TipSub, useTip } from './tooltip'

/** Upper bounds of the colour steps; the last step is open-ended. Fixed, so a colour means the same multiple in every row. */
const STEPS = [1.5, 3, 10, 30, 100, 300]
const STEP_LABELS = STEPS.map((hi, i) => `${STEPS[i - 1] ?? 1}–${hi}×`).concat(`${STEPS.at(-1)}×+`)
const stepOf = (ratio: number) => { const i = STEPS.findIndex((hi) => ratio < hi); return i < 0 ? STEPS.length : i }
const stepStyle = (i: number) => ({ background: `var(--heat${i})`, color: `var(--heat${i}-ink)` })

/** Above this share of the mean, the error is large enough to flag in the cell. */
const NOISY = 0.1
const BEST = 'font-bold shadow-[inset_0_0_0_2px_var(--text-primary)]'

const ms = fmtExact('ms'), mb = fmtExact('MB')

export function Heatmap() {
  const { model, search, active } = useApp()
  const tip = useTip()
  const [hover, setHover] = useState<{ op: string; lib: string } | null>(null)
  const m = search.measure
  const { ops, ranked, partial } = dotModel(model, active, m)
  const groups = [
    { title: `Completed all ${ops.length}, best average first`, rows: ranked },
    { title: 'Incomplete, not ranked', rows: partial },
  ].filter((g) => g.rows.length > 0)
  const span = groups.reduce((n, g) => n + g.rows.length, groups.length)   // libraries, gaps between groups, row header
  const best = m === 'time' ? 'fastest' : 'leanest'

  const cell = (row: DotRow, i: number) => {
    const { op, ratio, dnf } = row.pts[i]!
    const c = model.byOp[op.key]?.[row.lib]
    const noisy = m === 'time' && isNum(c?.err) && isNum(c.time) && c.err / c.time > NOISY
    const dim = hover && hover.op !== op.key && hover.lib !== row.lib ? 'opacity-45' : ''
    const events = {
      onMouseEnter: () => setHover({ op: op.key, lib: row.lib }),
      onMouseMove: (e: MouseEvent) => tip.show(e, (
        <>
          <TipHead>{labelOf(model, row.lib)}</TipHead>
          <TipSub>{op.title}{op.tag ? ` · ${op.tag}` : ''}</TipSub>
          {isNum(c?.time) && <TipLine k="Mean time">{ms(c.time)}</TipLine>}
          {isNum(c?.err) && <TipLine k="± Error (99.9% CI)">{ms(c.err)}</TipLine>}
          {isNum(c?.mem) && <TipLine k="Allocated">{mb(c.mem)}</TipLine>}
          {ratio == null && <div className="text-ink2">{dnf ? 'Did not finish within the time limit.' : 'No result for this operation.'}</div>}
          {row.lib in model.snaps && <div className="mt-1 text-[11px] text-muted">{SNAP_MARK} {model.snaps[row.lib]}</div>}
        </>)),
      onMouseLeave: () => { setHover(null); tip.hide() },
    }
    if (ratio == null) {
      return <td key={row.lib} {...events} className={`hatch rounded text-[11px] font-semibold text-muted ${dim}`}>{dnf ? DNF : <span className="sr-only">No result</span>}</td>
    }
    return (
      <td key={row.lib} {...events} style={stepStyle(stepOf(ratio))} className={`h-8 rounded ${ratio === 1 ? BEST : ''} ${dim}`}>
        {fmtX(ratio)}{noisy && ' ±'}
      </td>)
  }

  return (
    <section className="rounded-2xl border border-line bg-surface p-4">
      <h2 className="text-sm font-semibold">{m === 'time' ? 'How many times slower than the fastest?' : 'How many times more memory than the leanest?'}</h2>
      <p className="mt-1 text-[12.5px] text-ink2">Each cell divides a library’s result by the {best} result for that operation among the libraries shown. 1× is best.</p>
      <div className="my-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-ink2">
        <div className="flex flex-wrap gap-0.5">{STEP_LABELS.map((text, i) => <span key={text} className="rounded px-2 py-0.5" style={stepStyle(i)}>{text}</span>)}</div>
        <span><i className={`mr-1.5 inline-block h-3.5 w-6 rounded align-[-2px] ${BEST}`} />Best</span>
        <span><i className="hatch mr-1.5 inline-block h-3.5 w-6 rounded align-[-2px]" />No result</span>
        {m === 'time' && <span><b className="text-ink">±</b> Error above {NOISY * 100}% of the mean</span>}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full table-fixed border-separate border-spacing-0.5 text-center text-[13px] tabular-nums" style={{ minWidth: 140 + 78 * (span - 1) }}>
          <colgroup>
            <col className="w-[132px] md:w-[220px]" />
            {groups.map((g, gi) => <Fragment key={g.title}>{gi > 0 && <col className="w-2" />}{g.rows.map((r) => <col key={r.lib} />)}</Fragment>)}
          </colgroup>
          <thead className="text-xs">
            <tr>
              <td />
              {groups.map((g, gi) => (
                <Fragment key={g.title}>{gi > 0 && <td />}<th scope="colgroup" colSpan={g.rows.length} className="border-b border-baseline pb-1 font-medium text-muted">{g.title}</th></Fragment>))}
            </tr>
            <tr>
              <td />
              {groups.map((g, gi) => (
                <Fragment key={g.title}>{gi > 0 && <td />}{g.rows.map((r) => <th key={r.lib} scope="col" className="px-0.5 pt-1.5 align-bottom font-semibold">{labelOf(model, r.lib)}</th>)}</Fragment>))}
            </tr>
            <tr>
              <th scope="row" className="sticky left-0 z-10 bg-surface text-left font-semibold">Geometric mean</th>
              {groups.map((g, gi) => (
                <Fragment key={g.title}>{gi > 0 && <td />}{g.rows.map((r) => (
                  <td key={r.lib} className="pb-1"><b className="text-[13px]">{r.complete ? fmtX(r.gm) : '—'}</b><div className="text-[11px] text-muted">{r.done} of {ops.length}</div></td>))}</Fragment>))}
            </tr>
          </thead>
          <tbody>
            {ops.map((op, i) => (
              <Fragment key={op.key}>
                {op.tag && op.tag !== ops[i - 1]?.tag && (
                  <tr><th scope="rowgroup" colSpan={span} className="pt-2 text-left text-[11.5px] font-semibold uppercase tracking-wider text-muted"><span className="sticky left-0">{op.tag}</span></th></tr>)}
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-surface pr-2 text-left text-[12.5px] font-medium leading-tight">{op.title}</th>
                  {groups.map((g, gi) => <Fragment key={g.title}>{gi > 0 && <td />}{g.rows.map((r) => cell(r, i))}</Fragment>)}
                </tr>
              </Fragment>))}
          </tbody>
        </table>
      </div>
      {partial.length > 0 && (
        <p className="mt-3 border-t border-grid pt-3 text-[11.5px] text-muted">
          Incomplete libraries have no average: a mean over only the operations they finished would skip the rest.
        </p>)}
    </section>
  )
}
