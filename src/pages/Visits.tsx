import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listMedicines, listVisits } from '../db/api'
import type { HospitalVisit } from '../db/types'

export function Visits() {
  const [visits, setVisits] = useState<HospitalVisit[]>([])
  const [counts, setCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    void (async () => {
      const v = await listVisits()
      setVisits(v)
      const meds = await listMedicines()
      const c: Record<string, number> = {}
      v.forEach((visit) => {
        c[visit.id] = meds.filter((m) => visit.medicineIds.includes(m.id)).length
      })
      setCounts(c)
    })()
  }, [])

  return (
    <div className="flex flex-1 flex-col gap-3 p-4">
      <Link to="/" className="text-[var(--primary)] no-underline">← 返回首页</Link>
      <h2 className="text-2xl font-bold">就诊记录</h2>
      <ul className="flex flex-col gap-3">
        {visits.map((v) => (
          <li key={v.id} className="panel p-4">
            <p className="font-semibold">{v.date} · {v.hospital}</p>
            <p className="mt-1 text-[var(--text-muted)]">{counts[v.id] ?? 0} 种药品</p>
            <Link to="/verify" className="mt-3 inline-flex min-h-[42px] items-center rounded-lg bg-[var(--primary)] px-4 text-white no-underline">
              去核对
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
