<script setup lang="ts">
import MfButton from './MfButton.vue'
import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{
  title?: string; message?: string; icon?: string
  tone?: 'indigo' | 'teal' | 'neutral'
  actionLabel?: string; actionIcon?: string
  actionVariant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  caption?: string; compact?: boolean
}>(), { icon: 'receipt', tone: 'indigo', actionVariant: 'primary' })
const emit = defineEmits<{ action: []; click: []; add: [] }>()
const onAction = () => { emit('action'); emit('click'); emit('add') }
</script>
<template>
  <section class="mf-empty-state" :class="[`is-${tone}`, { 'is-compact': compact }]">
    <span class="mf-empty-state__tile"><MfIcon :name="(icon as any)" :size="compact ? 26 : 40" /></span>
    <div class="mf-empty-state__copy">
      <h3 class="mf-empty-state__title">{{ title }}</h3>
      <p v-if="message" class="mf-empty-state__body">{{ message }}</p>
      <MfButton v-if="actionLabel" :variant="actionVariant" size="lg" class="mf-empty-state__action" @click="onAction">
        <MfIcon v-if="actionIcon" :name="(actionIcon as any)" :size="19" />{{ actionLabel }}
      </MfButton>
      <slot />
    </div>
    <p v-if="caption" class="mf-empty-state__caption">{{ caption }}</p>
  </section>
</template>
