import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CaseItem } from '../engine/quiz'
import { checkAnswer, pickRound } from '../engine/quiz'

interface QuizState {
  round: CaseItem[]
  index: number
  score: number
  lives: number
  streak: number
  finished: boolean
  lastExplain: string
  bestScore: number
  startRound: () => void
  answer: (optionId: string) => { correct: boolean; done: boolean }
  reset: () => void
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      round: [],
      index: 0,
      score: 0,
      lives: 3,
      streak: 0,
      finished: false,
      lastExplain: '',
      bestScore: 0,
      startRound: () =>
        set({
          round: pickRound(8),
          index: 0,
          score: 0,
          lives: 3,
          streak: 0,
          finished: false,
          lastExplain: '',
        }),
      answer: (optionId) => {
        const s = get()
        const item = s.round[s.index]
        if (!item || s.finished) return { correct: false, done: true }

        const correct = checkAnswer(item, optionId)
        let { score, lives, streak, index } = s

        if (correct) {
          score += 1 + Math.min(streak, 2)
          streak += 1
        } else {
          lives -= 1
          streak = 0
        }

        const explain = item.explain
        const nextIndex = index + 1
        const done = lives <= 0 || nextIndex >= s.round.length

        const bestScore = Math.max(get().bestScore, score)
        set({
          score,
          lives,
          streak,
          index: done ? index : nextIndex,
          finished: done,
          lastExplain: explain,
          bestScore,
        })

        return { correct, done }
      },
      reset: () =>
        set({
          round: [],
          index: 0,
          score: 0,
          lives: 3,
          streak: 0,
          finished: false,
          lastExplain: '',
        }),
    }),
    { name: 'rumor-detective-quest' },
  ),
)
