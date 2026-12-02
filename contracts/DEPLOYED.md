# Razryv — Deployed (Lasna testnet)

> Real on-chain deployment. Chain IDs disambiguate the address collisions
> (same EOA + same nonce on fresh chains produces identical addresses across chains — normal).

## Wallet
`0x054de550faB8561420Ac0DC513d7058599ac8CDf` (key in `contracts/.env`, gitignored)

## Contracts
| Contract | Chain | Address |
|---|---|---|
| `RazryvPool` A | Base Sepolia (84532) | `0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2` |
| `RazryvPool` B | Unichain Sepolia (1301) | `0x68E836536804520E336A38D0ceD68E49B45D2b9d` |
| `ReactiveGuard` | Lasna (5318007) | `0x68E836536804520E336A38D0ceD68E49B45D2b9d` |
| `CallbackRebalance` | Unichain Sepolia (1301) | `0x45b296E0b3231d4f99f49ed5ca1F8D8b93f2CfC2` |

Guard config: threshold `150` bps (1.5%), callback set to CallbackRebalance.

## Full loop (real tx hashes)
| Leg | Chain | Block | Timestamp | Tx hash |
|---|---|---|---|---|
| **Origin** — `Sync` on Pool A | Base Sepolia | 66546445 | 1796231157 | `0x204c5d56214870886bb1a8b26fa62cdff91e5d8e2ae0c62ec92e9e4f3741d8ba` |
| **Reactive** — `react()` on guard | Lasna | 9789782 | 1796231156 | `0x5b6eea9874b1f2e35c02bf55662b2851e23d55dbb30c2ca81a67ac91920f7f97` |
| **Callback** — `Rebalanced` on CB | Unichain Sepolia | 69378731 | 1796231159 | `0xf8aa13419ea489ac319f30c6ac30a25b6223e8ba5ffb5f82c6bf071813e84e49` |

## Latency (measured across the full loop)
- **Full loop (origin event → callback confirmed): ≈ 2 seconds**
- Legs (block timestamps; cross-chain clocks skew ±1s):
  - detection `t1 − t0` ≈ 0s (origin → reactive)
  - delivery `t2 − t1` ≈ 3s (reactive → callback)
- Reactive MCP verdict: `REACTED` (proven), 1 callback requested, `react()` gas 117,965, no `CallbackFailure`.

## Reproduction
```bash
cd contracts
# set reserves on Pool B (Unichain) then Pool A (Base) to open a 2% gap:
cast send <POOL_B> "setReserves(uint112,uint112)" 1000000000000000000000 100000000000000000000000 --rpc-url https://sepolia.unichain.org --private-key $PK
cast send <POOL_A> "setReserves(uint112,uint112)" 1000000000000000000000 102000000000000000000000 --rpc-url https://sepolia.base.org --private-key $PK
```
