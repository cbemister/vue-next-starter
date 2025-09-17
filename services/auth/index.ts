// Authentication service exports and interfaces

export type { AuthProvider, RealAuthProvider } from '~/types/auth'

// Re-export auth providers
export { MockAuthProvider } from './mock'
export { RealAuthProvider } from './real'

// Factory function to create auth provider based on configuration
export const createAuthProvider = async () => {
  const config = useRuntimeConfig()
  const authMode = config.public.authMode

  if (authMode === 'mock') {
    const { MockAuthProvider } = await import('./mock')
    return new MockAuthProvider()
  } else {
    const { RealAuthProvider } = await import('./real')
    return new RealAuthProvider()
  }
}

// Auth service utilities
export const authUtils = {
  /**
   * Validate email format
   */
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  /**
   * Validate password strength
   */
  isValidPassword: (password: string): { valid: boolean; errors: string[] } => {
    const errors: string[] = []

    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long')
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter')
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter')
    }

    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number')
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Password must contain at least one special character')
    }

    return {
      valid: errors.length === 0,
      errors
    }
  },

  /**
   * Generate a secure random token
   */
  generateToken: (length: number = 32): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  },

  /**
   * Hash password (for mock auth only - use proper hashing in production)
   */
  hashPassword: async (password: string): Promise<string> => {
    // This is a simple hash for demo purposes only
    // In production, use bcrypt or similar
    const encoder = new TextEncoder()
    const data = encoder.encode(password + 'salt')
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
  },

  /**
   * Verify password against hash (for mock auth only)
   */
  verifyPassword: async (password: string, hash: string): Promise<boolean> => {
    const hashedPassword = await authUtils.hashPassword(password)
    return hashedPassword === hash
  },

  /**
   * Create JWT token (simplified for demo)
   */
  createJWT: (payload: any, expiresIn: number = 24 * 60 * 60 * 1000): string => {
    const header = {
      alg: 'HS256',
      typ: 'JWT'
    }

    const now = Date.now()
    const jwtPayload = {
      ...payload,
      iat: Math.floor(now / 1000),
      exp: Math.floor((now + expiresIn) / 1000)
    }

    // This is a simplified JWT implementation for demo purposes
    // In production, use a proper JWT library
    const encodedHeader = btoa(JSON.stringify(header))
    const encodedPayload = btoa(JSON.stringify(jwtPayload))
    const signature = btoa(`${encodedHeader}.${encodedPayload}.secret`)

    return `${encodedHeader}.${encodedPayload}.${signature}`
  },

  /**
   * Decode JWT token (simplified for demo)
   */
  decodeJWT: (token: string): any => {
    try {
      const parts = token.split('.')
      if (parts.length !== 3) return null

      const payload = JSON.parse(atob(parts[1]))
      
      // Check if token is expired
      if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
        return null
      }

      return payload
    } catch {
      return null
    }
  },

  /**
   * Format user display name
   */
  formatDisplayName: (user: User): string => {
    return user.name || user.email.split('@')[0]
  },

  /**
   * Generate avatar URL (using Gravatar as fallback)
   */
  generateAvatarUrl: (email: string, size: number = 80): string => {
    // Simple hash for demo - in production use proper MD5 hash
    const hash = btoa(email.toLowerCase().trim()).replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
    return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon`
  },

  /**
   * Sanitize user input
   */
  sanitizeInput: (input: string): string => {
    return input.trim().replace(/[<>]/g, '')
  },

  /**
   * Check if user has required role
   */
  hasRole: (user: User | null, requiredRole: string): boolean => {
    if (!user || !('roles' in user)) return false
    return (user as any).roles?.includes(requiredRole) || false
  },

  /**
   * Check if user has any of the required roles
   */
  hasAnyRole: (user: User | null, requiredRoles: string[]): boolean => {
    if (!user || !('roles' in user)) return false
    const userRoles = (user as any).roles || []
    return requiredRoles.some(role => userRoles.includes(role))
  },

  /**
   * Get user permissions based on roles
   */
  getUserPermissions: (user: User | null): string[] => {
    if (!user || !('roles' in user)) return []
    
    const userRoles = (user as any).roles || []
    const permissions: string[] = []

    // Define role-based permissions
    const rolePermissions: Record<string, string[]> = {
      admin: ['read', 'write', 'delete', 'manage_users'],
      moderator: ['read', 'write', 'moderate'],
      user: ['read', 'write_own'],
      guest: ['read']
    }

    userRoles.forEach((role: string) => {
      const rolePerms = rolePermissions[role] || []
      permissions.push(...rolePerms)
    })

    // Remove duplicates
    return [...new Set(permissions)]
  }
}

// Auth configuration
export const authConfig = {
  sessionTimeout: 24 * 60 * 60 * 1000, // 24 hours
  refreshThreshold: 15 * 60 * 1000, // 15 minutes
  maxLoginAttempts: 5,
  lockoutDuration: 15 * 60 * 1000, // 15 minutes
  passwordMinLength: 8,
  tokenLength: 32,
  
  redirects: {
    login: '/login',
    logout: '/',
    home: '/dashboard',
    unauthorized: '/unauthorized'
  },

  validation: {
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address'
    },
    password: {
      required: true,
      minLength: 8,
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/,
      message: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character'
    },
    name: {
      required: true,
      minLength: 2,
      maxLength: 50,
      pattern: /^[a-zA-Z\s]+$/,
      message: 'Name must be 2-50 characters and contain only letters and spaces'
    }
  }
}

