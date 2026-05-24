import { Link } from 'react-router-dom'
import appIcon from '../assets/app-icon.png'
import heroUi from '../assets/hero-ui.jpg'
import { COLORS, LEVELS } from '../game/colors'
import { tipsForLevel } from '../game/colorTips'
import { useSettingsStore } from '../stores/settingsStore'

export function Home() {
  const practiceMode = useSettingsStore((s) => s.practiceMode)
  const previewTips = tipsForLevel(LEVELS[0].pairs).slice(0, 4)
  const colorPreview = LEVELS[0].pairs.map((id) => COLORS[id])

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <header className="flex items-start justify-between gap-3">
        <div className="home-title-lockup">
          <img src={appIcon} alt="" width="160" height="160" className="home-app-icon" />
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">色彩记忆训练</p>
            <h1 className="text-[length:var(--font-title)] font-bold leading-tight">色彩记忆配对</h1>
          </div>
        </div>
        <Link
          to="/settings"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm shadow-sm"
          aria-label="设置"
        >
          设置
        </Link>
      </header>

      <section className="hero-sheet overflow-hidden">
        <img src={heroUi} alt="" width="1400" height="800" className="h-56 w-full object-cover object-top" />
        <div className="p-4">
          <p className="text-sm font-medium text-[var(--primary)]">先看颜色，再记位置</p>
          <p className="mt-1 text-xl font-semibold leading-snug">
            翻开两张卡，只有颜色完全相同才会配对消除。
          </p>
          <div className="mt-3 flex items-center gap-2" aria-label="本关颜色">
            {colorPreview.map((c) => (
              <span
                key={c.id}
                className="h-8 w-8 border-2 border-white shadow-sm"
                style={{ background: c.hex, borderRadius: c.pattern === 'circle' ? '999px' : '6px' }}
                title={c.label}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="rule-strip" aria-label="游戏规则">
        <span>3×4 起步</span>
        <span>相近色进阶</span>
        <span>无倒计时</span>
      </section>

      <div className="home-command-row">
        <Link
          to="/play"
          className="flex min-h-[56px] items-center justify-center rounded-xl bg-[var(--primary)] text-xl font-semibold text-white no-underline shadow-sm"
        >
          开始配对
        </Link>

        <button
          type="button"
          className="flex min-h-[52px] items-center justify-center rounded-xl border-2 border-[var(--primary)] bg-white text-lg text-[var(--primary)]"
          onClick={() => useSettingsStore.getState().setPracticeMode(!practiceMode)}
        >
          {practiceMode ? '练习模式：已开启' : '练习模式：已关闭'}
        </button>
      </div>

      <section className="paper-panel p-4">
        <h2 className="text-lg font-semibold">记忆小办法</h2>
        <ul className="mt-2 flex flex-col gap-2 text-sm text-[var(--text-muted)]">
          {previewTips.map((t) => (
            <li key={t.category}>
              <span className="font-medium text-[var(--text)]">{t.category}</span>：{t.memory}
            </li>
          ))}
        </ul>
      </section>

      <p className="text-center text-xs text-[var(--text-muted)]">
        适合每天玩 3 到 5 分钟。若分不清颜色，可在设置中开启色弱纹样。
      </p>
    </div>
  )
}
