import React, { createContext, useState, useEffect, ReactNode } from 'react'
import { User, AuthState } from '../types/auth'

export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>
  solanaConnect: (walletAddress: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: false,
    error: null,
  })

  // Load user from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken')
    const storedExpiresAt = localStorage.getItem('authExpiresAt')
    const storedUser = localStorage.getItem('authUser')

    if (storedToken && storedExpiresAt && storedUser) {
      const expiresAt = parseInt(storedExpiresAt, 10)
      if (Date.now() < expiresAt) {
        setState((prev) => ({
          ...prev,
          user: JSON.parse(storedUser),
        }))
      } else {
        // Token expired
        localStorage.removeItem('authToken')
        localStorage.removeItem('authExpiresAt')
        localStorage.removeItem('authUser')
      }
    }
  }, [])

  // Set up inactivity timeout
  useEffect(() => {
    if (!state.user) return

    let inactivityTimer: NodeJS.Timeout

    const resetTimer = () => {
      clearTimeout(inactivityTimer)
      inactivityTimer = setTimeout(() => {
        // Logout after 30 minutes of inactivity
        logout()
      }, 30 * 60 * 1000)
    }

    // Reset timer on user activity
    window.addEventListener('mousemove', resetTimer)
    window.addEventListener('keypress', resetTimer)
    window.addEventListener('click', resetTimer)

    resetTimer()

    return () => {
      clearTimeout(inactivityTimer)
      window.removeEventListener('mousemove', resetTimer)
      window.removeEventListener('keypress', resetTimer)
      window.removeEventListener('click', resetTimer)
    }
  }, [state.user])

  const login = async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      // Mock API call - replace with real API
      const response = await mockLoginAPI(email, password)
      const user: User = {
        id: `user-${Date.now()}`,
        email,
        token: response.token,
        expiresAt: Date.now() + 30 * 60 * 1000, // 30 minutes
      }

      setState((prev) => ({ ...prev, user, isLoading: false }))
      localStorage.setItem('authToken', response.token)
      localStorage.setItem('authExpiresAt', user.expiresAt.toString())
      localStorage.setItem('authUser', JSON.stringify(user))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed'
      setState((prev) => ({ ...prev, error: message, isLoading: false }))
      throw error
    }
  }

  const solanaConnect = async (walletAddress: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      // Mock API call - replace with real API
      const response = await mockSolanaLoginAPI(walletAddress)
      const user: User = {
        id: `wallet-${walletAddress}`,
        walletAddress,
        token: response.token,
        expiresAt: Date.now() + 30 * 60 * 1000, // 30 minutes
      }

      setState((prev) => ({ ...prev, user, isLoading: false }))
      localStorage.setItem('authToken', response.token)
      localStorage.setItem('authExpiresAt', user.expiresAt.toString())
      localStorage.setItem('authUser', JSON.stringify(user))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Wallet connection failed'
      setState((prev) => ({ ...prev, error: message, isLoading: false }))
      throw error
    }
  }

  const logout = () => {
    setState({ user: null, isLoading: false, error: null })
    localStorage.removeItem('authToken')
    localStorage.removeItem('authExpiresAt')
    localStorage.removeItem('authUser')
  }

  return (
    <AuthContext.Provider value={{ ...state, login, solanaConnect, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Mock API functions
async function mockLoginAPI(email: string, password: string) {
  if (!email || !password) {
    throw new Error('Email and password required')
  }
  if (password.length < 8) {
    throw new Error('Password must be at least 8 characters')
  }
  return { token: `token-${Date.now()}` }
}

async function mockSolanaLoginAPI(walletAddress: string) {
  if (!walletAddress) {
    throw new Error('Wallet address required')
  }
  return { token: `token-${Date.now()}` }
}
