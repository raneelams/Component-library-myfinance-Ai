<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import MfIcon from './MfIcon.vue'
import { MONTHS, toISODate } from '../utils/dates'

const props = withDefaults(defineProps<{
  /** Selected ISO date (single) or range start */
  modelValue?: string
  /** Range end; when range=true the grid highlights start..end */
  rangeEnd?: string
  range?: boolean
  min?: string
  max?: string
  /** ISO date treated as "today" (sample-data anchor) */
  today?: string
}>(), { range: false })
const emit = defineEmits<{ select: [string] }>()

const anchor = computed(() => props.modelValue || props.today || toISODate(new Date()))
const view = ref(anchor.value.slice(0, 7)) // yyyy-mm shown
watch(anchor, v => { view.value = v.slice(0, 7) })

const year = computed(() => Number(view.value.slice(0, 4)))
const month = computed(() => Number(view.value.slice(5, 7)) - 1)
const title = computed(() => `${MONTHS[month.value]} ${year.value}`)
const move = (delta: number) => {
  const d = new Date(year.value, month.value + delta, 1)
  view.value = toISODate(d).slice(0, 7)
}
const cells = computed(() => {
  const first = new Date(year.value, month.value, 1)
  const start = new Date(year.value, month.value, 1 - first.getDay()) // Sunday-first
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const iso = toISODate(d)
    return {
      iso, day: d.getDate(), outside: d.getMonth() !== month.value,
      disabled: (!!props.min && iso < props.min) || (!!props.max && iso > props.max),
      isToday: iso === (props.today || toISODate(new Date())),
      isStart: iso === props.modelValue,
      isEnd: props.range && !!props.rangeEnd && iso === props.rangeEnd,
      inRange: props.range && !!props.modelValue && !!props.rangeEnd &&
        iso > props.modelValue && iso < props.rangeEnd,
    }
  })
})
const pick = (iso: string, disabled: boolean) => { if (!disabled) emit('select', iso) }
</script>
<template>
  <div class="mf-cal" role="grid" :aria-label="title">
    <div class="mf-cal__head">
      <button type="button" class="mf-cal__nav" aria-label="Previous month" @click="move(-1)">
        <MfIcon name="chev-l" :size="18" /></button>
      <span class="mf-cal__title">{{ title }}</span>
      <button type="button" class="mf-cal__nav" aria-label="Next month" @click="move(1)">
        <MfIcon name="chev-r" :size="18" /></button>
    </div>
    <div class="mf-cal__dow"><span v-for="d in ['Su','Mo','Tu','We','Th','Fr','Sa']" :key="d">{{ d }}</span></div>
    <div class="mf-cal__grid">
      <button v-for="c in cells" :key="c.iso" type="button" role="gridcell"
        :class="['mf-cal__day', c.outside && 'is-outside', c.isToday && 'is-today',
          (c.isStart || c.isEnd) && 'is-selected', c.inRange && 'is-in-range']"
        :disabled="c.disabled" :aria-selected="c.isStart || c.isEnd"
        @click="pick(c.iso, c.disabled)">{{ c.day }}</button>
    </div>
  </div>
</template>
