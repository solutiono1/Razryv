import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { EASE } from '../lib/anim'

const product = [
  { label: 'Home', href: '/' },
  { label: 'Guard console', href: '/#loop' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'About', href: '/#about' },
]

const useCases = [
  { label: 'LP protection', href: '/#cases' },
  { label: 'Stop-loss / take-profit', href: '/#cases' },
  { label: 'Vault rebalancing', href: '/#cases' },
  { label: 'Liquidation defense', href: '/#cases' },
]

const social = [
  { label: 'GitHub', href: '#' },
  { label: 'X', href: '#' },
]

export default function NavMenu({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-x-0 top-20 z-50 mx-auto w-[min(92vw,640px)] overflow-hidden rounded-[20px] border border-white/10 bg-panel/95 shadow-2xl shadow-black/60 backdrop-blur-xl"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="flex items-center justify-end px-5 pt-4">
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex size-7 items-center justify-center rounded-full text-white/40 transition hover:bg-white/10 hover:text-white"
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
                  <path d="M1 1l11 11M12 1L1 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 px-8 pb-6 pt-2 max-sm:grid-cols-1">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                  Product
                </p>
                <ul className="mt-3 space-y-2.5">
                  {product.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className="text-[15px] text-white/75 transition hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                  Use cases
                </p>
                <ul className="mt-3 space-y-2.5">
                  {useCases.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className="text-[15px] text-white/75 transition hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 px-8 py-4">
              <div className="flex items-center gap-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                  Social
                </p>
                {social.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-[13px] text-white/50 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <Link
                to="/#docs"
                onClick={onClose}
                className="text-[13px] text-white/50 transition hover:text-white"
              >
                FAQ
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
