import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getVerifyForVisit,
  listMedicines,
  listVisits,
  mealLabel,
  setAllVerify,
  setVerify,
} from '../db/api'
import type { HospitalVisit, Medicine } from '../db/types'

export function Verify() {
  const [visit, setVisit] = useState<HospitalVisit | null>(null)
  const [meds, setMeds] = useState<Medicine[]>([])
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  useEffect(() => {
    void (async () => {
      const visits = await listVisits()
      const v = visits[0]
      if (!v) return
      setVisit(v)
      const all = await listMedicines()
      setMeds(all.filter((m) => v.medicineIds.includes(m.id)))
      const vr = await getVerifyForVisit(v.id)
      const map: Record<string, boolean> = {}
      vr.forEach((r) => {
        map[r.medicineId] = r.checked
      })
      setChecked(map)
    })()
  }, [])

  if (!visit) return <p className="p-5">暂无就诊记录</p>

  const toggle = async (id: string) => {
    const next = !checked[id]
    await setVerify(visit.id, id, next)
    setChecked((c) => ({ ...c, [id]: next }))
  }

  const missing = meds.filter((m) => !checked[m.id])

  return (
    <div className="flex flex-1 flex-col gap-3 p-4">
      <Link to="/" className="text-[var(--primary)] no-underline">
        ← 返回首页
      </Link>
      <h2 className="text-2xl font-bold">药袋核对</h2>
      <p className="text-[var(--text-muted)]">
        {visit.hospital} · {visit.date}
      </p>
      <button
        type="button"
        className="min-h-[48px] rounded-xl bg-[var(--primary)] text-white"
        onClick={() =>
          void setAllVerify(
            visit.id,
            meds.map((m) => m.id),
            true,
          ).then(() => {
            const map: Record<string, boolean> = {}
            meds.forEach((m) => {
              map[m.id] = true
            })
            setChecked(map)
          })
        }
      >
        全部核对完成
      </button>
      <ul className="flex flex-col gap-2">
        {meds.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              className={`w-full min-h-[92px] rounded-lg border-l-4 px-4 py-3 text-left ${checked[m.id] ? 'border-[var(--primary)] bg-[var(--ok)]' : 'border-[#d79a2b] bg-[var(--warn)] text-[var(--warn-text)]'}`}
              onClick={() => void toggle(m.id)}
            >
              <span className="block text-lg font-semibold">
                {checked[m.id] ? '已核对 · ' : '待核对 · '}
                {m.name}
              </span>
              <span className="mt-1 block text-sm">
                {m.dosage} · {m.frequency} · {mealLabel(m)}
              </span>
              {m.notes && <span className="mt-1 block text-sm opacity-80">叮嘱：{m.notes}</span>}
            </button>
          </li>
        ))}
      </ul>
      {missing.length > 0 && (
        <p className="rounded-xl bg-[var(--warn)] p-3 text-[var(--warn-text)]">
          还有 {missing.length} 种药未核对，请对照药袋逐项确认。
        </p>
      )}
    </div>
  )
}
