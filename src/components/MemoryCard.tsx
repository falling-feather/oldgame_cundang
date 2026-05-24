import { getTile } from '../game/tiles'
import type { CardModel } from '../game/types'
import { PatternOverlay } from './PatternOverlay'
import { TileGlyph } from './TileGlyph'

interface Props {
  card: CardModel
  showPattern: boolean
  reducedMotion: boolean
  onFlip: (uid: string) => void
  shake?: boolean
}

export function MemoryCard({ card, showPattern, reducedMotion, onFlip, shake }: Props) {
  const def = getTile(card.tileId)
  const revealed = card.faceUp || card.matched
  const flipped = revealed
  const label = flipped ? `${def.objectName}，${def.label}` : '花布背面，点击翻开'

  return (
    <button
      type="button"
      className={`memory-card-outer min-h-[var(--card-min-h)] min-w-[72px] flex-1 rounded-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--primary)] ${shake ? 'animate-shake' : ''} ${card.matched ? 'opacity-50' : ''} ${card.lighthouse ? 'ring-4 ring-amber-400' : ''} ${card.ripple ? 'ring-2 ring-sky-300' : ''}`}
      onClick={() => onFlip(card.uid)}
      disabled={card.matched || card.faceUp}
      aria-label={label}
    >
      <span
        className={`memory-card-inner ${flipped && !reducedMotion ? 'is-flipped' : ''} ${flipped && reducedMotion ? 'is-shown' : ''}`}
      >
        <span className="memory-card-face memory-card-back fabric-back" aria-hidden />
        {flipped ? (
          <span
            className="memory-card-face memory-card-front flex flex-col items-center justify-center gap-0.5 p-1 text-center text-white"
            style={{ background: def.hex }}
          >
            {showPattern && <PatternOverlay pattern={def.pattern} />}
            <TileGlyph glyph={def.glyph} size={34} className="relative z-10 drop-shadow-md" />
            <span className="relative z-10 max-w-full truncate px-0.5 text-[11px] font-bold leading-tight drop-shadow">
              {def.objectName}
            </span>
          </span>
        ) : (
          <span className="memory-card-face memory-card-front" aria-hidden />
        )}
      </span>
    </button>
  )
}
