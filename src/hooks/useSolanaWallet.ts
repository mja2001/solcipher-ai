import { useState, useCallback } from 'react'
import { WalletId, WalletInfo } from '../types/wallet'

/**
 * Hook to manage Solana wallet connections
 */
export function useSolanaWallet() {
  const [isConnecting, setIsConnecting] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  /**
   * List available Solana wallets
   */
  const listSolanaWallets = useCallback((): WalletInfo[] => {
    const wallets: WalletInfo[] = []

    // Check for Phantom
    if ((window as any).solana?.isPhantom) {
      wallets.push({
        id: 'phantom',
        name: 'Phantom',
        icon: '👻',
      })
    }

    // Check for Solflare
    if ((window as any).solflare) {
      wallets.push({
        id: 'solflare',
        name: 'Solflare',
        icon: '🌐',
      })
    }

    // Check for Backpack
    if ((window as any).backpack) {
      wallets.push({
        id: 'backpack',
        name: 'Backpack',
        icon: '🎒',
      })
    }

    // Check for Brave (integrated wallet)
    if ((window as any).solana && !(window as any).solana.isPhantom) {
      wallets.push({
        id: 'brave',
        name: 'Brave Wallet',
        icon: '🦁',
      })
    }

    // Check for Glow
    if ((window as any).glowSolana) {
      wallets.push({
        id: 'glow',
        name: 'Glow',
        icon: '✨',
      })
    }

    return wallets
  }, [])

  /**
   * Connect to specified wallet
   */
  const connectSolanaWallet = useCallback(
    async (walletId: WalletId) => {
      setIsConnecting(true)
      setError(null)

      try {
        let walletObj: any

        switch (walletId) {
          case 'phantom':
            walletObj = (window as any).solana
            break
          case 'solflare':
            walletObj = (window as any).solflare
            break
          case 'backpack':
            walletObj = (window as any).backpack
            break
          case 'brave':
            walletObj = (window as any).solana
            break
          case 'glow':
            walletObj = (window as any).glowSolana
            break
          default:
            throw new Error(`Unknown wallet: ${walletId}`)
        }

        if (!walletObj) {
          throw new Error(`${walletId} wallet not found. Please install it.`)
        }

        // Connect to wallet
        const response = await walletObj.connect()
        const address = response.publicKey.toString()
        setWalletAddress(address)
        setIsConnecting(false)

        return address
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to connect wallet'
        setError(message)
        setIsConnecting(false)
        throw err
      }
    },
    []
  )

  /**
   * Disconnect from wallet
   */
  const disconnectWallet = useCallback(() => {
    setWalletAddress(null)
    setError(null)
  }, [])

  return {
    isConnecting,
    walletAddress,
    error,
    listSolanaWallets,
    connectSolanaWallet,
    disconnectWallet,
  }
}
