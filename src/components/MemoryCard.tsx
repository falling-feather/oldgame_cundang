import { COLORS } from '../game/colors'
import { getColorTip } from '../game/colorTips'
import type { CardModel } from '../game/types'
import { PatternOverlay } from './PatternOverlay'

interface Props {
  card: CardModel
  showPattern: boolean
  onFlip: (uid: string) => void
  shake?: boolean
}

export function MemoryCard({ card, showPattern, onFlip, shake }: Props) {
  const def = COLORS[card.colorId]
  const tip = getColorTip(card.colorId)
  const revealed = card.faceUp || card.matched
  const flipped = revealed || card.matched

  return (
    <button
      type="button"
      className={`memory-card-outer min-h-[100px] min-w-[78px] flex-1 rounded-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--primary)] ${shake ? 'animate-shake' : ''} ${card.matched ? 'opacity-55' : ''}`}
      onClick={() => onFlip(card.uid)}
      disabled={card.matched || card.faceUp}
      aria-label={flipped ? def.label : '背面卡片，点击翻开'}
    >
      <span className={`memory-card-inner ${flipped ? 'is-flipped' : ''}`}>
        <span className="memory-card-face memory-card-back">查</span>
        {flipped ? (
          <span
            className="memory-card-face memory-card-front flex flex-col items-center justify-center gap-1 p-1 text-center text-xs font-semibold text-white"
            style={{ background: def.hex }}
          >
            {showPattern && <PatternOverlay pattern={def.pattern} />}
            <span className="relative z-10 drop-shadow">{def.label}</span>
            {tip && revealed && (
              <span className="relative z-10 text-[10px] font-normal opacity-95">{tip.category}</span>
            )}
          </span>
        ) : (
          <span className="memory-card-face memory-card-front" aria-hidden />
        )}
      </span>
    </button>
  )
}
