// ABI fragments mirrored from contracts/src/*.sol. Keep these in sync with
// the Solidity source by hand; the frontend doesn't build contracts.

export const mockPoolAbi = [
  {
    type: 'event',
    name: 'Sync',
    inputs: [
      { name: 'reserve0', type: 'uint112', indexed: false },
      { name: 'reserve1', type: 'uint112', indexed: false },
    ],
  },
  {
    type: 'function',
    name: 'price',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'reserve0',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint112' }],
  },
  {
    type: 'function',
    name: 'reserve1',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint112' }],
  },
] as const

export const reactiveGuardAbi = [
  {
    type: 'event',
    name: 'GapCrossed',
    inputs: [
      { name: 'priceBase', type: 'uint256', indexed: false },
      { name: 'priceUni', type: 'uint256', indexed: false },
      { name: 'gapBps', type: 'uint256', indexed: false },
    ],
  },
  {
    type: 'event',
    name: 'CallbackRequested',
    inputs: [
      { name: 'chainId', type: 'uint256', indexed: false },
      { name: 'recipient', type: 'address', indexed: false },
    ],
  },
  {
    type: 'function',
    name: 'priceBase',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'priceUni',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'thresholdBps',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'paused',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'bool' }],
  },
  {
    type: 'function',
    name: 'owner',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'address' }],
  },
  {
    type: 'function',
    name: 'setThreshold',
    stateMutability: 'nonpayable',
    inputs: [{ name: 'bps_', type: 'uint256' }],
    outputs: [],
  },
] as const

export const callbackRebalanceAbi = [
  {
    type: 'event',
    name: 'Rebalanced',
    inputs: [
      { name: 'reactive', type: 'address', indexed: true },
      { name: 'priceBase', type: 'uint256', indexed: false },
      { name: 'priceUni', type: 'uint256', indexed: false },
      { name: 'timestamp', type: 'uint256', indexed: false },
    ],
  },
] as const
