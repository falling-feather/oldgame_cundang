import type { ColorDef, ColorId } from './types'

export const COLORS: Record<ColorId, ColorDef> = {
  red: { id: 'red', hex: '#bf4f45', label: '红', pattern: 'circle' },
  yellow: { id: 'yellow', hex: '#d7aa32', label: '黄', pattern: 'triangle' },
  blue: { id: 'blue', hex: '#376f9f', label: '蓝', pattern: 'stripe' },
  green: { id: 'green', hex: '#4d8a63', label: '绿', pattern: 'diamond' },
  orange: { id: 'orange', hex: '#c9782d', label: '橙', pattern: 'cross' },
  purple: { id: 'purple', hex: '#7658a8', label: '紫', pattern: 'dot' },
  cyan: { id: 'cyan', hex: '#3d8c96', label: '青', pattern: 'stripe' },
  pink: { id: 'pink', hex: '#c66a86', label: '粉', pattern: 'circle' },
  brown: { id: 'brown', hex: '#8a684a', label: '棕', pattern: 'cross' },
  gray: { id: 'gray', hex: '#6f777d', label: '灰', pattern: 'dot' },
  'red-light': { id: 'red-light', hex: '#d77a70', label: '浅红', pattern: 'circle' },
  'red-dark': { id: 'red-dark', hex: '#8f3d38', label: '深红', pattern: 'circle' },
  'blue-light': { id: 'blue-light', hex: '#6b9fca', label: '浅蓝', pattern: 'stripe' },
  'blue-dark': { id: 'blue-dark', hex: '#24557e', label: '深蓝', pattern: 'stripe' },
  'green-light': { id: 'green-light', hex: '#79a96c', label: '浅绿', pattern: 'diamond' },
  'green-dark': { id: 'green-dark', hex: '#356f4b', label: '深绿', pattern: 'diamond' },
  'yellow-light': { id: 'yellow-light', hex: '#e7c85b', label: '浅黄', pattern: 'triangle' },
  'yellow-dark': { id: 'yellow-dark', hex: '#b68422', label: '深黄', pattern: 'triangle' },
  teal: { id: 'teal', hex: '#2f7774', label: '墨绿', pattern: 'diamond' },
  navy: { id: 'navy', hex: '#2d4d73', label: '藏蓝', pattern: 'stripe' },
}

export const LEVELS = [
  {
    level: 1,
    pairs: ['red', 'yellow', 'blue', 'green', 'orange', 'purple'] as ColorId[],
    label: '第 1 关 · 3×4 基础颜色',
  },
  {
    level: 2,
    pairs: ['red-light', 'red-dark', 'blue-light', 'blue-dark', 'green-light', 'green-dark'] as ColorId[],
    label: '第 2 关 · 相近色辨别',
  },
  {
    level: 3,
    pairs: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'cyan', 'pink'] as ColorId[],
    label: '第 3 关 · 4×4 八色挑战',
  },
  {
    level: 4,
    pairs: ['red', 'yellow', 'blue', 'green', 'orange', 'purple', 'brown', 'gray', 'teal', 'navy'] as ColorId[],
    label: '第 4 关 · 20 张牌综合挑战',
  },
]
