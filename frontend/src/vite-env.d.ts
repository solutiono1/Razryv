/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_SEPOLIA_RPC?: string
  readonly VITE_UNICHAIN_SEPOLIA_RPC?: string
  readonly VITE_LASNA_RPC?: string
  readonly VITE_POOL_BASE_ADDRESS?: string
  readonly VITE_POOL_UNI_ADDRESS?: string
  readonly VITE_GUARD_ADDRESS?: string
  readonly VITE_CALLBACK_ADDRESS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
