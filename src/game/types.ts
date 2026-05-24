export type PatternId = 'circle' | 'triangle' | 'stripe' | 'diamond' | 'cross' | 'dot'

export type GlyphId =
  | 'teacup'
  | 'sunflower'
  | 'cloud'
  | 'leaf'
  | 'orange'
  | 'grape'
  | 'blossom'
  | 'blossom-dark'
  | 'droplet'
  | 'wave'
  | 'sprout'
  | 'pine'
  | 'fish'
  | 'tulip'
  | 'jar'
  | 'stone'
  | 'bamboo'
  | 'moon'

export type TileId =
  | 'cup-red'
  | 'sun-yellow'
  | 'sky-blue'
  | 'leaf-green'
  | 'orange-fruit'
  | 'grape-purple'
  | 'tea-red-light'
  | 'tea-red-dark'
  | 'sky-blue-light'
  | 'sky-blue-dark'
  | 'grass-green-light'
  | 'grass-green-dark'
  | 'pond-cyan'
  | 'rose-pink'
  | 'pot-brown'
  | 'stone-gray'
  | 'bamboo-teal'
  | 'night-navy'

export type ChapterModifier = 'watchlist' | 'echo' | 'ripple' | 'review'

export interface TileDef {
  id: TileId
  hex: string
  label: string
  glyph: GlyphId
  objectName: string
  scene: string
  pattern: PatternId
  memory: string
  tip: string
  fragment: string
}

export interface CardModel {
  uid: string
  tileId: TileId
  matched: boolean
  faceUp: boolean
  lighthouse?: boolean
  ripple?: boolean
}

export interface ChapterConfig {
  chapter: number
  label: string
  subtitle: string
  sceneTitle: string
  npc: string
  npcHint: string
  journalTitle: string
  modifier: ChapterModifier
  watchlistCount: number
  cols: number
  rows: number
  pairs: TileId[]
  unlockAfter?: number
}

export interface ChapterStats {
  bestStars: number
  bestMoves: number
  completed: boolean
  mismatchStreak: number
}
