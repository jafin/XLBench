import { createContext, useContext } from 'react'
import type { Measure, Model } from './model'

// URL-backed view state (TanStack Router search params): shareable, reload-stable, back-button friendly.
export interface Search { measure: Measure; hide: string; pin: string; a: string; b: string }

/** Libraries the reader can pin; only pinned libraries get a hue, everything else is grey. */
export const MAX_PINS = 3

export interface Ctx {
  model: Model
  search: Search
  active: string[]
  pinned: string[]
  /** A pinned library's hue, or the shared grey. */
  colorOf: (lib: string) => string
  setSearch: (patch: Partial<Search>) => void
}

export const AppCtx = createContext<Ctx | null>(null)
export function useApp(): Ctx {
  const c = useContext(AppCtx)
  if (!c) throw new Error('useApp outside <AppCtx.Provider>')
  return c
}
