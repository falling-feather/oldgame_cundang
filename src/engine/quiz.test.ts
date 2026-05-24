import { describe, expect, it } from 'vitest'
import cases from '../data/cases.json'
import { checkAnswer, pickRound, rankTitle } from './quiz'

describe('quiz', () => {
  it('pickRound returns requested count', () => {
    expect(pickRound(8)).toHaveLength(8)
  })

  it('pool has expanded cases', () => {
    expect(pickRound(20).length).toBeGreaterThanOrEqual(20)
  })

  it('checkAnswer uses correct flag', () => {
    const c = cases[0]
    const correct = c.options.find((o) => o.correct)!
    expect(checkAnswer(c, correct.id)).toBe(true)
  })

  it('rankTitle tiers', () => {
    expect(rankTitle(10, 5)).toContain('金牌')
  })
})
