import {
  createWalletClient,
  custom,
  http,
  type Address,
  type Hex,
  type WalletClient,
} from 'viem'
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts'
import { baseSepolia, lasna } from './chains'

const STORAGE_KEY = 'razryv.vault.v1'

type Vault = {
  address: Address
  salt: string // base64
  iv: string // base64
  ciphertext: string // base64
}

function bufToB64(buf: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
}

function b64ToBuf(b64: string): ArrayBuffer {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer
}

async function deriveKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey'],
  )
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: 210_000, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

/** Generates a fresh self-custodied keypair and seals it with the passphrase. Never leaves the browser. */
export async function createVault(passphrase: string): Promise<Address> {
  const privateKey = generatePrivateKey()
  const account = privateKeyToAccount(privateKey)
  setActiveKey(privateKey)

  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const key = await deriveKey(passphrase, salt)
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(privateKey),
  )

  const vault: Vault = {
    address: account.address,
    salt: bufToB64(salt.buffer),
    iv: bufToB64(iv.buffer),
    ciphertext: bufToB64(ciphertext),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vault))
  return account.address
}

export function hasVault(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null
}

export function vaultAddress(): Address | undefined {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return undefined
  return (JSON.parse(raw) as Vault).address
}

/** Unseals the stored keypair with the passphrase. Throws on a wrong passphrase. */
export async function unlockVault(passphrase: string): Promise<Hex> {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) throw new Error('no vault on this device')
  const vault = JSON.parse(raw) as Vault

  const salt = new Uint8Array(b64ToBuf(vault.salt))
  const iv = new Uint8Array(b64ToBuf(vault.iv))
  const key = await deriveKey(passphrase, salt)
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    b64ToBuf(vault.ciphertext),
  )
  const hex = new TextDecoder().decode(plaintext) as Hex
  setActiveKey(hex)
  return hex
}

export function clearVault() {
  localStorage.removeItem(STORAGE_KEY)
}

export type InjectedProvider = {
  request(args: { method: string; params?: unknown[] }): Promise<unknown>
}

function injected(): InjectedProvider | undefined {
  return (window as unknown as { ethereum?: InjectedProvider }).ethereum
}

export function hasInjectedWallet(): boolean {
  return !!injected()
}

/** Connects an existing wallet (MetaMask, Rabby, etc.) via the injected provider. */
export async function connectInjected(): Promise<{ address: Address; client: WalletClient }> {
  const provider = injected()
  if (!provider) throw new Error('no injected wallet found')

  const accounts = (await provider.request({ method: 'eth_requestAccounts' })) as Address[]
  const address = accounts[0]
  if (!address) throw new Error('wallet returned no account')

  const client = createWalletClient({
    account: address,
    chain: baseSepolia,
    transport: custom(provider),
  })
  return { address, client }
}

// ---- active signer (in-memory, current session only) ----
let activeKey: Hex | null = null

export function setActiveKey(pk: Hex) {
  activeKey = pk
}

export function getGuardWriteClient(): WalletClient | null {
  if (!activeKey) return null
  return createWalletClient({
    chain: lasna,
    transport: http(),
    account: privateKeyToAccount(activeKey),
  })
}
