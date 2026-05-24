import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import appIcon from '../assets/app-icon.png'
import heroUi from '../assets/hero-ui.jpg'
import { MedicineFlowVisual } from '../components/MedicineFlowVisual'
import safetyTips from '../data/safetyTips.json'
import { getChecksForDate, listMedicines, todayStr } from '../db/api'
import type { Medicine, TimeSlot } from '../db/types'

const slotLabels: Record<TimeSlot, string> = {
  morning: '早',
  noon: '午',
  evening: '晚',
  bedtime: '睡前',
}

const slotOrder: TimeSlot[] = ['morning', 'noon', 'evening', 'bedtime']

export function Home() {
  const [meds, setMeds] = useState<Medicine[]>([])
  const [done, setDone] = useState(0)
  const [total, setTotal] = useState(0)
  const [slotStats, setSlotStats] = useState<Record<TimeSlot, { total: number; done: number }>>({
    morning: { total: 0, done: 0 },
    noon: { total: 0, done: 0 },
    evening: { total: 0, done: 0 },
    bedtime: { total: 0, done: 0 },
  })

  const tip = useMemo(() => {
    const day = new Date().getDate()
    return safetyTips[day % safetyTips.length]
  }, [])

  useEffect(() => {
    void (async () => {
      const list = (await listMedicines()).filter((m) => m.enabled)
      setMeds(list)
      const slots = list.flatMap((m) => m.slots.map(() => 1))
      setTotal(slots.length)
      const checks = await getChecksForDate(todayStr())
      setDone(checks.length)
      const nextStats = slotOrder.reduce(
        (acc, slot) => ({ ...acc, [slot]: { total: 0, done: 0 } }),
        {} as Record<TimeSlot, { total: number; done: number }>,
      )
      list.forEach((m) => {
        m.slots.forEach((slot) => {
          nextStats[slot].total += 1
        })
      })
      checks.forEach((check) => {
        nextStats[check.slot].done += 1
      })
      setSlotStats(nextStats)
    })()
  }, [])

  const progress = total ? Math.round((done / total) * 100) : 0

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <header className="flex items-start justify-between gap-3">
        <div className="home-title-lockup">
          <img src={appIcon} alt="" width="160" height="160" className="home-app-icon" />
          <div>
            <p className="text-sm text-[var(--text-muted)]">李阿姨的就诊后核对</p>
            <h1 className="text-3xl font-bold leading-tight">药箱管家</h1>
          </div>
        </div>
        <Link to="/settings" className="rounded-full bg-white px-4 py-3 text-sm text-[var(--primary)] no-underline shadow-sm">
          设置
        </Link>
      </header>

      <section className="med-hero overflow-hidden">
        <img src={heroUi} alt="" width="1400" height="800" className="hero-media w-full object-cover object-top" />
        <div className="p-4">
          <p className="text-sm font-semibold text-[var(--primary)]">回家第一步</p>
          <p className="mt-1 text-xl font-bold">把药袋、处方和今日提醒对在一起。</p>
          <p className="mt-2 text-[var(--text-muted)]">核对药名、用量、次数和饭前饭后，家人也能一起看。</p>
        </div>
      </section>

      <section className="panel p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-[var(--text-muted)]">今日用药完成</p>
            <p className="mt-1 text-4xl font-bold text-[var(--primary)]">
              {done}/{total}
            </p>
          </div>
          <p className="text-2xl font-semibold">{progress}%</p>
        </div>
        <div className="mt-4 h-3 rounded-full bg-[#dfe6df]">
          <div className="h-3 rounded-full bg-[var(--primary)]" style={{ width: `${progress}%` }} />
        </div>
      </section>

      <section className="panel medicine-rhythm p-4" aria-label="今日用药节律">
        <div className="medicine-rhythm-layout">
          <div className="medicine-visual-card">
            <MedicineFlowVisual />
          </div>
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-[var(--text-muted)]">今日时间轴</p>
                <p className="font-semibold">按早中晚睡前逐格核对</p>
              </div>
              <span className="rounded-full bg-[#eef6f2] px-3 py-2 text-sm text-[var(--primary)]">
                {progress}%
              </span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {slotOrder.map((slot) => {
                const stat = slotStats[slot]
                const slotPct = stat.total ? Math.round((stat.done / stat.total) * 100) : 0
                return (
                  <div key={slot} className="medicine-rhythm-step">
                    <span>{slotLabels[slot]}</span>
                    <strong>
                      {stat.done}/{stat.total}
                    </strong>
                    <i style={{ height: `${Math.max(slotPct, stat.total ? 16 : 6)}%` }} />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-[var(--primary)]/20 bg-white p-4">
        <p className="text-sm font-semibold text-[var(--primary)]">用药小贴士</p>
        <p className="mt-1 text-lg font-medium">{tip.title}</p>
        <p className="mt-2 text-[var(--text-muted)]">{tip.body}</p>
      </section>

      <div className="home-actions-grid grid grid-cols-2 gap-3">
        <Link
          to="/today"
          className="home-action home-action-primary"
        >
          <span className="text-2xl">今日</span>
          <span className="text-sm font-normal opacity-90">逐项打勾</span>
        </Link>
        <Link
          to="/wizard"
          className="home-action home-action-outline"
        >
          <span className="text-2xl font-semibold">录入</span>
          <span className="text-sm">新增药品</span>
        </Link>
        <Link
          to="/verify"
          className="home-action home-action-paper min-h-[86px]"
        >
          <span>药袋核对</span>
        </Link>
        <Link
          to="/visits"
          className="home-action home-action-paper min-h-[86px]"
        >
          <span>就诊记录</span>
        </Link>
      </div>

      <p className="text-center text-sm text-[var(--text-muted)]">共有 {meds.length} 种药品在药箱中</p>
    </div>
  )
}
