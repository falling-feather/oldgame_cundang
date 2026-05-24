import cases from '../data/cases.json'

export type CaseItem = (typeof cases)[number]

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pickRound(count = 8): CaseItem[] {
  return shuffle(cases).slice(0, Math.min(count, cases.length))
}

export function checkAnswer(item: CaseItem, optionId: string) {
  const opt = item.options.find((o) => o.id === optionId)
  return Boolean(opt?.correct)
}

export function rankTitle(score: number, total: number) {
  const pct = score / total
  if (pct >= 1) return '金牌辨谣员'
  if (pct >= 0.8) return '银牌辨谣员'
  if (pct >= 0.6) return '铜牌辨谣员'
  return '见习辨谣员'
}
