import { mealLabel } from '../db/api'
import type { HospitalVisit, Medicine } from '../db/types'

export function buildSummary(meds: Medicine[], visits: HospitalVisit[]) {
  const lines = ['【用药摘要】', `生成时间：${new Date().toLocaleString('zh-CN')}`, '']
  for (const v of visits) {
    lines.push(`## ${v.date} ${v.hospital ?? '就诊'}`)
    const vm = meds.filter((m) => m.hospitalVisitId === v.id && m.enabled)
    for (const m of vm) {
      lines.push(`- ${m.name}：${m.dosage}，${m.frequency}，${mealLabel(m)}`)
      if (m.notes) lines.push(`  备注：${m.notes}`)
    }
    lines.push('')
  }
  lines.push('（本工具仅供记录参考，用药请遵医嘱。）')
  return lines.join('\n')
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}
