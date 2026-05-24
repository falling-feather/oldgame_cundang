import type { CardModel, ColorId } from './types'

let uidCounter = 0
function nextUid() {
  uidCounter += 1
  return `c-${uidCounter}`
}

export function createDeck(pairColors: ColorId[]): CardModel[] {
  const cards: CardModel[] = []
  for (const colorId of pairColors) {
    cards.push({ uid: nextUid(), colorId, matched: false, faceUp: false })
    cards.push({ uid: nextUid(), colorId, matched: false, faceUp: false })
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

export function colorsMatch(a: ColorId, b: ColorId): boolean {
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
  return cards.map((c) => (set.has(c.uid) ? { ...c, matched: true, faceUp: true } : c))
}

export function flipBack(cards: CardModel[], uids: string[]): CardModel[] {
  const set = new Set(uids)
  return cards.map((c) => (set.has(c.uid) && !c.matched ? { ...c, faceUp: false } : c))
}

export function faceUpCards(cards: CardModel[]): CardModel[] {
  return cards.filter((c) => c.faceUp && !c.matched)
}

export function calcStars(moves: number, pairCount: number): number {
  const ideal = pairCount * 2
  if (moves <= ideal + 2) return 3
  if (moves <= ideal + 8) return 2
  return 1
}

/** Reset uid counter for tests */
export function resetUidCounter() {
  uidCounter = 0
}
