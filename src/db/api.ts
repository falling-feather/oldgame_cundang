import { getDb } from './database'
import type { CheckRecord, HospitalVisit, Medicine, TimeSlot } from './types'

export async function listMedicines() {
  return (await getDb()).getAll('medicines')
}

export async function getMedicine(id: string) {
  return (await getDb()).get('medicines', id)
}

export async function saveMedicine(m: Medicine) {
  await (await getDb()).put('medicines', m)
}

export async function listVisits() {
  const visits = await (await getDb()).getAll('visits')
  return visits.sort((a, b) => b.date.localeCompare(a.date))
}

export async function getVisit(id: string) {
  return (await getDb()).get('visits', id)
}

export async function saveVisit(v: HospitalVisit) {
  await (await getDb()).put('visits', v)
}

export async function getChecksForDate(date: string) {
  const all = await (await getDb()).getAll('checks')
  return all.filter((c) => c.date === date)
}

export async function toggleCheck(medicineId: string, slot: TimeSlot, date: string) {
  const db = await getDb()
  const id = `${date}-${medicineId}-${slot}`
  const existing = await db.get('checks', id)
  if (existing) {
    await db.delete('checks', id)
    return false
  }
  const rec: CheckRecord = { id, date, medicineId, slot }
  await db.put('checks', rec)
  return true
}

export async function getVerifyForVisit(visitId: string) {
  const all = await (await getDb()).getAll('verify')
  return all.filter((v) => v.visitId === visitId)
}

export function verifyId(visitId: string, medicineId: string) {
  return `${visitId}:${medicineId}`
}

export async function setVerify(visitId: string, medicineId: string, checked: boolean) {
  await (await getDb()).put('verify', {
    id: verifyId(visitId, medicineId),
    visitId,
    medicineId,
    checked,
  })
}

export async function setAllVerify(visitId: string, medicineIds: string[], checked: boolean) {
  for (const medicineId of medicineIds) {
    await setVerify(visitId, medicineId, checked)
  }
}

export function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

export function mealLabel(m: Medicine) {
  const map = { before: '饭前', after: '饭后', any: '不限', bedtime: '睡前' }
  return map[m.mealTiming]
}

export const SLOT_LABELS: Record<TimeSlot, string> = {
  morning: '早上',
  noon: '中午',
  evening: '晚上',
  bedtime: '睡前',
}
