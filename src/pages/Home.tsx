import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import appIcon from '../assets/app-icon.png'
import heroUi from '../assets/hero-ui.jpg'
import { SourceCheckVisual } from '../components/SourceCheckVisual'
import rumors from '../data/rumors.json'
import sampleTexts from '../data/sampleTexts.json'
import { scoreText } from '../engine/score'
import { useAppStore } from '../stores/appStore'

const traceSteps = [
  { title: '截线索', body: '保留标题、发布时间、账号名' },
  { title: '找出处', body: '查首发和官方通报' },
  { title: '比证据', body: '看是否有可验证来源' },
]

export function Home() {
  const [text, setText] = useState('')
  const navigate = useNavigate()
  const saveRun = useAppStore((s) => s.saveRun)

  const analyze = () => {
    if (!text.trim()) return
    const report = scoreText(text)
    saveRun(text, report)
    navigate('/result')
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <header className="flex items-start justify-between gap-3">
        <div className="home-title-lockup">
          <img src={appIcon} alt="" width="160" height="160" className="home-app-icon" />
          <div>
            <p className="text-sm text-[var(--muted)]">家族群消息 · 先看一眼</p>
            <h1 className="text-3xl font-bold leading-tight">真假信息小助手</h1>
          </div>
        </div>
        <Link to="/settings" className="rounded-full bg-white px-4 py-3 text-sm text-[var(--primary)] no-underline shadow-sm">
          设置
        </Link>
      </header>

      <section className="truth-hero overflow-hidden">
        <img src={heroUi} alt="" width="1400" height="800" className="hero-media w-full object-cover object-top" />
        <div className="p-4">
          <p className="text-sm font-semibold text-[var(--primary)]">来源、时间、证据</p>
          <p className="mt-1 text-xl font-bold">把短视频和群消息拆成可核查的线索。</p>
          <p className="mt-2 text-[var(--muted)]">先生成风险分，再去找首发、官方通报和相似谣言。</p>
        </div>
      </section>

      <section className="panel trace-rail p-4" aria-label="来源追踪流程">
        <div className="trace-rail-layout">
          <div className="trace-visual-card">
            <SourceCheckVisual />
          </div>
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-[var(--muted)]">来源追踪台</p>
                <h2 className="text-lg font-semibold">先拆线索，再判断真伪</h2>
              </div>
              <span className="trace-badge">3步</span>
            </div>
            <div className="mt-3 grid gap-2">
              {traceSteps.map((step, index) => (
                <div key={step.title} className="trace-step">
                  <span>{index + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="panel p-4">
        <label className="font-semibold" htmlFor="source-text">粘贴要判断的文字</label>
        <textarea
          id="source-text"
          className="mt-3 min-h-[138px] w-full resize-none rounded-xl border border-[var(--line)] bg-white p-4 text-lg leading-relaxed outline-none focus:border-[var(--primary)]"
          placeholder="例如：震惊！某种食物千万不能吃，赶紧转给家人..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {sampleTexts.map((s) => (
            <button
              key={s.id}
              type="button"
              className="rounded-full border border-[var(--line)] bg-[#f8faf9] px-3 py-2 text-sm"
              onClick={() => setText(s.text)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      <button
        type="button"
        className="min-h-[54px] rounded-xl bg-[var(--primary)] text-lg font-semibold text-white disabled:opacity-50"
        onClick={analyze}
        disabled={!text.trim()}
      >
        开始鉴别
      </button>

      <section className="panel p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">常见谣言库</h2>
          <Link to="/rumors" className="text-sm text-[var(--primary)] no-underline">全部 {rumors.length} 条</Link>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {rumors.slice(0, 5).map((r) => (
            <li key={r.id}>
              <Link to={`/rumor/${r.id}`} className="block rounded-xl bg-[#f8faf9] p-3 no-underline text-[var(--text)]">
                {r.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Link to="/lessons" className="flex min-h-[52px] items-center justify-center rounded-xl border-2 border-[var(--primary)] bg-white text-lg font-semibold text-[var(--primary)] no-underline">
        进入 5 分钟微课
      </Link>
    </div>
  )
}
