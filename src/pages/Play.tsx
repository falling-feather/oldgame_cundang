import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CaseIllustration } from '../components/CaseIllustration'
import type { CaseItem } from '../engine/quiz'
import { useQuizStore } from '../stores/quizStore'

interface FeedbackState {
  correct: boolean
  done: boolean
  explain: string
  item: CaseItem
  optionId: string
  questionNumber: number
}

export function Play() {
  const navigate = useNavigate()
  const { round, index, score, lives, streak, finished, lastExplain, answer } = useQuizStore()
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)

  const item = round[index]

  if (!item && !finished) {
    navigate('/')
    return null
  }

  const onPick = (optionId: string) => {
    if (!item || feedback) return
    const { correct, done } = answer(optionId)
    setFeedback({ correct, done, explain: item.explain, item, optionId, questionNumber: index + 1 })
    setTimeout(() => {
      setFeedback(null)
      if (done) navigate('/result')
    }, 1850)
  }

  const current = feedback?.item ?? (finished && round.length ? round[Math.min(index, round.length - 1)] : item)
  const questionNumber = round.length ? Math.min(index + 1, round.length) : 0
  const progress = round.length ? Math.round((questionNumber / round.length) * 100) : 0

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <header className="case-card flex items-center justify-between p-3 text-sm">
        <span>
          第 {Math.min(index + 1, round.length)}/{round.length} 题
        </span>
        <span className="font-semibold text-[var(--primary)]">得分 {score}</span>
        <span aria-label={`剩余 ${lives} 次机会`}>{'♥'.repeat(Math.max(0, lives))}{'♡'.repeat(Math.max(0, 3 - lives))}</span>
      </header>
      <section className="round-progress" aria-label="答题进度">
        <div>
          <span>侦探进度</span>
          <strong>{progress}%</strong>
        </div>
        <div className="round-progress-track" aria-hidden>
          <span style={{ width: `${progress}%` }} />
        </div>
      </section>
      {streak >= 2 && <p className="text-center font-semibold text-[var(--accent)]">连续判断正确 x{streak}</p>}
      {current && (
        <>
          <span className="inline-block w-fit rounded-full bg-[#f5ead8] px-3 py-1 text-sm text-[var(--accent)]">
            {current.tag}
          </span>
          <section className={`case-card question-card ${feedback?.correct ? 'pulse-correct' : ''}`}>
            <div className="question-visual">
              <CaseIllustration item={current} />
            </div>
            <div className="question-copy">
              <p className="text-lg leading-relaxed">{current.prompt}</p>
            </div>
          </section>
          <div className="flex flex-col gap-3">
            {current.options.map((o) => (
              <button
                key={o.id}
                type="button"
                disabled={feedback !== null}
                className={`answer-option min-h-[58px] rounded-xl border border-[var(--line)] bg-white px-4 text-left text-lg disabled:opacity-80 ${feedback?.optionId === o.id ? (feedback.correct ? 'is-correct' : 'is-wrong') : ''}`}
                onClick={() => onPick(o.id)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      )}
      {feedback && (
        <div className="answer-feedback-overlay" role="presentation">
          <section
            className={`answer-feedback-dialog ${feedback.correct ? 'is-correct' : 'is-wrong'}`}
            role="dialog"
            aria-live="polite"
            aria-label={feedback.correct ? '判断正确' : '判断失误'}
          >
            <p className="answer-feedback-kicker">
              第 {Math.min(feedback.questionNumber, round.length)}/{round.length} 题完成
            </p>
            <h2>{feedback.correct ? '判断正确' : '再看一眼'}</h2>
            <p className="answer-feedback-explain">
              {feedback.explain || lastExplain}
            </p>
            <p className="answer-feedback-next">
              {feedback.done ? '即将查看总结' : '马上进入下一题'}
            </p>
          </section>
        </div>
      )}
    </div>
  )
}
