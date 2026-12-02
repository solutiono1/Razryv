import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { privateKeyToAccount } from 'viem/accounts'
import { EASE } from '../lib/anim'
import {
  connectInjected,
  createVault,
  hasInjectedWallet,
  hasVault,
  unlockVault,
} from '../lib/wallet'

type Mode = 'choose' | 'create' | 'unlock'

function Card({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="w-full max-w-sm rounded-[24px] border border-white/10 bg-panel/80 p-8 backdrop-blur-xl"
    >
      {children}
    </motion.div>
  )
}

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
    <section className="flex min-h-[85vh] items-center justify-center px-6 py-32">
      <Card>
        {mode === 'choose' && (
          <>
            <h1 className="text-2xl font-semibold tracking-tight">Open your guard</h1>
            <p className="mt-2 text-sm text-white/50">
              Self-custody only. Razryv never holds your keys.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={() => setMode('create')}
                className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-2"
              >
                Create wallet
              </button>
              <button
                onClick={handleConnect}
                disabled={busy}
                className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white/80 transition hover:border-white/30 hover:text-white disabled:opacity-50"
              >
                Connect wallet
              </button>
            </div>
          </>
        )}

        {mode === 'create' && (
          <>
            <h1 className="text-2xl font-semibold tracking-tight">Create wallet</h1>
            <p className="mt-2 text-sm text-white/50">
              A fresh keypair, generated and encrypted in your browser. Set a passphrase to seal
              it.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <input
                type="password"
                placeholder="Passphrase"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
              />
              <input
                type="password"
                placeholder="Confirm passphrase"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
              />
              <button
                onClick={handleCreate}
                disabled={busy}
                className="mt-1 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-2 disabled:opacity-50"
              >
                {busy ? 'Creating...' : 'Create and continue'}
              </button>
              <button
                onClick={() => setMode('choose')}
                className="text-xs text-white/40 transition hover:text-white/70"
              >
                Back
              </button>
            </div>
          </>
        )}

        {mode === 'unlock' && (
          <>
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-white/50">
              Enter your passphrase to unlock the wallet on this device.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <input
                type="password"
                placeholder="Passphrase"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
              />
              <button
                onClick={handleUnlock}
                disabled={busy}
                className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-2 disabled:opacity-50"
              >
                {busy ? 'Unlocking...' : 'Unlock and continue'}
              </button>
              <button
                onClick={() => setMode('choose')}
                className="text-xs text-white/40 transition hover:text-white/70"
              >
                Use a different wallet instead
              </button>
            </div>
          </>
        )}

        {error && <p className="mt-4 text-xs text-danger">{error}</p>}
      </Card>
    </section>
  )
}
