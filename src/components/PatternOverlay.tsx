import type { PatternId } from '../game/types'

const patterns: Record<PatternId, string> = {
  circle: 'radial-gradient(circle, rgba(255,255,255,.45) 30%, transparent 31%)',
  triangle:
    'linear-gradient(135deg, transparent 45%, rgba(255,255,255,.5) 45%, rgba(255,255,255,.5) 55%, transparent 55%)',
  stripe:
    'repeating-linear-gradient(45deg, rgba(255,255,255,.35) 0 4px, transparent 4px 10px)',
  diamond:
    'linear-gradient(45deg, rgba(255,255,255,.4) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.4) 75%)',
  cross:
    'linear-gradient(rgba(255,255,255,.4), rgba(255,255,255,.4)), linear-gradient(90deg, rgba(255,255,255,.4), rgba(255,255,255,.4))',
  dot: 'radial-gradient(circle, rgba(255,255,255,.5) 15%, transparent 16%)',
}

export function PatternOverlay({ pattern }: { pattern: PatternId }) {
  return (
    <span
      className="pointer-events-none absolute inset-2 rounded-lg opacity-90"
      style={{
        background: patterns[pattern],
        backgroundSize: pattern === 'dot' ? '12px 12px' : undefined,
      }}
      aria-hidden
    />
  )
}
