<script setup lang="ts">
import { computed, useSlots } from 'vue'

export type HnCardShadow = 'always' | 'hover' | 'never'

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    shadow?: HnCardShadow
    bordered?: boolean
    padding?: string
  }>(),
  {
    title: '',
    subtitle: '',
    shadow: 'always',
    bordered: true,
    padding: '20px',
  },
)

const slots = useSlots()

const classes = computed(() => [
  'hn-card',
  `hn-card--shadow-${props.shadow}`,
  { 'is-bordered': props.bordered },
])

const hasHeader = computed(() => Boolean(props.title || props.subtitle || slots.header || slots.extra))
</script>

<template>
  <div :class="classes">
    <div v-if="hasHeader" class="hn-card__header">
      <slot name="header">
        <div class="hn-card__titles">
          <div v-if="title" class="hn-card__title">{{ title }}</div>
          <div v-if="subtitle" class="hn-card__subtitle">{{ subtitle }}</div>
        </div>
      </slot>
      <div v-if="slots.extra" class="hn-card__extra">
        <slot name="extra" />
      </div>
    </div>
    <div class="hn-card__body" :style="{ padding }">
      <slot />
    </div>
    <div v-if="slots.footer" class="hn-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style src="./style.css"></style>
