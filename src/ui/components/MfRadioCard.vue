<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  subtitle?: string
  checked?: boolean
  /** pill shown on the selected card, e.g. "DEFAULT" */
  badge?: string
}>(), { badge: 'DEFAULT' })
defineEmits<{ select: [] }>()
</script>
<template>
  <button type="button" class="mf-radio-card" role="radio" :aria-checked="!!checked"
    @click="$emit('select')">
    <span :class="['mf-radio-dot', checked && 'is-checked']" aria-hidden="true" />
    <span class="mf-radio-card__text">
      <span class="mf-radio-card__title">{{ title }}</span>
      <span v-if="subtitle" class="mf-radio-card__sub">{{ subtitle }}</span>
    </span>
    <span v-if="checked && badge" class="mf-radio-card__badge">{{ badge }}</span>
  </button>
</template>
