<template>
  <button
    :class="$style.themeToggle"
    :title="buttonTitle"
    @click="cycleTheme"
  >
    <span :class="$style.icon">
      {{ themeIcon }}
    </span>
    <span :class="$style.label">
      {{ themeLabel }}
    </span>
  </button>
</template>

<script setup lang="ts">
const { themeMode, currentTheme, cycleTheme } = useTheme()

const themeIcon = computed(() => {
  switch (themeMode.value) {
    case 'light':
      return '☀️'
    case 'dark':
      return '🌙'
    case 'system':
      return '💻'
    default:
      return '🌙'
  }
})

const themeLabel = computed(() => {
  switch (themeMode.value) {
    case 'light':
      return 'Light'
    case 'dark':
      return 'Dark'
    case 'system':
      return 'System'
    default:
      return 'Theme'
  }
})

const buttonTitle = computed(() => {
  const current = currentTheme.value
  const mode = themeMode.value
  
  if (mode === 'system') {
    return `System theme (currently ${current}). Click to switch to light mode.`
  } else if (mode === 'light') {
    return 'Light theme. Click to switch to dark mode.'
  } else {
    return 'Dark theme. Click to switch to system theme.'
  }
})
</script>

<style module>
.themeToggle {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
  min-height: 2rem;
}

.themeToggle:hover {
  background-color: var(--color-surface-hover);
  border-color: var(--color-border-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.themeToggle:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.themeToggle:active {
  transform: translateY(0);
  box-shadow: none;
}

.icon {
  font-size: var(--font-size-md);
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.label {
  font-weight: var(--font-weight-medium);
  white-space: nowrap;
}

/* Mobile optimizations */
@media (max-width: 640px) {
  .themeToggle {
    min-height: 2.25rem;
    padding: var(--spacing-sm);
  }
  
  .label {
    display: none; /* Hide label on mobile to save space */
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .themeToggle {
    border-width: 2px;
    border-color: var(--color-text);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .themeToggle {
    transition: none;
  }
  
  .themeToggle:hover {
    transform: none;
  }
  
  .themeToggle:active {
    transform: none;
  }
}

/* Animation for theme transitions */
.themeToggle {
  position: relative;
  overflow: hidden;
}

.themeToggle::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: left 0.5s ease;
}

.themeToggle:hover::before {
  left: 100%;
}

/* Dark theme specific styles */
[data-theme="dark"] .themeToggle::before {
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );
}
</style>

