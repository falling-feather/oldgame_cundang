import { Link } from 'react-router-dom'
import { TILES } from '../game/tiles'
import { TileGlyph } from '../components/TileGlyph'
import type { TileId } from '../game/types'
import { useProgressStore } from '../stores/progressStore'

export function Album() {
  const unlocked = useProgressStore((s) => s.unlockedTiles)
  const allIds = Object.keys(TILES) as TileId[]

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <header className="flex items-center gap-3">
        <Link to="/" className="text-lg text-[var(--primary)] no-underline">
          ← 院门口
        </Link>
        <h1 className="text-2xl font-bold">花色图鉴</h1>
      </header>

      <p className="text-sm text-[var(--text-muted)]">
        配对认出的东西会贴进图鉴。{unlocked.length}/{allIds.length} 样。
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {allIds.map((id) => {
          const t = TILES[id]
          const got = unlocked.includes(id)
          return (
            <article
              key={id}
              className={`album-card paper-panel p-3 ${got ? '' : 'album-card--hidden'}`}
            >
              <div
                className="mb-2 flex h-20 items-center justify-center rounded-lg text-white"
                style={{ background: got ? t.hex : 'var(--card-back)' }}
              >
                {got ? <TileGlyph glyph={t.glyph} size={48} /> : <span className="text-2xl text-[var(--text-muted)]">？</span>}
              </div>
              <p className="font-semibold">{got ? t.objectName : '还没认过'}</p>
              {got && (
                <>
                  <p className="text-xs text-[var(--text-muted)]">
                    {t.scene} · {t.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed">{t.memory}</p>
                </>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
