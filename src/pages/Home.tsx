import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import appIcon from '../assets/app-icon.png'
import heroUi from '../assets/hero-ui.jpg'
import dailyTips from '../data/dailyTips.json'
import { fetchNewsTips, type NewsTip } from '../providers/newsfeed'
import { useQuizStore } from '../stores/quizStore'

export function Home() {
  const navigate = useNavigate()
  const startRound = useQuizStore((s) => s.startRound)
  const bestScore = useQuizStore((s) => s.bestScore)
  const [tips, setTips] = useState<NewsTip[]>([])
  const [heroReady, setHeroReady] = useState(false)

  const todayTip = useMemo(() => {
    const day = new Date().getDate()
    return dailyTips[day % dailyTips.length]
  }, [])

  useEffect(() => {
    void fetchNewsTips().then(setTips)
  }, [])

  const begin = () => {
    startRound()
    navigate('/play')
  }

  return (
    <div className="flex flex-1 flex-col gap-5 p-5">
      <header>
        <div className="home-title-lockup">
          <img src={appIcon} alt="" width="160" height="160" className="home-app-icon" />
          <div>
            <p className="text-sm font-medium text-[var(--muted)]">情景判断闯关版</p>
            <h1 className="mt-1 text-3xl font-bold leading-tight">谣言侦探闯关</h1>
          </div>
        </div>
        <p className="mt-2 text-[var(--muted)]">读一段生活场景，判断它更像谣言、诈骗，还是可信信息。</p>
      </header>

      <section className="quest-hero overflow-hidden">
        <img
          src={heroUi}
          alt=""
          width="1400"
          height="800"
          className={`quest-hero-image hero-media w-full object-cover object-top ${heroReady ? 'is-loaded' : ''}`}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onLoad={() => setHeroReady(true)}
        />
        <div className="p-4">
          <p className="text-sm font-semibold text-[var(--accent)]">看线索，不抢答</p>
          <p className="mt-1 text-xl font-bold">每题都有场景、选项和解析，练的是判断过程。</p>
        </div>
      </section>

      <section className="case-card p-4">
        <p className="text-sm text-[var(--accent)]">每日侦探贴士</p>
        <p className="mt-1 text-lg font-semibold">{todayTip.title}</p>
        <p className="mt-2 text-[var(--muted)]">{todayTip.body}</p>
      </section>

      <section className="case-card p-5">
        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <span className="rounded-lg bg-[#f6f2e8] px-2 py-3">每局 8 题</span>
          <span className="rounded-lg bg-[#f6f2e8] px-2 py-3">3 次机会</span>
          <span className="rounded-lg bg-[#f6f2e8] px-2 py-3">三选一解析</span>
        </div>
        {bestScore > 0 && <p className="mt-4 text-center text-[var(--accent)]">历史最高得分：{bestScore}</p>}
      </section>

      <button type="button" className="btn-primary w-full" onClick={begin}>
        开始闯关
      </button>

      <section className="case-card p-4">
        <h2 className="mb-2 text-lg font-semibold">资讯雷达</h2>
        <ul className="flex flex-col gap-3">
          {tips.map((t) => (
            <li key={t.url + t.title}>
              <a href={t.url} target="_blank" rel="noreferrer" className="block no-underline text-[var(--ink)]">
                <p className="font-medium">{t.title}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{t.summary}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
