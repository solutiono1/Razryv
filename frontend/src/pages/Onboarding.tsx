import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { privateKeyToAccount } from 'viem/accounts'
import { EASE } from '../lib/anim'
import Halftone from '../components/Halftone'
import {
  connectInjected,
  createVault,
  hasInjectedWallet,
  hasVault,
  unlockVault,
} from '../lib/wallet'

type Mode = 'choose' | 'create' | 'unlock'

const fieldClass =
  'rounded-[10px] border border-cream/15 bg-cream/[0.04] px-3.5 py-3 text-sm text-cream placeholder:text-cream/30 transition-colors focus:border-brand-300 focus:bg-brand-300/[0.06] focus:outline-none'

export default function Onboarding() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>(hasVault() ? 'unlock' : 'choose')
  const [passphrase, setPassphrase] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  function enterDashboard(address: string) {
    sessionStorage.setItem('razryv.session.address', address)
    navigate('/dashboard')
  }

  async function handleCreate() {
    setError(null)
    if (passphrase.length < 8) {
      setError('Use at least 8 characters, this encrypts your local key.')
      return
    }
    if (passphrase !== confirm) {
      setError('Passphrases do not match.')
      return
    }
    setBusy(true)
    try {
      const address = await createVault(passphrase)
      enterDashboard(address)
    } catch {
      setError('Could not create a wallet on this device.')
    } finally {
      setBusy(false)
    }
  }

  async function handleUnlock() {
    setError(null)
    setBusy(true)
    try {
      const privateKey = await unlockVault(passphrase)
      const account = privateKeyToAccount(privateKey)
      enterDashboard(account.address)
    } catch {
      setError('Wrong passphrase.')
    } finally {
      setBusy(false)
    }
  }

  async function handleConnect() {
    setError(null)
    if (!hasInjectedWallet()) {
      setError('No wallet extension found. Try creating a Razryv wallet instead.')
      return
    }
    setBusy(true)
    try {
      const { address } = await connectInjected()
      enterDashboard(address)
    } catch {
      setError('Connection was cancelled or failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6 py-12">
      <Halftone dot="#C9D6FE" opacity={0.05} />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(ellipse at center, rgba(165,187,255,0.14) 0%, rgba(14,12,46,0) 65%)' }}
      />

      <Link
        to="/"
        className="absolute left-12 top-7 z-10 font-sans text-[17px] font-semibold tracking-[0.05em] text-cream/85"
      >
        RAZRYV
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative z-10 w-full max-w-[420px] rounded-[22px] border border-brand-300/25 bg-navy/60 p-10 shadow-[0_30px_70px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
      >
        {mode === 'choose' && (
          <>
            <div className="mb-7 flex flex-col gap-1.5">
              <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-300/15">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A5BBFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" />
                </svg>
              </div>
              <h1 className="font-serif text-[30px] text-cream">Open your guard</h1>
              <p className="text-sm leading-relaxed text-cream/50">
                Self custody only. Razryv never holds your keys.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => setMode('create')}
                className="flex items-center justify-center gap-2 rounded-[10px] bg-ember px-5 py-3.5 text-[15px] font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,122,51,0.35)] hover:brightness-105"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1B1854" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
                Create wallet
              </button>
              <button
                onClick={handleConnect}
                disabled={busy}
                className="flex items-center justify-center gap-2 rounded-[10px] border border-cream/20 px-5 py-3.5 text-[15px] font-medium text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-300/10 disabled:opacity-50"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#F3EEDD" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="2" y="6" width="20" height="14" rx="3" />
                  <path d="M2 10h20" />
                  <circle cx="17" cy="15" r="1.3" fill="#F3EEDD" stroke="none" />
                </svg>
                Connect wallet
              </button>
            </div>

            <div className="mt-5.5 text-center">
              <button
                onClick={() => setMode('unlock')}
                className="text-xs text-cream/40 transition-colors hover:text-cream"
              >
                Already set up on this device? Unlock it instead.
              </button>
            </div>
          </>
        )}

        {mode === 'create' && (
          <>
            <button
              onClick={() => setMode('choose')}
              className="mb-4.5 flex items-center gap-1.5 text-xs text-cream/40 transition-all hover:-translate-x-0.5 hover:text-cream"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Back
            </button>
            <h1 className="font-serif text-[26px] text-cream">Create wallet</h1>
            <p className="mt-2 text-sm leading-relaxed text-cream/50">
              A fresh keypair, generated and encrypted in your browser. Set a passphrase to seal it.
            </p>

            <div className="mt-5.5 flex flex-col gap-3.5">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.04em] text-cream/40">PASSPHRASE</span>
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.04em] text-cream/40">CONFIRM PASSPHRASE</span>
                <input
                  type="password"
                  placeholder="Type it again"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={fieldClass}
                />
              </label>
              <button
                onClick={handleCreate}
                disabled={busy}
                className="mt-1 rounded-[10px] bg-ember px-5 py-3.5 text-[15px] font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,122,51,0.35)] hover:brightness-105 disabled:opacity-50"
              >
                {busy ? 'Creating...' : 'Create and continue'}
              </button>
            </div>
          </>
        )}

        {mode === 'unlock' && (
          <>
            <button
              onClick={() => setMode('choose')}
              className="mb-4.5 flex items-center gap-1.5 text-xs text-cream/40 transition-all hover:-translate-x-0.5 hover:text-cream"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Back
            </button>
            <h1 className="font-serif text-[26px] text-cream">Welcome back</h1>
            <p className="mt-2 text-sm leading-relaxed text-cream/50">
              Enter your passphrase to unlock the wallet on this device.
            </p>

            <div className="mt-5.5 flex flex-col gap-3.5">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.04em] text-cream/40">PASSPHRASE</span>
                <input
                  type="password"
                  placeholder="Enter your passphrase"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  className={fieldClass}
                />
              </label>
              <button
                onClick={handleUnlock}
                disabled={busy}
                className="mt-1 rounded-[10px] bg-ember px-5 py-3.5 text-[15px] font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,122,51,0.35)] hover:brightness-105 disabled:opacity-50"
              >
                {busy ? 'Unlocking...' : 'Unlock and continue'}
              </button>
            </div>
          </>
        )}

        {error && <p className="mt-4 text-xs text-ember">{error}</p>}

        <div className="mt-6 flex items-center justify-center gap-2 border-t border-cream/[0.08] pt-4.5">
          <span className="h-[5px] w-[5px] animate-pulse rounded-full bg-ok" />
          <span className="font-mono text-[10px] tracking-[0.04em] text-cream/35">
            LASNA TESTNET &middot; NO REAL FUNDS
          </span>
        </div>
      </motion.div>
    </div>
  )
}
