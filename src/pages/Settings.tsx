import { Link } from 'react-router-dom'
import { useSettingsStore } from '../stores/settingsStore'

function Toggle({
  label,
  hint,
  value,
  onChange,
}: {
  label: string
  hint?: string
  value: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex min-h-[58px] items-center justify-between gap-4 py-2">
      <span>
        <span className="block text-[length:var(--font-body)] font-medium">{label}</span>
        {hint && <span className="block text-sm text-[var(--text-muted)]">{hint}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        className={`h-8 w-14 shrink-0 rounded-full transition-colors ${value ? 'bg-[var(--primary)]' : 'bg-[var(--border)]'}`}
        onClick={() => onChange(!value)}
      >
        <span
          className={`block h-7 w-7 translate-x-0.5 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-6' : ''}`}
        />
      </button>
    </label>
  )
}

export function Settings() {
  const s = useSettingsStore()

  return (
    <div className="flex flex-1 flex-col gap-4 p-6">
      <header className="flex items-center gap-3">
        <Link to="/" className="text-lg text-[var(--primary)] no-underline">
          ← 返回
        </Link>
        <h1 className="text-2xl font-bold">设置</h1>
      </header>

      <section className="paper-panel p-4">
        <h2 className="mb-3 text-lg font-semibold">舒适一键</h2>
        <button
          type="button"
          className="mb-4 min-h-[52px] w-full rounded-xl bg-[var(--accent)] text-lg font-semibold text-white"
          onClick={() => s.applyRelaxedPreset()}
        >
          开启舒适模式（推荐初次使用）
        </button>
        <button
          type="button"
          className="min-h-[48px] w-full rounded-xl border border-[var(--border)] text-[var(--text-muted)]"
          onClick={() => s.setComfortPreset('standard')}
        >
          恢复标准模式
        </button>
      </section>

      <section className="paper-panel p-4">
        <h2 className="mb-3 text-lg font-semibold">显示与无障碍</h2>
        <div className="flex flex-col divide-y divide-[var(--border)]">
          <Toggle label="高对比模式" hint="让文字和边框更清楚" value={s.highContrast} onChange={s.setHighContrast} />
          <Toggle label="特大字号" hint="放大标题和提示文字" value={s.largeText} onChange={s.setLargeText} />
          <Toggle label="色弱纹样" hint="用纹样辅助识别颜色" value={s.colorBlindPatterns} onChange={s.setColorBlindPatterns} />
          <Toggle label="减少动画" hint="翻牌改为直接显示" value={s.reducedMotion} onChange={s.setReducedMotion} />
          <Toggle label="语音播报" hint="配对成功时朗读" value={s.voiceEnabled} onChange={s.setVoiceEnabled} />
          <Toggle label="练习模式" hint="无时间压力，可反复尝试" value={s.practiceMode} onChange={s.setPracticeMode} />
        </div>
      </section>

      <p className="text-center text-sm text-[var(--text-muted)]">
        老年大学 · 花色记忆园 · 当前模式：{s.comfortPreset === 'relaxed' ? '舒适' : '标准'}
      </p>
    </div>
  )
}
