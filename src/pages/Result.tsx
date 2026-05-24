import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getNpcFinishLine } from '../game/garden'
import { calcStars, suggestReview } from '../game/engine'
import { getChapter, CHAPTERS } from '../game/chapters'
import { useGameStore } from '../stores/gameStore'
import { useProgressStore } from '../stores/progressStore'

export function Result() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const chapter = Number(params.get('chapter') || '1')
  const { moves, maxCombo, journalFragments, buildJournalText, initChapter } = useGameStore()
  const recordComplete = useProgressStore((s) => s.recordChapterComplete)
  const savedJournal = useProgressStore((s) => s.chapterJournals[chapter])

  const cfg = getChapter(chapter)
  const stars = calcStars(moves, cfg.pairs.length)
  const stats = useProgressStore((s) => s.chapterStats[chapter])
  const best = stats?.bestMoves
  const next = CHAPTERS.find((c) => c.chapter === chapter + 1)
  const recommendReview = suggestReview(moves, cfg.pairs.length)
  const npcLine = getNpcFinishLine(chapter)
  const journalLive = buildJournalText() || savedJournal

  useEffect(() => {
    const text = buildJournalText() || journalFragments.join('')
    if (text) recordComplete(chapter, moves, stars, text)
  }, [chapter, moves, stars, recordComplete, buildJournalText, journalFragments])

  const starDisplay = '★'.repeat(stars) + '☆'.repeat(3 - stars)

  return (
    <div className="flex flex-1 flex-col items-center gap-5 p-6">
      <h2 className="text-center text-2xl font-bold">本章写进记事本了</h2>
      <p className="text-center text-lg leading-relaxed text-[var(--text)]">
        <span className="font-medium">{cfg.npc}</span>：{npcLine}
      </p>
      <p className="text-4xl text-amber-700" aria-label={`${stars} 颗星`}>
        {starDisplay}
      </p>

      {journalLive && (
        <article className="journal-result paper-panel w-full p-5 text-left">
          <p className="text-xs tracking-widest text-[var(--accent)]">{cfg.journalTitle}</p>
          <p className="mt-3 whitespace-pre-wrap font-serif text-[length:var(--font-body)] leading-loose text-[var(--text)]">
            {journalLive.replace(cfg.journalTitle + '\n', '')}
          </p>
        </article>
      )}

      <div className="paper-panel w-full p-4 text-left text-sm">
        <p>走了 {moves} 步 · 最高连对 {maxCombo}</p>
        <p className="mt-1 text-[var(--text-muted)]">
          最好：{best !== undefined && best < 9999 ? `${best} 步` : '头一回'}
        </p>
      </div>

      {recommendReview && chapter !== 5 && (
        <p className="w-full rounded-lg border border-[var(--border)] bg-[#fffdf8] p-4 text-sm leading-relaxed">
          步数多不丢人。去「温习回廊」把常记混的几样再过一遍，比硬闯下一章踏实。
        </p>
      )}

      <button
        type="button"
        className="w-full min-h-[52px] rounded-xl bg-[var(--primary)] text-lg font-semibold text-white"
        onClick={() => {
          initChapter(chapter)
          navigate(`/play?chapter=${chapter}`)
        }}
      >
        再认一遍这章
      </button>
      {next && useProgressStore.getState().isChapterUnlocked(next.chapter) ? (
        <button
          type="button"
          className="w-full min-h-[48px] rounded-xl border-2 border-[var(--primary)] bg-white text-[var(--primary)]"
          onClick={() => {
            initChapter(next.chapter)
            navigate(`/play?chapter=${next.chapter}`)
          }}
        >
          去 {next.sceneTitle}
        </button>
      ) : recommendReview ? (
        <button
          type="button"
          className="w-full min-h-[48px] rounded-xl border-2 border-[var(--accent)] bg-white text-[var(--accent)]"
          onClick={() => {
            initChapter(5)
            navigate('/play?chapter=5')
          }}
        >
          温习回廊
        </button>
      ) : null}
      <Link to="/map" className="text-[var(--primary)] no-underline">
        回院子地图
      </Link>
    </div>
  )
}
