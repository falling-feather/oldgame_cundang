export interface SearchSuggestion {
  title: string
  url: string
  snippet: string
}

/** Optional web search; requires VITE_SEARCH_API_KEY. */
export async function fetchSearchSuggestions(query: string): Promise<SearchSuggestion[]> {
  const key = import.meta.env.VITE_SEARCH_API_KEY as string | undefined
  if (!key?.trim()) {
    return [
      {
        title: '中国互联网联合辟谣平台',
        url: 'https://www.piyao.org.cn/',
        snippet: `建议手动搜索：${query}`,
      },
      {
        title: '本地鉴别模式',
        url: '#',
        snippet: '未配置 API 密钥时，已使用本地规则与谣言库。',
      },
    ]
  }

  try {
    const url = `https://api.bing.microsoft.com/v7.0/search?q=${encodeURIComponent(query)}&count=3`
    const res = await fetch(url, {
      headers: { 'Ocp-Apim-Subscription-Key': key },
    })
    if (!res.ok) throw new Error('search failed')
    const data = (await res.json()) as {
      webPages?: { value?: { name: string; url: string; snippet: string }[] }
    }
    return (data.webPages?.value ?? []).map((v) => ({
      title: v.name,
      url: v.url,
      snippet: v.snippet,
    }))
  } catch {
    return [
      {
        title: '搜索暂时不可用',
        url: 'https://www.piyao.org.cn/',
        snippet: '请稍后重试，或手动打开辟谣平台。',
      },
    ]
  }
}
