<script setup lang="ts">
import { computed, ref } from 'vue'
import MfIcon from './MfIcon.vue'
import MfCalendar from './MfCalendar.vue'
import { formatDateShort } from '../utils/dates'

const props = withDefaults(defineProps<{
  modelValue?: string
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  disabled?: boolean
  min?: string
  max?: string
  /** ISO date treated as "today" (sample-data anchor) */
  today?: string
}>(), { placeholder: 'Select date', disabled: false })
const emit = defineEmits<{ 'update:modelValue': [string] }>()

const open = ref(false)
const display = computed(() => props.modelValue ? formatDateShort(props.modelValue) : '')
const toggle = () => { if (!props.disabled) open.value = !open.value }
const select = (iso: string) => { emit('update:modelValue', iso); open.value = false }
defineExpose({ open: () => { if (!props.disabled) open.value = true } })
</script>
<template>
  <div class="mf-field mf-date-field">
    <span v-if="label" class="mf-field__label">{{ label }}</span>
    <button type="button" :disabled="disabled" :aria-expanded="open" aria-haspopup="dialog"
      :class="['mf-input', 'mf-date-input', error && 'is-error', open && 'is-open']" @click="toggle">
      <MfIcon name="calendar" :size="20" class="mf-date-input__icon" />
      <span :class="['mf-date-input__value', !display && 'is-placeholder']">{{ display || placeholder }}</span>
      <MfIcon name="chev-d" :size="18" class="mf-date-input__chev" />
    </button>
    <span v-if="error" class="mf-field__error">{{ error }}</span>
    <span v-else-if="hint" class="mf-field__hint">{{ hint }}</span>
    <template v-if="open">
      <div class="mf-pop-scrim" @click="open = false" />
      <Transition name="mf-menu-pop">
      <div class="mf-pop" role="dialog" :aria-label="label || 'Choose date'">
        <MfCalendar :model-value="modelValue" :min="min" :max="max" :today="today" @select="select" />
      </div>
      </Transition>
    </template>
  </div>
</template>
