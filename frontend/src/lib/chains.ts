import { defineChain } from 'viem'

// Base Sepolia and Lasna ship with viem/known testnets elsewhere, but we
// define all three here explicitly so RPC urls stay overridable via env
// without reaching into a second config surface.

export const baseSepolia = defineChain({
  id: 84532,
  name: 'Base Sepolia',
  nativeCurrency: { name: 'Sepolia Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: [import.meta.env.VITE_BASE_SEPOLIA_RPC || 'https://sepolia.base.org'] },
  },
  blockExplorers: {
    default: { name: 'Basescan', url: 'https://sepolia.basescan.org' },
  },
  testnet: true,
})

export const unichainSepolia = defineChain({
  id: 1301,
  name: 'Unichain Sepolia',
  nativeCurrency: { name: 'Sepolia Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: [import.meta.env.VITE_UNICHAIN_SEPOLIA_RPC || 'https://sepolia.unichain.org'] },
  },
  blockExplorers: {
    default: { name: 'Uniscan', url: 'https://sepolia.uniscan.xyz' },
  },
  testnet: true,
})

export const lasna = defineChain({
  id: 5318007,
  name: 'Reactive Lasna',
  nativeCurrency: { name: 'Reactive', symbol: 'lREACT', decimals: 18 },
  rpcUrls: {
    default: { http: [import.meta.env.VITE_LASNA_RPC || 'https://lasna-rpc.rnk.dev/'] },
  },
  blockExplorers: {
    default: { name: 'Reactscan', url: 'https://lasna.reactscan.net' },
  },
  testnet: true,
})
