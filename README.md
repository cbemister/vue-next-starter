# Vue Nuxt Starter 🚀

A comprehensive Vue Nuxt 3 starter template with authentication, database integration, CSS modules, theming, and modern development tools.

## ✨ Features

### 🔐 Authentication System
- **Dual Authentication**: Mock authentication for development and real authentication for production
- **JWT Token Management**: Secure token-based authentication with automatic refresh
- **Session Management**: Persistent sessions with configurable expiration
- **Route Protection**: Middleware for protecting authenticated and guest-only routes
- **User Management**: Complete user profile and settings management

### 🗄️ Database Integration
- **Neon PostgreSQL**: Serverless PostgreSQL database with automatic scaling
- **Type-Safe Queries**: Full TypeScript support for database operations
- **Migration System**: Database schema management with up/down migrations
- **Seeding**: Demo data seeding for development and testing
- **Health Monitoring**: Database connection health checks and monitoring

### 🎨 Modern Styling
- **CSS Modules**: Scoped styling with CSS modules for component isolation
- **Theme System**: Built-in light/dark mode with system preference detection
- **Mobile-First**: Responsive design principles with touch-friendly interfaces
- **Design Tokens**: Consistent design system with CSS custom properties
- **Accessibility**: WCAG compliant with high contrast and reduced motion support

### 🚀 Development Experience
- **TypeScript**: Full TypeScript support with strict type checking
- **ESLint & Prettier**: Code quality and formatting with comprehensive rules
- **Hot Module Replacement**: Fast development with instant updates
- **Component Library**: Pre-built UI components with consistent styling
- **Auto-imports**: Automatic imports for composables, components, and utilities

### 📱 Performance & SEO
- **Server-Side Rendering**: SEO-friendly with Nuxt 3's universal rendering
- **Code Splitting**: Automatic code splitting for optimal loading
- **Image Optimization**: Built-in image optimization and lazy loading
- **PWA Ready**: Progressive Web App capabilities with offline support
- **Lighthouse Optimized**: High performance scores out of the box

### 🔧 CI/CD & Deployment
- **GitHub Actions**: Automated testing, building, and deployment
- **Netlify Integration**: One-click deployment with preview deployments
- **Security Scanning**: Automated security audits and dependency checks
- **Performance Monitoring**: Lighthouse CI and performance budgets
- **Environment Management**: Secure environment variable handling

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database (Neon recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/vue-nuxt-starter.git
   cd vue-nuxt-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   NEON_DATABASE_URL="postgresql://username:password@hostname/database"
   AUTH_SECRET="your-super-secret-jwt-key"
   AUTH_MODE="mock" # Use "mock" for development, "real" for production
   SITE_URL="http://localhost:3000"
   ```

4. **Initialize the database**
   ```bash
   # This will create tables and seed demo data
   curl -X POST http://localhost:3000/api/db/setup \
        -H "Content-Type: application/json" \
        -d '{"action": "setup"}'
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
├── .github/workflows/     # GitHub Actions CI/CD
├── assets/styles/         # Global styles and CSS modules
├── components/           # Vue components
│   ├── ui/              # Reusable UI components
│   ├── layout/          # Layout components
│   └── auth/            # Authentication components
├── composables/         # Vue composables
├── layouts/             # Nuxt layouts
├── lib/                 # Utility libraries
├── middleware/          # Route middleware
├── pages/               # Application pages
├── server/api/          # Server API routes
├── services/            # Business logic services
├── stores/              # Pinia stores
├── types/               # TypeScript type definitions
├── .env.example         # Environment variables template
├── netlify.toml         # Netlify configuration
├── nuxt.config.ts       # Nuxt configuration
└── package.json         # Dependencies and scripts
```

## 🔐 Authentication

### Mock Authentication (Development)
The starter includes a mock authentication system for development:

**Demo Accounts:**
- **Admin**: `admin@example.com` / `Admin123!`
- **User**: `user@example.com` / `User123!`

### Real Authentication (Production)
Switch to real authentication by setting `AUTH_MODE=real` in your environment variables. The system supports:

- **Email/Password**: Traditional email and password authentication
- **OAuth Providers**: Google, GitHub, Auth0 integration ready
- **Magic Links**: Passwordless authentication via email
- **Multi-Factor Authentication**: TOTP and SMS support

## 🗄️ Database

### Schema
The database includes these main tables:
- `users` - User accounts and profiles
- `user_profiles` - Extended user information
- `sessions` - Authentication sessions

### Management Commands
```bash
# Create tables and seed data
curl -X POST http://localhost:3000/api/db/setup -d '{"action": "setup"}'

# Reset database (drops and recreates everything)
curl -X POST http://localhost:3000/api/db/setup -d '{"action": "reset"}'

# Check database health
curl http://localhost:3000/api/db/health
```

## 🎨 Theming

### CSS Modules
Components use CSS modules for scoped styling:

```vue
<template>
  <div :class="$style.container">
    <h1 :class="$style.title">Hello World</h1>
  </div>
</template>

<style module>
.container {
  padding: var(--spacing-lg);
}

.title {
  color: var(--color-primary);
}
</style>
```

### Theme System
The theme system supports:
- **Light Mode**: Clean, bright interface
- **Dark Mode**: Easy on the eyes for low-light environments
- **System Mode**: Automatically matches user's OS preference
- **Custom Themes**: Easy to extend with additional themes

### Design Tokens
Consistent design system with CSS custom properties:

```css
/* Colors */
--color-primary: #3b82f6;
--color-text: #1f2937;
--color-background: #ffffff;

/* Spacing */
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;

/* Typography */
--font-size-sm: 0.875rem;
--font-weight-medium: 500;
```

## 🧪 Testing

### Running Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

### Test Structure
- **Unit Tests**: Component and utility testing with Vitest
- **Integration Tests**: API and database testing
- **E2E Tests**: Full user journey testing with Playwright

## 🚀 Deployment

### Netlify (Recommended)

1. **Connect your repository** to Netlify
2. **Set environment variables** in Netlify dashboard
3. **Deploy** - automatic deployments on push to main

### Manual Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to your hosting provider
# Upload the .output/public directory
```

### Environment Variables

**Required for production:**
```env
NEON_DATABASE_URL="your-production-database-url"
AUTH_SECRET="your-production-auth-secret"
AUTH_MODE="real"
SITE_URL="https://your-domain.com"
```

**Optional for enhanced features:**
```env
# OAuth providers
GOOGLE_CLIENT_ID="your-google-client-id"
GITHUB_CLIENT_ID="your-github-client-id"

# Email service
SMTP_HOST="smtp.gmail.com"
SMTP_USER="your-email@gmail.com"

# Analytics
GOOGLE_ANALYTICS_ID="G-XXXXXXXXXX"
```

## 📚 Documentation

### Key Concepts

**Composables**: Reusable logic with Vue's Composition API
```typescript
// useAuth.ts
export const useAuth = () => {
  const user = ref(null)
  const isAuthenticated = computed(() => !!user.value)
  
  const login = async (credentials) => {
    // Authentication logic
  }
  
  return { user, isAuthenticated, login }
}
```

**Stores**: Global state management with Pinia
```typescript
// stores/auth.ts
export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(null)
  
  const login = async (credentials) => {
    // Store logic
  }
  
  return { user, token, login }
})
```

**Middleware**: Route protection and navigation guards
```typescript
// middleware/auth.ts
export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated } = useAuth()
  
  if (!isAuthenticated.value) {
    return navigateTo('/login')
  }
})
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and add tests
4. **Run the test suite**: `npm run test`
5. **Commit your changes**: `git commit -m 'Add amazing feature'`
6. **Push to the branch**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

### Development Guidelines

- **Code Style**: Follow ESLint and Prettier configurations
- **Testing**: Add tests for new features and bug fixes
- **Documentation**: Update README and inline documentation
- **Type Safety**: Maintain TypeScript coverage
- **Accessibility**: Ensure WCAG compliance

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Nuxt Team** for the amazing framework
- **Vue.js Team** for the reactive framework
- **Neon** for serverless PostgreSQL
- **Netlify** for seamless deployment
- **Community** for inspiration and feedback

## 📞 Support

- **Documentation**: [Nuxt 3 Docs](https://nuxt.com/docs)
- **Issues**: [GitHub Issues](https://github.com/your-username/vue-nuxt-starter/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/vue-nuxt-starter/discussions)
- **Discord**: [Nuxt Discord](https://discord.com/invite/ps2h6QT)

---

**Happy coding!** 🎉

Built with ❤️ using Vue 3, Nuxt 3, TypeScript, and modern web technologies.

