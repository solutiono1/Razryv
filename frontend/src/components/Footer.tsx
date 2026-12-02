import { Link } from 'react-router-dom'
import Logo from './Logo'

const cols = [
  {
    h: 'Product',
    links: [
      { label: 'Overview', href: '/' },
      { label: 'Guard console', href: '/#loop' },
      { label: 'Latency', href: '/#latency' },
      { label: 'FAQ', href: '/#docs' },
    ],
  },
  {
    h: 'Company',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Blog', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    h: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
  {
    h: 'Social',
    links: [
      { label: 'X', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link to="/" aria-label="Razryv home">
              <Logo />
            </Link>
            <p className="mt-3 text-sm text-white/40">
              The gap, closed in ~1 second.
            </p>
          </div>
          <Link
            to="/onboarding"
            className="inline-flex w-fit rounded-full bg-warn px-4 py-2 text-sm font-medium text-black transition hover:brightness-110"
          >
            Launch app
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cols.map((c) => (
            <div key={c.h}>
              <h4 className="text-sm font-medium text-white/40">{c.h}</h4>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith('/') ? (
                      <Link
                        to={l.href}
                        className="text-sm text-white/60 transition hover:text-warn"
                      >
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        className="text-sm text-white/60 transition hover:text-warn"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 pt-8 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <span>Razryv, built for the Reactive Omni Buildathon</span>
          <span>Built on Reactive Omni</span>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none pb-2 text-center">
        <span
          className="block bg-gradient-to-b from-white/10 to-white/0 bg-clip-text text-[20vw] font-semibold leading-none tracking-tighter text-transparent sm:text-[16vw]"
          style={{ WebkitTextStroke: '1px rgba(242,165,65,0.06)' }}
        >
          RAZRYV
        </span>
      </div>
    </footer>
  )
}
