import type { Medicine } from '../db/types'

export interface SafetyWarning {
  type: 'duplicate' | 'frequency' | 'keyword' | 'meal'
  message: string
}

export function checkMedicineSafety(meds: Medicine[], target: Medicine): SafetyWarning[] {
  const warnings: SafetyWarning[] = []
  const sameVisit = meds.filter(
    (m) => m.hospitalVisitId === target.hospitalVisitId && m.id !== target.id && m.enabled,
  )
  if (sameVisit.some((m) => m.name === target.name)) {
    warnings.push({
      type: 'duplicate',
      message: `同一次就诊中已有「${target.name}」，请核对是否重复开药。`,
    })
  }
  const daily = parseInt(target.frequency.replace(/\D/g, ''), 10)
  if (!Number.isNaN(daily) && daily > 4) {
    warnings.push({
      type: 'frequency',
      message: '用药频次较高，建议向医生或药师再次确认。',
    })
  }
  if (target.mealTiming === 'before' && target.slots.includes('bedtime')) {
    warnings.push({
      type: 'meal',
      message: '“饭前”和“睡前”同时出现，请再次确认医生或药师的交代。',
    })
  }
  if (/降压|降糖|抗凝|阿司匹林|氯吡格雷/.test(target.notes ?? target.name)) {
    warnings.push({
      type: 'keyword',
      message: '涉及慢病或抗栓用药，不建议自行停药、加量或和保健品互换。',
    })
  }
  return warnings
}
