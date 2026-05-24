import { getTile } from '../game/tiles'
import type { ChapterConfig, TileId } from '../game/types'
import { TileGlyph } from './TileGlyph'

interface Props {
  config: ChapterConfig
  watchlist: TileId[]
  onStart: () => void
}

export function WatchlistIntro({ config, watchlist, onStart }: Props) {
  return (
    <div className="watchlist-overlay fixed inset-0 z-40 flex items-end justify-center bg-black/45 p-4 sm:items-center">
      <div className="watchlist-sheet paper-panel w-full max-w-md p-5">
        <p className="text-sm text-[var(--accent)]">{config.sceneTitle}</p>
        <h2 className="mt-1 text-xl font-bold">今日要认的几样</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text)]">{config.npc}</span>说：{config.npcHint}
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {watchlist.map((id) => {
            const t = getTile(id)
            return (
              <li
                key={id}
                className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[#fffdf8] p-3"
              >
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ background: t.hex }}
                >
                  <TileGlyph glyph={t.glyph} size={36} />
                </span>
                <div className="min-w-0 text-left">
                  <p className="font-semibold">{t.objectName}</p>
                  <p className="text-sm text-[var(--text-muted)]">
                    {t.scene} · {t.label}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          className="mt-5 min-h-[52px] w-full rounded-xl bg-[var(--primary)] text-lg font-semibold text-white"
          onClick={onStart}
        >
          记住了，开始翻牌
        </button>
      </div>
    </div>
  )
}
