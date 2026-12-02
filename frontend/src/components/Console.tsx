import Reveal from './Reveal'
import GapSplit from './GapSplit'

const guards = [
  { name: 'ETH/USDC · Base', meta: '3,412 ETH', active: false },
  { name: 'ETH/USDC · Unichain', meta: '3,408 ETH', active: false },
  { name: 'Guard #1', meta: 'threshold 1.5%', active: true },
  { name: 'Guard #2', meta: 'threshold 3.0%', active: false },
]

export default function Console() {
  return (
    <section id="loop" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal className="text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Two chains. Zero bots.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-pretty text-white/50">
          Watch the price on Base and Unichain side by side. Razryv reacts
          on-chain. You don't run a thing.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <div className="mx-auto max-w-4xl">
          {/* macOS window */}
          <div className="overflow-hidden rounded-[16px] border border-white/10 bg-window shadow-2xl shadow-black/60">
            {/* title bar */}
            <div className="flex items-center gap-2 border-b border-black/5 bg-window-2 px-4 py-3">
              <span className="size-3 rounded-full bg-traffic-red" />
              <span className="size-3 rounded-full bg-traffic-yellow" />
              <span className="size-3 rounded-full bg-traffic-green" />
              <span className="ml-2 font-mono text-xs text-window-ink/50">
                razryv · guard console
              </span>
            </div>

            <div className="grid grid-cols-[180px_1fr] text-window-ink max-sm:grid-cols-1">
              {/* sidebar */}
              <aside className="border-r border-black/5 bg-window-2/60 p-4 max-sm:hidden">
                <p className="px-2 font-mono text-[10px] uppercase tracking-wider text-window-ink/40">
                  Guards
                </p>
                <ul className="mt-2 space-y-1">
                  {guards.map((g) => (
                    <li
                      key={g.name}
                      className={`rounded-md px-2 py-1.5 ${
                        g.active
                          ? 'bg-accent/10 font-medium text-accent'
                          : 'text-window-ink/80 hover:bg-black/5'
                      }`}
                    >
                      <span className="text-[13px]">{g.name}</span>
                      <span className="block text-[11px] text-window-ink/40">
                        {g.meta}
                      </span>
                    </li>
                  ))}
                </ul>
              </aside>

              {/* main */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium">
                      ETH / USDC · price gap
                    </p>
                    <p className="text-[11px] text-window-ink/40">
                      Base Sepolia vs Unichain Sepolia
                    </p>
                  </div>
                  <span className="rounded-full bg-ok/10 px-2 py-1 font-mono text-[11px] font-medium text-[#1e4a30]">
                    ● watching
                  </span>
                </div>

                <div className="mt-6 rounded-xl border border-black/5 bg-white p-4">
                  <GapSplit />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-black/5 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-window-ink/40">
                      Threshold
                    </p>
                    <p className="mt-1 text-sm font-medium">1.5%</p>
                  </div>
                  <div className="rounded-lg border border-black/5 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-window-ink/40">
                      Last loop
                    </p>
                    <p className="mt-1 text-sm font-medium">1.4s</p>
                  </div>
                  <div className="rounded-lg border border-black/5 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-window-ink/40">
                      Status
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1e4a30]">
                      Protected
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
