import { Link } from 'react-router-dom'

const cols = [
  {
    h: 'PRODUCT',
    links: [
      { label: 'Guard console', href: '/dashboard' },
      { label: 'How it works', href: '/#product' },
      { label: 'Use cases', href: '/#usecases' },
    ],
  },
  {
    h: 'RESOURCES',
    links: [
      { label: 'FAQ', href: '/#faq' },
      { label: 'Documentation', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
  {
    h: 'COMPANY',
    links: [
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    h: 'LEGAL',
    links: [
      { label: 'Terms', href: '#' },
      { label: 'Privacy', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-16">
      <img
        src="/footer-ascii.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,12,46,0.82) 0%, rgba(14,12,46,0.6) 50%, rgba(14,12,46,0.88) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap justify-between gap-12 px-12">
        {cols.map((c) => (
          <div key={c.h} className="flex min-w-[160px] flex-col gap-3">
            <span className="font-mono text-[11px] tracking-[0.06em] text-cream/45">{c.h}</span>
            {c.links.map((l) =>
              l.href.startsWith('/') ? (
                <Link
                  key={l.label}
                  to={l.href}
                  className="inline-block text-sm text-cream/75 transition-all duration-200 hover:translate-x-1 hover:text-cream"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  className="inline-block text-sm text-cream/75 transition-all duration-200 hover:translate-x-1 hover:text-cream"
                >
                  {l.label}
                </a>
              ),
            )}
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-12 pb-6 pt-12 font-mono text-[11px] tracking-[0.04em] text-cream/35">
        <span>&copy; 2026 RAZRYV</span>
        <span>EVERY SECOND COUNTS</span>
      </div>

      <div className="relative z-10 overflow-hidden pb-4 text-center">
        <span className="font-serif text-[180px] leading-none text-cream/[0.09]">RAZRYV</span>
      </div>
    </footer>
  )
}
