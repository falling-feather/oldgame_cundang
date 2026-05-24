import tips from '../data/colorTips.json'
import type { ColorId } from './types'

export type ColorTip = { category: string; memory: string; tip: string }

export function getColorTip(colorId: ColorId): ColorTip | null {
  const t = tips[colorId as keyof typeof tips]
  return t ?? null
}

export function tipsForLevel(colorIds: ColorId[]): ColorTip[] {
  return colorIds.map((id) => getColorTip(id)).filter((t): t is ColorTip => t !== null)
}
