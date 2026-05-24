import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsState {
  highContrast: boolean
  largeText: boolean
  colorBlindPatterns: boolean
  practiceMode: boolean
  bestMoves: Record<number, number>
  setHighContrast: (v: boolean) => void
  setLargeText: (v: boolean) => void
  setColorBlindPatterns: (v: boolean) => void
  setPracticeMode: (v: boolean) => void
  recordBest: (level: number, moves: number) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      highContrast: false,
      largeText: false,
      colorBlindPatterns: true,
      practiceMode: false,
      bestMoves: {},
      setHighContrast: (highContrast) => set({ highContrast }),
      setLargeText: (largeText) => set({ largeText }),
      setColorBlindPatterns: (colorBlindPatterns) => set({ colorBlindPatterns }),
      setPracticeMode: (practiceMode) => set({ practiceMode }),
      recordBest: (level, moves) => {
        const prev = get().bestMoves[level]
        if (prev === undefined || moves < prev) {
          set({ bestMoves: { ...get().bestMoves, [level]: moves } })
        }
      },
    }),
    { name: 'color-match-settings' },
  ),
)
