import { describe, expect, it } from 'vitest'
import {
  allMatched,
  calcStars,
  createDeck,
  flipCard,
  markMatched,
  pickLighthousePair,
  resetUidCounter,
  shuffle,
  tilesMatch,
} from './engine'

describe('engine', () => {
  it('creates paired deck', () => {
    resetUidCounter()
    const deck = createDeck(['cup-red', 'sun-yellow', 'sky-blue', 'leaf-green', 'orange-fruit', 'grape-purple'])
    expect(deck).toHaveLength(12)
    const counts = deck.reduce(
      (acc, c) => {
        acc[c.tileId] = (acc[c.tileId] ?? 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    Object.values(counts).forEach((n) => expect(n).toBe(2))
  })

  it('shuffle permutes without loss', () => {
    const arr = [1, 2, 3, 4, 5]
    const shuffled = shuffle(arr)
    expect([...shuffled].sort()).toEqual([...arr].sort())
  })

  it('tilesMatch requires exact id', () => {
    expect(tilesMatch('cup-red', 'cup-red')).toBe(true)
    expect(tilesMatch('tea-red-light', 'tea-red-dark')).toBe(false)
  })

  it('flip and match flow', () => {
    resetUidCounter()
    let deck = createDeck(['cup-red', 'sun-yellow'])
    const ids = deck.map((c) => c.uid)
    deck = flipCard(deck, ids[0])
    deck = flipCard(deck, ids[1])
    expect(deck.filter((c) => c.faceUp)).toHaveLength(2)
    deck = markMatched(deck, ids)
    expect(allMatched(deck)).toBe(true)
  })

  it('calcStars tiers', () => {
    expect(calcStars(12, 6)).toBe(3)
    expect(calcStars(20, 6)).toBe(2)
    expect(calcStars(30, 6)).toBe(1)
  })

  it('pickLighthousePair finds a pair in same row when possible', () => {
    resetUidCounter()
    const deck = createDeck(['cup-red', 'sun-yellow'])
    const pair = pickLighthousePair(deck, 2)
    expect(pair).toHaveLength(2)
  })
})
