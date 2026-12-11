import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useSolanaWallet } from '../hooks/useSolanaWallet'
import './SignIn.css'

interface SignInProps {
  onSignInSuccess: () => void
}

export default function SignIn({ onSignInSuccess }: SignInProps) {
  const { login, solanaConnect, error: authError } = useAuth()
  const { listSolanaWallets, connectSolanaWallet } = useSolanaWallet()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showWalletPicker, setShowWalletPicker] = useState(false)

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (!email || !password) {
        throw new Error('Email and password required')
      }
      await login(email, password)
      onSignInSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  const handleWalletConnect = async (walletId: any) => {
    setError(null)
    setLoading(true)
    setShowWalletPicker(false)

    try {
      const address = await connectSolanaWallet(walletId)
      await solanaConnect(address)
      onSignInSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Wallet connection failed')
    } finally {
      setLoading(false)
    }
  }

  const wallets = listSolanaWallets()
  const hasWallets = wallets.length > 0

  return (
    <div className="signin-container">
      <div className="signin-box">
        <h2 className="signin-title">Sign In to SolCipher</h2>

        {error && <div className="error-message">{error}</div>}
        {authError && <div className="error-message">{authError}</div>}

        <div className="signin-content">
          {/* Email/ID Section */}
          <div className="signin-section">
            <h3>Email Sign In</h3>
            <form onSubmit={handleEmailSignIn}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
          </div>

          {/* OR Divider */}
          <div className="divider">
            <span>OR</span>
          </div>

          {/* Web3 Section */}
          <div className="signin-section">
            <h3>Web3 Wallet</h3>
            {hasWallets ? (
              <>
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowWalletPicker(!showWalletPicker)}
                  disabled={loading}
                >
                  {showWalletPicker ? 'Hide Wallets' : 'Connect Solana Wallet'}
                </button>
                {showWalletPicker && (
                  <div className="wallet-picker">
                    {wallets.map((wallet) => (
                      <button
                        key={wallet.id}
                        className="wallet-btn"
                        onClick={() => handleWalletConnect(wallet.id)}
                        disabled={loading}
                      >
                        <span className="wallet-icon">{wallet.icon}</span>
                        <span className="wallet-name">{wallet.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className="wallet-info">No Solana wallets detected. Install Phantom, Solflare, or another Web3 wallet.</p>
            )}
          </div>
        </div>

        <div className="signin-demo">
          <button className="btn btn-outline" onClick={() => { onSignInSuccess() }}>
            Try Demo Mode
          </button>
        </div>
      </div>
    </div>
  )
}
