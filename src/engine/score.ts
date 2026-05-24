export interface DimensionResult {
  id: string
  label: string
  score: number
  max: number
  note: string
}

export interface ScoreReport {
  total: number
  level: 'high' | 'medium' | 'low'
  summary: string
  dimensions: DimensionResult[]
  keywords: string[]
  actions: string[]
}

const EMOTION = /震惊|必看|速转|吓人|内幕|不看后悔|赶紧转|过期作废/g
const HYPE = /包治|百分百|稳赚|免费领取|转发赚钱|根治|国家秘密|内部名额/g
const OFFICIAL_HINT = /新华社|人民日报|央视|官方|政府官网|政府网站|政府通报|医保局|人社局|社保局|公安|反诈|药监局|市场监管|卫健委/
const MONEY_OR_PRIVACY = /转账|汇款|安全账户|银行卡|验证码|身份证|扫码|二维码|押金|投资|返利|先交/g

export function extractKeywords(text: string): string[] {
  const cleaned = text.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, ' ')
  const parts = cleaned.split(/\s+/).filter((w) => w.length >= 2)
  return [...new Set(parts)].slice(0, 8)
}

export function scoreText(text: string): ScoreReport {
  const t = text.trim()
  let total = 70
  const dimensions: DimensionResult[] = []

  const d1 = OFFICIAL_HINT.test(t) ? 15 : 3
  dimensions.push({
    id: 'source',
    label: '权威来源',
    score: d1,
    max: 15,
    note: d1 > 10 ? '提到了可核验的机构或官方渠道。' : '没有看到明确权威来源。',
  })
  total += d1 - 8

  const d2 = /据.*报道|原文链接|记者|公告|链接/.test(t) ? 12 : 4
  dimensions.push({
    id: 'origin',
    label: '原文线索',
    score: d2,
    max: 12,
    note: d2 > 8 ? '有一定出处线索。' : '更像转述或口头消息。',
  })
  total += d2 - 7

  const em = (t.match(EMOTION) || []).length
  const d3 = Math.max(0, 12 - em * 4)
  dimensions.push({
    id: 'emotion',
    label: '情绪煽动',
    score: d3,
    max: 12,
    note: em ? `发现 ${em} 处明显情绪化用语。` : '语气相对平实。',
  })
  total -= em * 5

  const hy = HYPE.test(t)
  const d4 = hy ? 2 : 11
  dimensions.push({
    id: 'hype',
    label: '夸张承诺',
    score: d4,
    max: 11,
    note: hy ? '存在夸张疗效或利益承诺。' : '没有明显夸张承诺。',
  })
  total += d4 - 6

  const d5 = /\d{4}年|\d{1,2}月|\d{1,2}日|北京|上海|社区|医院|官网/.test(t) ? 10 : 5
  dimensions.push({
    id: 'verifiable',
    label: '可核验细节',
    score: d5,
    max: 10,
    note: d5 > 7 ? '包含时间、地点或机构线索。' : '缺少可核验细节。',
  })
  total += d5 - 7

  const d6 = /转发|扩散|分享到群|名额有限|马上到账|扫码|二维码|验证码/.test(t) ? 3 : 10
  dimensions.push({
    id: 'share',
    label: '传播诱导',
    score: d6,
    max: 10,
    note: d6 < 6 ? '有明显催促转发或行动的话术。' : '没有强迫转发倾向。',
  })
  total += d6 - 6

  const d7 = t.length > 30 ? 10 : 6
  dimensions.push({
    id: 'detail',
    label: '信息完整度',
    score: d7,
    max: 10,
    note: d7 > 8 ? '内容长度足够初步判断。' : '内容过短，建议补充原文。',
  })

  const riskyAction = MONEY_OR_PRIVACY.test(t)
  const d8 = riskyAction ? 2 : 12
  dimensions.push({
    id: 'privacy',
    label: '钱款隐私要求',
    score: d8,
    max: 12,
    note: riskyAction ? '涉及转账、扫码或个人信息，风险明显升高。' : '没有看到直接索要钱款或隐私信息。',
  })
  total += d8 - 7
  if (riskyAction) total -= 18

  total = Math.max(5, Math.min(95, Math.round(total)))
  const level = total >= 70 ? 'high' : total >= 45 ? 'medium' : 'low'
  const summary =
    level === 'high'
      ? '相对可信，但仍建议打开原文核对。'
      : level === 'medium'
        ? '需要谨慎转发，建议进一步核实。'
        : '可信度较低，请不要直接相信或扩散。'

  const actions = [
    '到中国互联网联合辟谣平台搜索关键词。',
    '查找首发账号、发布日期和原始链接。',
    '涉及医保、社保、补贴、药品时，只看官方 App、官网、窗口或热线。',
    '对照本地谣言库中相似条目。',
  ]

  return {
    total,
    level,
    summary,
    dimensions,
    keywords: extractKeywords(t),
    actions,
  }
}

export function matchRumor(
  text: string,
  rumors: { id: string; title: string; keywords: string[] }[],
) {
  const lower = text.toLowerCase()
  return rumors.filter((r) => r.keywords.some((k) => lower.includes(k.toLowerCase()) || text.includes(k)))
}
