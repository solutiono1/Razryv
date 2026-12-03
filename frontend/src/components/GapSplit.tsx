type Props = {
  basePrice: number | null
  uniPrice: number | null
  gapPct: number | null
  breached: boolean
  fillPct?: number
  tickPct?: number
  /** 'glass' for the hero panel over the header photo, 'solid' for dashboard panels */
  variant?: 'glass' | 'solid'
  /** dashboard context header; omit to get the hero's "LIVE GUARD READOUT" caption instead */
  title?: string
  subtitle?: string
}

export default function GapSplit({
  basePrice,
  uniPrice,
  gapPct,
  breached,
  fillPct = 78,
  tickPct = 82,
  variant = 'glass',
  title,
  subtitle,
}: Props) {
  const panelClass =
    variant === 'glass'
      ? 'border border-ember/40 bg-navy/55 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.35)]'
      : 'border border-navy-border bg-navy'

  return (
    <div className={`flex flex-col gap-6 rounded-[18px] p-9 ${panelClass}`}>
      {title ? (
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[13px] font-medium text-cream">{title}</p>
            {subtitle && <p className="mt-0.5 text-[11px] text-cream/40">{subtitle}</p>}
          </div>
          <span
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
              breached ? 'bg-ember/15 text-ember' : 'bg-ok/15 text-ok'
            }`}
          >
            {breached ? 'breached' : 'protected'}
          </span>
        </div>
      ) : (
        <span className="font-mono text-[11px] tracking-[0.06em] text-cream/50">
          LIVE GUARD READOUT
        </span>
      )}

      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.04em]">
          <span className="text-cream/50">BASE &harr; UNICHAIN &middot; ETH/USDC</span>
          <span className={breached ? 'text-ember' : 'text-ok'}>
            {gapPct !== null ? `${gapPct >= 0 ? '+' : ''}${gapPct.toFixed(2)}% ${breached ? 'ABOVE' : ''}` : '...'}
          </span>
        </div>
        <div className="relative h-2.5 rounded-full bg-cream/10">
          <div
            className="absolute left-0 top-0 h-2.5 rounded-full bg-gradient-to-r from-chainblue to-brand-300"
            style={{ width: `${fillPct}%` }}
          />
          <div
            className="pulse-ring absolute -top-1 h-[18px] w-[3px] rounded-sm bg-ember"
            style={{ left: `${tickPct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-cream/10 px-4 py-3.5">
          <div className="font-mono text-[10px] tracking-[0.04em] text-cream/45">BASE PRICE</div>
          <div className="mt-1.5 font-mono text-lg font-medium text-cream">
            {basePrice !== null ? `$${basePrice.toFixed(2)}` : '...'}
          </div>
        </div>
        <div className="rounded-xl border border-cream/10 px-4 py-3.5">
          <div className="font-mono text-[10px] tracking-[0.04em] text-cream/45">UNICHAIN PRICE</div>
          <div className="mt-1.5 font-mono text-lg font-medium text-cream">
            {uniPrice !== null ? `$${uniPrice.toFixed(2)}` : '...'}
          </div>
        </div>
        <div className="rounded-xl border border-ember/35 px-4 py-3.5">
          <div className="font-mono text-[10px] tracking-[0.04em] text-cream/45">GAP</div>
          <div className="mt-1.5 font-mono text-lg font-medium text-ember">
            {gapPct !== null ? `${gapPct.toFixed(2)}%` : '...'}
          </div>
        </div>
      </div>
    </div>
  )
}
