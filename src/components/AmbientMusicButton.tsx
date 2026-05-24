import { useEffect, useRef, useState } from 'react'

interface Props {
  theme?: 'garden'
  className?: string
}

const GARDEN_THEME = {
  notes: [196, 246.94, 293.66, 392, 493.88],
  interval: 2100,
  gain: 0.028,
  wave: 'triangle' as OscillatorType,
}

type AudioWindow = Window &
  typeof globalThis & {
    webkitAudioContext?: typeof AudioContext
  }

function playNote(
  ctx: AudioContext,
  output: GainNode,
  freq: number,
  start: number,
  duration: number,
  type: OscillatorType,
) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.35, start + 0.09)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain)
  gain.connect(output)
  osc.start(start)
  osc.stop(start + duration + 0.05)
}

export function AmbientMusicButton({ className = '' }: Props) {
  const [playing, setPlaying] = useState(false)
  const contextRef = useRef<AudioContext | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const timerRef = useRef<ReturnType<typeof window.setInterval> | null>(null)

  const stop = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    const ctx = contextRef.current
    const gain = gainRef.current
    if (ctx && gain) {
      gain.gain.cancelScheduledValues(ctx.currentTime)
      gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18)
      window.setTimeout(() => void ctx.close(), 320)
    }
    contextRef.current = null
    gainRef.current = null
    setPlaying(false)
  }

  const schedule = () => {
    const ctx = contextRef.current
    const output = gainRef.current
    if (!ctx || !output) return
    const start = ctx.currentTime + 0.03
    GARDEN_THEME.notes.forEach((freq, index) => {
      playNote(ctx, output, freq, start + index * 0.18, 0.64, GARDEN_THEME.wave)
    })
    playNote(ctx, output, GARDEN_THEME.notes[0] / 2, start, 1.35, 'sine')
  }

  const start = () => {
    const Ctor = window.AudioContext || (window as AudioWindow).webkitAudioContext
    if (!Ctor) return
    const ctx = new Ctor()
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(GARDEN_THEME.gain, ctx.currentTime + 0.55)
    gain.connect(ctx.destination)
    contextRef.current = ctx
    gainRef.current = gain
    schedule()
    timerRef.current = window.setInterval(schedule, GARDEN_THEME.interval)
    setPlaying(true)
  }

  useEffect(
    () => () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
      void contextRef.current?.close()
    },
    [],
  )

  return (
    <button
      type="button"
      className={`ambient-music-button ${playing ? 'is-playing' : ''} ${className}`}
      aria-pressed={playing}
      onClick={playing ? stop : start}
    >
      <span className="ambient-bars" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      <span>{playing ? '停音乐' : '小院声'}</span>
    </button>
  )
}
