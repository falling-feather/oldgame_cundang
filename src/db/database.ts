import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { CheckRecord, HospitalVisit, Medicine, VerifyRecord } from './types'

interface MedDB extends DBSchema {
  medicines: { key: string; value: Medicine }
  visits: { key: string; value: HospitalVisit }
  checks: { key: string; value: CheckRecord }
  verify: { key: string; value: VerifyRecord }
}

let dbPromise: Promise<IDBPDatabase<MedDB>> | null = null

export function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<MedDB>('medicine-cabinet', 2, {
      upgrade(db, oldVersion) {
        if (oldVersion < 1) {
          db.createObjectStore('medicines', { keyPath: 'id' })
          db.createObjectStore('visits', { keyPath: 'id' })
          db.createObjectStore('checks', { keyPath: 'id' })
          db.createObjectStore('verify', { keyPath: 'id' })
        }
        if (oldVersion === 1) {
          for (const name of ['medicines', 'visits', 'checks', 'verify'] as const) {
            if (!db.objectStoreNames.contains(name)) {
              db.createObjectStore(name, { keyPath: 'id' })
            }
          }
        }
      },
    })
  }
  return dbPromise
}

export async function seedIfEmpty() {
  const db = await getDb()

  const v1: HospitalVisit = {
    id: 'v1',
    date: '2026-05-10',
    hospital: '市第一医院',
    medicineIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'],
  }
  const v2: HospitalVisit = {
    id: 'v2',
    date: '2026-04-02',
    hospital: '社区卫生服务中心',
    medicineIds: ['m7', 'm8', 'm9'],
  }
  const v3: HospitalVisit = {
    id: 'v3',
    date: '2026-03-15',
    hospital: '市中医院',
    medicineIds: ['m10', 'm11', 'm12'],
  }
  const v4: HospitalVisit = {
    id: 'v4',
    date: '2026-02-18',
    hospital: '市第二医院骨科门诊',
    medicineIds: ['m13', 'm14', 'm15', 'm16', 'm17', 'm18'],
  }

  const meds: Medicine[] = [
    {
      id: 'm1',
      name: '阿司匹林肠溶片',
      dosage: '每次 1 片',
      frequency: '每日 1 次',
      mealTiming: 'after',
      slots: ['morning'],
      startDate: '2026-05-10',
      hospitalVisitId: 'v1',
      notes: '预防心脑血管问题，请遵医嘱服用。',
      enabled: true,
    },
    {
      id: 'm2',
      name: '二甲双胍片',
      dosage: '每次 1 片',
      frequency: '每日 2 次',
      mealTiming: 'after',
      slots: ['morning', 'evening'],
      startDate: '2026-05-10',
      hospitalVisitId: 'v1',
      enabled: true,
    },
    {
      id: 'm3',
      name: '氨氯地平片',
      dosage: '每次 1 片',
      frequency: '每日 1 次',
      mealTiming: 'any',
      slots: ['morning'],
      startDate: '2026-05-10',
      hospitalVisitId: 'v1',
      enabled: true,
    },
    {
      id: 'm4',
      name: '奥美拉唑肠溶胶囊',
      dosage: '每次 1 粒',
      frequency: '每日 1 次',
      mealTiming: 'before',
      slots: ['morning'],
      startDate: '2026-05-10',
      hospitalVisitId: 'v1',
      enabled: true,
    },
    {
      id: 'm5',
      name: '维生素 D 软胶囊',
      dosage: '每次 1 粒',
      frequency: '每日 1 次',
      mealTiming: 'after',
      slots: ['noon'],
      startDate: '2026-05-10',
      hospitalVisitId: 'v1',
      enabled: true,
    },
    {
      id: 'm6',
      name: '辛伐他汀片',
      dosage: '每次 1 片',
      frequency: '每日 1 次',
      mealTiming: 'bedtime',
      slots: ['bedtime'],
      startDate: '2026-05-10',
      hospitalVisitId: 'v1',
      enabled: true,
    },
    {
      id: 'm7',
      name: '复方丹参滴丸',
      dosage: '每次 10 丸',
      frequency: '每日 3 次',
      mealTiming: 'after',
      slots: ['morning', 'noon', 'evening'],
      startDate: '2026-04-02',
      hospitalVisitId: 'v2',
      enabled: true,
    },
    {
      id: 'm8',
      name: '钙尔奇 D 片',
      dosage: '每次 1 片',
      frequency: '每日 1 次',
      mealTiming: 'any',
      slots: ['evening'],
      startDate: '2026-04-02',
      hospitalVisitId: 'v2',
      enabled: true,
    },
    {
      id: 'm9',
      name: '氯吡格雷片',
      dosage: '每次 1 片',
      frequency: '每日 1 次',
      mealTiming: 'any',
      slots: ['morning'],
      startDate: '2026-04-02',
      hospitalVisitId: 'v2',
      notes: '遵医嘱服用，不要自行加减。',
      enabled: true,
    },
    {
      id: 'm10',
      name: '布洛芬缓释胶囊',
      dosage: '每次 1 粒',
      frequency: '必要时',
      mealTiming: 'after',
      slots: ['noon'],
      startDate: '2026-03-15',
      hospitalVisitId: 'v3',
      notes: '疼痛时服用，不宜长期连续使用。',
      enabled: true,
    },
    {
      id: 'm11',
      name: '氯雷他定片',
      dosage: '每次 1 片',
      frequency: '每日 1 次',
      mealTiming: 'any',
      slots: ['evening'],
      startDate: '2026-03-15',
      hospitalVisitId: 'v3',
      enabled: true,
    },
    {
      id: 'm12',
      name: '银杏叶片',
      dosage: '每次 2 片',
      frequency: '每日 3 次',
      mealTiming: 'after',
      slots: ['morning', 'noon', 'evening'],
      startDate: '2026-03-15',
      hospitalVisitId: 'v3',
      enabled: true,
    },
    {
      id: 'm13',
      name: '塞来昔布胶囊',
      dosage: '每次 1 粒',
      frequency: '每日 1 次',
      mealTiming: 'after',
      slots: ['noon'],
      startDate: '2026-02-18',
      endDate: '2026-02-25',
      hospitalVisitId: 'v4',
      notes: '疼痛明显时按医嘱服用，胃部不适及时咨询医生。',
      enabled: false,
    },
    {
      id: 'm14',
      name: '碳酸钙 D3 片',
      dosage: '每次 1 片',
      frequency: '每日 2 次',
      mealTiming: 'after',
      slots: ['morning', 'evening'],
      startDate: '2026-02-18',
      hospitalVisitId: 'v4',
      notes: '与部分药物同服可能影响吸收，间隔时间请遵医嘱。',
      enabled: true,
    },
    {
      id: 'm15',
      name: '骨化三醇软胶囊',
      dosage: '每次 1 粒',
      frequency: '每日 1 次',
      mealTiming: 'after',
      slots: ['morning'],
      startDate: '2026-02-18',
      hospitalVisitId: 'v4',
      enabled: true,
    },
    {
      id: 'm16',
      name: '缬沙坦胶囊',
      dosage: '每次 1 粒',
      frequency: '每日 1 次',
      mealTiming: 'any',
      slots: ['morning'],
      startDate: '2026-02-18',
      hospitalVisitId: 'v4',
      notes: '每日固定时间服用，血压异常请记录后咨询医生。',
      enabled: true,
    },
    {
      id: 'm17',
      name: '蒙脱石散',
      dosage: '每次 1 袋',
      frequency: '必要时',
      mealTiming: 'any',
      slots: ['noon'],
      startDate: '2026-02-18',
      hospitalVisitId: 'v4',
      notes: '与其他药物同用时请按医嘱错开。',
      enabled: false,
    },
    {
      id: 'm18',
      name: '外用扶他林乳胶剂',
      dosage: '患处薄涂',
      frequency: '每日 2 次',
      mealTiming: 'any',
      slots: ['morning', 'evening'],
      startDate: '2026-02-18',
      hospitalVisitId: 'v4',
      notes: '外用药请单独放置，避免和口服药混放。',
      enabled: true,
    },
  ]

  const visits = [v1, v2, v3, v4]
  const tx = db.transaction(['medicines', 'visits'], 'readwrite')
  const medicineStore = tx.objectStore('medicines')
  const visitStore = tx.objectStore('visits')

  for (const medicine of meds) {
    const existing = await medicineStore.get(medicine.id)
    if (!existing) await medicineStore.put(medicine)
  }

  for (const visit of visits) {
    const existing = await visitStore.get(visit.id)
    if (!existing) await visitStore.put(visit)
  }

  await tx.done
}

export async function clearAll() {
  const db = await getDb()
  await db.clear('medicines')
  await db.clear('visits')
  await db.clear('checks')
  await db.clear('verify')
}
