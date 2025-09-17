<template>
  <div :class="$style.loginPage">
    <div :class="$style.container">
      <div :class="$style.loginCard">
        <div :class="$style.header">
          <h1 :class="$style.title">Welcome Back</h1>
          <p :class="$style.subtitle">Sign in to your account to continue</p>
        </div>

        <form :class="$style.form" @submit.prevent="handleLogin">
          <div :class="$style.field">
            <UiInput
              v-model="form.email"
              type="email"
              label="Email Address"
              placeholder="Enter your email"
              required
              :error="errors.email"
              @blur="validateField('email')"
            />
          </div>

          <div :class="$style.field">
            <UiInput
              v-model="form.password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              required
              :error="errors.password"
              @blur="validateField('password')"
            />
          </div>

          <div :class="$style.options">
            <label :class="$style.checkbox">
              <input
                v-model="form.rememberMe"
                type="checkbox"
                :class="$style.checkboxInput"
              />
              <span :class="$style.checkboxLabel">Remember me</span>
            </label>

            <NuxtLink to="/forgot-password" :class="$style.forgotLink">
              Forgot password?
            </NuxtLink>
          </div>

          <div v-if="authError" :class="$style.error">
            {{ authError }}
          </div>

          <UiButton
            type="submit"
            variant="primary"
            size="lg"
            :loading="isLoading"
            :disabled="!isFormValid"
            :class="$style.submitButton"
          >
            Sign In
          </UiButton>
        </form>

        <div :class="$style.divider">
          <span :class="$style.dividerText">or</span>
        </div>

        <div :class="$style.demoSection">
          <p :class="$style.demoText">Try with demo accounts:</p>
          <div :class="$style.demoButtons">
            <UiButton
              variant="outline"
              size="sm"
              @click="loginWithDemo('admin')"
              :loading="isLoading"
            >
              Admin Demo
            </UiButton>
            <UiButton
              variant="outline"
              size="sm"
              @click="loginWithDemo('user')"
              :loading="isLoading"
            >
              User Demo
            </UiButton>
          </div>
        </div>

        <div :class="$style.footer">
          <p :class="$style.footerText">
            Don't have an account?
            <NuxtLink to="/register" :class="$style.footerLink">
              Sign up
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { LoginCredentials } from '~/types/auth'

// Middleware
definePageMeta({
  middleware: 'guest'
})

// Composables
const { login, isLoading, error: authError, clearError } = useAuth()
const { redirectAfterLogin } = useAuthGuard()

// Form state
const form = reactive<LoginCredentials & { rememberMe: boolean }>({
  email: '',
  password: '',
  rememberMe: false
})

const errors = reactive({
  email: '',
  password: ''
})

// Demo credentials
const demoCredentials = {
  admin: { email: 'admin@example.com', password: 'Admin123!' },
  user: { email: 'user@example.com', password: 'User123!' }
}

// Computed
const isFormValid = computed(() => {
  return form.email && form.password && !errors.email && !errors.password
})

// Methods
const validateField = (field: keyof typeof errors) => {
  switch (field) {
    case 'email':
      if (!form.email) {
        errors.email = 'Email is required'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = 'Please enter a valid email address'
      } else {
        errors.email = ''
      }
      break
    
    case 'password':
      if (!form.password) {
        errors.password = 'Password is required'
      } else if (form.password.length < 6) {
        errors.password = 'Password must be at least 6 characters'
      } else {
        errors.password = ''
      }
      break
  }
}

const validateForm = () => {
  validateField('email')
  validateField('password')
  return !errors.email && !errors.password
}

const handleLogin = async () => {
  if (!validateForm()) return

  clearError()

  const result = await login({
    email: form.email,
    password: form.password
  })

  if (result.success) {
    await redirectAfterLogin()
  }
}

const loginWithDemo = async (type: 'admin' | 'user') => {
  const credentials = demoCredentials[type]
  form.email = credentials.email
  form.password = credentials.password
  
  await handleLogin()
}

// Clear errors when form changes
watch([() => form.email, () => form.password], () => {
  clearError()
})

// SEO
useHead({
  title: 'Sign In - Vue Nuxt Starter',
  meta: [
    {
      name: 'description',
      content: 'Sign in to your Vue Nuxt Starter account to access your dashboard and manage your projects.'
    }
  ]
})
</script>

<style module>
.loginPage {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-surface));
  padding: var(--spacing-lg) var(--spacing-md);
}

.container {
  width: 100%;
  max-width: 400px;
}

.loginCard {
  background-color: var(--color-card-background);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: var(--spacing-2xl);
  backdrop-filter: blur(8px);
}

.header {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}

.title {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: var(--font-size-md);
}

.form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.field {
  display: flex;
  flex-direction: column;
}

.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-md);
}

.checkbox {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  cursor: pointer;
  user-select: none;
}

.checkboxInput {
  width: 1rem;
  height: 1rem;
  accent-color: var(--color-primary);
}

.checkboxLabel {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.forgotLink {
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
}

.forgotLink:hover {
  text-decoration: underline;
}

.error {
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-error-light);
  color: var(--color-error-dark);
  border: 1px solid var(--color-error);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  text-align: center;
}

.submitButton {
  width: 100%;
}

.divider {
  position: relative;
  text-align: center;
  margin: var(--spacing-xl) 0;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: var(--color-border);
}

.dividerText {
  background-color: var(--color-card-background);
  color: var(--color-text-secondary);
  padding: 0 var(--spacing-md);
  font-size: var(--font-size-sm);
  position: relative;
}

.demoSection {
  text-align: center;
}

.demoText {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}

.demoButtons {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
}

.footer {
  text-align: center;
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-border);
}

.footerText {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.footerLink {
  color: var(--color-primary);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
}

.footerLink:hover {
  text-decoration: underline;
}

/* Mobile optimizations */
@media (max-width: 640px) {
  .loginPage {
    padding: var(--spacing-md) var(--spacing-sm);
  }
  
  .loginCard {
    padding: var(--spacing-xl) var(--spacing-lg);
  }
  
  .options {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-sm);
  }
  
  .demoButtons {
    flex-direction: column;
    width: 100%;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .loginCard {
    border-width: 2px;
  }
  
  .error {
    border-width: 2px;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .loginCard {
    backdrop-filter: none;
  }
}

/* Dark theme adjustments */
[data-theme="dark"] .loginPage {
  background: linear-gradient(135deg, var(--color-primary-dark), var(--color-background));
}

[data-theme="dark"] .error {
  background-color: var(--color-error-light);
  color: var(--color-error-dark);
}
</style>

