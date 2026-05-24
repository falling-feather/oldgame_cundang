import type { CardModel, TileId } from './types'

/** Briefly peek one random hidden card of a given tile type (ripple combo reward) */
export function applyRipplePeek(cards: CardModel[], tileId: TileId): CardModel[] {
  const hidden = cards.filter((c) => !c.matched && !c.faceUp && c.tileId === tileId)
  if (hidden.length === 0) return cards
  const pick = hidden[Math.floor(Math.random() * hidden.length)]
  return cards.map((c) => (c.uid === pick.uid ? { ...c, ripple: true, faceUp: true } : c))
}

export function clearRipple(cards: CardModel[]): CardModel[] {
  return cards.map((c) =>
    c.ripple && !c.matched ? { ...c, ripple: false, faceUp: false } : { ...c, ripple: false },
  )
}

export function dewFromCombo(combo: number): number {
  if (combo < 2) return 0
  if (combo === 2) return 1
  if (combo === 3) return 2
  return 3
}

export const DEW_SPEND_PEEK = 4
