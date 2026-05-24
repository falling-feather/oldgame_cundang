import { Link } from 'react-router-dom'
import type { ChapterConfig } from '../game/types'

interface Props {
  cfg: ChapterConfig
  unlocked: boolean
  completed: boolean
  bestStars: number
}

const MOD_LABEL: Record<string, string> = {
  watchlist: '先认物',
  echo: '记混提醒',
  ripple: '连对照影',
  review: '短板温习',
}

export function ChapterCard({ cfg, unlocked, completed, bestStars }: Props) {
  const stars = bestStars > 0 ? '★'.repeat(bestStars) + '☆'.repeat(3 - bestStars) : ''

  if (!unlocked) {
    return (
      <div className="chapter-card chapter-card--locked paper-panel p-4 opacity-75">
        <p className="font-semibold text-[var(--text-muted)]">{cfg.label}</p>
        <p className="text-sm text-[var(--text-muted)]">上一处认齐了再来</p>
      </div>
    )
  }

  return (
    <Link
      to={`/play?chapter=${cfg.chapter}`}
      className="chapter-card paper-panel block p-4 no-underline text-[var(--text)] hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs text-[var(--accent)]">{cfg.sceneTitle}</p>
          <p className="text-lg font-bold">{cfg.label}</p>
          <p className="text-sm text-[var(--text-muted)]">{cfg.subtitle}</p>
        </div>
        <span className="rounded-md bg-[var(--hint-bg)] px-2 py-1 text-xs text-[var(--hint-text)]">
          {MOD_LABEL[cfg.modifier] ?? ''}
        </span>
      </div>
      <p className="mt-2 text-sm text-[var(--text-muted)]">{cfg.npc}：{cfg.npcHint}</p>
      <p className="mt-2 text-sm">
        {completed ? (
          <span className="text-[var(--success)]">
            写过记事本 {stars && <span className="text-amber-700">{stars}</span>}
          </span>
        ) : (
          <span className="text-[var(--primary)]">进去认花色 →</span>
        )}
      </p>
    </Link>
  )
}
