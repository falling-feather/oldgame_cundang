import { Link } from 'react-router-dom'
import lessons from '../data/lessons.json'

export function Lessons() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/" className="text-[var(--primary)] no-underline">← 返回</Link>
      <h2 className="text-2xl font-bold">鉴别微课</h2>
      <ul className="flex flex-col gap-3">
        {lessons.map((l, index) => (
          <li key={l.id}>
            <Link to={`/lessons/${l.id}`} className="panel block p-4 no-underline text-[var(--text)]">
              <p className="text-sm text-[var(--muted)]">第 {index + 1} 课</p>
              <p className="text-lg font-semibold">{l.title}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{l.body.slice(0, 42)}...</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
