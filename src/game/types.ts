export type ColorId =
  | 'red'
  | 'yellow'
  | 'blue'
  | 'green'
  | 'orange'
  | 'purple'
  | 'cyan'
  | 'pink'
  | 'brown'
  | 'gray'
  | 'red-light'
  | 'red-dark'
  | 'blue-light'
  | 'blue-dark'
  | 'green-light'
  | 'green-dark'
  | 'yellow-light'
  | 'yellow-dark'
  | 'teal'
  | 'navy'

export type PatternId = 'circle' | 'triangle' | 'stripe' | 'diamond' | 'cross' | 'dot'

export interface ColorDef {
  id: ColorId
  hex: string
  label: string
  pattern: PatternId
}

export interface CardModel {
  uid: string
  colorId: ColorId
  matched: boolean
  faceUp: boolean
}

export interface LevelConfig {
  level: number
  pairs: ColorId[]
  label: string
}
