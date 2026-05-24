import { getTile } from '../game/tiles'
import type { TileId } from '../game/types'
import { TileGlyph } from './TileGlyph'

interface Props {
  tileId: TileId | null
  combo: number
}

export function MatchBanner({ tileId, combo }: Props) {
  if (!tileId) return null
  const t = getTile(tileId)

  return (
    <div className="match-banner" role="status">
      <span
        className="match-banner-icon flex h-10 w-10 items-center justify-center rounded-lg text-white"
        style={{ background: t.hex }}
      >
        <TileGlyph glyph={t.glyph} size={28} />
      </span>
      <div className="min-w-0 flex-1 text-left">
        <p className="font-semibold text-[var(--success)]">找着了 · {t.objectName}</p>
        <p className="truncate text-xs text-[var(--text-muted)]">{t.fragment}</p>
      </div>
      {combo > 1 && <span className="match-banner-combo">连对 {combo}</span>}
    </div>
  )
}
