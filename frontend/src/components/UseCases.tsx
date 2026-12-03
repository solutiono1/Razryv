const cases = [
  {
    title: 'LP position protection',
    body: 'Keep a liquidity position from decaying when its two chains drift apart.',
    icon: <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" />,
  },
  {
    title: 'MEV and sandwich exposure',
    body: 'Close the window bots use to extract value from a stale cross-chain price.',
    icon: (
      <>
        <path d="M12 3 2 20h20L12 3Z" />
        <path d="M12 10v4" />
        <path d="M12 17h.01" />
      </>
    ),
  },
  {
    title: 'Treasury desk monitoring',
    body: "Watch a treasury's cross-chain exposure with a live, measured readout.",
    icon: (
      <>
        <path d="M4 21h16" />
        <path d="M5 21V10l7-5 7 5v11" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
]

export default function UseCases() {
  return (
    <section id="usecases" className="flex flex-col items-center gap-14 bg-brand-100 px-6 py-24">
      <div className="flex max-w-xl flex-col items-center gap-3 text-center">
        <span className="font-mono text-[11px] tracking-[0.06em] text-slate">USE CASES</span>
        <h2 className="font-serif text-4xl tracking-tight text-navy">Built for the moment it matters.</h2>
      </div>
      <div className="grid w-full max-w-5xl gap-6 sm:grid-cols-3">
        {cases.map((c) => (
          <div
            key={c.title}
            className="group flex flex-col gap-3.5 rounded-2xl border border-brand-200 bg-brand-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-[0_24px_48px_rgba(27,24,84,0.1)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-white transition-all duration-300 group-hover:-rotate-3 group-hover:scale-105 group-hover:bg-brand-300">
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
                {c.icon}
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-navy">{c.title}</h3>
            <p className="text-sm leading-relaxed text-slate">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
