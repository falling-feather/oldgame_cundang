import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { scoreText } from '../engine/score'
import { fetchSearchSuggestions, type SearchSuggestion } from '../providers/search'
import { useAppStore } from '../stores/appStore'

export function Trace() {
  const location = useLocation()
  const text = (location.state as { text?: string })?.text ?? useAppStore.getState().lastText
  const apiEnabled = useAppStore((s) => s.apiEnabled)
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([])
  const keywords = scoreText(text || '').keywords

  useEffect(() => {
    if (!apiEnabled || !text) return
    void fetchSearchSuggestions(keywords[0] ?? text.slice(0, 20)).then(setSuggestions)
  }, [apiEnabled, text, keywords])

  const script = [
    '【核实话术】',
    `我看到这条消息的关键词是：${keywords.join('、')}`,
    '建议这样查：',
    '1. 找首发账号与原始链接。',
    '2. 在中国互联网联合辟谣平台搜索关键词。',
    '3. 涉及医保、社保、药品、补贴时，只看官方 App、官网、窗口或热线。',
    '4. 对照政府、医院、媒体等官方通报。',
    '先不急着转发，核实后再告诉家人。',
  ].join('\n')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(script)
      alert('已复制')
    } catch {
      const ta = document.createElement('textarea')
      ta.value = script
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      alert('已复制')
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/result" className="text-[var(--primary)] no-underline">
        ← 返回结果
      </Link>
      <h2 className="text-2xl font-bold">来源追查</h2>
      <ol className="panel list-decimal space-y-2 p-5 pl-9 text-lg">
        <li>找首发账号，看看是否为认证媒体或机构。</li>
        <li>查链接域名、发布日期和历史文章。</li>
        <li>涉及钱款、验证码、医保社保时，先到官方窗口或热线核实。</li>
        <li>对照政府、医院或权威媒体通报。</li>
        <li>警惕只有短视频、没有原文的传言。</li>
      </ol>
      {suggestions.length > 0 && (
        <ul className="flex flex-col gap-2">
          {suggestions.map((s) => (
            <li key={s.url} className="panel p-3">
              <a href={s.url} target="_blank" rel="noreferrer" className="font-semibold text-[var(--primary)]">
                {s.title}
              </a>
              <p className="text-sm text-gray-600">{s.snippet}</p>
            </li>
          ))}
        </ul>
      )}
      <button type="button" className="min-h-[52px] rounded-xl bg-[var(--primary)] text-white" onClick={() => void copy()}>
        复制核实话术
      </button>
    </div>
  )
}
