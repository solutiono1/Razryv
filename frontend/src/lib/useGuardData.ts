import { useEffect, useRef, useState } from 'react'
import { createPublicClient, formatUnits, http, type Hash } from 'viem'
import { baseSepolia, lasna, unichainSepolia } from './chains'
import { addresses, isDeployed, thresholdDefaultBps } from './config'
import { callbackRebalanceAbi, mockPoolAbi, reactiveGuardAbi } from './abi'

export type TimelineEvent = {
  id: string
  stage: 't0' | 't1' | 't2'
  label: string
  hash: Hash
  chain: string
}

export type GuardSnapshot = {
  demo: boolean
  loading: boolean
  priceBase: number | null
  priceUni: number | null
  thresholdBps: number
  paused: boolean
  gapBps: number | null
  events: TimelineEvent[]
}

const POLL_MS = 4000
// Public testnet RPCs cap eth_getLogs range tightly and differ per chain
// (measured: Base Sepolia 200 blocks, Unichain Sepolia 1000, Lasna higher).
// 150 clears all three with margin. Only the initial load needs the window;
// every later poll advances each stream's own cursor by just the new blocks.
const INITIAL_WINDOW = 150n

type LogCursorKey = 'baseSync' | 'uniSync' | 'uniRebalanced' | 'lasnaGap'

/**
 * Reads live guard state from chain when all four contract addresses are
 * configured (see src/lib/config.ts); otherwise runs a clearly-labeled demo
 * simulation. The real t0/t1/t2 latency number is the job of the separate
 * latency harness (architecture.md) -- this hook only surfaces current
 * on-chain state, not a computed full-loop time.
 */
export function useGuardData(): GuardSnapshot {
  const [snapshot, setSnapshot] = useState<GuardSnapshot>({
    demo: !isDeployed,
    loading: isDeployed,
    priceBase: null,
    priceUni: null,
    thresholdBps: thresholdDefaultBps,
    paused: false,
    gapBps: null,
    events: [],
  })
  const seen = useRef(new Set<string>())
  const cursors = useRef<Record<LogCursorKey, bigint | null>>({
    baseSync: null,
    uniSync: null,
    uniRebalanced: null,
    lasnaGap: null,
  })

  useEffect(() => {
    if (!isDeployed) {
      // Demo mode: a calm sine drift that occasionally crosses the
      // threshold, so the gap gauge has something honest-looking to show
      // before Phase 2 (live deploy) is unblocked.
      const start = Date.now()
      const id = setInterval(() => {
        const t = (Date.now() - start) / 1000
        const drift = Math.sin(t / 3) * 22 + Math.sin(t / 11) * 6
        const base = 3400
        const priceBase = base
        const priceUni = base + drift
        const gapBps = Math.round((Math.abs(drift) / base) * 10000)
        setSnapshot((prev) => ({
          ...prev,
          demo: true,
          loading: false,
          priceBase,
          priceUni,
          gapBps,
        }))
      }, 400)
      return () => clearInterval(id)
    }

    const clientBase = createPublicClient({ chain: baseSepolia, transport: http() })
    const clientUni = createPublicClient({ chain: unichainSepolia, transport: http() })
    const clientLasna = createPublicClient({ chain: lasna, transport: http() })

    let cancelled = false

    async function poll() {
      try {
        const [priceBaseRaw, priceUniRaw, thresholdBps, paused] = await Promise.all([
          clientLasna.readContract({
            address: addresses.guard!,
            abi: reactiveGuardAbi,
            functionName: 'priceBase',
          }),
          clientLasna.readContract({
            address: addresses.guard!,
            abi: reactiveGuardAbi,
            functionName: 'priceUni',
          }),
          clientLasna.readContract({
            address: addresses.guard!,
            abi: reactiveGuardAbi,
            functionName: 'thresholdBps',
          }),
          clientLasna.readContract({
            address: addresses.guard!,
            abi: reactiveGuardAbi,
            functionName: 'paused',
          }),
        ])

        const priceBase = Number(formatUnits(priceBaseRaw, 18))
        const priceUni = Number(formatUnits(priceUniRaw, 18))
        const gapBps =
          priceBase > 0 ? Math.round((Math.abs(priceBase - priceUni) / priceBase) * 10000) : null

        if (!cancelled) {
          setSnapshot((prev) => ({
            ...prev,
            demo: false,
            loading: false,
            priceBase,
            priceUni,
            thresholdBps: Number(thresholdBps),
            paused,
            gapBps,
          }))
        }
      } catch {
        // RPC hiccup -- keep showing the last good snapshot rather than
        // flashing an error state on a public testnet endpoint.
      }
    }

    async function fetchWindowed<T>(
      key: LogCursorKey,
      latestBlock: bigint,
      fn: (fromBlock: bigint, toBlock: bigint) => Promise<T[]>,
    ): Promise<T[]> {
      const cursor = cursors.current[key]
      const fromBlock = cursor ?? (latestBlock > INITIAL_WINDOW ? latestBlock - INITIAL_WINDOW : 0n)
      try {
        const logs = await fn(fromBlock, latestBlock)
        cursors.current[key] = latestBlock + 1n
        return logs
      } catch {
        // Leave the cursor where it was so the next poll retries this
        // window rather than silently skipping blocks.
        return []
      }
    }

    async function pollEvents() {
      try {
        const [baseLatest, uniLatest, lasnaLatest] = await Promise.all([
          addresses.poolBase ? clientBase.getBlockNumber() : Promise.resolve(null),
          addresses.poolUni || addresses.callback ? clientUni.getBlockNumber() : Promise.resolve(null),
          addresses.guard ? clientLasna.getBlockNumber() : Promise.resolve(null),
        ])

        const [baseLogs, uniLogs, rebalancedLogs, gapLogs] = await Promise.all([
          addresses.poolBase && baseLatest !== null
            ? fetchWindowed('baseSync', baseLatest, (fromBlock, toBlock) =>
                clientBase.getContractEvents({
                  address: addresses.poolBase!,
                  abi: mockPoolAbi,
                  eventName: 'Sync',
                  fromBlock,
                  toBlock,
                }),
              )
            : Promise.resolve([]),
          addresses.poolUni && uniLatest !== null
            ? fetchWindowed('uniSync', uniLatest, (fromBlock, toBlock) =>
                clientUni.getContractEvents({
                  address: addresses.poolUni!,
                  abi: mockPoolAbi,
                  eventName: 'Sync',
                  fromBlock,
                  toBlock,
                }),
              )
            : Promise.resolve([]),
          addresses.callback && uniLatest !== null
            ? fetchWindowed('uniRebalanced', uniLatest, (fromBlock, toBlock) =>
                clientUni.getContractEvents({
                  address: addresses.callback!,
                  abi: callbackRebalanceAbi,
                  eventName: 'Rebalanced',
                  fromBlock,
                  toBlock,
                }),
              )
            : Promise.resolve([]),
          addresses.guard && lasnaLatest !== null
            ? fetchWindowed('lasnaGap', lasnaLatest, (fromBlock, toBlock) =>
                clientLasna.getContractEvents({
                  address: addresses.guard!,
                  abi: reactiveGuardAbi,
                  eventName: 'GapCrossed',
                  fromBlock,
                  toBlock,
                }),
              )
            : Promise.resolve([]),
        ])

        const next: TimelineEvent[] = []
        for (const log of baseLogs.slice(-5)) {
          const id = `t0-${log.transactionHash}`
          if (!seen.current.has(id)) seen.current.add(id)
          next.push({ id, stage: 't0', label: 'Sync - Base Sepolia', hash: log.transactionHash!, chain: 'base' })
        }
        for (const log of uniLogs.slice(-5)) {
          const id = `t0-${log.transactionHash}`
          if (!seen.current.has(id)) seen.current.add(id)
          next.push({ id, stage: 't0', label: 'Sync - Unichain Sepolia', hash: log.transactionHash!, chain: 'unichain' })
        }
        for (const log of rebalancedLogs.slice(-5)) {
          const id = `t2-${log.transactionHash}`
          if (!seen.current.has(id)) seen.current.add(id)
          next.push({ id, stage: 't2', label: 'Rebalanced - Unichain', hash: log.transactionHash!, chain: 'unichain' })
        }
        for (const log of gapLogs.slice(-5)) {
          const id = `t1-${log.transactionHash}`
          if (!seen.current.has(id)) seen.current.add(id)
          next.push({ id, stage: 't1', label: 'GapCrossed - Lasna', hash: log.transactionHash!, chain: 'lasna' })
        }

        if (!cancelled && next.length) {
          setSnapshot((prev) => ({
            ...prev,
            events: [...prev.events, ...next.filter((e) => !prev.events.some((p) => p.id === e.id))].slice(-20),
          }))
        }
      } catch {
        // same RPC-hiccup tolerance as poll()
      }
    }

    poll()
    pollEvents()
    const id = setInterval(() => {
      poll()
      pollEvents()
    }, POLL_MS)

    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [])

  return snapshot
}
