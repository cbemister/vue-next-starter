import { dbMigrations } from '~/lib/database'

export default defineEventHandler(async (event) => {
  try {
    // Only allow in development mode
    if (process.env.NODE_ENV === 'production') {
      throw createError({
        statusCode: 403,
        statusMessage: 'Database setup not allowed in production'
      })
    }

    const body = await readBody(event)
    const { action = 'setup' } = body

    let result: string

    switch (action) {
      case 'setup':
        await dbMigrations.runInitialSetup()
        result = 'Initial database setup completed successfully'
        break
      
      case 'reset':
        await dbMigrations.resetDatabase()
        result = 'Database reset completed successfully'
        break
      
      default:
        throw createError({
          statusCode: 400,
          statusMessage: 'Invalid action. Use "setup" or "reset"'
        })
    }

    return {
      success: true,
      message: result,
      timestamp: new Date()
    }
  } catch (error) {
    console.error('Database setup error:', error)
    
    throw createError({
      statusCode: 500,
      statusMessage: error instanceof Error ? error.message : 'Database setup failed'
    })
  }
})

