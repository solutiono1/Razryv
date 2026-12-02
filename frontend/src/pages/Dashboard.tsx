import { useState } from 'react'
import { useGuardData } from '../lib/useGuardData'
import { thresholdDefaultBps } from '../lib/config'
import GapSplit from '../components/GapSplit'

function short(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

const chains = [
  { label: 'Base Sepolia', dot: 'bg-accent-2' },
  { label: 'Unichain Sepolia', dot: 'bg-accent-2' },
  { label: 'Reactive Lasna', dot: 'bg-ok' },
]

export default function Dashboard() {
  const data = useGuardData()
  const [previewBps, setPreviewBps] = useState(thresholdDefaultBps)
  const address = sessionStorage.getItem('razryv.session.address')

  const gapPct = data.gapBps !== null ? (data.gapBps / 100).toFixed(2) : '...'
  const thresholdPct = (data.thresholdBps / 100).toFixed(2)
  const breached = data.gapBps !== null && data.gapBps >= data.thresholdBps

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-28">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Guard console</h1>
          <p className="mt-1 text-sm text-white/45">
            {address ? `Connected as ${short(address)}` : 'No wallet connected this session'}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
            data.demo
              ? 'bg-warn/15 text-warn'
              : 'bg-ok/15 text-ok'
          }`}
        >
          {data.demo ? 'Demo mode - awaiting deploy' : 'Live on testnet'}
        </span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* guards sidebar */}
        <aside className="rounded-[20px] border border-white/10 bg-panel p-4">
          <p className="px-2 font-mono text-[10px] uppercase tracking-wider text-white/35">
            Guards
          </p>
          <div className="mt-2 rounded-xl bg-accent/10 px-3 py-2.5">
            <p className="text-[13px] font-medium text-accent-2">ETH / USDC guard</p>
            <p className="mt-0.5 text-[11px] text-white/40">
              threshold {thresholdPct}%
            </p>
          </div>

          <p className="mt-6 px-2 font-mono text-[10px] uppercase tracking-wider text-white/35">
            Chains watched
          </p>
          <ul className="mt-2 space-y-2">
            {chains.map((c) => (
              <li key={c.label} className="flex items-center gap-2 px-2 text-[13px] text-white/60">
                <span className={`size-1.5 rounded-full ${c.dot}`} />
                {c.label}
              </li>
            ))}
          </ul>
        </aside>

        {/* main panel */}
        <div className="flex flex-col gap-6">
          <div className="rounded-[20px] border border-white/10 bg-panel p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium">ETH / USDC price gap</p>
                <p className="text-[11px] text-white/40">
                  Base Sepolia vs Unichain Sepolia
                </p>
              </div>
              <span
                className={`rounded-full px-2 py-1 font-mono text-[11px] font-medium ${
                  breached ? 'bg-danger/15 text-danger' : 'bg-ok/15 text-ok'
                }`}
              >
                {breached ? 'breached' : 'protected'}
              </span>
            </div>

            <div className="mt-5 rounded-xl border border-black/5 bg-white p-4">
              <GapSplit thresholdLabel={`${thresholdPct}%`} />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-white/5 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                  Base price
                </p>
                <p className="mt-1 font-mono text-sm font-medium">
                  {data.priceBase !== null ? `$${data.priceBase.toFixed(2)}` : '...'}
                </p>
              </div>
              <div className="rounded-lg border border-white/5 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                  Unichain price
                </p>
                <p className="mt-1 font-mono text-sm font-medium">
                  {data.priceUni !== null ? `$${data.priceUni.toFixed(2)}` : '...'}
                </p>
              </div>
              <div className="rounded-lg border border-white/5 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                  Gap
                </p>
                <p className={`mt-1 font-mono text-sm font-medium ${breached ? 'text-danger' : ''}`}>
                  {gapPct}%
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-panel p-6">
            <p className="text-[13px] font-medium">Threshold</p>
            <p className="mt-1 text-[11px] text-white/40">
              Preview only here. Changing it on-chain needs the guard owner's wallet.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <input
                type="range"
                min={25}
                max={1000}
                step={5}
                value={previewBps}
                onChange={(e) => setPreviewBps(Number(e.target.value))}
                className="h-1.5 w-full appearance-none rounded-full bg-white/10 accent-accent"
              />
              <span className="w-14 shrink-0 text-right font-mono text-sm text-accent-2">
                {(previewBps / 100).toFixed(2)}%
              </span>
            </div>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-panel p-6">
            <p className="text-[13px] font-medium">Event timeline</p>
            <p className="mt-1 text-[11px] text-white/40">
              Origin Sync to reactive callback, in order seen.
            </p>
            <div className="mt-4 divide-y divide-white/5">
              {data.events.length === 0 ? (
                <p className="py-6 text-center text-[13px] text-white/30">
                  {data.demo
                    ? 'No events yet. Demo mode has no on-chain loop to watch.'
                    : 'Watching for the next Sync...'}
                </p>
              ) : (
                data.events.map((e) => (
                  <div key={e.id} className="flex items-center gap-4 py-3">
                    <span className="w-6 shrink-0 font-mono text-xs text-accent-2">{e.stage}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{e.label}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-white/35">
                      {e.hash.slice(0, 10)}...
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-panel p-6">
            <p className="text-[13px] font-medium">Full-loop latency</p>
            <p className="mt-2 text-[13px] text-white/40">
              The latency harness (t0 to t2, plus the bot head-to-head) hasn't run against a live
              deploy yet. This number will be measured, not estimated, once Phase 2 ships.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
