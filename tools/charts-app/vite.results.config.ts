// Builds ../../docs/results-charts.js: one classic script, styles included, that the results pages load
// with a plain <script> tag. A separate build because vite.config.ts inlines everything into charts.html.
import { defineConfig } from 'vite'
import { onwarn, preactConfig } from './vite.config.ts'

export default defineConfig({
  ...preactConfig,
  publicDir: false,
  build: {
    outDir: '../../docs',
    emptyOutDir: false,
    rollupOptions: { onwarn },
    lib: {
      entry: 'src/results/main.tsx',
      formats: ['iife'],
      name: 'XlbResultsCharts',
      fileName: () => 'results-charts.js',
    },
  },
})
