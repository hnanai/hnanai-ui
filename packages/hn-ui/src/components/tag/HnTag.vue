<script setup lang="ts">
import { computed, ref } from 'vue'

export type HnTagType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type HnTagSize = 'small' | 'medium'

const props = withDefaults(
  defineProps<{
    type?: HnTagType
    size?: HnTagSize
    closable?: boolean
    round?: boolean
  }>(),
  {
    type: 'default',
    size: 'medium',
    closable: false,
    round: true,
  },
)

const emit = defineEmits<{
  (e: 'close', event: MouseEvent): void
}>()

const visible = ref(true)

const classes = computed(() => [
  'hn-tag',
  `hn-tag--${props.type}`,
  `hn-tag--${props.size}`,
  { 'is-round': props.round, 'is-closed': !visible.value },
])

function close(event: MouseEvent) {
  event.stopPropagation()
  visible.value = false
  emit('close', event)
}
</script>

<template>
  <span v-if="visible" :class="classes">
    <span class="hn-tag__content">
      <slot />
    </span>
    <button
      v-if="closable"
      class="hn-tag__close"
      type="button"
      aria-label="关闭标签"
      @click="close"
    >
      ×
    </button>
  </span>
</template>

<style src="./style.css"></style>
