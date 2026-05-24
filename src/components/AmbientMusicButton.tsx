import { useEffect, useRef, useState } from 'react'

type ThemeName = 'memory' | 'medicine' | 'truth' | 'quest'

interface Props {
  theme: ThemeName
  className?: string
}

const THEMES: Record<
  ThemeName,
  { notes: number[]; interval: number; gain: number; wave: OscillatorType }
> = {
  memory: { notes: [261.63, 329.63, 392, 523.25], interval: 1850, gain: 0.035, wave: 'sine' },
  medicine: { notes: [246.94, 293.66, 369.99, 440], interval: 2200, gain: 0.03, wave: 'triangle' },
  truth: { notes: [196, 246.94, 293.66, 369.99], interval: 2400, gain: 0.028, wave: 'sine' },
  quest: { notes: [220, 277.18, 329.63, 440], interval: 1750, gain: 0.032, wave: 'triangle' },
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
  gain.gain.exponentialRampToValueAtTime(0.42, start + 0.08)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain)
  gain.connect(output)
  osc.start(start)
  osc.stop(start + duration + 0.05)
}

export function AmbientMusicButton({ theme, className = '' }: Props) {
  const [playing, setPlaying] = useState(false)
  const contextRef = useRef<AudioContext | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const timerRef = useRef<ReturnType<typeof window.setInterval> | null>(null)
  const config = THEMES[theme]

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
    config.notes.forEach((freq, index) => {
      playNote(ctx, output, freq, start + index * 0.22, 0.72, config.wave)
    })
    playNote(ctx, output, config.notes[0] / 2, start, 1.4, 'sine')
  }

  const start = () => {
    const Ctor = window.AudioContext || (window as AudioWindow).webkitAudioContext
    if (!Ctor) return
    const ctx = new Ctor()
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(config.gain, ctx.currentTime + 0.6)
    gain.connect(ctx.destination)
    contextRef.current = ctx
    gainRef.current = gain
    schedule()
    timerRef.current = window.setInterval(schedule, config.interval)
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
      <span>{playing ? '停音乐' : '音乐'}</span>
    </button>
  )
}
