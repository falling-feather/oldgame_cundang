import { Link, useParams } from 'react-router-dom'
import rumors from '../data/rumors.json'

export function RumorDetail() {
  const { id } = useParams()
  const rumor = rumors.find((r) => r.id === id)

  if (!rumor) return <p className="p-5">未找到条目</p>

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/rumors" className="text-[var(--primary)] no-underline">← 返回谣言库</Link>
      <h2 className="text-2xl font-bold">{rumor.title}</h2>
      <div className="panel p-4">
        <p className="text-sm text-[var(--muted)]">核实结论</p>
        <p className="mt-2 text-lg leading-relaxed">{rumor.truth}</p>
        <p className="mt-3 text-sm text-[var(--muted)]">来源：{rumor.source}</p>
      </div>
    </div>
  )
}
