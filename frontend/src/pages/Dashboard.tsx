import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useGuardData } from '../lib/useGuardData'
import { reactiveGuardAbi } from '../lib/abi'
import { addresses, thresholdDefaultBps } from '../lib/config'
import { getGuardWriteClient } from '../lib/wallet'
import { lasna } from '../lib/chains'
import GapSplit from '../components/GapSplit'
import Halftone from '../components/Halftone'

function short(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

const chains = [
  { label: 'Base Sepolia', dot: 'bg-brand-300' },
  { label: 'Unichain Sepolia', dot: 'bg-brand-300' },
  { label: 'Reactive Lasna', dot: 'bg-ok animate-pulse' },
]

export default function Dashboard() {
  const data = useGuardData()
  const [previewBps, setPreviewBps] = useState(thresholdDefaultBps)
  const [applying, setApplying] = useState(false)
  const [applyStatus, setApplyStatus] = useState<string | null>(null)
  const address = sessionStorage.getItem('razryv.session.address')

  async function handleApply() {
    setApplyStatus(null)
    const guard = addresses.guard
    const client = getGuardWriteClient()
    if (!client || !guard) {
      setApplyStatus('Connect the self-custody wallet first.')
      return
    }
    setApplying(true)
    try {
      await client.writeContract({
        address: guard,
        abi: reactiveGuardAbi,
        functionName: 'setThreshold',
        args: [BigInt(previewBps)],
        chain: lasna,
        account: client.account!,
      })
      setApplyStatus('Threshold updated on-chain.')
    } catch {
      setApplyStatus('Failed. Only the guard owner wallet can change it.')
    } finally {
      setApplying(false)
    }
  }

  const gapPct = data.gapBps !== null ? data.gapBps / 100 : null
  const thresholdPct = (data.thresholdBps / 100).toFixed(2)
  const breached = data.gapBps !== null && data.gapBps >= data.thresholdBps

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink">
      <Halftone dot="#C9D6FE" opacity={0.05} />
      <div
        className="pointer-events-none absolute -top-[200px] left-1/2 h-[500px] w-[900px] -translate-x-1/2"
        style={{ background: 'radial-gradient(ellipse at center, rgba(165,187,255,0.12) 0%, rgba(14,12,46,0) 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-8 pb-16 pt-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Link
              to="/"
              className="flex h-10 w-10 items-center justify-center rounded-[11px] border border-transparent bg-brand-300/[0.14] transition-colors hover:border-brand-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A5BBFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3 12h4l2-7 4 14 2-7h6" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-cream">Guard console</h1>
              <p className="mt-1 text-sm text-cream/45">
                {address ? `Connected as ${short(address)}` : 'No wallet connected this session'}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] ${
              data.demo ? 'bg-ember/15 text-ember' : 'bg-ok/15 text-ok'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${data.demo ? 'animate-pulse bg-ember' : 'bg-ok'}`} />
            {data.demo ? 'DEMO MODE · AWAITING DEPLOY' : 'LIVE ON TESTNET'}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <aside className="h-fit rounded-2xl border border-navy-border bg-navy p-5 transition-colors hover:border-brand-300/40">
            <p className="px-1 font-mono text-[10px] tracking-[0.04em] text-cream/35">GUARDS</p>
            <div className="mt-2.5 cursor-pointer rounded-[10px] bg-brand-300/[0.12] px-3 py-2.5 transition-all hover:translate-x-1 hover:bg-brand-300/20">
              <p className="text-[13px] font-medium text-brand-200">ETH / USDC guard</p>
              <p className="mt-0.5 text-[11px] text-cream/40">threshold {thresholdPct}%</p>
            </div>

            <p className="mt-6 px-1 font-mono text-[10px] tracking-[0.04em] text-cream/35">CHAINS WATCHED</p>
            <ul className="mt-2.5 space-y-2.5">
              {chains.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center gap-2 px-1 text-[13px] text-cream/65 transition-all hover:translate-x-1 hover:text-brand-200"
                >
                  <span className={`size-1.5 shrink-0 rounded-full ${c.dot}`} />
                  {c.label}
                </li>
              ))}
            </ul>
          </aside>

          <div className="flex flex-col gap-6">
            <div className="transition-all duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
              <GapSplit
                title="ETH / USDC price gap"
                subtitle="Base Sepolia vs Unichain Sepolia"
                basePrice={data.priceBase}
                uniPrice={data.priceUni}
                gapPct={gapPct}
                breached={breached}
                variant="solid"
              />
            </div>

            <div className="rounded-2xl border border-navy-border bg-navy p-6 transition-colors hover:border-brand-300/40">
              <p className="text-[13px] font-medium text-cream">Threshold</p>
              <p className="mt-1 text-[11px] text-cream/40">
                Only the guard owner wallet can change it on-chain.
              </p>
              <div className="mt-4 flex items-center gap-4">
                <input
                  type="range"
                  min={25}
                  max={1000}
                  step={5}
                  value={previewBps}
                  onChange={(e) => setPreviewBps(Number(e.target.value))}
                  className="h-1.5 w-full appearance-none rounded-full bg-cream/10 accent-ember"
                  aria-label="Threshold preview, basis points"
                />
                <span className="w-14 shrink-0 text-right font-mono text-sm text-brand-300">
                  {(previewBps / 100).toFixed(2)}%
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="rounded-[10px] bg-brand-300 px-4 py-2 text-[13px] font-medium text-navy transition-colors hover:bg-brand-200 disabled:opacity-50"
                >
                  {applying ? 'Applying...' : 'Apply threshold'}
                </button>
                {applyStatus && (
                  <span className="text-xs text-cream/50">{applyStatus}</span>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-navy-border bg-navy p-6 transition-colors hover:border-brand-300/40">
              <p className="text-[13px] font-medium text-cream">Event timeline</p>
              <p className="mt-1 text-[11px] text-cream/40">
                Origin Sync to reactive callback, in order seen.
              </p>
              <div className="mt-4 divide-y divide-cream/5">
                {data.events.length === 0 ? (
                  <p className="py-6 text-center text-[13px] text-cream/30">
                    {data.demo
                      ? 'No events yet. Demo mode has no on-chain loop to watch.'
                      : 'Watching for the next Sync...'}
                  </p>
                ) : (
                  data.events.map((e) => (
                    <div
                      key={e.id}
                      className="flex items-center gap-4 rounded-md py-3 transition-all hover:translate-x-2 hover:bg-brand-300/[0.06]"
                    >
                      <span className="w-6 shrink-0 font-mono text-xs text-brand-300">{e.stage}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-cream">{e.label}</p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-cream/35">
                        {e.hash.slice(0, 10)}...
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-navy-border bg-navy p-6 transition-colors hover:border-brand-300/40">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-300/[0.12]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A5BBFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>
              <div>
                <p className="text-[13px] font-medium text-cream">Full loop latency</p>
                <p className="mt-2 text-[13px] leading-relaxed text-cream/45">
                  ~1 to 2 seconds, measured end to end (origin Sync to callback
                  confirmed). A naive polling bot is slower: ~3.5s at a 2s poll,
                  up to ~11.5s at a 10s poll.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
