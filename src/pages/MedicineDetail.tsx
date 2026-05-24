import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMedicine, mealLabel } from '../db/api'
import type { Medicine } from '../db/types'
import { medicineSpeech, speak } from '../utils/speech'

export function MedicineDetail() {
  const { id } = useParams()
  const [med, setMed] = useState<Medicine | null>(null)

  useEffect(() => {
    if (id) void getMedicine(id).then((m) => setMed(m ?? null))
  }, [id])

  if (!med) return <p className="p-5">正在读取药品信息...</p>

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/" className="text-[var(--primary)] no-underline">← 返回首页</Link>
      <section className="panel p-5">
        <p className="text-sm text-[var(--text-muted)]">药品详情</p>
        <h2 className="mt-1 text-2xl font-bold">{med.name}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 text-center">
          <p className="rounded-xl bg-[#eef6f2] p-3">{med.dosage}</p>
          <p className="rounded-xl bg-[#eef6f2] p-3">{med.frequency}</p>
          <p className="rounded-xl bg-[#eef6f2] p-3">{mealLabel(med)}</p>
          <p className="rounded-xl bg-[#eef6f2] p-3">{med.slots.length} 个时段</p>
        </div>
        {med.notes && <p className="mt-4 rounded-xl bg-[var(--warn)] p-3 text-[var(--warn-text)]">{med.notes}</p>}
      </section>
      <button type="button" className="min-h-[52px] rounded-xl bg-[var(--primary)] text-white" onClick={() => speak(medicineSpeech(med))}>
        朗读给我听
      </button>
    </div>
  )
}
