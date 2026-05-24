import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ScoreReport } from '../engine/score'

interface AppState {
  largeText: boolean
  apiEnabled: boolean
  lastReport: ScoreReport | null
  lastText: string
  history: { text: string; score: number; at: string }[]
  setLargeText: (v: boolean) => void
  setApiEnabled: (v: boolean) => void
  saveRun: (text: string, report: ScoreReport) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      largeText: false,
      apiEnabled: false,
      lastReport: null,
      lastText: '',
      history: [],
      setLargeText: (largeText) => set({ largeText }),
      setApiEnabled: (apiEnabled) => set({ apiEnabled }),
      saveRun: (text, report) => {
        const entry = { text: text.slice(0, 80), score: report.total, at: new Date().toISOString() }
        set({
          lastText: text,
          lastReport: report,
          history: [entry, ...get().history].slice(0, 20),
        })
      },
    }),
    { name: 'truth-guard' },
  ),
)
