// Razryv harness config. Testnet-only throwaway key (never a real one).
// The key is NOT committed: it lives in harness/.env (gitignored) and is read
// from the environment here. See .env.example.
export const PRIVATE_KEY = (process.env.PRIVATE_KEY || '') as `0x${string}`
export const WALLET = '0x054de550faB8561420Ac0DC513d7058599ac8CDf'

// Deployed contracts (see contracts/DEPLOYED.md)
export const POOL_A = '0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2' // Base Sepolia
export const POOL_B = '0x68E836536804520E336A38D0ceD68E49B45D2b9d' // Unichain Sepolia
export const GUARD = '0x68E836536804520E336A38D0ceD68E49B45D2b9d' // Lasna
export const CB = '0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2' // Unichain Sepolia

export const BASE_CHAIN_ID = 84532
export const UNI_CHAIN_ID = 1301

const E18 = 10n ** 18n
export const R0 = 1000n * E18 // 1000 ETH
export const R1_BASE = 100_000n * E18 // 100,000 USDC (price 100)
export const R1_GAP = 102_000n * E18 // 102,000 USDC (price 102, 2% gap)

export const THRESHOLD_BPS = 150 // 1.5%
