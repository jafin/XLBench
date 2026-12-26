// One parsed block as a TanStack Charts definition: horizontal bars, library names on the y axis,
// the value at each bar end and the multiple of the best in a column on the right.
import { barX, defineChart, text } from '@tanstack/charts'
import { decorative } from '@tanstack/charts/mark/decorative'
import { scaleBand } from '@tanstack/charts/scales/band'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { tooltip } from '@tanstack/charts/tooltip'
import { fmtX } from '../model'
import type { BarChart } from './parse'

export const ROW_HEIGHT = 24
// A generous width per character at the chart's 13px font, to place the multiples clear of the values.
const CHAR_WIDTH = 7.5

// The same precision the publisher rounds to (ChartNumber in src/XLBench/Program.cs).
export const fmtValue = (v: number, unit: BarChart['unit']) =>
  `${v.toLocaleString('en-US', { maximumFractionDigits: v >= 100 ? 0 : v >= 10 ? 1 : 2 })} ${unit}`

export function defineBars({ unit, rows }: BarChart) {
  const best = Math.min(...rows.map((r) => r.value))
  const max = Math.max(...rows.map((r) => r.value))
  const bestLabels = new Set(rows.filter((r) => r.value === best).map((r) => r.label))
  const times = (v: number) => (best > 0 ? fmtX(v / best) : '')
  const paint = (r: BarChart['rows'][number]) => (r.value === best ? 'var(--xlb-best)' : 'var(--xlb-bar)')
  const timesOffset = (fmtValue(max, unit).length + times(max).length) * CHAR_WIDTH + 18

  const valueLabels = (labelled: BarChart['rows'], fontWeight: number) =>
    decorative(text(labelled, { x: 'value', y: 'label', text: (r) => fmtValue(r.value, unit), anchor: 'start', dx: 8, fontWeight }))

  return defineChart(
    {
      marks: [
        // The stroke keeps a bar visible when its length rounds to less than a pixel.
        barX(rows, { x: 'value', y: 'label', fill: paint, stroke: paint, strokeWidth: 2, radius: 2 }),
        valueLabels(rows.filter((r) => r.value === best), 700),
        valueLabels(rows.filter((r) => r.value !== best), 400),
        decorative(text(rows, {
          x: () => max, y: 'label', text: (r) => times(r.value), anchor: 'end', dx: timesOffset, fill: 'var(--xlb-muted)',
        })),
      ],
      scales: {
        x: { scale: scaleLinear, axis: false },
        y: {
          scale: () => scaleBand<string>().paddingInner(0.45).paddingOuter(0.2),
          axis: {
            line: false,
            ticks: { size: 0, padding: 8 },
            tickLabels: { thin: false, fontSize: 12.5, opacity: 1, fontWeight: ({ value }) => (bestLabels.has(value) ? 700 : 400) },
          },
        },
      },
      margin: { top: 0, bottom: 0 },
      theme: { foreground: 'currentColor', muted: 'currentColor' },
    },
    {
      // Anywhere along a row focuses it, so the thin bars do not have to be hit.
      focus: 'nearest-y',
      maxFocusDistance: Number.POSITIVE_INFINITY,
      tooltip: {
        use: tooltip,
        content: ([point]) => ({
          title: point?.datum.label,
          rows: point ? [{ label: unit === 'ms' ? 'Time' : 'Allocated', value: `${point.datum.value.toLocaleString('en-US', { maximumFractionDigits: 20 })} ${unit}` }] : [],
        }),
      },
    },
  )
}
