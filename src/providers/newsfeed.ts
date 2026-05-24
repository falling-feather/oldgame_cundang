export interface NewsTip {
  title: string
  url: string
  summary: string
}

/** Optional news search; requires VITE_SEARCH_API_KEY. */
export async function fetchNewsTips(): Promise<NewsTip[]> {
  const key = import.meta.env.VITE_SEARCH_API_KEY as string | undefined
  const query = '中国互联网联合辟谣平台 最新辟谣'

  if (key?.trim()) {
    try {
      const res = await fetch(
        `https://api.bing.microsoft.com/v7.0/news/search?q=${encodeURIComponent(query)}&count=4&mkt=zh-CN`,
        { headers: { 'Ocp-Apim-Subscription-Key': key } },
      )
      if (res.ok) {
        const data = (await res.json()) as {
          value?: { name: string; url: string; description: string }[]
        }
        return (data.value ?? []).map((v) => ({
          title: v.name,
          url: v.url,
          summary: v.description,
        }))
      }
    } catch {
      /* fallback */
    }
  }

  return [
    {
      title: '中国互联网联合辟谣平台',
      url: 'https://www.piyao.org.cn/',
      summary: '集中发布今日辟谣和月度谣言榜，可手动搜索关键词。',
    },
    {
      title: '科普中国 · 谣言粉碎机',
      url: 'https://piyao.kepuchina.cn/',
      summary: '常见养生、食品安全类谣言解读，适合和家人一起阅读。',
    },
    {
      title: '配套工具：真假信息小助手',
      url: 'https://falling-feather.github.io/old-game3/',
      summary: '同主题工具版：粘贴全文，生成风险分和来源追查步骤。',
    }
  ]
}
