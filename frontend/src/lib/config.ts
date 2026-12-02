import type { Address } from 'viem'

function readAddress(key: string): Address | undefined {
  const value = import.meta.env[key as keyof ImportMetaEnv] as string | undefined
  if (!value) return undefined
  return value as Address
}

export const addresses = {
  poolBase: readAddress('VITE_POOL_BASE_ADDRESS'),
  poolUni: readAddress('VITE_POOL_UNI_ADDRESS'),
  guard: readAddress('VITE_GUARD_ADDRESS'),
  callback: readAddress('VITE_CALLBACK_ADDRESS'),
}

// The live loop (Phase 2) is blocked on a funded deploy wallet as of writing
// (see internal/status-and-handoff.md). Until all four addresses are set via
// env, the dashboard runs in demo mode with simulated numbers, clearly
// labeled, rather than pretending a loop that hasn't fired yet.
export const isDeployed =
  !!addresses.poolBase && !!addresses.poolUni && !!addresses.guard && !!addresses.callback

export const thresholdDefaultBps = 150 // 1.50%, matches PROJECT_BRIEF.md example
