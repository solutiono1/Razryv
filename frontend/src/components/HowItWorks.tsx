const steps = [
  {
    n: '01',
    title: 'Watch',
    body: 'Razryv subscribes to Sync events on both pools, on both chains, through Reactive Network.',
    icon: (
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    ),
    extra: <circle cx="12" cy="12" r="3" />,
  },
  {
    n: '02',
    title: 'Compare',
    body: 'The moment a price gap crosses your threshold, the guard flags it and requests a callback.',
    icon: (
      <>
        <path d="M12 3v18" />
        <path d="M5 7 1 14a4 4 0 0 0 8 0L5 7Z" />
        <path d="M19 7l-4 7a4 4 0 0 0 8 0l-4-7Z" />
        <path d="M5 7h14" />
      </>
    ),
  },
  {
    n: '03',
    title: 'Rebalance',
    body: 'A callback contract executes on the destination chain. The gap closes in about one second.',
    icon: (
      <>
        <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
        <path d="M3 21v-5h5" />
      </>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="product" className="flex flex-col items-center gap-14 bg-brand-50 px-6 py-24">
      <div className="flex max-w-xl flex-col items-center gap-3 text-center">
        <span className="font-mono text-[11px] tracking-[0.06em] text-slate">HOW IT WORKS</span>
        <h2 className="font-serif text-4xl tracking-tight text-navy">Three steps, under a second.</h2>
      </div>
      <div className="grid w-full max-w-5xl gap-6 sm:grid-cols-3">
        {steps.map((s) => (
          <div
            key={s.n}
            className="group flex flex-col gap-3.5 rounded-2xl border border-brand-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-[0_24px_48px_rgba(27,24,84,0.1)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-brand-100 transition-all duration-300 group-hover:-rotate-3 group-hover:scale-105 group-hover:bg-brand-300">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2B4C8C"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-colors duration-300 group-hover:stroke-navy"
              >
                {s.icon}
                {s.extra}
              </svg>
            </div>
            <span className="font-mono text-xs font-medium text-ember">{s.n}</span>
            <h3 className="text-xl font-semibold text-navy">{s.title}</h3>
            <p className="text-[15px] leading-relaxed text-slate">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
