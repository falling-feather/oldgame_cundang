import { lighthouseAllowance, shouldOfferLighthouse, shouldSuggestPatterns } from '../game/adaptive'
import { useSettingsStore } from '../stores/settingsStore'

interface Props {
  consecutiveMismatches: number
  moves: number
  pairCount: number
  patternSuggest: boolean
  lighthouseUsed: number
  npc?: string
  onUseLighthouse: () => void
  onEnablePatterns: () => void
  onDismissPattern: () => void
}

export function AdaptiveHint({
  consecutiveMismatches,
  moves,
  pairCount,
  patternSuggest,
  lighthouseUsed,
  npc,
  onUseLighthouse,
  onEnablePatterns,
  onDismissPattern,
}: Props) {
  const relaxed = useSettingsStore((s) => s.comfortPreset === 'relaxed')
  const signals = { consecutiveMismatches, moves, pairCount }
  const showLighthouse = shouldOfferLighthouse(signals)
  const remaining = lighthouseAllowance(relaxed, lighthouseUsed)

  return (
    <aside className="adaptive-panel paper-panel flex flex-col gap-3 p-4 text-sm">
      <h3 className="text-base font-semibold">{npc ? `${npc}在旁边` : '旁边有人提醒'}</h3>

      {patternSuggest && shouldSuggestPatterns(signals) && (
        <div className="rounded-lg border border-[var(--border)] bg-[#fffdf8] p-3">
          <p>这两样老记混？开纹样，边上有细条纹好分。</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              className="min-h-[44px] rounded-lg bg-[var(--primary)] px-3 text-white"
              onClick={onEnablePatterns}
            >
              开纹样
            </button>
            <button type="button" className="min-h-[44px] px-3 text-[var(--text-muted)]" onClick={onDismissPattern}>
              不用
            </button>
          </div>
        </div>
      )}

      {showLighthouse && remaining > 0 && (
        <div>
          <p className="text-[var(--text-muted)]">灯塔不翻颜色，只标同一行里可能有的一对位置。</p>
          <button
            type="button"
            className="mt-2 min-h-[48px] w-full rounded-xl border-2 border-[var(--accent)] bg-white text-[var(--accent)]"
            onClick={onUseLighthouse}
          >
            借灯塔照一下（剩 {remaining} 次）
          </button>
        </div>
      )}

      <p className="text-xs text-[var(--text-muted)]">不掐表。拿不准就歇口气。</p>
    </aside>
  )
}
