const marks = [
  {
    name: 'Base',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: 'Unichain',
    icon: (
      <svg width="20" height="18" viewBox="0 0 26 20" fill="none" aria-hidden>
        <rect x="1" y="5" width="14" height="10" rx="5" stroke="currentColor" strokeWidth="2" />
        <rect x="11" y="5" width="14" height="10" rx="5" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: 'Reactive',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" opacity="0.5" />
        <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.6" opacity="0.8" />
      </svg>
    ),
  },
]

export default function BuiltOn() {
  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/35">
        Built on
      </span>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {marks.map((m) => (
          <span
            key={m.name}
            className="flex items-center gap-2 text-white/55 transition hover:text-white/85"
          >
            {m.icon}
            <span className="text-sm font-medium">{m.name}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
