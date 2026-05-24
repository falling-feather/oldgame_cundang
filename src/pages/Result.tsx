import { Link } from 'react-router-dom'
import rumors from '../data/rumors.json'
import { matchRumor } from '../engine/score'
import { useAppStore } from '../stores/appStore'

export function Result() {
  const report = useAppStore((s) => s.lastReport)
  const text = useAppStore((s) => s.lastText)

  if (!report) {
    return (
      <div className="p-5">
        <p>暂无鉴别结果</p>
        <Link to="/">返回首页</Link>
      </div>
    )
  }

  const color =
    report.level === 'high' ? 'var(--good)' : report.level === 'medium' ? 'var(--warn)' : 'var(--danger)'
  const hits = matchRumor(text, rumors)

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/" className="text-[var(--primary)] no-underline">
        ← 返回
      </Link>
      <section className="panel p-5">
        <p className="text-sm text-[var(--muted)]">本次判断</p>
        <p className="mt-2 text-4xl font-bold" style={{ color }}>
          {report.total} 分
        </p>
        <p className="mt-2 text-lg">{report.summary}</p>
      </section>
      {hits.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
          <p className="font-semibold text-amber-900">本地谣言库中有相似条目</p>
          {hits.slice(0, 2).map((r) => (
            <Link key={r.id} to={`/rumor/${r.id}`} className="mt-2 block text-[var(--primary)] no-underline">
              {r.title}
            </Link>
          ))}
        </div>
      )}
      <h2 className="text-lg font-semibold">八项检查</h2>
      <ul className="flex flex-col gap-2">
        {report.dimensions.map((d) => (
          <li key={d.id} className="panel p-3">
            <p className="flex justify-between text-sm">
              <span>{d.label}</span>
              <span>
                {d.score}/{d.max}
              </span>
            </p>
            <div className="mt-2 h-2 rounded-full bg-[#edf1ef]">
              <div className="h-2 rounded-full bg-[var(--primary)]" style={{ width: `${(d.score / d.max) * 100}%` }} />
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">{d.note}</p>
          </li>
        ))}
      </ul>
      <section className="panel p-4">
        <h2 className="text-lg font-semibold">下一步建议</h2>
        <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm text-[var(--muted)]">
          {report.actions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
      <p className="text-xs text-[var(--muted)]">免责声明：本工具仅供参考，不是执法或医学结论。</p>
      <Link
        to="/trace"
        state={{ text }}
        className="flex min-h-[52px] items-center justify-center rounded-xl bg-[var(--primary)] text-white no-underline"
      >
        生成核实步骤
      </Link>
    </div>
  )
}
