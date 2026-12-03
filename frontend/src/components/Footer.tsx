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
      { label: 'Documentation', href: 'https://github.com/solutiono1/Razryv#readme' },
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

// Real brand marks (simple-icons). GitHub links to the repo; YouTube/X are
// placeholders until the real links are provided.
const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/solutiono1/Razryv',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    label: 'YouTube',
    href: '#',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    label: 'X',
    href: '#',
    path: 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z',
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

      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-12 pb-6 pt-12 font-mono text-[11px] font-semibold tracking-[0.04em] text-cream/70">
        <span>&copy; 2026 RAZRYV</span>
        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noreferrer"
              className="text-cream/45 transition-colors hover:text-cream"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d={s.path} />
              </svg>
            </a>
          ))}
        </div>
        <span>EVERY SECOND COUNTS</span>
      </div>

      <div className="relative z-10 overflow-hidden pb-4 text-center">
        <span className="font-serif text-[180px] leading-none text-cream/[0.09]">RAZRYV</span>
      </div>
    </footer>
  )
}
