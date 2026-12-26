// Built to docs/results-charts.js (vite.results.config.ts). Redraws the results pages' Mermaid
// comparison charts with TanStack Charts. Without this script the pages show the Mermaid source.
import { Chart } from '@tanstack/charts/react'
import { createRoot } from 'react-dom/client'
import { defineBars, fmtValue, ROW_HEIGHT } from './definition'
import { parseXyChart, type BarChart } from './parse'
import css from './results.css?inline'

function ResultsChart({ chart }: { chart: BarChart }) {
  return (
    <figure className="xlb-chart">
      <figcaption>{chart.title}</figcaption>
      <Chart
        definition={defineBars(chart)}
        height={chart.rows.length * ROW_HEIGHT}
        ariaLabel={chart.title}
        ariaDescription={`Lower is better. ${chart.rows.map((r) => `${r.label}: ${fmtValue(r.value, chart.unit)}`).join('; ')}.`}
      />
    </figure>
  )
}

let styled = false
for (const block of document.querySelectorAll('.language-mermaid')) {
  const chart = parseXyChart((block.querySelector('code') ?? block).textContent ?? '')
  if (!chart) continue
  if (!styled) {
    document.head.append(Object.assign(document.createElement('style'), { textContent: css }))
    styled = true
  }
  const host = document.createElement('div')
  // Jekyll emits either <pre><code class="language-mermaid"> or a wrapper div with that class.
  ;(block.closest('pre') ?? block).replaceWith(host)
  createRoot(host).render(<ResultsChart chart={chart} />)
}
