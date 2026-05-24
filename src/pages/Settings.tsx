import { useState } from 'react'
import { Link } from 'react-router-dom'
import { listMedicines as lm, listVisits as lv } from '../db/api'
import { clearAll, seedIfEmpty } from '../db/database'
import { buildSummary, copyText } from '../utils/export'

export function Settings() {
  const [largeText, setLargeText] = useState(false)
  const [msg, setMsg] = useState('')

  const exportSummary = async () => {
    const text = buildSummary(await lm(), await lv())
    const ok = await copyText(text)
    setMsg(ok ? '已复制，可粘贴发给家人。' : '复制失败，请稍后再试。')
  }

  const clearData = async () => {
    if (!confirm('确定清空所有本地用药数据？')) return
    await clearAll()
    await seedIfEmpty()
    setMsg('已清空并恢复演示数据。')
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-5" data-large-text={largeText}>
      <Link to="/" className="text-[var(--primary)] no-underline">
        ← 返回首页
      </Link>
      <h1 className="text-2xl font-bold">设置</h1>
      <label className="flex min-h-[56px] items-center justify-between rounded-xl bg-white px-4">
        <span>特大字号</span>
        <input type="checkbox" checked={largeText} onChange={(e) => setLargeText(e.target.checked)} />
      </label>
      <button
        type="button"
        className="min-h-[52px] rounded-xl bg-[var(--primary)] text-lg text-white"
        onClick={() => void exportSummary()}
      >
        复制用药摘要
      </button>
      <button
        type="button"
        className="min-h-[48px] rounded-xl border border-[var(--danger)] bg-white text-[var(--danger)]"
        onClick={() => void clearData()}
      >
        清空本地数据
      </button>
      {msg && <p className="text-center text-[var(--primary)]">{msg}</p>}
      <p className="text-center text-sm text-[var(--text-muted)]">本工具仅供记录参考，不能替代医生或药师建议。</p>
    </div>
  )
}
