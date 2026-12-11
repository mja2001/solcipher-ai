/**
 * Solana wallet provider types
 */
export type WalletId = 'phantom' | 'solflare' | 'backpack' | 'brave' | 'glow'

export interface WalletInfo {
  id: WalletId
  name: string
  icon: string // SVG data or URL
}

/**
 * Result of wallet connection attempt
 */
export interface WalletConnectionResult {
  walletAddress: string
  signature?: string
  message?: string
}
