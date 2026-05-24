import { create } from 'zustand'
import { buildReviewPairs, getChapter, pickWatchlist } from '../game/chapters'
import {
  allMatched,
  applyLighthouse,
  clearLighthouse,
  createDeck,
  faceUpCards,
  flipBack,
  flipCard,
  hideUnmatched,
  markMatched,
  pickLighthousePair,
  revealAll,
  revealTileType,
  tilesMatch,
} from '../game/engine'
import { getTile } from '../game/tiles'
import { flipBackDelayMs, lighthouseAllowance, previewDurationMs } from '../game/adaptive'
import { clearRipple, dewFromCombo, DEW_SPEND_PEEK } from '../game/modifiers'
import type { CardModel, ChapterConfig, TileId } from '../game/types'
import { useProgressStore } from './progressStore'
import { useSettingsStore } from './settingsStore'

interface GameState {
  chapter: number
  config: ChapterConfig | null
  cards: CardModel[]
  moves: number
  combo: number
  maxCombo: number
  locked: boolean
  previewing: boolean
  watchlistOpen: boolean
  watchlist: TileId[]
  consecutiveMismatches: number
  lighthouseUsed: number
  matchBanner: { tileId: TileId; combo: number } | null
  lastMismatchNames: string | null
  shakeUids: string[]
  patternSuggest: boolean
  dewThisRun: number
  journalFragments: string[]
  sessionStart: number
  initChapter: (chapter: number, options?: { daily?: boolean }) => void
  flip: (uid: string) => void
  dismissWatchlist: () => void
  runPreview: () => void
  useLighthouse: () => boolean
  spendDewPeek: () => boolean
  dismissPatternSuggest: () => void
  dismissMatchBanner: () => void
  reset: () => void
  getElapsedMinutes: () => number
  buildJournalText: () => string
}

function startWatchlist(cfg: ChapterConfig): { watchlist: TileId[]; watchlistOpen: boolean } {
  if (cfg.modifier === 'review' || cfg.watchlistCount <= 0) {
    return { watchlist: [], watchlistOpen: false }
  }
  return {
    watchlist: pickWatchlist(cfg.pairs, cfg.watchlistCount),
    watchlistOpen: true,
  }
}

export const useGameStore = create<GameState>((set, get) => ({
  chapter: 1,
  config: null,
  cards: [],
  moves: 0,
  combo: 0,
  maxCombo: 0,
  locked: false,
  previewing: false,
  watchlistOpen: false,
  watchlist: [],
  consecutiveMismatches: 0,
  lighthouseUsed: 0,
  matchBanner: null,
  lastMismatchNames: null,
  shakeUids: [],
  patternSuggest: false,
  dewThisRun: 0,
  journalFragments: [],
  sessionStart: Date.now(),

  getElapsedMinutes: () => Math.max(1, Math.round((Date.now() - get().sessionStart) / 60000)),

  buildJournalText: () => {
    const cfg = get().config
    const parts = get().journalFragments
    if (!cfg || parts.length === 0) return ''
    return `${cfg.journalTitle}\n${parts.join('')}`
  },

  initChapter: (chapter, options) => {
    let cfg = getChapter(chapter)
    if (chapter === 5) {
      const weak = useProgressStore.getState().weakTiles
      cfg = { ...cfg, pairs: buildReviewPairs(weak, cfg.pairs) }
    }
    const deck = createDeck(cfg.pairs)
    const wl = startWatchlist(cfg)
    useProgressStore.getState().setSessionMismatches(0)
    set({
      chapter: cfg.chapter,
      config: cfg,
      cards: deck,
      moves: 0,
      combo: 0,
      maxCombo: 0,
      locked: wl.watchlistOpen,
      previewing: false,
      watchlistOpen: wl.watchlistOpen,
      watchlist: wl.watchlist,
      consecutiveMismatches: 0,
      lighthouseUsed: 0,
      matchBanner: null,
      lastMismatchNames: null,
      shakeUids: [],
      patternSuggest: false,
      dewThisRun: 0,
      journalFragments: [],
      sessionStart: Date.now(),
    })
    const relaxed = useSettingsStore.getState().comfortPreset === 'relaxed'
    if (!wl.watchlistOpen && (relaxed || options?.daily)) {
      get().runPreview()
    }
  },

  dismissWatchlist: () => {
    set({ watchlistOpen: false, locked: false })
    const relaxed = useSettingsStore.getState().comfortPreset === 'relaxed'
    if (relaxed) get().runPreview()
  },

  runPreview: () => {
    const { cards, config, watchlistOpen } = get()
    if (!config || cards.length === 0 || watchlistOpen) return
    const relaxed = useSettingsStore.getState().comfortPreset === 'relaxed'
    set({ previewing: true, locked: true, cards: revealAll(cards) })
    setTimeout(() => {
      set({
        cards: hideUnmatched(get().cards),
        previewing: false,
        locked: false,
      })
    }, previewDurationMs(relaxed))
  },

  useLighthouse: () => {
    const { cards, config, lighthouseUsed, locked } = get()
    if (!config || locked) return false
    const relaxed = useSettingsStore.getState().comfortPreset === 'relaxed'
    if (lighthouseAllowance(relaxed, lighthouseUsed) <= 0) return false
    const pair = pickLighthousePair(cards, config.cols)
    if (!pair) return false
    set({
      cards: applyLighthouse(cards, pair),
      lighthouseUsed: lighthouseUsed + 1,
    })
    setTimeout(() => {
      set({ cards: clearLighthouse(get().cards) })
    }, 2400)
    return true
  },

  spendDewPeek: () => {
    const { cards, config, locked, watchlist } = get()
    if (!config || locked || watchlist.length === 0) return false
    if (!useProgressStore.getState().spendDew(DEW_SPEND_PEEK)) return false
    const tileId = watchlist[Math.floor(Math.random() * watchlist.length)]
    set({ locked: true, cards: revealTileType(cards, tileId) })
    setTimeout(() => {
      set({
        cards: hideUnmatched(get().cards),
        locked: false,
      })
    }, 1200)
    return true
  },

  dismissPatternSuggest: () => set({ patternSuggest: false }),
  dismissMatchBanner: () => set({ matchBanner: null }),

  reset: () => {
    get().initChapter(get().chapter)
  },

  flip: (uid) => {
    const state = get()
    if (state.locked || state.previewing || state.watchlistOpen) return
    const card = state.cards.find((c) => c.uid === uid)
    if (!card || card.matched || card.faceUp) return

    const afterFlip = flipCard(state.cards, uid)
    const open = faceUpCards(afterFlip)

    if (open.length < 2) {
      set({ cards: afterFlip })
      return
    }

    if (open.length > 2) return

    const [a, b] = open
    const moves = state.moves + 1
    set({ cards: afterFlip, moves, locked: true })

    const relaxed = useSettingsStore.getState().comfortPreset === 'relaxed'
    const reducedMotion = useSettingsStore.getState().reducedMotion
    const delay = flipBackDelayMs(relaxed, reducedMotion)
    const cfg = state.config

    if (tilesMatch(a.tileId, b.tileId)) {
      const matched = markMatched(afterFlip, [a.uid, b.uid])
      const combo = state.combo + 1
      const maxCombo = Math.max(state.maxCombo, combo)
      const tile = getTile(a.tileId)
      const dewGain = dewFromCombo(combo)
      if (dewGain > 0) {
        useProgressStore.getState().addDew(dewGain)
        set({ dewThisRun: state.dewThisRun + dewGain })
      }
      const fragments = [...state.journalFragments, tile.fragment]
      useProgressStore.getState().unlockTile(a.tileId)

      let cardsNext = matched
      if (cfg?.modifier === 'ripple' && combo >= 3) {
        const peekId = cfg.pairs[Math.floor(Math.random() * cfg.pairs.length)]
        cardsNext = revealTileType(matched, peekId)
        setTimeout(() => {
          set({ cards: clearRipple(get().cards) })
        }, 1100)
      }

      set({
        cards: cardsNext,
        combo,
        maxCombo,
        locked: cfg?.modifier === 'ripple' && combo >= 3,
        consecutiveMismatches: 0,
        matchBanner: { tileId: a.tileId, combo },
        patternSuggest: false,
        journalFragments: fragments,
        lastMismatchNames: null,
      })
      if (cfg?.modifier === 'ripple' && combo >= 3) {
        setTimeout(() => set({ locked: false }), 1150)
      } else {
        set({ locked: false })
      }
      setTimeout(() => {
        if (get().matchBanner?.tileId === a.tileId) set({ matchBanner: null })
      }, 2200)

      const voice = useSettingsStore.getState().voiceEnabled
      if (voice && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(`找着了，${tile.objectName}`)
        u.lang = 'zh-CN'
        u.rate = 0.9
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(u)
      }

      if (allMatched(cardsNext)) set({ locked: true })
    } else {
      const ta = getTile(a.tileId)
      const tb = getTile(b.tileId)
      const mismatches = state.consecutiveMismatches + 1
      useProgressStore.getState().recordMismatch([a.tileId, b.tileId])
      useProgressStore.getState().setSessionMismatches(mismatches)
      const patternSuggest = mismatches >= 3 && !useSettingsStore.getState().colorBlindPatterns
      const echoName =
        cfg?.modifier === 'echo' ? `刚才是「${ta.objectName}」和「${tb.objectName}」，别混了` : null
      set({
        combo: 0,
        consecutiveMismatches: mismatches,
        shakeUids: [a.uid, b.uid],
        patternSuggest,
        lastMismatchNames: echoName,
      })
      setTimeout(() => set({ shakeUids: [], lastMismatchNames: null }), delay + 200)
      setTimeout(() => {
        set({
          cards: flipBack(get().cards, [a.uid, b.uid]),
          locked: false,
        })
      }, delay)
    }
  },
}))

export function getChapterLabel(chapter: number) {
  return getChapter(chapter).label
}
