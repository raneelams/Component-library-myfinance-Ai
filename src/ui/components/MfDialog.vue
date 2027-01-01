<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import MfIcon from './MfIcon.vue'

/** Centred decision dialog (design section 10): icon tile carries the semantic
 *  colour, cancel is outline, confirm is solid in the tone colour. */
const props = withDefaults(defineProps<{
  open: boolean
  title: string
  body?: string
  confirm?: string
  cancel?: string
  /** Semantic tone: danger (red), success (green) or primary (indigo). */
  tone?: 'danger' | 'success' | 'primary'
  /** Legacy alias for tone="danger". */
  danger?: boolean
  icon?: string
}>(), { confirm: 'Confirm', cancel: 'Cancel' })
const emit = defineEmits<{ close: []; confirm: [] }>()

const tone = computed(() => props.tone ?? (props.danger ? 'danger' : 'primary'))
const iconName = computed(() => props.icon ?? (tone.value === 'danger' ? 'trash' : tone.value === 'success' ? 'check' : 'alert'))
const confirmClass = computed(() => tone.value === 'danger' ? 'mf-btn--danger' : tone.value === 'success' ? 'mf-btn--success' : 'mf-btn--primary')

const uid = useId()
const titleId = `mf-dialog-title-${uid}`
const bodyId = `mf-dialog-body-${uid}`
const card = ref<HTMLElement | null>(null)

const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') emit('close') }
watch(() => props.open, async (open) => {
  if (open) {
    document.addEventListener('keydown', onKey)
    await nextTick()
    card.value?.focus()
  } else {
    document.removeEventListener('keydown', onKey)
  }
})
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
</script>
<template>
  <Transition name="mf-dialog-overlay">
  <div v-if="open" class="mf-scrim mf-dialog-scrim" @click.self="$emit('close')">
    <section ref="card" class="mf-dialog" tabindex="-1" :role="tone === 'danger' ? 'alertdialog' : 'dialog'"
      aria-modal="true" :aria-labelledby="titleId" :aria-describedby="body ? bodyId : undefined">
      <span class="mf-dialog__tile" :class="`mf-dialog__tile--${tone}`">
        <MfIcon :name="(iconName as any)" :size="30" />
      </span>
      <h2 :id="titleId" class="mf-dialog__title">{{ title }}</h2>
      <p v-if="body" :id="bodyId" class="mf-dialog__body">{{ body }}</p>
      <div class="mf-dialog__actions">
        <button type="button" class="mf-btn mf-btn--lg mf-btn--outline" @click="$emit('close')">{{ cancel }}</button>
        <button type="button" class="mf-btn mf-btn--lg" :class="confirmClass" @click="$emit('confirm')">{{ confirm }}</button>
      </div>
    </section>
  </div>
  </Transition>
</template>
