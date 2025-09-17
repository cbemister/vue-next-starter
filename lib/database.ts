import { neon } from '@neon-database/serverless'
import type { DatabaseConfig } from '~/types'

// Database client instance
let dbClient: ReturnType<typeof neon> | null = null

/**
 * Initialize database connection
 */
export function initializeDatabase(): ReturnType<typeof neon> {
  if (dbClient) {
    return dbClient
  }

  const config = useRuntimeConfig()
  const databaseUrl = config.neonDatabaseUrl

  if (!databaseUrl) {
    throw new Error('NEON_DATABASE_URL environment variable is not set')
  }

  try {
    dbClient = neon(databaseUrl)
    console.log('Database connection initialized')
    return dbClient
  } catch (error) {
    console.error('Failed to initialize database connection:', error)
    throw error
  }
}

/**
 * Get database client instance
 */
export function getDatabase(): ReturnType<typeof neon> {
  if (!dbClient) {
    return initializeDatabase()
  }
  return dbClient
}

/**
 * Execute a database query with error handling
 */
export async function executeQuery<T = any>(
  query: string,
  params: any[] = []
): Promise<T[]> {
  try {
    const db = getDatabase()
    const result = await db(query, params)
    return result as T[]
  } catch (error) {
    console.error('Database query error:', error)
    console.error('Query:', query)
    console.error('Params:', params)
    throw error
  }
}

/**
 * Execute a single query and return first result
 */
export async function executeQuerySingle<T = any>(
  query: string,
  params: any[] = []
): Promise<T | null> {
  const results = await executeQuery<T>(query, params)
  return results.length > 0 ? results[0] : null
}

/**
 * Database transaction helper
 */
export async function withTransaction<T>(
  callback: (db: ReturnType<typeof neon>) => Promise<T>
): Promise<T> {
  const db = getDatabase()
  
  try {
    await db('BEGIN')
    const result = await callback(db)
    await db('COMMIT')
    return result
  } catch (error) {
    await db('ROLLBACK')
    throw error
  }
}

/**
 * Check database connection health
 */
export async function checkDatabaseHealth(): Promise<{
  healthy: boolean
  error?: string
  latency?: number
}> {
  try {
    const startTime = Date.now()
    await executeQuery('SELECT 1 as health_check')
    const latency = Date.now() - startTime

    return {
      healthy: true,
      latency
    }
  } catch (error) {
    return {
      healthy: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}

/**
 * Database schema utilities
 */
export const dbSchema = {
  /**
   * Create users table
   */
  createUsersTable: async (): Promise<void> => {
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        avatar TEXT,
        email_verified BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
    `
    
    await executeQuery(query)
  },

  /**
   * Create user profiles table
   */
  createUserProfilesTable: async (): Promise<void> => {
    const query = `
      CREATE TABLE IF NOT EXISTS user_profiles (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        bio TEXT,
        website VARCHAR(255),
        location VARCHAR(255),
        preferences JSONB DEFAULT '{}',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE UNIQUE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
    `
    
    await executeQuery(query)
  },

  /**
   * Create sessions table (for session management)
   */
  createSessionsTable: async (): Promise<void> => {
    const query = `
      CREATE TABLE IF NOT EXISTS sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash VARCHAR(255) NOT NULL,
        expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
      CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON sessions(token_hash);
      CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
    `
    
    await executeQuery(query)
  },

  /**
   * Create all tables
   */
  createAllTables: async (): Promise<void> => {
    await dbSchema.createUsersTable()
    await dbSchema.createUserProfilesTable()
    await dbSchema.createSessionsTable()
    console.log('All database tables created successfully')
  },

  /**
   * Drop all tables (for development/testing)
   */
  dropAllTables: async (): Promise<void> => {
    const query = `
      DROP TABLE IF EXISTS sessions CASCADE;
      DROP TABLE IF EXISTS user_profiles CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
    `
    
    await executeQuery(query)
    console.log('All database tables dropped')
  }
}

/**
 * Database seeding utilities
 */
export const dbSeed = {
  /**
   * Seed demo users
   */
  seedUsers: async (): Promise<void> => {
    const demoUsers = [
      {
        email: 'admin@example.com',
        name: 'Admin User',
        avatar: 'https://www.gravatar.com/avatar/admin?s=80&d=identicon',
        email_verified: true
      },
      {
        email: 'user@example.com',
        name: 'Regular User',
        avatar: 'https://www.gravatar.com/avatar/user?s=80&d=identicon',
        email_verified: true
      },
      {
        email: 'demo@example.com',
        name: 'Demo User',
        avatar: 'https://www.gravatar.com/avatar/demo?s=80&d=identicon',
        email_verified: false
      }
    ]

    for (const user of demoUsers) {
      await executeQuery(
        `INSERT INTO users (email, name, avatar, email_verified) 
         VALUES ($1, $2, $3, $4) 
         ON CONFLICT (email) DO NOTHING`,
        [user.email, user.name, user.avatar, user.email_verified]
      )
    }

    console.log('Demo users seeded successfully')
  },

  /**
   * Seed user profiles
   */
  seedUserProfiles: async (): Promise<void> => {
    const profiles = [
      {
        email: 'admin@example.com',
        bio: 'System administrator with full access to all features.',
        website: 'https://admin.example.com',
        location: 'San Francisco, CA',
        preferences: {
          theme: 'dark',
          notifications: true,
          language: 'en'
        }
      },
      {
        email: 'user@example.com',
        bio: 'Regular user exploring the platform features.',
        website: 'https://user.example.com',
        location: 'New York, NY',
        preferences: {
          theme: 'light',
          notifications: true,
          language: 'en'
        }
      },
      {
        email: 'demo@example.com',
        bio: 'Demo account for testing purposes.',
        website: null,
        location: 'Demo City',
        preferences: {
          theme: 'system',
          notifications: false,
          language: 'en'
        }
      }
    ]

    for (const profile of profiles) {
      await executeQuery(
        `INSERT INTO user_profiles (user_id, bio, website, location, preferences)
         SELECT u.id, $2, $3, $4, $5
         FROM users u
         WHERE u.email = $1
         ON CONFLICT (user_id) DO NOTHING`,
        [
          profile.email,
          profile.bio,
          profile.website,
          profile.location,
          JSON.stringify(profile.preferences)
        ]
      )
    }

    console.log('User profiles seeded successfully')
  },

  /**
   * Seed all demo data
   */
  seedAll: async (): Promise<void> => {
    await dbSeed.seedUsers()
    await dbSeed.seedUserProfiles()
    console.log('All demo data seeded successfully')
  }
}

/**
 * Database migration utilities
 */
export const dbMigrations = {
  /**
   * Run initial setup (create tables and seed data)
   */
  runInitialSetup: async (): Promise<void> => {
    console.log('Running initial database setup...')
    
    try {
      await dbSchema.createAllTables()
      await dbSeed.seedAll()
      console.log('Initial database setup completed successfully')
    } catch (error) {
      console.error('Initial database setup failed:', error)
      throw error
    }
  },

  /**
   * Reset database (drop and recreate everything)
   */
  resetDatabase: async (): Promise<void> => {
    console.log('Resetting database...')
    
    try {
      await dbSchema.dropAllTables()
      await dbSchema.createAllTables()
      await dbSeed.seedAll()
      console.log('Database reset completed successfully')
    } catch (error) {
      console.error('Database reset failed:', error)
      throw error
    }
  }
}

// Export default database instance
export default getDatabase

