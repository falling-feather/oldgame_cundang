import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ComfortPreset = 'standard' | 'relaxed'

interface SettingsState {
  highContrast: boolean
  largeText: boolean
  colorBlindPatterns: boolean
  practiceMode: boolean
  reducedMotion: boolean
  voiceEnabled: boolean
  comfortPreset: ComfortPreset
  setHighContrast: (v: boolean) => void
  setLargeText: (v: boolean) => void
  setColorBlindPatterns: (v: boolean) => void
  setPracticeMode: (v: boolean) => void
  setReducedMotion: (v: boolean) => void
  setVoiceEnabled: (v: boolean) => void
  setComfortPreset: (v: ComfortPreset) => void
  applyRelaxedPreset: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      highContrast: false,
      largeText: false,
      colorBlindPatterns: true,
      practiceMode: false,
      reducedMotion: false,
      voiceEnabled: false,
      comfortPreset: 'standard',
      setHighContrast: (highContrast) => set({ highContrast }),
      setLargeText: (largeText) => set({ largeText }),
      setColorBlindPatterns: (colorBlindPatterns) => set({ colorBlindPatterns }),
      setPracticeMode: (practiceMode) => set({ practiceMode }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setVoiceEnabled: (voiceEnabled) => set({ voiceEnabled }),
      setComfortPreset: (comfortPreset) => set({ comfortPreset }),
      applyRelaxedPreset: () =>
        set({
          comfortPreset: 'relaxed',
          highContrast: true,
          largeText: true,
          colorBlindPatterns: true,
          practiceMode: true,
          reducedMotion: false,
        }),
    }),
    { name: 'garden-color-settings' },
  ),
)

export function isRelaxed() {
  return useSettingsStore.getState().comfortPreset === 'relaxed'
}
