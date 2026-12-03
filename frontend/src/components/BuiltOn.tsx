import baseLogo from '../assets/logos/base.svg'
import unichainLogo from '../assets/logos/unichain.svg'
import reactiveLogo from '../assets/logos/reactive.png'

const chains = [
  { name: 'Base Sepolia', logo: baseLogo },
  { name: 'Unichain Sepolia', logo: unichainLogo },
  { name: 'Reactive Lasna', logo: reactiveLogo },
]

export default function BuiltOn() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 px-6 pb-14">
      <span className="font-mono text-[11px] tracking-[0.06em] text-cream/45">BUILT ON</span>
      {chains.map((c) => (
        <span key={c.name} className="flex items-center gap-2 text-sm font-medium text-cream">
          <img src={c.logo} alt="" aria-hidden className="h-4 w-4 object-contain" />
          {c.name}
        </span>
      ))}
    </div>
  )
}
