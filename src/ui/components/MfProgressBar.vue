<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
// 12 · Progress bars — track 10px · radius full · animated width.
// Colour encodes health: indigo normal, teal savings, amber >=85%, red over
// budget (>=100%, fill capped at 100%). Always paired with the ₹ amounts:
// pass label + valueLabel so the numbers sit beside the bar, never colour alone.
const p = withDefaults(defineProps<{
  value?: number; max?: number; percent?: number
  kind?: 'budget' | 'savings'
  tone?: '' | 'indigo' | 'savings' | 'good' | 'warn' | 'over'
  thin?: boolean; label?: string; valueLabel?: string; valueText?: string
  pace?: number; animated?: boolean
}>(), { animated: true })
defineEmits(['click', 'add', 'update:modelValue'])

const pct = computed(() => p.percent ?? ((p.value ?? 0) / (p.max || 100)) * 100)
const tone = computed(() => {
  if (p.tone) return p.tone === 'good' ? 'savings' : p.tone
  if (p.kind === 'savings') return 'savings'
  if (pct.value >= 100) return 'over'
  if (pct.value >= 85) return 'warn'
  return 'indigo'
})

// Animated width: fill grows 0 -> value when scrolled into view (700ms ease-out
// via --mf-motion-progress). Reduced motion / animated=false: final width at once.
const reduced = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const shown = ref(!p.animated || reduced)
const root = ref<HTMLElement | null>(null)
let io: IntersectionObserver | undefined
onMounted(() => {
  if (shown.value) return
  if (!('IntersectionObserver' in window) || !root.value) { shown.value = true; return }
  io = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) { shown.value = true; io?.disconnect() }
  }, { threshold: 0.35 })
  io.observe(root.value)
})
onBeforeUnmount(() => io?.disconnect())
const width = computed(() => shown.value ? Math.min(100, Math.max(0, pct.value)) : 0)
</script>
<template>
 <div ref="root" class="mf-progress-row">
  <div v-if="label || valueLabel" class="mf-progress-row__head">
   <span class="mf-progress-row__label">{{ label }}</span>
   <span class="mf-progress-row__value" :class="`is-${tone}`">{{ valueLabel }}</span>
  </div>
  <div class="mf-progress" :class="[`is-${tone}`, thin && 'is-thin']" role="progressbar"
   :aria-label="label" :aria-valuenow="Math.round(Math.min(100, Math.max(0, pct)))"
   aria-valuemin="0" aria-valuemax="100"
   :aria-valuetext="valueText || valueLabel || `${Math.round(pct)}%`">
   <span :style="{ width: width + '%' }" />
   <i v-if="pace !== undefined" class="mf-progress__pace" :style="{ left: pace + '%' }" />
  </div>
 </div>
</template>
