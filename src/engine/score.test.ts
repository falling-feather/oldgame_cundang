import { describe, expect, it } from 'vitest'
import { scoreText } from './score'

describe('scoreText', () => {
  it('low score for emotional hype', () => {
    const r = scoreText('震惊！必看内幕，转发赚钱，包治百病！')
    expect(r.total).toBeLessThan(50)
    expect(r.level).toBe('low')
  })

  it('higher score for official tone', () => {
    const r = scoreText('新华社报道，2026年5月10日，北京市发布会通报。')
    expect(r.total).toBeGreaterThan(55)
  })
})
