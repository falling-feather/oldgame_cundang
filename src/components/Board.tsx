import { MemoryCard } from './MemoryCard'
import type { CardModel } from '../game/types'

interface Props {
  cards: CardModel[]
  showPattern: boolean
  onFlip: (uid: string) => void
}

export function Board({ cards, showPattern, onFlip }: Props) {
  const rows: CardModel[][] = []
  for (let i = 0; i < cards.length; i += 4) {
    rows.push(cards.slice(i, i + 4))
  }
  const aria = `${rows.length}乘4记忆卡片`

  return (
    <div className="flex flex-col gap-2.5" role="grid" aria-label={aria}>
      {rows.map((row, ri) => (
        <div key={ri} className="flex gap-2.5 justify-center" role="row">
          {row.map((card) => (
            <MemoryCard key={card.uid} card={card} showPattern={showPattern} onFlip={onFlip} />
          ))}
        </div>
      ))}
    </div>
  )
}
