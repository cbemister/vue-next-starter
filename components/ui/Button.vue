<template>
  <button
    :class="[
      $style.button,
      $style[variant],
      $style[size],
      {
        [$style.disabled]: disabled,
        [$style.loading]: loading
      }
    ]"
    :disabled="disabled || loading"
    :type="type"
    @click="handleClick"
  >
    <span v-if="loading" :class="$style.spinner" />
    <slot v-if="!loading" />
    <span v-if="loading" :class="$style.loadingText">
      {{ loadingText || 'Loading...' }}
    </span>
  </button>
</template>

<script setup lang="ts">
import type { ButtonProps } from '~/types'

interface Props extends ButtonProps {
  loadingText?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<style module>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  user-select: none;
}

.button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Variants */
.primary {
  background-color: var(--color-button-primary);
  color: var(--color-button-primary-text);
  border-color: var(--color-button-primary);
}

.primary:hover:not(.disabled):not(.loading) {
  background-color: var(--color-button-primary-hover);
  border-color: var(--color-button-primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.secondary {
  background-color: var(--color-button-secondary);
  color: var(--color-button-secondary-text);
  border-color: var(--color-border);
}

.secondary:hover:not(.disabled):not(.loading) {
  background-color: var(--color-button-secondary-hover);
  border-color: var(--color-border-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.outline {
  background-color: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.outline:hover:not(.disabled):not(.loading) {
  background-color: var(--color-primary);
  color: var(--color-button-primary-text);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.ghost {
  background-color: transparent;
  color: var(--color-text);
  border-color: transparent;
}

.ghost:hover:not(.disabled):not(.loading) {
  background-color: var(--color-surface-hover);
  transform: translateY(-1px);
}

/* Sizes */
.sm {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--font-size-sm);
  min-height: 2rem;
}

.md {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--font-size-md);
  min-height: 2.5rem;
}

.lg {
  padding: var(--spacing-md) var(--spacing-lg);
  font-size: var(--font-size-lg);
  min-height: 3rem;
}

/* States */
.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

.loading {
  cursor: wait;
  position: relative;
}

.spinner {
  width: 1em;
  height: 1em;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loadingText {
  margin-left: var(--spacing-xs);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Mobile optimizations */
@media (max-width: 640px) {
  .button {
    min-height: 2.75rem; /* Larger touch targets on mobile */
    padding-left: var(--spacing-md);
    padding-right: var(--spacing-md);
  }
  
  .sm {
    min-height: 2.25rem;
  }
  
  .lg {
    min-height: 3.25rem;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .button {
    border-width: 2px;
  }
  
  .primary {
    border-color: var(--color-text);
  }
  
  .secondary {
    border-color: var(--color-text);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .button {
    transition: none;
  }
  
  .button:hover:not(.disabled):not(.loading) {
    transform: none;
  }
  
  .spinner {
    animation: none;
  }
}</style>

