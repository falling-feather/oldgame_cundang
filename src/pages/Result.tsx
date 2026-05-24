import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LEVELS } from '../game/colors'
import { tipsForLevel } from '../game/colorTips'
import { getLevelLabel, getStarsForRun, useGameStore } from '../stores/gameStore'
import { useSettingsStore } from '../stores/settingsStore'

export function Result() {
  const navigate = useNavigate()
  const { level, moves, maxCombo, initLevel } = useGameStore()
  const recordBest = useSettingsStore((s) => s.recordBest)
  const bestMoves = useSettingsStore((s) => s.bestMoves)

  const stars = getStarsForRun(level, moves)
  const best = bestMoves[level]

  useEffect(() => {
    recordBest(level, moves)
  }, [level, moves, recordBest])

  const starDisplay = '★'.repeat(stars) + '☆'.repeat(3 - stars)
  const nextLevel = LEVELS.find((l) => l.level === level + 1)
  const cfg = LEVELS.find((l) => l.level === level)
  const learned = cfg ? tipsForLevel(cfg.pairs) : []

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 p-6 text-center">
      <h2 className="text-3xl font-bold">完成这一关！</h2>
      <p className="text-4xl text-amber-500" aria-label={`${stars} 颗星`}>
        {starDisplay}
      </p>
      <div className="paper-panel w-full p-5 text-left">
        <p className="text-xl">本局步数：{moves}</p>
        <p className="mt-2 text-lg text-[var(--text-muted)]">
          最佳记录：{best !== undefined ? `${best} 步` : '暂无'}
        </p>
        <p className="mt-1 text-lg text-[var(--primary)]">最高连击：x{maxCombo}</p>
        <p className="mt-1 text-base text-[var(--text-muted)]">{getLevelLabel(level)}</p>
      </div>
      {learned.length > 0 && (
        <section className="w-full rounded-xl bg-[var(--hint-bg)] p-4 text-left">
          <h3 className="text-lg font-semibold">本关记忆要点回顾</h3>
          <ul className="mt-2 flex flex-col gap-3 text-sm">
            {learned.map((t) => (
              <li key={t.category + t.memory}>
                <p className="font-medium">{t.category}</p>
                <p className="text-[var(--text-muted)]">{t.tip}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <button
        type="button"
        className="w-full min-h-[56px] rounded-xl bg-[var(--primary)] text-xl font-semibold text-white"
        onClick={() => {
          initLevel(level)
          navigate('/play')
        }}
      >
        再玩一局
      </button>
      {nextLevel ? (
        <button
          type="button"
          className="w-full min-h-[52px] rounded-xl border-2 border-[var(--primary)] bg-white text-lg text-[var(--primary)]"
          onClick={() => {
            initLevel(nextLevel.level)
            navigate('/play')
          }}
        >
          下一关
        </button>
      ) : (
        <Link to="/" className="text-lg text-[var(--primary)] no-underline">
          返回首页
        </Link>
      )}
    </div>
  )
}
