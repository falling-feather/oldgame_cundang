export function speak(text: string, rate = 0.85) {
  if (!('speechSynthesis' in window)) {
    alert('您的浏览器不支持语音朗读，请让家人帮忙阅读。')
    return
  }
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'zh-CN'
  u.rate = rate
  window.speechSynthesis.speak(u)
}

export function medicineSpeech(m: {
  name: string
  dosage: string
  frequency: string
  mealTiming: string
  notes?: string
}) {
  const meal =
    m.mealTiming === 'before'
      ? '饭前'
      : m.mealTiming === 'after'
        ? '饭后'
        : m.mealTiming === 'bedtime'
          ? '睡前'
          : ''
  return `${m.name}。${m.dosage}，${m.frequency}${meal ? `，${meal}服用` : ''}。${m.notes ?? ''}`
}
