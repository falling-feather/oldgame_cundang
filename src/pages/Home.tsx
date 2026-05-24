import { Link } from 'react-router-dom'
import { InterfaceIcon } from '../components/InterfaceIcon'
import appIcon from '../assets/app-icon.png'
import heroUi from '../assets/hero-ui.jpg'
import { homeLead, homeRules } from '../game/garden'
import { CHAPTERS } from '../game/chapters'
import { TILES } from '../game/tiles'
import { useProgressStore } from '../stores/progressStore'
import { useSettingsStore } from '../stores/settingsStore'

export function Home() {
  const practiceMode = useSettingsStore((s) => s.practiceMode)
  const dewTotal = useProgressStore((s) => s.dewTotal)
  const streakDays = useProgressStore((s) => s.streakDays)
  const unlockedTiles = useProgressStore((s) => s.unlockedTiles)
  const chapterStats = useProgressStore((s) => s.chapterStats)
  const chapterJournals = useProgressStore((s) => s.chapterJournals)
  const pickDaily = useProgressStore((s) => s.pickDailyChapter)
  const ch1 = CHAPTERS[0]
  const preview = ch1.pairs.slice(0, 3).map((id) => TILES[id])
  const finishedChapters = Object.values(chapterStats).filter((s) => s.completed).length
  const journalCount = Object.keys(chapterJournals).length

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <header className="flex items-start justify-between gap-3">
        <div className="home-title-lockup">
          <img src={appIcon} alt="" width="160" height="160" className="home-app-icon" />
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">王师傅的小院</p>
            <h1 className="text-[length:var(--font-title)] font-bold leading-tight">花色记忆园</h1>
          </div>
        </div>
        <Link
          to="/settings"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text-muted)] no-underline shadow-sm"
          aria-label="设置"
        >
          <InterfaceIcon name="settings" className="h-5 w-5" />
        </Link>
      </header>

      <section className="hero-sheet paper-panel overflow-hidden">
        <img src={heroUi} alt="" width="1400" height="800" className="h-56 w-full object-cover object-center" />
        <div className="p-5">
          <p className="text-sm font-semibold text-[var(--primary)]">认花色，也认生活物</p>
          <p className="story-lead mt-2 text-[length:var(--font-body)] leading-relaxed text-[var(--text)]">
            {homeLead}
          </p>
          <ul className="mt-4 flex flex-col gap-2 border-t border-dashed border-[var(--border)] pt-4 text-sm text-[var(--text-muted)]">
            {homeRules.map((r) => (
              <li key={r} className="flex gap-2">
                <span className="text-[var(--accent)]">·</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="status-chips flex flex-wrap gap-2 text-sm">
        <span className="chip">园露 {dewTotal}</span>
        {streakDays > 0 && <span className="chip">连着来 {streakDays} 天</span>}
        {unlockedTiles.length > 0 && <span className="chip">图鉴 {unlockedTiles.length} 样</span>}
      </div>

      <section className="rule-strip" aria-label="小院规矩">
        <span>先认物</span>
        <span>再配对</span>
        <span>不写死时间</span>
      </section>

      <section className="paper-panel garden-growth p-4" aria-label="小院成长记录">
        <div>
          <p className="text-sm text-[var(--text-muted)]">小院手记</p>
          <h2 className="text-lg font-semibold">认过的物件会留在图鉴里</h2>
        </div>
        <div className="garden-growth-grid">
          <span>
            <strong>{finishedChapters}</strong>
            <em>章完成</em>
          </span>
          <span>
            <strong>{unlockedTiles.length}</strong>
            <em>样物件</em>
          </span>
          <span>
            <strong>{journalCount}</strong>
            <em>篇手记</em>
          </span>
        </div>
      </section>

      <div className="home-command-row">
        <Link
          to="/map"
          className="flex min-h-[56px] items-center justify-center rounded-xl bg-[var(--primary)] text-xl font-semibold text-white no-underline shadow-sm"
        >
          进院子
        </Link>
        <Link
          to={`/play?chapter=${pickDaily()}&daily=1`}
          className="flex min-h-[52px] items-center justify-center rounded-xl border-2 border-[var(--accent)] bg-[#fffaf0] text-lg text-[var(--accent)] no-underline"
        >
          今儿就玩一关
        </Link>
      </div>

      <section className="paper-panel p-4">
        <p className="text-sm text-[var(--text-muted)]">第 1 章廊下常出现的几样</p>
        <ul className="mt-2 flex flex-col gap-2">
          {preview.map((t) => (
            <li key={t.id} className="flex items-center gap-2 text-sm">
              <span className="h-3 w-8 rounded-sm" style={{ background: t.hex }} />
              <span className="font-medium">{t.objectName}</span>
              <span className="text-[var(--text-muted)]">{t.scene}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex gap-3">
        <Link
          to="/album"
          className="flex-1 rounded-xl bg-[var(--hint-bg)] py-3 text-center text-sm font-medium no-underline text-[var(--hint-text)]"
        >
          翻图鉴
        </Link>
        <button
          type="button"
          className="flex-1 rounded-xl border border-[var(--border)] bg-white py-3 text-center text-sm text-[var(--text-muted)]"
          onClick={() => useSettingsStore.getState().setPracticeMode(!practiceMode)}
        >
          {practiceMode ? '练习开着' : '练习关着'}
        </button>
      </div>

      <p className="text-center text-xs text-[var(--text-muted)]">
        眼花就开纹样；拿不准就用园露「照影」同花色（设置里可开舒适模式）。
      </p>
    </div>
  )
}
