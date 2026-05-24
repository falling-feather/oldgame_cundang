import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  SLOT_LABELS,
  getChecksForDate,
  listMedicines,
  mealLabel,
  todayStr,
  toggleCheck,
} from '../db/api'
import type { Medicine, TimeSlot } from '../db/types'

export function Today() {
  const [slot, setSlot] = useState<TimeSlot>('morning')
  const [meds, setMeds] = useState<Medicine[]>([])
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const load = async () => {
    const list = (await listMedicines()).filter((m) => m.enabled && m.slots.includes(slot))
    setMeds(list)
    const checks = await getChecksForDate(todayStr())
    setChecked(new Set(checks.filter((c) => c.slot === slot).map((c) => c.medicineId)))
  }

  useEffect(() => {
    void load()
  }, [slot])

  const onToggle = async (id: string) => {
    await toggleCheck(id, slot, todayStr())
    await load()
  }

  return (
    <div className="flex flex-1 flex-col gap-3 p-4">
      <Link to="/" className="text-[var(--primary)] no-underline">
        ← 返回首页
      </Link>
      <h2 className="text-2xl font-bold">今日用药</h2>
      <div className="grid grid-cols-4 gap-2">
        {(Object.keys(SLOT_LABELS) as TimeSlot[]).map((s) => (
          <button
            key={s}
            type="button"
            className={`min-h-[44px] rounded-lg text-sm ${slot === s ? 'bg-[var(--primary)] text-white' : 'bg-white'}`}
            onClick={() => setSlot(s)}
          >
            {SLOT_LABELS[s]}
          </button>
        ))}
      </div>
      <ul className="flex flex-col gap-2">
        {meds.map((m) => {
          const done = checked.has(m.id)
          return (
            <li key={m.id}>
              <button
                type="button"
                className={`flex w-full min-h-[78px] items-center gap-3 rounded-xl px-4 text-left ${done ? 'bg-[var(--ok)]' : 'bg-white'}`}
                onClick={() => void onToggle(m.id)}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-sm font-bold ${done ? 'bg-[var(--primary)] text-white' : 'border-2 border-[#9cc8b8]'}`}
                >
                  {done ? '✓' : ''}
                </span>
                <span>
                  <span className="block text-lg font-semibold">{m.name}</span>
                  <span className="text-sm text-[var(--text-muted)]">
                    {m.dosage} · {mealLabel(m)}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {meds.length === 0 && <p className="panel p-4 text-center text-[var(--text-muted)]">这个时段没有待服用的药。</p>}
    </div>
  )
}
