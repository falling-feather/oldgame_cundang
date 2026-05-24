import { create } from 'zustand'
import { LEVELS } from '../game/colors'
import {
  allMatched,
  calcStars,
  colorsMatch,
  createDeck,
  faceUpCards,
  flipBack,
  flipCard,
  markMatched,
} from '../game/engine'
import type { CardModel } from '../game/types'

interface GameState {
  level: number
  cards: CardModel[]
  moves: number
  combo: number
  maxCombo: number
  locked: boolean
  lastMatchLabel: string | null
  showMatchToast: boolean
  initLevel: (level: number) => void
  flip: (uid: string) => void
  reset: () => void
}

export const useGameStore = create<GameState>((set, get) => ({
  level: 1,
  cards: [],
  moves: 0,
  combo: 0,
  maxCombo: 0,
  locked: false,
  lastMatchLabel: null,
  showMatchToast: false,

  initLevel: (level) => {
    const cfg = LEVELS.find((l) => l.level === level) ?? LEVELS[0]
    set({
      level: cfg.level,
      cards: createDeck(cfg.pairs),
      moves: 0,
      combo: 0,
      maxCombo: 0,
      locked: false,
      lastMatchLabel: null,
      showMatchToast: false,
    })
  },

  reset: () => {
    const { level } = get()
    get().initLevel(level)
  },

  flip: (uid) => {
    const state = get()
    if (state.locked) return
    const card = state.cards.find((c) => c.uid === uid)
    if (!card || card.matched || card.faceUp) return

    const afterFlip = flipCard(state.cards, uid)
    const open = faceUpCards(afterFlip)

    if (open.length < 2) {
      set({ cards: afterFlip })
      return
    }

    if (open.length > 2) {
      const flipped = flipCard(
        afterFlip.map((c) => ({ ...c, faceUp: false })),
        uid,
      )
      set({ cards: flipCard(flipped, uid) })
      return
    }

    const [a, b] = open
    const moves = state.moves + 1
    set({ cards: afterFlip, moves, locked: true })

    if (colorsMatch(a.colorId, b.colorId)) {
      const matched = markMatched(afterFlip, [a.uid, b.uid])
      const combo = state.combo + 1
      const maxCombo = Math.max(state.maxCombo, combo)
      set({
        cards: matched,
        combo,
        maxCombo,
        locked: false,
        lastMatchLabel: a.colorId,
        showMatchToast: true,
      })
      setTimeout(() => set({ showMatchToast: false }), 900)
      if (allMatched(matched)) {
        set({ locked: true })
      }
    } else {
      set({ combo: 0 })
      setTimeout(() => {
        set({
          cards: flipBack(get().cards, [a.uid, b.uid]),
          locked: false,
        })
      }, 700)
    }
  },
}))

export function getLevelLabel(level: number) {
  return LEVELS.find((l) => l.level === level)?.label ?? `第 ${level} 关`
}

export function getStarsForRun(level: number, moves: number) {
  const pairs = LEVELS.find((l) => l.level === level)?.pairs.length ?? 6
  return calcStars(moves, pairs)
}
