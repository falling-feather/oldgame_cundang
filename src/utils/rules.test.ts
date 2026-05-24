import { describe, expect, it } from 'vitest'
import type { Medicine } from '../db/types'
import { checkMedicineSafety } from './rules'

const baseMedicine: Medicine = {
  id: 'm1',
  name: 'Aspirin',
  dosage: '1 tablet',
  frequency: '1 time daily',
  mealTiming: 'after',
  slots: ['morning'],
  startDate: '2026-05-01',
  hospitalVisitId: 'visit-a',
  enabled: true,
}

describe('checkMedicineSafety', () => {
  it('flags duplicate medicines from the same visit', () => {
    const warnings = checkMedicineSafety(
      [{ ...baseMedicine, id: 'm2' }],
      { ...baseMedicine, id: 'm3' },
    )

    expect(warnings.some((warning) => warning.type === 'duplicate')).toBe(true)
  })

  it('flags high frequency and conflicting meal timing', () => {
    const warnings = checkMedicineSafety([], {
      ...baseMedicine,
      frequency: '5 times daily',
      mealTiming: 'before',
      slots: ['bedtime'],
    })

    expect(warnings.map((warning) => warning.type)).toEqual(expect.arrayContaining(['frequency', 'meal']))
  })

  it('flags chronic-disease or antiplatelet keywords in notes', () => {
    const warnings = checkMedicineSafety([], {
      ...baseMedicine,
      notes: '降压药，遵医嘱服用',
    })

    expect(warnings.some((warning) => warning.type === 'keyword')).toBe(true)
  })
})
