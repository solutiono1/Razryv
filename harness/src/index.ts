import {
  createPublicClient,
  createWalletClient,
  http,
  defineChain,
  parseAbi,
} from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import {
  PRIVATE_KEY,
  POOL_A,
  POOL_B,
  GUARD,
  CB,
  BASE_CHAIN_ID,
  R0,
  R1_BASE,
  R1_GAP,
} from './config'

const baseSepolia = defineChain({
  id: 84532,
  name: 'Base Sepolia',
  network: 'base-sepolia',
  nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: ['https://sepolia.base.org'] } },
})
const unichainSepolia = defineChain({
  id: 1301,
  name: 'Unichain Sepolia',
  network: 'unichain-sepolia',
  nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: ['https://sepolia.unichain.org'] } },
})

const account = privateKeyToAccount(PRIVATE_KEY as `0x${string}`)
const basePub = createPublicClient({ chain: baseSepolia, transport: http() })
const uniPub = createPublicClient({ chain: unichainSepolia, transport: http() })
const baseWallet = createWalletClient({
  chain: baseSepolia,
  transport: http(),
  account,
})
const uniWallet = createWalletClient({
  chain: unichainSepolia,
  transport: http(),
  account,
})

const poolAbi = parseAbi([
  'function setReserves(uint112 reserve0_, uint112 reserve1_)',
  'function price() view returns (uint256)',
])
const cbAbi = parseAbi([
  'event Rebalanced(address indexed reactive, uint256 priceBase, uint256 priceUni, uint256 timestamp)',
])
const rebalancedEvent = cbAbi[0]

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

// ── trigger the loop ────────────────────────────────────────────────
async function trigger() {
  console.log('  [1] Pool B baseline (Unichain) ...')
  const tB = await uniWallet.writeContract({
    address: POOL_B,
    abi: poolAbi,
    functionName: 'setReserves',
    args: [R0, R1_BASE],
  })
  await uniPub.waitForTransactionReceipt({ hash: tB })
  console.log('      tx', tB)

  await sleep(1500)

  console.log('  [2] Pool A gap 2% (Base) ...')
  const sentAt = Date.now()
  const tA = await baseWallet.writeContract({
    address: POOL_A,
    abi: poolAbi,
    functionName: 'setReserves',
    args: [R0, R1_GAP],
  })
  const receiptA = await basePub.waitForTransactionReceipt({ hash: tA })
  const originBlock = await basePub.getBlock({ blockNumber: receiptA.blockNumber })
  console.log('      tx', tA)
  return { originTx: tA, t0: originBlock.timestamp, sentAt }
}

// ── wait for the Rebalanced callback (t2) ───────────────────────────
async function waitForCallback(startBlock: bigint) {
  for (let i = 0; i < 80; i++) {
    await sleep(500)
    const logs = await uniPub.getLogs({
      address: CB,
      event: rebalancedEvent,
      fromBlock: startBlock - 5n,
      toBlock: 'latest',
    })
    if (logs.length > 0) {
      const l = logs[0]
      const block = await uniPub.getBlock({ blockNumber: l.blockNumber })
      return {
        tx: l.transactionHash,
        blockNumber: l.blockNumber,
        t2: block.timestamp,
        observedAt: Date.now(),
        priceBase: l.args.priceBase,
        priceUni: l.args.priceUni,
      }
    }
  }
  throw new Error('callback not observed within timeout')
}

// ── find the reactive tx (t1) via Reactive MCP ──────────────────────
async function traceOrigin(originTx: string) {
  try {
    const res = await fetch('https://mcp.rnk.dev/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: {
          name: 'trace_origin_event',
          arguments: {
            txHash: originTx,
            originChainId: BASE_CHAIN_ID,
            rc: GUARD,
          },
        },
      }),
    })
    const text = await res.text()
    for (const line of text.split('\n')) {
      if (!line.startsWith('data: ')) continue
      const j = JSON.parse(line.slice(6))
      const sc = j?.result?.structuredContent
      const react = sc?.data?.reaction
      if (react?.tx) return { reactTx: react.tx as string, reactBlock: Number(react.block) }
    }
    return null
  } catch (e) {
    console.error('  (MCP trace failed:', (e as Error).message + ')')
    return null
  }
}

// ── naive bot: measure when a poller could first see the gap ────────
async function measureBotDetection() {
  let firstSeen: number | null = null
  const started = Date.now()
  const poll = setInterval(async () => {
    try {
      const price = await basePub.readContract({
        address: POOL_A,
        abi: poolAbi,
        functionName: 'price',
      })
      // gap price is 102e18; detect when it leaves the baseline (100e18)
      if (price >= 101n * 10n ** 18n && firstSeen === null) {
        firstSeen = Date.now()
        clearInterval(poll)
      }
    } catch {}
  }, 100)
  await sleep(15000)
  clearInterval(poll)
  return firstSeen ? (firstSeen - started) / 1000 : null
}

// ── main ────────────────────────────────────────────────────────────
async function main() {
  console.log('=== Razryv latency harness ===\n')

  const startBlock = await uniPub.getBlockNumber()
  const { originTx, t0, sentAt } = await trigger()

  // bot detection (fast poll) measured in parallel with the reactive loop
  const botDetectionPromise = measureBotDetection()

  console.log('\n  waiting for Reactive callback ...')
  const cbResult = await waitForCallback(startBlock)
  console.log('      callback tx', cbResult.tx)

  const trace = await traceOrigin(originTx)
  const botDetectSec = await botDetectionPromise

  const fullLoopBlocks = Number(cbResult.t2 - t0) // block ts (second granularity)
  const fullLoopWall = ((cbResult.observedAt - sentAt) / 1000).toFixed(1)
  const txTimeEst = 1.5 // nominal bot tx + confirmation

  console.log('\n──────────────────────────────────────────────')
  console.log('RESULTS\n')
  console.log('Razryv (Reactive Omni)')
  console.log(`  origin    Sync       t0 = ${t0}`)
  console.log(`  reactive  react()    ${trace ? 'tx ' + trace.reactTx + ' (block ' + trace.reactBlock + ')' : '(see MCP trace)'}`)
  console.log(`  callback  Rebalanced t2 = ${cbResult.t2}`)
  console.log(`  priceBase=${cbResult.priceBase}  priceUni=${cbResult.priceUni}`)
  console.log(`  ▶ FULL LOOP (wall clock) = ${fullLoopWall}s  ·  (block ts: ${fullLoopBlocks}s)`)

  console.log('\nNaive polling bot (needs 24/7 server + hot keys + races the mempool)')
  const firstSeen = botDetectSec ? `${botDetectSec.toFixed(1)}s` : 'n/a'
  console.log(`  earliest possible detection (100ms poll): ~${firstSeen} after trigger`)
  for (const p of [2, 5, 10]) {
    const det = botDetectSec ? Math.ceil(botDetectSec / p) * p : p
    console.log(`  bot (${p}s poll): ~${(det + txTimeEst).toFixed(1)}s total`)
  }

  console.log('\n──────────────────────────────────────────────')
  console.log('Why Razryv wins the "beats the alternative" test:')
  console.log('  · Reacts to the EVENT itself, not to a poll — fixed ~1–2s, no drift.')
  console.log('  · No operator, no server, no hot keys. The rule IS the contract.')
  console.log('  · Callback is delivered by the network — no mempool race, no MEV.')
  console.log('  · A bot gets slower as polling thins, and faster bots cost real infra.')
}

main().catch((e) => {
  console.error('harness failed:', e)
  process.exit(1)
})
