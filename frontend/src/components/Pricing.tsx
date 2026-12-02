import Reveal from './Reveal'

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    desc: 'One guard. Watch one pair.',
    cta: 'Launch app',
    featured: false,
    items: [
      '1 active guard',
      'ETH/USDC on Base + Unichain',
      'Live gap monitor',
    ],
  },
  {
    name: 'Pro',
    price: '$9',
    desc: 'Unlimited guards, more pairs.',
    cta: 'Start free trial',
    featured: true,
    items: [
      'Unlimited guards',
      'Every supported pair',
      'Latency + bot head-to-head',
      'Alert history',
    ],
  },
  {
    name: 'Protocol',
    price: 'Custom',
    desc: 'Build guards into your own product.',
    cta: 'Talk to us',
    featured: false,
    items: [
      'Guard SDK',
      'Reactive integration support',
      'Custom chains',
    ],
  },
]

export default function Pricing() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal className="text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Guard plans
        </h2>
        <p className="mx-auto mt-4 max-w-md text-pretty text-white/50">
          Pay for the guard. Keep the gap.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <div
              className={`flex h-full flex-col rounded-[24px] border p-8 ${
                p.featured
                  ? 'border-accent/40 bg-accent/[0.06]'
                  : 'border-white/10 bg-panel'
              }`}
            >
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">
                  {p.price}
                </span>
                {p.price !== 'Custom' && (
                  <span className="text-sm text-white/40">/ month</span>
                )}
              </div>
              <p className="mt-2 text-sm text-white/50">{p.desc}</p>
              <a
                href="#launch"
                className={`mt-6 rounded-full px-4 py-2.5 text-center text-sm font-medium transition ${
                  p.featured
                    ? 'bg-accent text-white hover:bg-accent-2'
                    : 'border border-white/15 text-white hover:border-white/30'
                }`}
              >
                {p.cta}
              </a>
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-6">
                {p.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-2 text-sm text-white/60"
                  >
                    <span className="text-accent-2">✓</span> {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
