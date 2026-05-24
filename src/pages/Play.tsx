import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AdaptiveHint } from '../components/AdaptiveHint'
import { Board } from '../components/Board'
import { DewMeter } from '../components/DewMeter'
import { InterfaceIcon } from '../components/InterfaceIcon'
import { JournalStrip } from '../components/JournalStrip'
import { MatchBanner } from '../components/MatchBanner'
import { WatchlistIntro } from '../components/WatchlistIntro'
import { allMatched } from '../game/engine'
import { getTile } from '../game/tiles'
import { getChapterLabel, useGameStore } from '../stores/gameStore'
import { useProgressStore } from '../stores/progressStore'
import { useSettingsStore } from '../stores/settingsStore'

export function Play() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const chapterParam = Number(params.get('chapter') || '1')
  const isDaily = params.get('daily') === '1'

  const showPattern = useSettingsStore((s) => s.colorBlindPatterns)
  const reducedMotion = useSettingsStore((s) => s.reducedMotion)
  const practiceMode = useSettingsStore((s) => s.practiceMode)
  const setColorBlindPatterns = useSettingsStore((s) => s.setColorBlindPatterns)

  const dewTotal = useProgressStore((s) => s.dewTotal)

  const {
    chapter,
    config,
    cards,
    moves,
    combo,
    locked,
    previewing,
    watchlistOpen,
    watchlist,
    consecutiveMismatches,
    lighthouseUsed,
    matchBanner,
    lastMismatchNames,
    shakeUids,
    patternSuggest,
    dewThisRun,
    journalFragments,
    initChapter,
    flip,
    dismissWatchlist,
    useLighthouse,
    spendDewPeek,
    dismissPatternSuggest,
  } = useGameStore()

  useEffect(() => {
    initChapter(chapterParam, { daily: isDaily })
  }, [initChapter, chapterParam, isDaily])

  useEffect(() => {
    if (allMatched(cards) && cards.length > 0) {
      const timer = setTimeout(() => navigate(`/result?chapter=${chapter}`), 800)
      return () => clearTimeout(timer)
    }
  }, [cards, navigate, chapter])

  const openCards = cards.filter((c) => c.faceUp && !c.matched)
  const lastOpen = openCards.length === 1 ? getTile(openCards[0].tileId) : null

  return (
    <div className="play-page flex flex-1 flex-col gap-3 p-4">
      {watchlistOpen && config && (
        <WatchlistIntro config={config} watchlist={watchlist} onStart={dismissWatchlist} />
      )}

      <header className="paper-panel flex items-center justify-between gap-2 p-3">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold">{config ? getChapterLabel(chapter) : '…'}</h2>
          <p className="text-sm text-[var(--text-muted)]">
            {config?.sceneTitle}
            {previewing ? ' · 先认一遍' : ''}
          </p>
        </div>
        <div className="text-right text-sm text-[var(--text-muted)]">
          <span className="block">步数 {moves}</span>
          <span className="block text-[var(--primary)]">连对 {combo}</span>
        </div>
        <Link
          to="/map"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--border)] text-[var(--text-muted)] no-underline"
          aria-label="回到院子"
        >
          <InterfaceIcon name="courtyard" className="h-5 w-5" />
        </Link>
      </header>

      <MatchBanner tileId={matchBanner?.tileId ?? null} combo={matchBanner?.combo ?? 0} />

      <DewMeter
        dewTotal={dewTotal}
        dewThisRun={dewThisRun}
        canPeek={watchlist.length > 0 && !watchlistOpen}
        onSpendPeek={() => spendDewPeek()}
      />

      <JournalStrip fragments={journalFragments} journalTitle={config?.journalTitle} />

      <div className="play-layout flex flex-1 flex-col gap-4">
        <div className="play-board-area flex flex-1 flex-col items-center justify-center">
          {config && (
            <Board
              cards={cards}
              cols={config.cols}
              showPattern={showPattern}
              reducedMotion={reducedMotion}
              shakeUids={shakeUids}
              onFlip={flip}
            />
          )}
        </div>

        <AdaptiveHint
          consecutiveMismatches={consecutiveMismatches}
          moves={moves}
          pairCount={config?.pairs.length ?? 6}
          patternSuggest={patternSuggest}
          lighthouseUsed={lighthouseUsed}
          npc={config?.npc}
          onUseLighthouse={() => useLighthouse()}
          onEnablePatterns={() => {
            setColorBlindPatterns(true)
            dismissPatternSuggest()
          }}
          onDismissPattern={dismissPatternSuggest}
        />
      </div>

      {lastMismatchNames && (
        <p className="echo-flash rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center text-sm text-amber-900">
          {lastMismatchNames}
        </p>
      )}

      {lastOpen && !matchBanner && (
        <p className="play-tip-mobile rounded-xl bg-[var(--hint-bg)] px-3 py-2 text-center text-sm text-[var(--hint-text)]">
          刚翻开：{lastOpen.objectName}（{lastOpen.scene}）
        </p>
      )}

      <p className="rounded-xl bg-[var(--hint-bg)] px-3 py-2 text-center text-[length:var(--font-small)] text-[var(--hint-text)]">
        {practiceMode
          ? '练习局，不记分也行，先把几样东西认熟。'
          : config?.modifier === 'ripple'
            ? '连对三把，池水会帮您照一下同色。'
            : '花布底下的东西要成对，颜色和样子都得一样。'}
      </p>

      {locked && !allMatched(cards) && (
        <p className="sr-only" aria-live="polite">
          请稍等
        </p>
      )}
    </div>
  )
}
