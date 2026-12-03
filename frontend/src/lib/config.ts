import type { Address } from 'viem'

// Public deployed addresses (contracts/DEPLOYED.md). Hardcoded as defaults so a
// fresh clone runs LIVE with no .env setup; env vars override them if present.
// These are public on-chain addresses, not secrets.
const DEPLOYED_DEFAULTS: Record<string, string> = {
  VITE_POOL_BASE_ADDRESS: '0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2',
  VITE_POOL_UNI_ADDRESS: '0x68E836536804520E336A38D0ceD68E49B45D2b9d',
  VITE_GUARD_ADDRESS: '0x68E836536804520E336A38D0ceD68E49B45D2b9d',
  VITE_CALLBACK_ADDRESS: '0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2',
}

function readAddress(key: string): Address {
  const value =
    (import.meta.env[key as keyof ImportMetaEnv] as string | undefined) ||
    DEPLOYED_DEFAULTS[key]
  return value as Address
}

export const addresses = {
  poolBase: readAddress('VITE_POOL_BASE_ADDRESS'),
  poolUni: readAddress('VITE_POOL_UNI_ADDRESS'),
  guard: readAddress('VITE_GUARD_ADDRESS'),
  callback: readAddress('VITE_CALLBACK_ADDRESS'),
}

// Always true with the hardcoded defaults above (the live deploy is real).
export const isDeployed =
  !!addresses.poolBase &&
  !!addresses.poolUni &&
  !!addresses.guard &&
  !!addresses.callback

export const thresholdDefaultBps = 150 // 1.50%, matches the live guard
