import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Board } from '../components/Board'
import { COLORS } from '../game/colors'
import { getColorTip } from '../game/colorTips'
import { allMatched } from '../game/engine'
import type { ColorId } from '../game/types'
import { getLevelLabel, useGameStore } from '../stores/gameStore'
import { useSettingsStore } from '../stores/settingsStore'

export function Play() {
  const navigate = useNavigate()
  const showPattern = useSettingsStore((s) => s.colorBlindPatterns)
  const practiceMode = useSettingsStore((s) => s.practiceMode)

  const { level, cards, moves, combo, locked, showMatchToast, lastMatchLabel, initLevel, flip } =
    useGameStore()

  useEffect(() => {
    if (cards.length === 0) initLevel(level || 1)
  }, [cards.length, initLevel, level])

  useEffect(() => {
    if (allMatched(cards) && cards.length > 0) {
      const timer = setTimeout(() => navigate('/result'), 600)
      return () => clearTimeout(timer)
    }
  }, [cards, navigate])

  const handleFlip = (uid: string) => {
    flip(uid)
  }

  const matchColorId = lastMatchLabel as ColorId | null
  const matchTip = matchColorId ? getColorTip(matchColorId) : null
  const matchLabel = matchColorId ? COLORS[matchColorId]?.label : ''
  const totalPairs = cards.length / 2
  const matchedPairs = cards.filter((card) => card.matched).length / 2
  const progress = totalPairs ? Math.round((matchedPairs / totalPairs) * 100) : 0

  return (
    <div className="flex flex-1 flex-col gap-3 p-4">
      <header className="paper-panel flex items-center justify-between gap-2 p-3">
        <div>
          <h2 className="text-lg font-bold">{getLevelLabel(level)}</h2>
          <p className="text-sm text-[var(--text-muted)]">找出完全相同的颜色</p>
        </div>
        <div className="text-right text-sm text-[var(--text-muted)]">
          <span className="block">步数 {moves}</span>
          <span className="block text-[var(--primary)]">连击 x{combo}</span>
        </div>
        <Link
          to="/"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--border)] text-sm no-underline text-[var(--text)]"
        >
          休息
        </Link>
      </header>

      <section className="memory-progress-strip" aria-label="本关配对进度">
        <div>
          <p className="text-sm text-[var(--text-muted)]">训练节奏</p>
          <p className="font-semibold">
            已配对 {matchedPairs}/{totalPairs || 0} 组
          </p>
        </div>
        <div className="memory-progress-track" aria-hidden>
          <span style={{ width: `${progress}%` }} />
        </div>
        <p className="text-sm text-[var(--primary)]">
          {progress === 100 ? '全部找齐' : `还差 ${Math.max(totalPairs - matchedPairs, 0)} 组`}
        </p>
      </section>

      <Board cards={cards} showPattern={showPattern} onFlip={handleFlip} />

      <p className="rounded-xl bg-[var(--hint-bg)] px-3 py-3 text-center text-[length:var(--font-small)] text-[var(--hint-text)]">
        {practiceMode ? '练习模式：可反复尝试，没有时间限制' : '点击两张卡片，配对相同颜色。相近色也要仔细分清。'}
      </p>

      {showMatchToast && (
        <div
          className="fixed inset-x-4 top-1/3 z-50 mx-auto max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl"
          role="status"
        >
          <p className="text-2xl font-bold text-[var(--success)]">配对成功！</p>
          <p className="mt-2 text-lg font-semibold">{matchTip?.category ?? matchLabel}</p>
          {matchTip && (
            <p className="mt-2 text-left text-sm text-[var(--text-muted)]">
              <span className="text-[var(--primary)]">联想：</span>
              {matchTip.memory}
              <br />
              <span className="text-[var(--success)]">记忆要点：</span>
              {matchTip.tip}
            </p>
          )}
          <p className="mt-2 text-sm text-[var(--primary)]">连击 +1</p>
        </div>
      )}

      {locked && !allMatched(cards) && (
        <p className="sr-only" aria-live="polite">
          请稍等
        </p>
      )}
    </div>
  )
}
