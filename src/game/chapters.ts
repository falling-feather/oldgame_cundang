import { getGardenChapter } from './garden'
import type { ChapterConfig, TileId } from './types'

const CH1: TileId[] = ['cup-red', 'sun-yellow', 'sky-blue', 'leaf-green', 'orange-fruit', 'grape-purple']
const CH2: TileId[] = ['tea-red-light', 'tea-red-dark', 'sky-blue-light', 'sky-blue-dark', 'grass-green-light', 'grass-green-dark']
const CH3: TileId[] = [
  'cup-red',
  'sun-yellow',
  'sky-blue',
  'leaf-green',
  'orange-fruit',
  'grape-purple',
  'pond-cyan',
  'rose-pink',
]
const CH4: TileId[] = [
  'cup-red',
  'sun-yellow',
  'sky-blue',
  'leaf-green',
  'orange-fruit',
  'grape-purple',
  'pond-cyan',
  'rose-pink',
  'pot-brown',
  'stone-gray',
  'bamboo-teal',
  'night-navy',
]

function buildChapter(
  chapter: number,
  label: string,
  subtitle: string,
  cols: number,
  rows: number,
  pairs: TileId[],
  unlockAfter?: number,
): ChapterConfig {
  const meta = getGardenChapter(chapter)
  return {
    chapter,
    label,
    subtitle,
    cols,
    rows,
    pairs,
    unlockAfter,
    sceneTitle: meta.sceneTitle,
    npc: meta.npc,
    npcHint: meta.npcHint,
    journalTitle: meta.journalTitle,
    modifier: meta.modifier,
    watchlistCount: meta.watchlistCount,
  }
}

export const CHAPTERS: ChapterConfig[] = [
  buildChapter(1, '晨光小院', '廊下 · 先认六样', 3, 4, CH1),
  buildChapter(2, '花影辨色', '井台 · 深浅对照', 3, 4, CH2, 2),
  buildChapter(3, '午后凉亭', '凉亭 · 八样齐', 4, 4, CH3, 3),
  buildChapter(4, '暮色庭院', '穿堂 · 十样全', 4, 5, CH4, 4),
  buildChapter(5, '温习回廊', '回廊 · 短板再认', 3, 4, CH1, 2),
]

export function getChapter(chapter: number): ChapterConfig {
  return CHAPTERS.find((c) => c.chapter === chapter) ?? CHAPTERS[0]
}

export function buildReviewPairs(weakTiles: TileId[], fallback: TileId[] = CH1): TileId[] {
  const pool = weakTiles.length >= 4 ? weakTiles : fallback
  const unique = [...new Set(pool)]
  const shuffled = [...unique].sort(() => Math.random() - 0.5)
  const count = Math.min(6, Math.max(4, shuffled.length))
  let picked = shuffled.slice(0, count)
  while (picked.length < 4) {
    const extra = fallback.find((id) => !picked.includes(id))
    if (!extra) break
    picked = [...picked, extra]
  }
  return picked.slice(0, 6)
}

export function pickWatchlist(pairs: TileId[], count: number): TileId[] {
  const shuffled = [...pairs].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, pairs.length))
}
