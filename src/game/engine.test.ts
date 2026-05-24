import { describe, expect, it } from 'vitest'
import {
  allMatched,
  calcStars,
  colorsMatch,
  createDeck,
  flipCard,
  markMatched,
  resetUidCounter,
  shuffle,
} from './engine'

describe('engine', () => {
  it('creates paired deck', () => {
    resetUidCounter()
    const deck = createDeck(['red', 'yellow', 'blue', 'green', 'orange', 'purple'])
    expect(deck).toHaveLength(12)
    const counts = deck.reduce(
      (acc, c) => {
        acc[c.colorId] = (acc[c.colorId] ?? 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    Object.values(counts).forEach((n) => expect(n).toBe(2))
  })

  it('shuffle permutes without loss', () => {
    const arr = [1, 2, 3, 4, 5]
    const shuffled = shuffle(arr)
    expect(shuffled.sort()).toEqual(arr.sort())
  })

  it('colorsMatch requires the exact same color', () => {
    expect(colorsMatch('red', 'red')).toBe(true)
    expect(colorsMatch('red', 'red-light')).toBe(false)
    expect(colorsMatch('red-dark', 'red-light')).toBe(false)
    expect(colorsMatch('red', 'blue')).toBe(false)
  })

  it('flip and match flow', () => {
    resetUidCounter()
    let deck = createDeck(['red', 'yellow'])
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
})
