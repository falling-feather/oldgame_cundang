import type { CardModel, TileId } from './types'

let uidCounter = 0
function nextUid() {
  uidCounter += 1
  return `c-${uidCounter}`
}

export function createDeck(pairTiles: TileId[]): CardModel[] {
  const cards: CardModel[] = []
  for (const tileId of pairTiles) {
    cards.push({ uid: nextUid(), tileId, matched: false, faceUp: false })
    cards.push({ uid: nextUid(), tileId, matched: false, faceUp: false })
  }
  return shuffle(cards)
}

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function tilesMatch(a: TileId, b: TileId): boolean {
  return a === b
}

export function allMatched(cards: CardModel[]): boolean {
  return cards.length > 0 && cards.every((c) => c.matched)
}

export function flipCard(cards: CardModel[], uid: string): CardModel[] {
  return cards.map((c) => (c.uid === uid && !c.matched ? { ...c, faceUp: true } : c))
}

export function markMatched(cards: CardModel[], uids: string[]): CardModel[] {
  const set = new Set(uids)
  return cards.map((c) => (set.has(c.uid) ? { ...c, matched: true, faceUp: true, ripple: false } : c))
}

export function flipBack(cards: CardModel[], uids: string[]): CardModel[] {
  const set = new Set(uids)
  return cards.map((c) => (set.has(c.uid) && !c.matched ? { ...c, faceUp: false } : c))
}

export function faceUpCards(cards: CardModel[]): CardModel[] {
  return cards.filter((c) => c.faceUp && !c.matched)
}

export function revealAll(cards: CardModel[]): CardModel[] {
  return cards.map((c) => (c.matched ? c : { ...c, faceUp: true }))
}

export function hideUnmatched(cards: CardModel[]): CardModel[] {
  return cards.map((c) => (c.matched ? c : { ...c, faceUp: false, ripple: false }))
}

/** Reveal every hidden card of one tile type for a moment */
export function revealTileType(cards: CardModel[], tileId: TileId): CardModel[] {
  return cards.map((c) =>
    !c.matched && c.tileId === tileId ? { ...c, faceUp: true, ripple: true } : c,
  )
}

export function calcStars(moves: number, pairCount: number): number {
  const ideal = pairCount * 2
  if (moves <= ideal + 2) return 3
  if (moves <= ideal + 8) return 2
  return 1
}

export function suggestReview(moves: number, pairCount: number): boolean {
  return moves > pairCount * 4
}

export function pickLighthousePair(cards: CardModel[], cols: number): string[] | null {
  const hidden = cards.filter((c) => !c.matched && !c.faceUp)
  if (hidden.length < 2) return null

  const byRow = new Map<number, CardModel[]>()
  cards.forEach((c, i) => {
    if (c.matched) return
    const row = Math.floor(i / cols)
    const list = byRow.get(row) ?? []
    list.push(c)
    byRow.set(row, list)
  })

  for (const rowCards of byRow.values()) {
    const tileCounts = new Map<TileId, CardModel[]>()
    for (const c of rowCards) {
      const list = tileCounts.get(c.tileId) ?? []
      list.push(c)
      tileCounts.set(c.tileId, list)
    }
    for (const pair of tileCounts.values()) {
      if (pair.length >= 2) return [pair[0].uid, pair[1].uid]
    }
  }

  if (hidden.length >= 2) return [hidden[0].uid, hidden[1].uid]
  return null
}

export function applyLighthouse(cards: CardModel[], uids: string[]): CardModel[] {
  const set = new Set(uids)
  return cards.map((c) => (set.has(c.uid) ? { ...c, lighthouse: true } : { ...c, lighthouse: false }))
}

export function clearLighthouse(cards: CardModel[]): CardModel[] {
  return cards.map((c) => ({ ...c, lighthouse: false }))
}

export function resetUidCounter() {
  uidCounter = 0
}
