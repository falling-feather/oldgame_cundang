import { DEW_SPEND_PEEK } from '../game/modifiers'

interface Props {
  dewTotal: number
  dewThisRun: number
  canPeek: boolean
  onSpendPeek: () => void
}

export function DewMeter({ dewTotal, dewThisRun, canPeek, onSpendPeek }: Props) {
  return (
    <div className="dew-meter flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[#f8fcfa] px-3 py-2 text-sm">
      <div>
        <span className="font-medium text-[var(--primary)]">园露 {dewTotal}</span>
        {dewThisRun > 0 && (
          <span className="ml-2 text-[var(--text-muted)]">本局 +{dewThisRun}</span>
        )}
      </div>
      {canPeek && (
        <button
          type="button"
          className="min-h-[40px] rounded-lg border border-[var(--primary)] px-3 text-[var(--primary)] disabled:opacity-40"
          disabled={dewTotal < DEW_SPEND_PEEK}
          onClick={onSpendPeek}
        >
          照影同花色（{DEW_SPEND_PEEK} 露）
        </button>
      )}
    </div>
  )
}
