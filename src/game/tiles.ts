import rawTiles from '../data/tiles.json'
import type { TileDef, TileId } from './types'

export const TILES: Record<TileId, TileDef> = Object.fromEntries(
  (rawTiles as TileDef[]).map((t) => [t.id, t]),
) as Record<TileId, TileDef>

export function getTile(id: TileId): TileDef {
  return TILES[id]
}

export function tipsForTiles(ids: TileId[]) {
  return ids.map((id) => {
    const t = TILES[id]
    return {
      category: `${t.objectName}（${t.label}）`,
      scene: t.scene,
      memory: t.memory,
      tip: t.tip,
    }
  })
}
