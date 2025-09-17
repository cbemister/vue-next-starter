import type { 
  LoginCredentials, 
  RegisterCredentials, 
  AuthResult,
  UseAuthReturn 
} from '~/types/auth'

/**
 * Authentication composable that provides reactive auth state and methods
 * This is the main interface for components to interact with authentication
 */
export const useAuth = (): UseAuthReturn => {
  const authStore = useAuthStore()

  // Initialize auth on first use
  onMounted(async () => {
    if (process.client && !authStore.isAuthenticated) {
      await authStore.initializeAuth()
    }
  })

  const login = async (credentials: LoginCredentials): Promise<AuthResult> => {
    return await authStore.login(credentials)
  }

  const register = async (credentials: RegisterCredentials): Promise<AuthResult> => {
    return await authStore.register(credentials)
  }

  const logout = async (): Promise<void> => {
    await authStore.logout()
    
    // Redirect to home page after logout
    await navigateTo('/')
  }

  const refreshUser = async (): Promise<void> => {
    await authStore.refreshUser()
  }

  const clearError = (): void => {
    authStore.clearError()
  }

  return {
    user: authStore.user,
    isAuthenticated: authStore.isAuthenticated,
    isLoading: authStore.isLoading,
    error: authStore.error,
    login,
    register,
    logout,
    refreshUser,
    clearError
  }
}

/**
 * Composable for authentication guards and route protection
 */
export const useAuthGuard = () => {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const route = useRoute()

  const requireAuth = async (redirectTo: string = '/login') => {
    // Wait for auth initialization if still loading
    await until(isLoading).toBe(false)
    
    if (!isAuthenticated.value) {
      const returnUrl = route.fullPath !== '/' ? route.fullPath : undefined
      const query = returnUrl ? { redirect: returnUrl } : {}
      
      await navigateTo({
        path: redirectTo,
        query
      })
      return false
    }
    return true
  }

  const requireGuest = async (redirectTo: string = '/dashboard') => {
    // Wait for auth initialization if still loading
    await until(isLoading).toBe(false)
    
    if (isAuthenticated.value) {
      await navigateTo(redirectTo)
      return false
    }
    return true
  }

  const redirectAfterLogin = async () => {
    const route = useRoute()
    const redirectUrl = route.query.redirect as string
    
    if (redirectUrl && redirectUrl.startsWith('/')) {
      await navigateTo(redirectUrl)
    } else {
      await navigateTo('/dashboard')
    }
  }

  return {
    requireAuth,
    requireGuest,
    redirectAfterLogin
  }
}

/**
 * Composable for user profile management
 */
export const useUserProfile = () => {
  const { user, refreshUser } = useAuth()

  const updateProfile = async (updates: Partial<User>): Promise<AuthResult> => {
    try {
      const authProvider = await getAuthProvider()
      
      if ('updateProfile' in authProvider) {
        const result = await authProvider.updateProfile(updates)
        
        if (result.success) {
          await refreshUser()
        }
        
        return result
      }
      
      return { success: false, error: 'Profile update not supported' }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Profile update failed'
      return { success: false, error: errorMessage }
    }
  }

  const changePassword = async (currentPassword: string, newPassword: string): Promise<AuthResult> => {
    try {
      const authProvider = await getAuthProvider()
      
      if ('changePassword' in authProvider) {
        return await authProvider.changePassword(currentPassword, newPassword)
      }
      
      return { success: false, error: 'Password change not supported' }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Password change failed'
      return { success: false, error: errorMessage }
    }
  }

  return {
    user: readonly(user),
    updateProfile,
    changePassword,
    refreshUser
  }
}

/**
 * Composable for session management
 */
export const useAuthSession = () => {
  const authStore = useAuthStore()

  const extendSession = async (): Promise<boolean> => {
    try {
      if (!authStore.isSessionValid) {
        return false
      }

      // Update last activity
      authStore.updateLastActivity()
      
      // Optionally refresh the session token
      const authProvider = await getAuthProvider()
      if ('refreshToken' in authProvider && authProvider.refreshToken) {
        const newToken = await authProvider.refreshToken()
        if (newToken && authStore.session) {
          const extendedSession = {
            ...authStore.session,
            token: newToken,
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // Extend by 24 hours
          }
          authStore.setSession(extendedSession)
        }
      }

      return true
    } catch (err) {
      console.error('Session extension failed:', err)
      return false
    }
  }

  const getTimeUntilExpiry = (): number => {
    return authStore.timeUntilExpiry
  }

  const isSessionExpiringSoon = (thresholdMinutes: number = 15): boolean => {
    const timeLeft = getTimeUntilExpiry()
    return timeLeft > 0 && timeLeft < (thresholdMinutes * 60 * 1000)
  }

  return {
    session: authStore.session,
    isSessionValid: authStore.isSessionValid,
    timeUntilExpiry: authStore.timeUntilExpiry,
    lastActivity: authStore.lastActivity,
    extendSession,
    getTimeUntilExpiry,
    isSessionExpiringSoon
  }
}

/**
 * Composable for authentication events and monitoring
 */
export const useAuthEvents = () => {
  const authStore = useAuthStore()
  const eventBus = useEventBus<AuthEventPayload>('auth')

  // Watch for authentication state changes and emit events
  watch(authStore.isAuthenticated, (isAuth, wasAuth) => {
    if (isAuth && !wasAuth) {
      eventBus.emit({
        event: 'login',
        user: authStore.user,
        timestamp: new Date()
      })
    } else if (!isAuth && wasAuth) {
      eventBus.emit({
        event: 'logout',
        timestamp: new Date()
      })
    }
  })

  // Watch for session expiry
  watch(authStore.isSessionValid, (isValid, wasValid) => {
    if (!isValid && wasValid && authStore.isAuthenticated) {
      eventBus.emit({
        event: 'session-expired',
        timestamp: new Date()
      })
    }
  })

  const onAuthEvent = (callback: (payload: AuthEventPayload) => void) => {
    return eventBus.on(callback)
  }

  return {
    onAuthEvent,
    eventBus
  }
}

// Helper function to get auth provider (shared utility)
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

