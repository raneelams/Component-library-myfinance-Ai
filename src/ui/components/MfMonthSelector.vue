<script setup lang="ts">
import { computed, ref } from 'vue'
import MfIcon from './MfIcon.vue'
import { MONTHS, MONTHS_SHORT, formatMonth } from '../utils/dates'

const props = withDefaults(defineProps<{
  /** yyyy-mm */
  modelValue: string
  /** Muted text after the month, e.g. "as of 28 Dec" */
  sublabel?: string
  disabled?: boolean
}>(), { disabled: false })
const emit = defineEmits<{ 'update:modelValue': [string] }>()

const open = ref(false)
const year = ref(Number(props.modelValue.slice(0, 4)))
const toggle = () => {
  if (props.disabled) return
  year.value = Number(props.modelValue.slice(0, 4))
  open.value = !open.value
}
const pick = (m: number) => {
  emit('update:modelValue', `${year.value}-${String(m + 1).padStart(2, '0')}`)
  open.value = false
}
const isSelected = (m: number) =>
  props.modelValue === `${year.value}-${String(m + 1).padStart(2, '0')}`
const label = computed(() => formatMonth(props.modelValue))
</script>
<template>
  <div class="mf-month-selector">
    <button type="button" :disabled="disabled" :aria-expanded="open" aria-haspopup="dialog"
      :class="['mf-month-pill', open && 'is-open']" @click="toggle">
      <MfIcon name="calendar" :size="20" />
      <span class="mf-month-pill__month">{{ label }}</span>
      <span v-if="sublabel" class="mf-month-pill__sub">{{ sublabel }}</span>
      <MfIcon name="chev-d" :size="18" class="mf-month-pill__chev" />
    </button>
    <template v-if="open">
      <div class="mf-pop-scrim" @click="open = false" />
      <Transition name="mf-menu-pop">
      <div class="mf-pop mf-pop--month" role="dialog" aria-label="Choose month">
        <div class="mf-cal__head">
          <button type="button" class="mf-cal__nav" aria-label="Previous year" @click="year--">
            <MfIcon name="chev-l" :size="18" /></button>
          <span class="mf-cal__title">{{ year }}</span>
          <button type="button" class="mf-cal__nav" aria-label="Next year" @click="year++">
            <MfIcon name="chev-r" :size="18" /></button>
        </div>
        <div class="mf-month-grid">
          <button v-for="(m, i) in MONTHS_SHORT" :key="m" type="button"
            :class="['mf-month-cell', isSelected(i) && 'is-selected']"
            :aria-label="`${MONTHS[i]} ${year}`" :aria-pressed="isSelected(i)"
            @click="pick(i)">{{ m }}</button>
        </div>
      </div>
      </Transition>
    </template>
  </div>
</template>
