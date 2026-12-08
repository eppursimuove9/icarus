/** Icarus mark: a rising sun cut by a single feather. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="26" r="13" fill="currentColor" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={i}
          x="22.5"
          y="2"
          width="3"
          height="7"
          rx="1.5"
          fill="currentColor"
          transform={`rotate(${-80 + i * 20} 24 26)`}
        />
      ))}
      <path d="M6 40 Q24 28 44 30 Q26 36 8 44 Z" fill="var(--theme-bg)" />
      <path d="M6 40 Q24 28 44 30" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark className="h-8 w-8" />
      <span className="font-display text-2xl leading-none tracking-wide">Icarus</span>
    </span>
  );
}
