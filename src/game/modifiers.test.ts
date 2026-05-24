import { describe, expect, it } from 'vitest'
import { applyRipplePeek, clearRipple, dewFromCombo, DEW_SPEND_PEEK } from './modifiers'
import { createDeck, resetUidCounter } from './engine'

describe('modifiers', () => {
  it('dewFromCombo scales with combo', () => {
    expect(dewFromCombo(1)).toBe(0)
    expect(dewFromCombo(2)).toBe(1)
    expect(dewFromCombo(4)).toBe(3)
  })

  it('DEW_SPEND_PEEK is affordable threshold', () => {
    expect(DEW_SPEND_PEEK).toBe(4)
  })

  it('ripple peek flips one hidden card briefly', () => {
    resetUidCounter()
    const deck = createDeck(['cup-red', 'sun-yellow'])
    const peeked = applyRipplePeek(deck, 'cup-red')
    expect(peeked.some((c) => c.ripple && c.faceUp)).toBe(true)
    const cleared = clearRipple(peeked)
    expect(cleared.every((c) => !c.ripple && (!c.matched ? !c.faceUp : true))).toBe(true)
  })
})
