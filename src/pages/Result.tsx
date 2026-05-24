import { Link, useNavigate } from 'react-router-dom'
import { rankTitle } from '../engine/quiz'
import { useQuizStore } from '../stores/quizStore'

export function Result() {
  const navigate = useNavigate()
  const { score, round, lives, startRound, reset } = useQuizStore()
  const total = round.length || 8
  const rank = rankTitle(score, total * 2)

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 p-6 text-center">
      <p className="text-sm text-[var(--accent)]">本局结案</p>
      <h2 className="text-3xl font-bold">{rank}</h2>
      <section className="case-card w-full p-5">
        <p className="text-5xl font-bold text-[var(--primary)]">{score}</p>
        <p className="mt-2 text-[var(--muted)]">
          剩余机会 {lives} 次。答对越多、连对越多，得分越高。
        </p>
      </section>
      <button
        type="button"
        className="btn-primary w-full max-w-sm"
        onClick={() => {
          startRound()
          navigate('/play')
        }}
      >
        再闯一关
      </button>
      <Link to="/" className="text-[var(--primary)] no-underline" onClick={() => reset()}>
        返回首页
      </Link>
    </div>
  )
}
