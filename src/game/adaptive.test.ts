import { describe, expect, it } from 'vitest'
import {
  flipBackDelayMs,
  lighthouseAllowance,
  shouldOfferLighthouse,
  shouldSuggestPatterns,
} from './adaptive'

describe('adaptive', () => {
  it('suggests patterns after 3 mismatches', () => {
    expect(shouldSuggestPatterns({ consecutiveMismatches: 2, moves: 5, pairCount: 6 })).toBe(false)
    expect(shouldSuggestPatterns({ consecutiveMismatches: 3, moves: 5, pairCount: 6 })).toBe(true)
  })

  it('offers lighthouse after 5 mismatches', () => {
    expect(shouldOfferLighthouse({ consecutiveMismatches: 4, moves: 8, pairCount: 6 })).toBe(false)
    expect(shouldOfferLighthouse({ consecutiveMismatches: 5, moves: 8, pairCount: 6 })).toBe(true)
  })

  it('relaxed mode has longer flip back and extra lighthouse', () => {
    expect(flipBackDelayMs(true, false)).toBeGreaterThan(flipBackDelayMs(false, false))
    expect(lighthouseAllowance(true, 0)).toBe(2)
    expect(lighthouseAllowance(false, 0)).toBe(1)
  })
})
