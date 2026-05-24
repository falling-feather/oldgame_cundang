import gardenData from '../data/garden.json'
import type { ChapterModifier } from './types'

export interface GardenChapterMeta {
  chapter: number
  sceneTitle: string
  npc: string
  npcHint: string
  journalTitle: string
  modifier: ChapterModifier
  watchlistCount: number
}

const data = gardenData as {
  homeLead: string
  homeRules: string[]
  chapters: GardenChapterMeta[]
  npcFinish: string[]
}

export function getGardenChapter(chapter: number): GardenChapterMeta {
  return data.chapters.find((c) => c.chapter === chapter) ?? data.chapters[0]
}

export function getNpcFinishLine(chapter: number): string {
  return data.npcFinish[chapter - 1] ?? data.npcFinish[0]
}

export const homeLead = data.homeLead
export const homeRules = data.homeRules
