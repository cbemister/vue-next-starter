import { checkDatabaseHealth } from '~/lib/database'

export default defineEventHandler(async (event) => {
  try {
    const health = await checkDatabaseHealth()
    
    return {
      success: true,
      data: {
        ...health,
        timestamp: new Date()
      }
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Health check failed',
      timestamp: new Date()
    }
  }
})

