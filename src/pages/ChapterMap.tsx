import { Link } from 'react-router-dom'
import { CHAPTERS } from '../game/chapters'
import { ChapterCard } from '../components/ChapterCard'
import { useProgressStore } from '../stores/progressStore'

export function ChapterMap() {
  const chapterStats = useProgressStore((s) => s.chapterStats)
  const isChapterUnlocked = useProgressStore((s) => s.isChapterUnlocked)
  const journals = useProgressStore((s) => s.chapterJournals)

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <header className="flex items-center gap-3">
        <Link to="/" className="text-lg text-[var(--primary)] no-underline">
          ← 院门口
        </Link>
        <h1 className="text-2xl font-bold">院子地图</h1>
      </header>

      <p className="text-sm leading-relaxed text-[var(--text-muted)]">
        从廊下走到回廊，一处一处认。认过的会在王师傅记事本里多一行字。
      </p>

      <div className="flex flex-col gap-3">
        {CHAPTERS.map((cfg) => (
          <ChapterCard
            key={cfg.chapter}
            cfg={cfg}
            unlocked={isChapterUnlocked(cfg.chapter)}
            completed={chapterStats[cfg.chapter]?.completed ?? false}
            bestStars={chapterStats[cfg.chapter]?.bestStars ?? 0}
          />
        ))}
      </div>

      {Object.keys(journals).length > 0 && (
        <section className="paper-panel p-4">
          <h2 className="text-base font-semibold">已写进记事本</h2>
          <ul className="mt-2 flex flex-col gap-2 text-sm text-[var(--text-muted)]">
            {Object.entries(journals).map(([ch, text]) => {
              const cfg = CHAPTERS.find((c) => c.chapter === Number(ch))
              return (
                <li key={ch}>
                  <span className="font-medium text-[var(--text)]">{cfg?.journalTitle}</span>
                  <p className="line-clamp-2">{text.split('\n').slice(1).join('')}</p>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
