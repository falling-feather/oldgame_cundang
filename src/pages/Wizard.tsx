import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { listMedicines, listVisits, saveMedicine, saveVisit, todayStr } from '../db/api'
import type { MealTiming, Medicine, TimeSlot } from '../db/types'
import { checkMedicineSafety } from '../utils/rules'

const STEPS = ['药名', '用法', '时间', '确认']
const SLOT_OPTIONS: { id: TimeSlot; label: string }[] = [
  { id: 'morning', label: '早上' },
  { id: 'noon', label: '中午' },
  { id: 'evening', label: '晚上' },
  { id: 'bedtime', label: '睡前' },
]

export function Wizard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [dosage, setDosage] = useState('每次 1 片')
  const [frequency, setFrequency] = useState('每日 1 次')
  const [mealTiming, setMealTiming] = useState<MealTiming>('after')
  const [slots, setSlots] = useState<TimeSlot[]>(['morning'])
  const [notes, setNotes] = useState('')
  const [warnings, setWarnings] = useState<string[]>([])

  const toggleSlot = (s: TimeSlot) => {
    setSlots((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))
  }

  const makeDraft = (visitId: string): Medicine => ({
    id: `m-${Date.now()}`,
    name: name.trim(),
    dosage,
    frequency,
    mealTiming,
    slots: slots.length ? slots : ['morning'],
    startDate: todayStr(),
    hospitalVisitId: visitId,
    notes: notes || undefined,
    enabled: true,
  })

  const prepareReview = async () => {
    const visits = await listVisits()
    const visitId = visits[0]?.id ?? '本次就诊'
    const all = await listMedicines()
    const w = checkMedicineSafety(all, makeDraft(visitId))
    setWarnings(w.map((x) => x.message))
    setStep(3)
  }

  const submit = async () => {
    const visits = await listVisits()
    const visit = visits[0] ?? {
      id: `v-${Date.now()}`,
      date: todayStr(),
      hospital: '本次就诊',
      medicineIds: [] as string[],
    }
    const med = makeDraft(visit.id)
    const all = await listMedicines()
    const w = checkMedicineSafety(all, med)
    setWarnings(w.map((x) => x.message))
    await saveMedicine(med)
    visit.medicineIds = [...visit.medicineIds, med.id]
    await saveVisit(visit)
    navigate(`/medicine/${med.id}`)
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/" className="text-[var(--primary)] no-underline">
        ← 返回
      </Link>
      <div>
        <p className="text-sm text-[var(--text-muted)]">第 {step + 1} 步 / 共 {STEPS.length} 步</p>
        <h2 className="text-2xl font-bold">录入药品：{STEPS[step]}</h2>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {STEPS.map((label, i) => (
          <span key={label} className={`h-2 rounded-full ${i <= step ? 'bg-[var(--primary)]' : 'bg-white'}`} />
        ))}
      </div>

      {step === 0 && (
        <label className="flex flex-col gap-2">
          <span className="font-medium">药品名称</span>
          <input
            className="min-h-[56px] rounded-xl border border-[var(--line)] px-4 text-lg"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：阿司匹林肠溶片"
          />
        </label>
      )}
      {step === 1 && (
        <>
          <label className="flex flex-col gap-2">
            <span className="font-medium">每次用量</span>
            <input className="min-h-[52px] rounded-xl border border-[var(--line)] px-4" value={dosage} onChange={(e) => setDosage(e.target.value)} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="font-medium">备注</span>
            <textarea className="min-h-[92px] rounded-xl border border-[var(--line)] p-3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="可写医生叮嘱或注意事项" />
          </label>
        </>
      )}
      {step === 2 && (
        <>
          <label className="flex flex-col gap-2">
            <span className="font-medium">服用频次</span>
            <input className="min-h-[52px] rounded-xl border border-[var(--line)] px-4" value={frequency} onChange={(e) => setFrequency(e.target.value)} />
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['before', 'after', 'any', 'bedtime'] as MealTiming[]).map((m) => (
              <button key={m} type="button" className={`min-h-[46px] rounded-lg ${mealTiming === m ? 'bg-[var(--primary)] text-white' : 'bg-white'}`} onClick={() => setMealTiming(m)}>
                {{ before: '饭前', after: '饭后', any: '不限', bedtime: '睡前' }[m]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {SLOT_OPTIONS.map((s) => (
              <button key={s.id} type="button" className={`rounded-lg px-4 py-3 ${slots.includes(s.id) ? 'bg-[var(--primary)] text-white' : 'bg-white'}`} onClick={() => toggleSlot(s.id)}>
                {s.label}
              </button>
            ))}
          </div>
        </>
      )}
      {step === 3 && (
        <div className="panel p-4">
          <p className="text-lg font-semibold">{name}</p>
          <p className="mt-2 text-[var(--text-muted)]">{dosage} · {frequency}</p>
          {warnings.map((w) => <p key={w} className="mt-2 text-[var(--warn-text)]">{w}</p>)}
        </div>
      )}

      <button
        type="button"
        className="mt-auto min-h-[54px] rounded-xl bg-[var(--primary)] text-lg font-semibold text-white disabled:opacity-45"
        disabled={!name.trim() && step === 0}
        onClick={() => (step < 2 ? setStep(step + 1) : step === 2 ? void prepareReview() : void submit())}
      >
        {step < 3 ? '下一步' : '保存药品'}
      </button>
    </div>
  )
}
