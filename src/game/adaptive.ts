export interface AdaptiveSignals {
  consecutiveMismatches: number
  moves: number
  pairCount: number
}

export function shouldSuggestPatterns(signals: AdaptiveSignals): boolean {
  return signals.consecutiveMismatches >= 3
}

export function shouldOfferLighthouse(signals: AdaptiveSignals): boolean {
  return signals.consecutiveMismatches >= 5
}

export function flipBackDelayMs(relaxed: boolean, reducedMotion: boolean): number {
  if (reducedMotion) return relaxed ? 600 : 500
  return relaxed ? 1100 : 900
}

export function previewDurationMs(relaxed: boolean): number {
  return relaxed ? 2200 : 1800
}

export function lighthouseAllowance(relaxed: boolean, used: number): number {
  const max = relaxed ? 2 : 1
  return Math.max(0, max - used)
}

export function encouragementIndex(chapter: number, stars: number): number {
  return (chapter + stars) % 8
}
