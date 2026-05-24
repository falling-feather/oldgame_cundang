import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CHAPTERS } from '../game/chapters'
import type { ChapterStats, TileId } from '../game/types'

interface ProgressState {
  chapterStats: Record<number, ChapterStats>
  unlockedThrough: number
  unlockedTiles: TileId[]
  weakTiles: TileId[]
  dailyDate: string
  dailyChapter: number
  sessionMismatches: number
  dewTotal: number
  streakDays: number
  lastPlayDate: string
  chapterJournals: Record<number, string>
  setSessionMismatches: (n: number) => void
  recordChapterComplete: (chapter: number, moves: number, stars: number, journalText: string) => void
  recordMismatch: (tileIds: [TileId, TileId]) => void
  unlockTile: (id: TileId) => void
  addDew: (amount: number) => void
  spendDew: (amount: number) => boolean
  touchStreak: () => void
  isChapterUnlocked: (chapter: number) => boolean
  pickDailyChapter: () => number
  resetDailyIfNeeded: () => void
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function defaultStats(): ChapterStats {
  return { bestStars: 0, bestMoves: 9999, completed: false, mismatchStreak: 0 }
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      chapterStats: { 1: defaultStats() },
      unlockedThrough: 1,
      unlockedTiles: [],
      weakTiles: [],
      dailyDate: '',
      dailyChapter: 1,
      sessionMismatches: 0,
      dewTotal: 0,
      streakDays: 0,
      lastPlayDate: '',
      chapterJournals: {},

      setSessionMismatches: (sessionMismatches) => set({ sessionMismatches }),

      isChapterUnlocked: (chapter) => {
        const cfg = CHAPTERS.find((c) => c.chapter === chapter)
        if (!cfg) return false
        if (!cfg.unlockAfter) return true
        return get().unlockedThrough >= cfg.unlockAfter
      },

      addDew: (amount) => {
        if (amount <= 0) return
        set({ dewTotal: get().dewTotal + amount })
      },

      spendDew: (amount) => {
        if (get().dewTotal < amount) return false
        set({ dewTotal: get().dewTotal - amount })
        return true
      },

      touchStreak: () => {
        const today = todayKey()
        const last = get().lastPlayDate
        if (last === today) return
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yKey = yesterday.toISOString().slice(0, 10)
        const streakDays = last === yKey ? get().streakDays + 1 : 1
        set({ lastPlayDate: today, streakDays })
      },

      recordChapterComplete: (chapter, moves, stars, journalText) => {
        get().touchStreak()
        const prev = get().chapterStats[chapter] ?? defaultStats()
        const nextStats: ChapterStats = {
          bestStars: Math.max(prev.bestStars, stars),
          bestMoves: Math.min(prev.bestMoves, moves),
          completed: true,
          mismatchStreak: 0,
        }
        const chapterStats = { ...get().chapterStats, [chapter]: nextStats }
        const unlockedThrough = Math.max(get().unlockedThrough, Math.min(chapter + 1, CHAPTERS.length))
        set({
          chapterStats,
          unlockedThrough,
          chapterJournals: { ...get().chapterJournals, [chapter]: journalText },
        })
      },

      recordMismatch: ([a, b]) => {
        const weak = new Set(get().weakTiles)
        weak.add(a)
        weak.add(b)
        set({
          weakTiles: [...weak].slice(-12),
          sessionMismatches: get().sessionMismatches + 1,
        })
      },

      unlockTile: (id) => {
        if (get().unlockedTiles.includes(id)) return
        set({ unlockedTiles: [...get().unlockedTiles, id] })
      },

      pickDailyChapter: () => {
        const date = todayKey()
        if (get().dailyDate === date) return get().dailyChapter
        const seed = date.split('-').reduce((a, b) => a + Number(b), 0)
        const playable = CHAPTERS.filter((c) => get().isChapterUnlocked(c.chapter) && c.chapter !== 5)
        const idx = seed % playable.length
        const chapter = playable[idx]?.chapter ?? 1
        set({ dailyDate: date, dailyChapter: chapter })
        return chapter
      },

      resetDailyIfNeeded: () => {
        if (get().dailyDate !== todayKey()) {
          set({ dailyDate: '', dailyChapter: 1 })
        }
      },
    }),
    { name: 'garden-color-progress-v2' },
  ),
)
