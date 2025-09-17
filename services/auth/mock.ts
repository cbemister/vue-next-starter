import type { 
  AuthProvider, 
  AuthResult, 
  LoginCredentials, 
  RegisterCredentials, 
  User,
  MockUser,
  MockAuthData
} from '~/types/auth'
import { authUtils } from './index'

/**
 * Mock Authentication Provider
 * Simulates authentication for development and testing
 */
export class MockAuthProvider implements AuthProvider {
  private mockData: MockAuthData

  constructor() {
    this.mockData = this.initializeMockData()
  }

  private initializeMockData(): MockAuthData {
    // Initialize with some demo users
    const demoUsers: MockUser[] = [
      {
        id: '1',
        email: 'admin@example.com',
        name: 'Admin User',
        password: 'Admin123!', // In real implementation, this would be hashed
        avatar: authUtils.generateAvatarUrl('admin@example.com'),
        roles: ['admin', 'user'],
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      },
      {
        id: '2',
        email: 'user@example.com',
        name: 'Regular User',
        password: 'User123!',
        avatar: authUtils.generateAvatarUrl('user@example.com'),
        roles: ['user'],
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date()
      },
      {
        id: '3',
        email: 'demo@example.com',
        name: 'Demo User',
        password: 'Demo123!',
        avatar: authUtils.generateAvatarUrl('demo@example.com'),
        roles: ['user'],
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date()
      }
    ]

    return {
      users: demoUsers,
      sessions: new Map()
    }
  }

  async login(credentials: LoginCredentials): Promise<AuthResult> {
    // Simulate network delay
    await this.simulateDelay()

    const { email, password } = credentials

    // Validate input
    if (!email || !password) {
      return {
        success: false,
        error: 'Email and password are required'
      }
    }

    if (!authUtils.isValidEmail(email)) {
      return {
        success: false,
        error: 'Invalid email format'
      }
    }

    // Find user
    const mockUser = this.mockData.users.find(u => u.email.toLowerCase() === email.toLowerCase())
    
    if (!mockUser) {
      return {
        success: false,
        error: 'Invalid email or password'
      }
    }

    // Verify password (in real implementation, compare with hashed password)
    if (mockUser.password !== password) {
      return {
        success: false,
        error: 'Invalid email or password'
      }
    }

    // Create user object (without password)
    const user: User = {
      id: mockUser.id,
      email: mockUser.email,
      name: mockUser.name,
      avatar: mockUser.avatar,
      createdAt: mockUser.createdAt,
      updatedAt: mockUser.updatedAt
    }

    // Generate token
    const token = authUtils.createJWT({
      sub: user.id,
      email: user.email,
      name: user.name,
      roles: mockUser.roles
    })

    return {
      success: true,
      user,
      token,
      message: 'Login successful'
    }
  }

  async register(credentials: RegisterCredentials): Promise<AuthResult> {
    // Simulate network delay
    await this.simulateDelay()

    const { email, password, name } = credentials

    // Validate input
    if (!email || !password || !name) {
      return {
        success: false,
        error: 'All fields are required'
      }
    }

    if (!authUtils.isValidEmail(email)) {
      return {
        success: false,
        error: 'Invalid email format'
      }
    }

    const passwordValidation = authUtils.isValidPassword(password)
    if (!passwordValidation.valid) {
      return {
        success: false,
        error: passwordValidation.errors[0]
      }
    }

    if (name.length < 2) {
      return {
        success: false,
        error: 'Name must be at least 2 characters long'
      }
    }

    // Check if user already exists
    const existingUser = this.mockData.users.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (existingUser) {
      return {
        success: false,
        error: 'An account with this email already exists'
      }
    }

    // Create new user
    const newMockUser: MockUser = {
      id: (this.mockData.users.length + 1).toString(),
      email: email.toLowerCase(),
      name: authUtils.sanitizeInput(name),
      password, // In real implementation, hash the password
      avatar: authUtils.generateAvatarUrl(email),
      roles: ['user'],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    // Add to mock data
    this.mockData.users.push(newMockUser)

    // Create user object (without password)
    const user: User = {
      id: newMockUser.id,
      email: newMockUser.email,
      name: newMockUser.name,
      avatar: newMockUser.avatar,
      createdAt: newMockUser.createdAt,
      updatedAt: newMockUser.updatedAt
    }

    // Generate token
    const token = authUtils.createJWT({
      sub: user.id,
      email: user.email,
      name: user.name,
      roles: newMockUser.roles
    })

    return {
      success: true,
      user,
      token,
      message: 'Registration successful'
    }
  }

  async logout(): Promise<void> {
    // Simulate network delay
    await this.simulateDelay(500)
    
    // In a real implementation, you might invalidate the token on the server
    // For mock, we just simulate the delay
  }

  async getCurrentUser(): Promise<User | null> {
    // Simulate network delay
    await this.simulateDelay(300)

    // In a real implementation, you would verify the token and return user data
    // For mock, we'll return null to simulate token verification failure
    // The actual user state is managed by the auth store
    return null
  }

  async refreshToken(): Promise<string | null> {
    // Simulate network delay
    await this.simulateDelay(500)

    // Generate a new token (in real implementation, verify the refresh token first)
    const newToken = authUtils.generateToken()
    return newToken
  }

  // Mock-specific methods for testing and development

  /**
   * Get all mock users (for development/testing)
   */
  getMockUsers(): Omit<MockUser, 'password'>[] {
    return this.mockData.users.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      roles: user.roles,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    }))
  }

  /**
   * Add a mock user (for testing)
   */
  addMockUser(user: Omit<MockUser, 'id' | 'createdAt' | 'updatedAt'>): MockUser {
    const newUser: MockUser = {
      ...user,
      id: (this.mockData.users.length + 1).toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    }

    this.mockData.users.push(newUser)
    return newUser
  }

  /**
   * Clear all mock users (for testing)
   */
  clearMockUsers(): void {
    this.mockData.users = []
    this.mockData.sessions.clear()
  }

  /**
   * Reset to default mock users
   */
  resetMockData(): void {
    this.mockData = this.initializeMockData()
  }

  /**
   * Simulate network delay for realistic testing
   */
  private async simulateDelay(ms: number = 1000): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  /**
   * Simulate random failures for testing error handling
   */
  private shouldSimulateFailure(probability: number = 0.1): boolean {
    return Math.random() < probability
  }

  /**
   * Get user by ID (for testing)
   */
  getMockUserById(id: string): MockUser | undefined {
    return this.mockData.users.find(user => user.id === id)
  }

  /**
   * Update mock user (for testing profile updates)
   */
  updateMockUser(id: string, updates: Partial<Omit<MockUser, 'id' | 'createdAt'>>): MockUser | null {
    const userIndex = this.mockData.users.findIndex(user => user.id === id)
    
    if (userIndex === -1) {
      return null
    }

    const updatedUser = {
      ...this.mockData.users[userIndex],
      ...updates,
      updatedAt: new Date()
    }

    this.mockData.users[userIndex] = updatedUser
    return updatedUser
  }
}

// Export singleton instance for consistency
export const mockAuthProvider = new MockAuthProvider()

// Development utilities
export const mockAuthUtils = {
  /**
   * Get demo login credentials for quick testing
   */
  getDemoCredentials: () => ({
    admin: { email: 'admin@example.com', password: 'Admin123!' },
    user: { email: 'user@example.com', password: 'User123!' },
    demo: { email: 'demo@example.com', password: 'Demo123!' }
  }),

  /**
   * Create a test user with random data
   */
  createTestUser: (overrides: Partial<MockUser> = {}): Omit<MockUser, 'id' | 'createdAt' | 'updatedAt'> => {
    const randomId = Math.random().toString(36).substr(2, 9)
    return {
      email: `test${randomId}@example.com`,
      name: `Test User ${randomId}`,
      password: 'Test123!',
      avatar: authUtils.generateAvatarUrl(`test${randomId}@example.com`),
      roles: ['user'],
      ...overrides
    }
  },

  /**
   * Validate mock auth setup
   */
  validateSetup: (): { valid: boolean; issues: string[] } => {
    const issues: string[] = []
    const provider = new MockAuthProvider()
    const users = provider.getMockUsers()

    if (users.length === 0) {
      issues.push('No mock users available')
    }

    const adminUsers = users.filter(u => u.roles.includes('admin'))
    if (adminUsers.length === 0) {
      issues.push('No admin users available')
    }

    return {
      valid: issues.length === 0,
      issues
    }
  }
}

