<script setup lang="ts">
import { computed, useSlots } from 'vue'

export type HnButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type HnButtonSize = 'small' | 'medium' | 'large'
export type HnButtonNativeType = 'button' | 'submit' | 'reset'

const props = withDefaults(
  defineProps<{
    type?: HnButtonType
    size?: HnButtonSize
    disabled?: boolean
    loading?: boolean
    block?: boolean
    round?: boolean
    nativeType?: HnButtonNativeType
  }>(),
  {
    type: 'default',
    size: 'medium',
    disabled: false,
    loading: false,
    block: false,
    round: false,
    nativeType: 'button',
  },
)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const slots = useSlots()

const isDisabled = computed(() => props.disabled || props.loading)

const classes = computed(() => [
  'hn-button',
  `hn-button--${props.type}`,
  `hn-button--${props.size}`,
  {
    'is-disabled': isDisabled.value,
    'is-loading': props.loading,
    'is-block': props.block,
    'is-round': props.round,
  },
])

function handleClick(event: MouseEvent) {
  if (isDisabled.value) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :class="classes"
    :type="nativeType"
    :disabled="isDisabled"
    @click="handleClick"
  >
    <span v-if="loading" class="hn-button__spinner" aria-hidden="true" />
    <span v-if="slots.icon && !loading" class="hn-button__icon">
      <slot name="icon" />
    </span>
    <span class="hn-button__content">
      <slot />
    </span>
  </button>
</template>

<style src="./style.css"></style>
