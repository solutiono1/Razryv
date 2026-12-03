const chains = ['Base Sepolia', 'Unichain Sepolia', 'Reactive Lasna']

export default function BuiltOn() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 px-6 pb-14">
      <span className="font-mono text-[11px] tracking-[0.06em] text-cream/45">BUILT ON</span>
      {chains.map((c) => (
        <span key={c} className="text-sm font-medium text-cream">
          {c}
        </span>
      ))}
    </div>
  )
}
