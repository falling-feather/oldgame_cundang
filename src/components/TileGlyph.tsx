import type { ReactElement } from 'react'
import type { GlyphId } from '../game/types'

const GLYPHS: Record<GlyphId, ReactElement> = {
  teacup: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M8 28h24v-6c0-8-4-14-12-14S8 14 8 22v6z" />
      <path d="M32 24h4v4c0 4-2 6-6 6" />
      <ellipse cx="20" cy="14" rx="10" ry="4" />
    </g>
  ),
  sunflower: (
    <g fill="currentColor" stroke="currentColor" strokeWidth="1.5">
      <circle cx="20" cy="20" r="6" opacity="0.9" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse key={deg} cx="20" cy="8" rx="3" ry="7" transform={`rotate(${deg} 20 20)`} />
      ))}
    </g>
  ),
  cloud: (
    <g fill="currentColor" opacity="0.85">
      <ellipse cx="16" cy="22" rx="10" ry="7" />
      <ellipse cx="26" cy="20" rx="12" ry="8" />
      <ellipse cx="22" cy="14" rx="8" ry="6" />
    </g>
  ),
  leaf: (
    <g fill="currentColor">
      <path d="M20 8c-10 8-12 18-8 26 8-2 14-10 16-18-4-4-6-6-8-8z" opacity="0.9" />
      <path d="M20 10v22" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    </g>
  ),
  orange: (
    <g fill="currentColor">
      <circle cx="20" cy="22" r="12" />
      <path d="M20 10c0-2 2-4 4-2" fill="none" stroke="currentColor" strokeWidth="2" />
    </g>
  ),
  grape: (
    <g fill="currentColor">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={14 + (i % 3) * 6} cy={18 + Math.floor(i / 3) * 7} r="4" />
      ))}
      <path d="M20 8v6" stroke="currentColor" strokeWidth="2" fill="none" />
    </g>
  ),
  blossom: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      {[0, 72, 144, 216, 288].map((d) => (
        <ellipse key={d} cx="20" cy="12" rx="4" ry="9" transform={`rotate(${d} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="4" fill="currentColor" />
    </g>
  ),
  'blossom-dark': (
    <g fill="currentColor" opacity="0.95">
      <circle cx="20" cy="20" r="5" />
      {[0, 60, 120, 180, 240, 300].map((d) => (
        <circle key={d} cx="20" cy="10" r="4" transform={`rotate(${d} 20 20)`} />
      ))}
    </g>
  ),
  droplet: (
    <g fill="currentColor">
      <path d="M20 8c-6 10-10 16-8 22a8 8 0 1 0 16 0c2-6-2-12-8-22z" />
    </g>
  ),
  wave: (
    <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M6 24c4-6 8-6 12 0s8 6 12 0 8-6 14 0" />
      <path d="M4 30c4-4 8-4 12 0s8 4 12 0 8-4 16 0" opacity="0.6" />
    </g>
  ),
  sprout: (
    <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
      <path d="M20 32V18" />
      <path d="M20 18c-8-6-10-2-6 2M20 22c8-4 10 0 6 4" />
    </g>
  ),
  pine: (
    <g fill="currentColor">
      <path d="M20 6 L12 32 h16z" />
      <path d="M20 14 L8 32 h24z" opacity="0.7" />
    </g>
  ),
  fish: (
    <g fill="currentColor">
      <ellipse cx="18" cy="20" rx="12" ry="8" />
      <path d="M32 20l8-6v12z" />
      <circle cx="14" cy="18" r="2" fill="#fffdf8" />
    </g>
  ),
  tulip: (
    <g fill="currentColor">
      <path d="M14 32V20c0-8 4-12 6-12s6 4 6 12v12" opacity="0.4" />
      <path d="M12 20c0-10 4-14 8-14s8 4 8 14-4 10-8 10-8-4-8-10z" />
    </g>
  ),
  jar: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 14h16v4H12z" />
      <path d="M10 18h20v14a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V18z" />
    </g>
  ),
  stone: (
    <g fill="currentColor" opacity="0.8">
      <path d="M8 28 L14 12h12l6 16z" />
    </g>
  ),
  bamboo: (
    <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="14" y1="8" x2="14" y2="32" />
      <line x1="20" y1="6" x2="20" y2="32" />
      <line x1="26" y1="10" x2="26" y2="32" />
    </g>
  ),
  moon: (
    <g fill="currentColor">
      <path d="M24 8a12 12 0 1 0 0 24 10 10 0 0 1 0-24z" />
    </g>
  ),
}

interface Props {
  glyph: GlyphId
  className?: string
  size?: number
}

export function TileGlyph({ glyph, className = '', size = 40 }: Props) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden>
      {GLYPHS[glyph]}
    </svg>
  )
}
