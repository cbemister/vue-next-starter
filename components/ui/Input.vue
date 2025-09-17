<template>
  <div :class="$style.inputGroup">
    <label v-if="label" :for="inputId" :class="$style.label">
      {{ label }}
      <span v-if="required" :class="$style.required">*</span>
    </label>
    
    <div :class="$style.inputWrapper">
      <input
        :id="inputId"
        :class="[
          $style.input,
          {
            [$style.error]: !!error,
            [$style.disabled]: disabled
          }
        ]"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :value="modelValue"
        @input="handleInput"
        @blur="handleBlur"
        @focus="handleFocus"
      />
    </div>
    
    <div v-if="error" :class="$style.errorMessage">
      {{ error }}
    </div>
    
    <div v-else-if="hint" :class="$style.hint">
      {{ hint }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { InputProps } from '~/types'

interface Props extends InputProps {
  modelValue?: string
  hint?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

// Generate unique ID for accessibility
const inputId = computed(() => `input-${Math.random().toString(36).substr(2, 9)}`)

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}
</script>

<style module>
.inputGroup {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.required {
  color: var(--color-error);
  font-weight: var(--font-weight-bold);
}

.inputWrapper {
  position: relative;
}

.input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  background-color: var(--color-input-background);
  color: var(--color-input-text);
  font-size: var(--font-size-md);
  line-height: var(--line-height-normal);
  transition: all var(--transition-fast);
  min-height: 2.5rem;
}

.input::placeholder {
  color: var(--color-input-placeholder);
}

.input:focus {
  outline: none;
  border-color: var(--color-input-border-focus);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input:hover:not(.disabled) {
  border-color: var(--color-border-hover);
}

.input.error {
  border-color: var(--color-error);
}

.input.error:focus {
  border-color: var(--color-error);
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.input.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background-color: var(--color-surface);
}

.errorMessage {
  font-size: var(--font-size-sm);
  color: var(--color-error);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.errorMessage::before {
  content: '⚠';
  font-size: var(--font-size-xs);
}

.hint {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

/* Mobile optimizations */
@media (max-width: 640px) {
  .input {
    min-height: 2.75rem; /* Larger touch targets on mobile */
    font-size: 16px; /* Prevent zoom on iOS */
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .input {
    border-width: 2px;
  }
  
  .input:focus {
    border-width: 3px;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .input {
    transition: none;
  }
}

/* Dark mode specific adjustments */
[data-theme="dark"] .input {
  border-color: var(--color-border);
}

[data-theme="dark"] .input:focus {
  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2);
}

[data-theme="dark"] .input.error:focus {
  box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.2);
}
</style>

