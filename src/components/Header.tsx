import { useTheme } from '../hooks/useTheme'
import { User } from '../types/auth'
import './Header.css'

interface HeaderProps {
  user: User | null
  onLogout: () => void
  page: 'landing' | 'workspace'
  onSignInClick: () => void
}

export default function Header({ user, onLogout, page, onSignInClick }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="header-logo">
          <span className="logo-icon">🔐</span>
          <span className="logo-text">SolCipher</span>
        </div>

        {/* Nav Links (landing page only) */}
        {page === 'landing' && (
          <nav className="header-nav">
            <a href="#home">Home</a>
            <a href="#how">How It Works</a>
            <a href="#team">Team</a>
          </nav>
        )}

        {/* Spacer */}
        <div className="header-spacer"></div>

        {/* Theme Toggle */}
        <button className="header-btn theme-toggle" onClick={toggleTheme} title="Toggle theme">
          {isDark ? '☀️' : '🌙'}
        </button>

        {/* User Menu or Sign In */}
        {user ? (
          <div className="user-menu">
            <span className="user-email">{user.email || user.walletAddress?.slice(0, 10)}</span>
            <button className="header-btn logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        ) : (
          <button className="header-btn sign-in-btn" onClick={onSignInClick}>
            Sign In
          </button>
        )}
      </div>
    </header>
  )
}
