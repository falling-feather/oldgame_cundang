import { Link } from 'react-router-dom'
import { useAppStore } from '../stores/appStore'

export function Settings() {
  const { largeText, apiEnabled, history, setLargeText, setApiEnabled } = useAppStore()

  return (
    <div className="flex flex-1 flex-col gap-4 p-5" style={{ fontSize: largeText ? '1.15rem' : undefined }}>
      <Link to="/" className="text-[var(--primary)] no-underline">← 返回</Link>
      <h1 className="text-2xl font-bold">设置</h1>
      <label className="flex min-h-[56px] items-center justify-between rounded-xl bg-white p-4">
        <span>特大字号</span>
        <input type="checkbox" checked={largeText} onChange={(e) => setLargeText(e.target.checked)} />
      </label>
      <label className="flex min-h-[56px] items-center justify-between rounded-xl bg-white p-4">
        <span>联网搜索提示</span>
        <input type="checkbox" checked={apiEnabled} onChange={(e) => setApiEnabled(e.target.checked)} />
      </label>
      <p className="text-sm text-[var(--muted)]">
        配置 VITE_SEARCH_API_KEY 后可拉取搜索建议；未配置时仍可使用本地鉴别和谣言库。
      </p>
      <h2 className="text-lg font-semibold">最近鉴别</h2>
      <ul className="flex flex-col gap-2 text-sm text-gray-600">
        {history.map((h) => (
          <li key={h.at} className="rounded-lg bg-white p-3">
            {h.score} 分 · {h.text}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="text-[var(--danger)]"
        onClick={() => useAppStore.setState({ history: [], lastReport: null, lastText: '' })}
      >
        清除历史
      </button>
    </div>
  )
}
