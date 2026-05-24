import type { CSSProperties } from 'react'
import { MemoryCard } from './MemoryCard'
import type { CardModel } from '../game/types'

interface Props {
  cards: CardModel[]
  cols: number
  showPattern: boolean
  reducedMotion: boolean
  shakeUids: string[]
  onFlip: (uid: string) => void
}

export function Board({ cards, cols, showPattern, reducedMotion, shakeUids, onFlip }: Props) {
  const rows: CardModel[][] = []
  for (let i = 0; i < cards.length; i += cols) {
    rows.push(cards.slice(i, i + cols))
  }
  const shakeSet = new Set(shakeUids)
  const aria = `${rows.length}行${cols}列花色记忆卡`

  return (
    <div
      className="board-grid flex flex-col gap-2.5"
      role="grid"
      aria-label={aria}
      style={{ '--board-cols': cols } as CSSProperties}
    >
      {rows.map((row, ri) => (
        <div key={ri} className="flex gap-2.5 justify-center" role="row">
          {row.map((card) => (
            <MemoryCard
              key={card.uid}
              card={card}
              showPattern={showPattern}
              reducedMotion={reducedMotion}
              shake={shakeSet.has(card.uid)}
              onFlip={onFlip}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
