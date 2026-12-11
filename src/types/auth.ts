/**
 * User interface representing an authenticated user
 */
export interface User {
  id: string
  email?: string
  walletAddress?: string
  token: string
  expiresAt: number // timestamp in ms
}

/**
 * Authentication state context
 */
export interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
}
