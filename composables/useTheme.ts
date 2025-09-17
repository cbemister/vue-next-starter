import { ref, computed, watch } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'system'

// Global theme state
const themeMode = ref<ThemeMode>('system')
const systemPrefersDark = ref(false)

// Initialize theme system
let initialized = false

export const useTheme = () => {
  // Initialize only once
  if (!initialized && process.client) {
    initializeTheme()
    initialized = true
  }

  // Computed theme based on mode and system preference
  const currentTheme = computed(() => {
    if (themeMode.value === 'system') {
      return systemPrefersDark.value ? 'dark' : 'light'
    }
    return themeMode.value
  })

  // CSS class for theme
  const themeClass = computed(() => {
    return `theme-${currentTheme.value}`
  })

  // Check if current theme is dark
  const isDark = computed(() => currentTheme.value === 'dark')

  // Set theme mode
  const setTheme = (mode: ThemeMode) => {
    themeMode.value = mode
    if (process.client) {
      localStorage.setItem('theme-mode', mode)
      updateDocumentTheme()
    }
  }

  // Toggle between light and dark (skips system)
  const toggleTheme = () => {
    const newMode = currentTheme.value === 'dark' ? 'light' : 'dark'
    setTheme(newMode)
  }

  // Cycle through all theme modes
  const cycleTheme = () => {
    const modes: ThemeMode[] = ['light', 'dark', 'system']
    const currentIndex = modes.indexOf(themeMode.value)
    const nextIndex = (currentIndex + 1) % modes.length
    setTheme(modes[nextIndex])
  }

  return {
    themeMode: readonly(themeMode),
    currentTheme: readonly(currentTheme),
    themeClass: readonly(themeClass),
    isDark: readonly(isDark),
    systemPrefersDark: readonly(systemPrefersDark),
    setTheme,
    toggleTheme,
    cycleTheme
  }
}

// Initialize theme system
function initializeTheme() {
  // Get saved theme preference
  const savedTheme = localStorage.getItem('theme-mode') as ThemeMode | null
  if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
    themeMode.value = savedTheme
  }

  // Set up system preference detection
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  systemPrefersDark.value = mediaQuery.matches

  // Listen for system preference changes
  mediaQuery.addEventListener('change', (e) => {
    systemPrefersDark.value = e.matches
  })

  // Watch for theme changes and update document
  watch([themeMode, systemPrefersDark], updateDocumentTheme, { immediate: true })

  // Update document theme immediately
  updateDocumentTheme()
}

// Update document theme attribute
function updateDocumentTheme() {
  if (!process.client) return

  const theme = themeMode.value === 'system' 
    ? (systemPrefersDark.value ? 'dark' : 'light')
    : themeMode.value

  document.documentElement.setAttribute('data-theme', theme)
  
  // Also update meta theme-color for mobile browsers
  updateMetaThemeColor(theme)
}

// Update meta theme-color for mobile browsers
function updateMetaThemeColor(theme: 'light' | 'dark') {
  const metaThemeColor = document.querySelector('meta[name="theme-color"]')
  const color = theme === 'dark' ? '#0f172a' : '#ffffff'
  
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', color)
  } else {
    const meta = document.createElement('meta')
    meta.name = 'theme-color'
    meta.content = color
    document.head.appendChild(meta)
  }
}

// Theme-aware color utilities
export const useThemeColors = () => {
  const { currentTheme } = useTheme()

  const getThemeColor = (colorName: string) => {
    if (!process.client) return ''
    
    const computedStyle = getComputedStyle(document.documentElement)
    return computedStyle.getPropertyValue(`--color-${colorName}`).trim()
  }

  const colors = computed(() => ({
    primary: getThemeColor('primary'),
    secondary: getThemeColor('secondary'),
    background: getThemeColor('background'),
    surface: getThemeColor('surface'),
    text: getThemeColor('text'),
    textSecondary: getThemeColor('text-secondary'),
    border: getThemeColor('border'),
    success: getThemeColor('success'),
    warning: getThemeColor('warning'),
    error: getThemeColor('error'),
    info: getThemeColor('info')
  }))

  return {
    currentTheme: readonly(currentTheme),
    colors: readonly(colors),
    getThemeColor
  }
}

// Theme transition utilities
export const useThemeTransition = () => {
  const isTransitioning = ref(false)

  const withTransition = async (callback: () => void | Promise<void>) => {
    if (!process.client) return

    isTransitioning.value = true
    
    // Add transition class to document
    document.documentElement.classList.add('theme-transitioning')
    
    try {
      await callback()
    } finally {
      // Remove transition class after animation
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning')
        isTransitioning.value = false
      }, 300)
    }
  }

  return {
    isTransitioning: readonly(isTransitioning),
    withTransition
  }
}

// Theme persistence utilities
export const useThemePersistence = () => {
  const saveThemePreference = (mode: ThemeMode) => {
    if (process.client) {
      localStorage.setItem('theme-mode', mode)
    }
  }

  const loadThemePreference = (): ThemeMode => {
    if (!process.client) return 'system'
    
    const saved = localStorage.getItem('theme-mode') as ThemeMode | null
    return saved && ['light', 'dark', 'system'].includes(saved) ? saved : 'system'
  }

  const clearThemePreference = () => {
    if (process.client) {
      localStorage.removeItem('theme-mode')
    }
  }

  return {
    saveThemePreference,
    loadThemePreference,
    clearThemePreference
  }
}

