// The Mermaid block is the data source, so one script serves every results page the publisher writes.

export interface BarChart {
  title: string
  unit: 'ms' | 'MB'
  rows: { label: string; value: number }[]
}

/** Returns null for anything that is not a complete single-series xychart, so the caller leaves it alone. */
export function parseXyChart(source: string): BarChart | null {
  if (!/^\s*xychart-beta\b/m.test(source)) return null
  const title = /^\s*title\s+"(.*)"\s*$/m.exec(source)?.[1]
  const unit = /^\s*y-axis\s+".*\((ms|MB)\)"\s*$/m.exec(source)?.[1] as BarChart['unit'] | undefined
  const labels = parseList(source, 'x-axis')
  const values = parseList(source, 'bar')
  if (!title || !unit || !labels?.length || values?.length !== labels.length) return null
  const rows: BarChart['rows'] = []
  for (const [i, label] of labels.entries()) {
    const value = values[i]
    if (typeof label !== 'string' || typeof value !== 'number' || !(value >= 0)) return null
    rows.push({ label, value })
  }
  return { title, unit, rows }
}

function parseList(source: string, keyword: 'x-axis' | 'bar'): unknown[] | null {
  const list = new RegExp(`^\\s*${keyword}\\s+(\\[.*\\])\\s*$`, 'm').exec(source)?.[1]
  if (!list) return null
  try {
    const parsed: unknown = JSON.parse(list)
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}
