<template>
  <header :class="$style.header">
    <div :class="$style.container">
      <div :class="$style.brand">
        <NuxtLink to="/" :class="$style.logo">
          <span :class="$style.logoIcon">🚀</span>
          <span :class="$style.logoText">{{ appName }}</span>
        </NuxtLink>
      </div>

      <nav :class="$style.nav" :aria-expanded="mobileMenuOpen">
        <div :class="$style.navLinks">
          <NuxtLink
            v-for="item in navigationItems"
            :key="item.href"
            :to="item.href"
            :class="$style.navLink"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <div :class="$style.actions">
          <ThemeToggle />
          
          <div v-if="isAuthenticated" :class="$style.userMenu">
            <button
              :class="$style.userButton"
              @click="toggleUserMenu"
              :aria-expanded="userMenuOpen"
            >
              <img
                v-if="user?.avatar"
                :src="user.avatar"
                :alt="user.name"
                :class="$style.avatar"
              />
              <span v-else :class="$style.avatarFallback">
                {{ user?.name?.charAt(0) || '?' }}
              </span>
              <span :class="$style.userName">{{ user?.name }}</span>
              <span :class="$style.chevron">▼</span>
            </button>

            <div v-if="userMenuOpen" :class="$style.userDropdown">
              <NuxtLink to="/profile" :class="$style.dropdownItem" @click="closeUserMenu">
                Profile
              </NuxtLink>
              <NuxtLink to="/settings" :class="$style.dropdownItem" @click="closeUserMenu">
                Settings
              </NuxtLink>
              <hr :class="$style.dropdownDivider" />
              <button :class="$style.dropdownItem" @click="handleLogout">
                Sign Out
              </button>
            </div>
          </div>

          <div v-else :class="$style.authButtons">
            <NuxtLink to="/login" :class="$style.loginButton">
              Sign In
            </NuxtLink>
            <NuxtLink to="/register" :class="$style.registerButton">
              Sign Up
            </NuxtLink>
          </div>
        </div>
      </nav>

      <button
        :class="$style.mobileMenuButton"
        @click="toggleMobileMenu"
        :aria-expanded="mobileMenuOpen"
        aria-label="Toggle navigation menu"
      >
        <span :class="$style.hamburger">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
    </div>

    <!-- Mobile menu overlay -->
    <div
      v-if="mobileMenuOpen"
      :class="$style.mobileOverlay"
      @click="closeMobileMenu"
    />
  </header>
</template>

<script setup lang="ts">
const { user, isAuthenticated, logout } = useAuth()
const config = useRuntimeConfig()

const appName = config.public.appName || 'Vue Nuxt Starter'

// Mobile menu state
const mobileMenuOpen = ref(false)
const userMenuOpen = ref(false)

// Navigation items
const navigationItems = computed(() => {
  const items = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/features' }
  ]

  if (isAuthenticated.value) {
    items.push({ label: 'Dashboard', href: '/dashboard' })
  }

  return items
})

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
  userMenuOpen.value = false
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const toggleUserMenu = () => {
  userMenuOpen.value = !userMenuOpen.value
}

const closeUserMenu = () => {
  userMenuOpen.value = false
}

const handleLogout = async () => {
  await logout()
  closeUserMenu()
  closeMobileMenu()
}

// Close menus when clicking outside
onClickOutside(templateRef, () => {
  userMenuOpen.value = false
})

// Close mobile menu on route change
watch(() => useRoute().path, () => {
  closeMobileMenu()
})
</script>

<style module>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--header-height);
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: blur(8px);
  z-index: var(--z-fixed);
}

.container {
  height: 100%;
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: 0 var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  text-decoration: none;
  color: var(--color-text);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-lg);
}

.logoIcon {
  font-size: var(--font-size-xl);
}

.logoText {
  display: none;
}

.nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.navLinks {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.navLink {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.navLink:hover {
  color: var(--color-text);
  background-color: var(--color-surface-hover);
}

.navLink.router-link-active {
  color: var(--color-primary);
  background-color: var(--color-primary-light);
}

.actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.userMenu {
  position: relative;
}

.userButton {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.userButton:hover {
  background-color: var(--color-surface-hover);
  border-color: var(--color-border-hover);
}

.avatar {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  object-fit: cover;
}

.avatarFallback {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background-color: var(--color-primary);
  color: var(--color-button-primary-text);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
}

.userName {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.chevron {
  font-size: var(--font-size-xs);
  transition: transform var(--transition-fast);
}

.userButton[aria-expanded="true"] .chevron {
  transform: rotate(180deg);
}

.userDropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: var(--spacing-xs);
  min-width: 12rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  z-index: var(--z-dropdown);
  overflow: hidden;
}

.dropdownItem {
  display: block;
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  color: var(--color-text);
  text-decoration: none;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.dropdownItem:hover {
  background-color: var(--color-surface-hover);
}

.dropdownDivider {
  border: none;
  border-top: 1px solid var(--color-border);
  margin: 0;
}

.authButtons {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.loginButton {
  padding: var(--spacing-xs) var(--spacing-sm);
  color: var(--color-text-secondary);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.loginButton:hover {
  color: var(--color-text);
  background-color: var(--color-surface-hover);
}

.registerButton {
  padding: var(--spacing-xs) var(--spacing-md);
  background-color: var(--color-primary);
  color: var(--color-button-primary-text);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.registerButton:hover {
  background-color: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.mobileMenuButton {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 2.5rem;
  height: 2.5rem;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.hamburger {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hamburger span {
  width: 1.25rem;
  height: 2px;
  background-color: var(--color-text);
  transition: all var(--transition-fast);
}

.mobileMenuButton[aria-expanded="true"] .hamburger span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.mobileMenuButton[aria-expanded="true"] .hamburger span:nth-child(2) {
  opacity: 0;
}

.mobileMenuButton[aria-expanded="true"] .hamburger span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -6px);
}

.mobileOverlay {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: var(--z-modal-backdrop);
}

/* Mobile styles */
@media (max-width: 768px) {
  .logoText {
    display: inline;
  }
  
  .nav {
    position: fixed;
    top: var(--header-height);
    left: 0;
    right: 0;
    background-color: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: var(--spacing-md);
    transform: translateY(-100%);
    transition: transform var(--transition-normal);
    z-index: var(--z-modal);
  }
  
  .nav[aria-expanded="true"] {
    transform: translateY(0);
  }
  
  .navLinks {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    margin-bottom: var(--spacing-md);
  }
  
  .navLink {
    padding: var(--spacing-md);
    border-bottom: 1px solid var(--color-border);
  }
  
  .navLink:last-child {
    border-bottom: none;
  }
  
  .actions {
    flex-direction: column;
    align-items: stretch;
    gap: var(--spacing-sm);
  }
  
  .userButton {
    justify-content: space-between;
  }
  
  .authButtons {
    flex-direction: column;
    gap: var(--spacing-sm);
  }
  
  .loginButton,
  .registerButton {
    text-align: center;
    padding: var(--spacing-sm) var(--spacing-md);
  }
  
  .mobileMenuButton {
    display: flex;
  }
}

/* Large screen styles */
@media (min-width: 768px) {
  .logoText {
    display: inline;
  }
  
  .container {
    padding: 0 var(--spacing-lg);
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .header {
    border-bottom-width: 2px;
  }
  
  .userButton,
  .loginButton,
  .registerButton {
    border-width: 2px;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .nav,
  .chevron,
  .hamburger span,
  .navLink,
  .userButton,
  .registerButton {
    transition: none;
  }
  
  .registerButton:hover {
    transform: none;
  }
}</style>

