import type { ReactNode } from 'react'
import type { CaseItem } from '../engine/quiz'

type VisualKind =
  | 'health'
  | 'money'
  | 'official'
  | 'warning'
  | 'kitchen'
  | 'phone'
  | 'medicine'
  | 'weather'
  | 'video'
  | 'donation'

const CASE_VISUALS: Record<string, VisualKind> = {
  c1: 'health',
  c2: 'money',
  c3: 'official',
  c4: 'warning',
  c5: 'kitchen',
  c6: 'phone',
  c7: 'kitchen',
  c8: 'phone',
  c9: 'kitchen',
  c10: 'medicine',
  c11: 'official',
  c12: 'money',
  c13: 'weather',
  c14: 'phone',
  c15: 'phone',
  c16: 'medicine',
  c17: 'health',
  c18: 'weather',
  c19: 'video',
  c20: 'donation',
}

function PhoneBase({ children }: { children: ReactNode }) {
  return (
    <g>
      <rect x="82" y="42" width="210" height="276" rx="30" fill="#233238" opacity="0.16" />
      <rect x="72" y="34" width="210" height="276" rx="30" fill="#fffaf0" stroke="#375f7a" strokeWidth="5" />
      <rect x="92" y="72" width="170" height="204" rx="18" fill="#f7f2e8" />
      <rect x="132" y="52" width="70" height="7" rx="4" fill="#d5cabb" />
      {children}
    </g>
  )
}

function DocumentBase({ children }: { children: ReactNode }) {
  return (
    <g>
      <rect x="350" y="62" width="192" height="236" rx="18" fill="#ffffff" stroke="#ddd6c9" strokeWidth="5" />
      <rect x="382" y="96" width="126" height="12" rx="6" fill="#d9e5e8" />
      <rect x="382" y="126" width="96" height="10" rx="5" fill="#eee5d7" />
      {children}
    </g>
  )
}

function Scene({ kind }: { kind: VisualKind }) {
  if (kind === 'money') {
    return (
      <>
        <PhoneBase>
          <rect x="112" y="106" width="130" height="48" rx="14" fill="#fff" />
          <path d="M126 134h86" stroke="#c4862c" strokeWidth="9" strokeLinecap="round" />
          <circle cx="218" cy="130" r="15" fill="#b84b43" />
          <path d="M212 130h12M218 124v12" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </PhoneBase>
        <DocumentBase>
          <rect x="390" y="160" width="108" height="62" rx="10" fill="#e6f0ea" stroke="#2f7d57" strokeWidth="4" />
          <path d="M414 191h58M444 172v38" stroke="#2f7d57" strokeWidth="8" strokeLinecap="round" />
          <path d="M520 236c-30 28-88 28-118 0" stroke="#c4862c" strokeWidth="10" strokeLinecap="round" fill="none" />
        </DocumentBase>
      </>
    )
  }

  if (kind === 'official') {
    return (
      <>
        <PhoneBase>
          <rect x="106" y="100" width="142" height="106" rx="18" fill="#ffffff" stroke="#d8dedb" strokeWidth="4" />
          <path d="M128 132h98M128 162h70" stroke="#375f7a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="218" cy="198" r="28" fill="#2f7d57" />
          <path d="m205 198 9 9 19-22" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </PhoneBase>
        <DocumentBase>
          <rect x="396" y="150" width="96" height="96" rx="20" fill="#e6f0ea" />
          <path d="M444 174v48M420 198h48" stroke="#375f7a" strokeWidth="10" strokeLinecap="round" />
          <path d="M398 264h92" stroke="#d7b469" strokeWidth="10" strokeLinecap="round" />
        </DocumentBase>
      </>
    )
  }

  if (kind === 'kitchen') {
    return (
      <>
        <PhoneBase>
          <rect x="106" y="108" width="142" height="82" rx="18" fill="#fff" />
          <path d="M124 148h106" stroke="#b84b43" strokeWidth="10" strokeLinecap="round" />
          <path d="M126 176h66" stroke="#c4862c" strokeWidth="8" strokeLinecap="round" />
        </PhoneBase>
        <g>
          <ellipse cx="446" cy="222" rx="96" ry="40" fill="#e9dfcf" />
          <circle cx="404" cy="196" r="34" fill="#d9822b" />
          <path d="M384 194c20 10 42 8 58-8" stroke="#b85d2b" strokeWidth="7" strokeLinecap="round" fill="none" />
          <rect x="452" y="158" width="66" height="52" rx="12" fill="#dbe8df" stroke="#467a56" strokeWidth="5" />
          <path d="M484 158v52M456 184h58" stroke="#467a56" strokeWidth="5" />
        </g>
      </>
    )
  }

  if (kind === 'phone') {
    return (
      <>
        <PhoneBase>
          <rect x="112" y="102" width="130" height="42" rx="14" fill="#fff" />
          <rect x="112" y="160" width="98" height="42" rx="14" fill="#f9e4df" />
          <path d="M126 123h86M126 181h54" stroke="#b84b43" strokeWidth="8" strokeLinecap="round" />
          <circle cx="224" cy="224" r="26" fill="#c4862c" />
          <path d="M214 224h20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </PhoneBase>
        <DocumentBase>
          <path d="M414 166c-4-34 58-34 54 0 30-2 42 42 10 58-16 8-50 8-72 0-32-12-22-56 8-58Z" fill="#f7efe2" stroke="#375f7a" strokeWidth="5" />
          <path d="M430 202h48M442 180l24 44" stroke="#b84b43" strokeWidth="7" strokeLinecap="round" />
        </DocumentBase>
      </>
    )
  }

  if (kind === 'medicine' || kind === 'health') {
    return (
      <>
        <PhoneBase>
          <rect x="108" y="98" width="138" height="112" rx="18" fill="#fff" />
          <rect x="126" y="122" width="40" height="64" rx="12" fill="#eaf3ee" stroke="#2f7d57" strokeWidth="5" />
          <path d="M146 138v32M132 154h28" stroke="#2f7d57" strokeWidth="6" strokeLinecap="round" />
          <path d="M184 132h40M184 160h30M184 188h46" stroke="#c4862c" strokeWidth="8" strokeLinecap="round" />
        </PhoneBase>
        <g>
          <rect x="376" y="104" width="128" height="164" rx="20" fill="#fff" stroke="#ddd6c9" strokeWidth="5" />
          <rect x="402" y="76" width="76" height="54" rx="16" fill="#f7efe2" stroke="#c4862c" strokeWidth="5" />
          <path d="M416 150h50M416 178h70M416 206h44" stroke="#375f7a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="496" cy="248" r="24" fill={kind === 'health' ? '#b84b43' : '#2f7d57'} />
          <path d="M486 248h20M496 238v20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      </>
    )
  }

  if (kind === 'weather') {
    return (
      <>
        <PhoneBase>
          <path d="M118 174c-4-40 68-50 82-16 32-4 50 42 18 62H126c-28-8-30-42-8-46Z" fill="#dce8ef" stroke="#375f7a" strokeWidth="5" />
          <path d="m144 236-16 28M184 236l-16 28M218 236l-16 28" stroke="#315d7c" strokeWidth="7" strokeLinecap="round" />
        </PhoneBase>
        <DocumentBase>
          <rect x="398" y="148" width="94" height="82" rx="14" fill="#fff0cf" stroke="#c4862c" strokeWidth="5" />
          <path d="m445 164-26 48h52z" fill="#c4862c" />
          <path d="M445 180v15M445 207h.1" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        </DocumentBase>
      </>
    )
  }

  if (kind === 'video') {
    return (
      <>
        <PhoneBase>
          <rect x="106" y="98" width="142" height="106" rx="18" fill="#233238" />
          <path d="m162 128 54 30-54 30z" fill="#fffaf0" />
          <rect x="116" y="224" width="84" height="16" rx="8" fill="#c4862c" />
          <rect x="204" y="224" width="34" height="16" rx="8" fill="#d8dedb" />
        </PhoneBase>
        <DocumentBase>
          <path d="M398 152h110M398 184h72M398 216h96" stroke="#375f7a" strokeWidth="10" strokeLinecap="round" />
          <path d="M482 142 526 238" stroke="#b84b43" strokeWidth="9" strokeLinecap="round" />
        </DocumentBase>
      </>
    )
  }

  if (kind === 'donation') {
    return (
      <>
        <PhoneBase>
          <rect x="112" y="104" width="130" height="130" rx="18" fill="#fff" />
          <rect x="138" y="130" width="78" height="78" rx="8" fill="#e8edf1" />
          <path d="M150 142h14M190 142h14M150 194h14M190 194h14M170 164h14M170 180h14" stroke="#375f7a" strokeWidth="6" strokeLinecap="round" />
        </PhoneBase>
        <DocumentBase>
          <path d="M410 180c0-24 34-28 48-8 14-20 48-16 48 8 0 34-48 58-48 58s-48-24-48-58Z" fill="#f9e4df" stroke="#b84b43" strokeWidth="5" />
          <path d="M392 260h118" stroke="#c4862c" strokeWidth="10" strokeLinecap="round" />
        </DocumentBase>
      </>
    )
  }

  return (
    <>
      <PhoneBase>
        <rect x="112" y="106" width="130" height="92" rx="16" fill="#fff" />
        <path d="M130 134h86M130 166h56" stroke="#b84b43" strokeWidth="9" strokeLinecap="round" />
        <circle cx="218" cy="206" r="25" fill="#c4862c" />
        <path d="M218 194v18M218 224h.1" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </PhoneBase>
      <DocumentBase>
        <path d="M406 150h78M406 184h104M406 218h70" stroke="#375f7a" strokeWidth="10" strokeLinecap="round" />
        <path d="m498 144 28 28-28 28" stroke="#c4862c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </DocumentBase>
    </>
  )
}

export function CaseIllustration({ item }: { item: CaseItem }) {
  const kind = CASE_VISUALS[item.id] ?? 'warning'

  return (
    <svg className="case-illustration" viewBox="0 0 640 360" role="img" aria-label={`${item.tag} 场景插图`}>
      <title>{item.tag}</title>
      <defs>
        <linearGradient id={`case-bg-${item.id}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f8efe2" />
          <stop offset="1" stopColor="#e8edf1" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="0" fill={`url(#case-bg-${item.id})`} />
      <circle cx="556" cy="64" r="54" fill="#ffffff" opacity="0.55" />
      <circle cx="84" cy="308" r="78" fill="#ffffff" opacity="0.38" />
      <path d="M64 304c100-42 214-18 316-50 82-26 120-84 196-90" stroke="#ffffff" strokeWidth="18" strokeLinecap="round" opacity="0.4" fill="none" />
      <Scene kind={kind} />
    </svg>
  )
}
