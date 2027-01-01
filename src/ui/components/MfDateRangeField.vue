<script setup lang="ts">
import { computed, ref } from 'vue'
import MfIcon from './MfIcon.vue'
import MfCalendar from './MfCalendar.vue'
import { formatDateShort } from '../utils/dates'

export interface MfDateRange { start: string; end: string }
const props = withDefaults(defineProps<{
  modelValue: MfDateRange
  label?: string
  error?: string
  hint?: string
  disabled?: boolean
  min?: string
  max?: string
  today?: string
}>(), { disabled: false })
const emit = defineEmits<{ 'update:modelValue': [MfDateRange] }>()

const open = ref(false)
const draft = ref<MfDateRange>({ ...props.modelValue })
const pickingEnd = ref(false)
const display = computed(() =>
  `${formatDateShort(props.modelValue.start)} – ${formatDateShort(props.modelValue.end)}`)
const draftLabel = computed(() => pickingEnd.value
  ? `${formatDateShort(draft.value.start)} – pick end date`
  : `${formatDateShort(draft.value.start)} – ${formatDateShort(draft.value.end)}`)

const toggle = () => {
  if (props.disabled) return
  draft.value = { ...props.modelValue }
  pickingEnd.value = false
  open.value = !open.value
}
const select = (iso: string) => {
  if (!pickingEnd.value) {           // first tap = new start
    draft.value = { start: iso, end: iso }
    pickingEnd.value = true
  } else if (iso < draft.value.start) { // tapped before start: restart, end >= start always
    draft.value = { start: iso, end: iso }
  } else {
    draft.value = { start: draft.value.start, end: iso }
    pickingEnd.value = false
  }
}
const apply = () => { emit('update:modelValue', { ...draft.value }); open.value = false }
const clear = () => {
  const base = props.today || props.modelValue.start
  draft.value = { start: base, end: base }
  pickingEnd.value = false
}
defineExpose({ open: () => { if (!props.disabled) toggle() } })
</script>
<template>
  <div class="mf-field mf-date-field">
    <span v-if="label" class="mf-field__label">{{ label }}</span>
    <button type="button" :disabled="disabled" :aria-expanded="open" aria-haspopup="dialog"
      :class="['mf-input', 'mf-date-input', error && 'is-error', open && 'is-open']" @click="toggle">
      <MfIcon name="calendar" :size="20" class="mf-date-input__icon" />
      <span class="mf-date-input__value">{{ display }}</span>
      <MfIcon name="chev-d" :size="18" class="mf-date-input__chev" />
    </button>
    <span v-if="error" class="mf-field__error">{{ error }}</span>
    <span v-else-if="hint" class="mf-field__hint">{{ hint }}</span>
    <template v-if="open">
      <div class="mf-pop-scrim" @click="open = false" />
      <Transition name="mf-menu-pop">
      <div class="mf-pop" role="dialog" :aria-label="label || 'Choose date range'">
        <div class="mf-pop__range-label">{{ draftLabel }}</div>
        <MfCalendar range :model-value="draft.start"
          :range-end="pickingEnd ? undefined : draft.end"
          :min="min" :max="max" :today="today" @select="select" />
        <div class="mf-pop__actions">
          <button type="button" class="mf-btn mf-btn--ghost mf-btn--xs" @click="clear">Clear</button>
          <button type="button" class="mf-btn mf-btn--primary mf-btn--xs" @click="apply">Apply</button>
        </div>
      </div>
      </Transition>
    </template>
  </div>
</template>
