export default defineNuxtConfig({
  // Enable devtools for development
  devtools: { enabled: true },

  // TypeScript configuration
  typescript: {
    strict: true,
    typeCheck: true
  },

  // CSS configuration for CSS modules
  css: [
    '~/assets/styles/globals.module.css'
  ],

  // Vite configuration for CSS modules
  vite: {
    css: {
      modules: {
        localsConvention: 'camelCaseOnly',
        generateScopedName: '[name]__[local]___[hash:base64:5]'
      }
    }
  },

  // Auto-import configuration
  imports: {
    dirs: [
      'composables/**',
      'stores/**',
      'types/**'
    ]
  },

  // Modules
  modules: [
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxt/eslint'
  ],

  // Runtime config for environment variables
  runtimeConfig: {
    // Private keys (only available on server-side)
    neonDatabaseUrl: process.env.NEON_DATABASE_URL,
    authSecret: process.env.AUTH_SECRET,
    
    // Public keys (exposed to client-side)
    public: {
      appName: 'Vue Nuxt Starter',
      authMode: process.env.AUTH_MODE || 'mock', // 'mock' or 'real'
      siteUrl: process.env.SITE_URL || 'http://localhost:3000'
    }
  },

  // App configuration
  app: {
    head: {
      title: 'Vue Nuxt Starter',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'A comprehensive Vue Nuxt 3 starter with authentication, database integration, and modern tooling' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // Server-side rendering configuration
  ssr: true,

  // Build configuration
  build: {
    transpile: []
  },

  // Experimental features
  experimental: {
    payloadExtraction: false
  }
})

