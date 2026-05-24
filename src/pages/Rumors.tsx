import { Link } from 'react-router-dom'
import rumors from '../data/rumors.json'

export function Rumors() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/" className="text-[var(--primary)] no-underline">
        ← 返回
      </Link>
      <h2 className="text-2xl font-bold">谣言库（{rumors.length} 条）</h2>
      <ul className="flex flex-col gap-2">
        {rumors.map((r) => (
          <li key={r.id}>
            <Link to={`/rumor/${r.id}`} className="panel block p-4 no-underline text-[var(--text)]">
              <p className="font-semibold">{r.title}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{r.source}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
