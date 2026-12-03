<script setup lang="ts">
import { computed, ref, useSlots } from 'vue'

export type HnInputSize = 'small' | 'medium' | 'large'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    placeholder?: string
    size?: HnInputSize
    disabled?: boolean
    readonly?: boolean
    clearable?: boolean
    error?: boolean
    maxlength?: number
  }>(),
  {
    modelValue: '',
    placeholder: '',
    size: 'medium',
    disabled: false,
    readonly: false,
    clearable: false,
    error: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'input', value: string): void
  (e: 'change', value: string): void
  (e: 'clear'): void
  (e: 'focus', event: FocusEvent): void
  (e: 'blur', event: FocusEvent): void
}>()

const slots = useSlots()
const inputRef = ref<HTMLInputElement | null>(null)
const focused = ref(false)

const innerValue = computed(() =>
  props.modelValue === undefined || props.modelValue === null ? '' : String(props.modelValue),
)

const showClear = computed(
  () => props.clearable && !props.disabled && !props.readonly && innerValue.value.length > 0,
)

const classes = computed(() => [
  'hn-input',
  `hn-input--${props.size}`,
  {
    'is-disabled': props.disabled,
    'is-focused': focused.value,
    'is-error': props.error,
  },
])

function handleInput(event: Event) {
  const value = (event.target as HTMLInputElement).value
  emit('update:modelValue', value)
  emit('input', value)
}

function handleChange(event: Event) {
  emit('change', (event.target as HTMLInputElement).value)
}

function handleFocus(event: FocusEvent) {
  focused.value = true
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  focused.value = false
  emit('blur', event)
}

function clear() {
  emit('update:modelValue', '')
  emit('input', '')
  emit('change', '')
  emit('clear')
  inputRef.value?.focus()
}
</script>

<template>
  <div :class="classes">
    <span v-if="slots.prefix" class="hn-input__prefix">
      <slot name="prefix" />
    </span>
    <input
      ref="inputRef"
      class="hn-input__inner"
      :value="innerValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      @input="handleInput"
      @change="handleChange"
      @focus="handleFocus"
      @blur="handleBlur"
    />
    <button
      v-if="showClear"
      class="hn-input__clear"
      type="button"
      aria-label="清空"
      @mousedown.prevent
      @click="clear"
    >
      ×
    </button>
    <span v-if="slots.suffix" class="hn-input__suffix">
      <slot name="suffix" />
    </span>
  </div>
</template>

<style src="./style.css"></style>
