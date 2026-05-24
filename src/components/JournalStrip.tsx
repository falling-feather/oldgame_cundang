interface Props {
  fragments: string[]
  journalTitle?: string
}

export function JournalStrip({ fragments, journalTitle }: Props) {
  if (fragments.length === 0) return null

  return (
    <section className="journal-strip paper-panel p-3" aria-label="本章手记">
      {journalTitle && (
        <p className="text-xs font-medium tracking-wide text-[var(--accent)]">{journalTitle}</p>
      )}
      <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">
        {fragments.join('')}
      </p>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        已记下 {fragments.length} 笔 · 凑满本章可写入记事本
      </p>
    </section>
  )
}
