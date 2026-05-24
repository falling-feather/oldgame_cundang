export function MedicineFlowVisual() {
  return (
    <svg className="medicine-flow-visual" viewBox="0 0 640 360" role="img" aria-label="药袋处方核对流程插图">
      <title>药袋处方核对流程</title>
      <defs>
        <linearGradient id="medicine-flow-bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e7eee9" />
          <stop offset="1" stopColor="#fff8eb" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#medicine-flow-bg)" />
      <rect x="56" y="72" width="170" height="214" rx="22" fill="#fffaf0" stroke="#2f7d67" strokeWidth="6" />
      <path d="M88 126h104M88 160h78M88 194h94" stroke="#66746e" strokeWidth="10" strokeLinecap="round" />
      <rect x="108" y="220" width="62" height="38" rx="12" fill="#d9f0e5" />
      <path d="M139 228v22M128 239h22" stroke="#2f7d67" strokeWidth="7" strokeLinecap="round" />
      <path d="M252 180h74" stroke="#d9822b" strokeWidth="12" strokeLinecap="round" />
      <path d="m312 152 34 28-34 28" stroke="#d9822b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="370" y="56" width="206" height="248" rx="28" fill="#ffffff" stroke="#d4cbb8" strokeWidth="6" />
      <rect x="400" y="92" width="146" height="46" rx="16" fill="#eef6f2" />
      <path d="M422 116h82" stroke="#2f7d67" strokeWidth="10" strokeLinecap="round" />
      <rect x="410" y="166" width="44" height="78" rx="14" fill="#d9f0e5" stroke="#2f7d67" strokeWidth="5" />
      <path d="M432 184v42M416 205h32" stroke="#2f7d67" strokeWidth="6" strokeLinecap="round" />
      <path d="M476 178h48M476 210h66M476 240h38" stroke="#66746e" strokeWidth="10" strokeLinecap="round" />
      <circle cx="538" cy="268" r="28" fill="#2f7d67" />
      <path d="m524 268 10 10 22-28" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}
