import Reveal from './Reveal'

const events = [
  { t: 't0', label: 'Sync · Base Sepolia', hash: '0x7a3f…c91d', time: '0.000s' },
  { t: 't1', label: 'react() · Lasna', hash: '0x9e1b…44af', time: '0.6s' },
  { t: 't2', label: 'Rebalanced · Unichain', hash: '0x2c4d…88e0', time: '1.4s' },
]

export default function Monitor() {
  return (
    <section id="latency" className="border-y border-white/5 bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="text-center">
          <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Watch everything. React instantly.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-white/50">
            The full loop, timestamped: origin event → reactive contract →
            callback. Measured, not promised.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-[16px] border border-white/10 bg-panel">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="size-3 rounded-full bg-traffic-red" />
              <span className="size-3 rounded-full bg-traffic-yellow" />
              <span className="size-3 rounded-full bg-traffic-green" />
              <span className="ml-2 font-mono text-xs text-white/40">
                razryv · loop trace
              </span>
            </div>
            <div className="divide-y divide-white/5">
              {events.map((e) => (
                <div key={e.t} className="flex items-center gap-4 px-5 py-4">
                  <span className="w-8 font-mono text-xs text-accent-2">
                    {e.t}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{e.label}</p>
                    <p className="font-mono text-xs text-white/35">{e.hash}</p>
                  </div>
                  <span className="font-mono text-sm text-white/60">
                    {e.time}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/5 bg-white/[0.02] px-5 py-4 text-center">
              <p className="font-mono text-sm">
                <span className="text-white/40">full loop </span>
                <span className="text-accent-2">1.4s</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
