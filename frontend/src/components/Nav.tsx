import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 w-full border-b border-cream/10 bg-navy/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-8">
        <span className="font-sans text-[17px] font-semibold tracking-[0.05em] text-cream">RAZRYV</span>
        <div className="flex flex-wrap gap-1">
          {[
            { label: 'Product', href: '#product' },
            { label: 'Use cases', href: '#usecases' },
            { label: 'FAQ', href: '#faq' },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="group relative rounded-lg px-3.5 py-2 text-sm font-medium text-cream/60 transition-colors hover:text-cream"
            >
              {l.label}
              <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-ember transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>
        <Link
          to="/onboarding"
          className="rounded-[10px] bg-ember px-5.5 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,122,51,0.35)] hover:brightness-105"
        >
          Launch the guard
        </Link>
      </div>
    </nav>
  )
}
