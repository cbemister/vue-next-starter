import { defineStore } from 'pinia'
import type { 
  User, 
  AuthState, 
  LoginCredentials, 
  RegisterCredentials, 
  AuthResult,
  AuthSession 
} from '~/types'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const isAuthenticated = ref(false)
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const session = ref<AuthSession | null>(null)
  const lastActivity = ref<Date | null>(null)

  // Getters
  const authState = computed<AuthState>(() => ({
    user: user.value,
    isAuthenticated: isAuthenticated.value,
    isLoading: isLoading.value
  }))

  const isSessionValid = computed(() => {
    if (!session.value) return false
    return new Date() < session.value.expiresAt
  })

  const timeUntilExpiry = computed(() => {
    if (!session.value) return 0
    return Math.max(0, session.value.expiresAt.getTime() - Date.now())
  })

  // Actions
  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const setError = (errorMessage: string | null) => {
    error.value = errorMessage
  }

  const clearError = () => {
    error.value = null
  }

  const setUser = (userData: User | null) => {
    user.value = userData
    isAuthenticated.value = !!userData
    if (userData) {
      updateLastActivity()
    }
  }

  const setSession = (sessionData: AuthSession | null) => {
    session.value = sessionData
    if (sessionData) {
      // Store session in localStorage for persistence
      if (process.client) {
        localStorage.setItem('auth-session', JSON.stringify({
          ...sessionData,
          expiresAt: sessionData.expiresAt.toISOString()
        }))
      }
    } else {
      // Clear session from localStorage
      if (process.client) {
        localStorage.removeItem('auth-session')
      }
    }
  }

  const updateLastActivity = () => {
    lastActivity.value = new Date()
    if (process.client) {
      localStorage.setItem('last-activity', lastActivity.value.toISOString())
    }
  }

  const login = async (credentials: LoginCredentials): Promise<AuthResult> => {
    setLoading(true)
    clearError()

    try {
      const authProvider = await getAuthProvider()
      const result = await authProvider.login(credentials)

      if (result.success && result.user) {
        setUser(result.user)
        
        if (result.token) {
          const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
          setSession({
            user: result.user,
            token: result.token,
            expiresAt
          })
        }
      } else {
        setError(result.error || 'Login failed')
      }

      return result
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const register = async (credentials: RegisterCredentials): Promise<AuthResult> => {
    setLoading(true)
    clearError()

    try {
      const authProvider = await getAuthProvider()
      const result = await authProvider.register(credentials)

      if (result.success && result.user) {
        setUser(result.user)
        
        if (result.token) {
          const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
          setSession({
            user: result.user,
            token: result.token,
            expiresAt
          })
        }
      } else {
        setError(result.error || 'Registration failed')
      }

      return result
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Registration failed'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const logout = async (): Promise<void> => {
    setLoading(true)

    try {
      const authProvider = await getAuthProvider()
      await authProvider.logout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      // Clear local state regardless of API call success
      setUser(null)
      setSession(null)
      clearError()
      setLoading(false)
      
      // Clear all auth-related localStorage items
      if (process.client) {
        localStorage.removeItem('auth-session')
        localStorage.removeItem('last-activity')
      }
    }
  }

  const refreshUser = async (): Promise<void> => {
    if (!isSessionValid.value) {
      await logout()
      return
    }

    setLoading(true)

    try {
      const authProvider = await getAuthProvider()
      const currentUser = await authProvider.getCurrentUser()
      
      if (currentUser) {
        setUser(currentUser)
      } else {
        await logout()
      }
    } catch (err) {
      console.error('Refresh user error:', err)
      await logout()
    } finally {
      setLoading(false)
    }
  }

  const initializeAuth = async (): Promise<void> => {
    if (!process.client) return

    setLoading(true)

    try {
      // Try to restore session from localStorage
      const storedSession = localStorage.getItem('auth-session')
      const storedActivity = localStorage.getItem('last-activity')

      if (storedSession) {
        const sessionData = JSON.parse(storedSession)
        const restoredSession: AuthSession = {
          ...sessionData,
          expiresAt: new Date(sessionData.expiresAt)
        }

        // Check if session is still valid
        if (new Date() < restoredSession.expiresAt) {
          setSession(restoredSession)
          setUser(restoredSession.user)
          
          if (storedActivity) {
            lastActivity.value = new Date(storedActivity)
          }

          // Optionally refresh user data from server
          await refreshUser()
        } else {
          // Session expired, clear it
          localStorage.removeItem('auth-session')
          localStorage.removeItem('last-activity')
        }
      }
    } catch (err) {
      console.error('Auth initialization error:', err)
      // Clear potentially corrupted data
      localStorage.removeItem('auth-session')
      localStorage.removeItem('last-activity')
    } finally {
      setLoading(false)
    }
  }

  const checkSessionExpiry = () => {
    if (!isSessionValid.value && isAuthenticated.value) {
      logout()
    }
  }

  // Auto-logout on session expiry
  if (process.client) {
    setInterval(checkSessionExpiry, 60000) // Check every minute
  }

  return {
    // State
    user: readonly(user),
    isAuthenticated: readonly(isAuthenticated),
    isLoading: readonly(isLoading),
    error: readonly(error),
    session: readonly(session),
    lastActivity: readonly(lastActivity),
    
    // Getters
    authState,
    isSessionValid,
    timeUntilExpiry,
    
    // Actions
    login,
    register,
    logout,
    refreshUser,
    initializeAuth,
    setError,
    clearError,
    updateLastActivity
  }
})

// Helper function to get the appropriate auth provider
async function getAuthProvider() {
  const config = useRuntimeConfig()
  const authMode = config.public.authMode

  if (authMode === 'mock') {
    const { MockAuthProvider } = await import('~/services/auth/mock')
    return new MockAuthProvider()
  } else {
    const { RealAuthProvider } = await import('~/services/auth/real')
    return new RealAuthProvider()
  }
}

