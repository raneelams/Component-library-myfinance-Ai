<script setup lang="ts">
import { computed, ref } from 'vue'
import { useInView } from '../composables/useInView'
// 13 · Chart container — bar. Selected bar solid indigo, rest indigo-100.
// Tooltip chip states day + amount; total eyebrow right. Tap a bar for its value.
const p = withDefaults(defineProps<{
  data: { label: string; value: number }[]
  initialSelected?: number
  totalLabel?: string
  animated?: boolean
}>(), { totalLabel: 'This week', animated: true })

const max = computed(() => Math.max(...p.data.map(d => d.value), 1))
const total = computed(() => p.data.reduce((a, d) => a + d.value, 0))
const sel = ref(p.initialSelected ?? p.data.reduce((a, d, i) => d.value > p.data[a].value ? i : a, 0))
const { root, shown } = useInView(p.animated)
const fmt = (n: number) => '₹' + n.toLocaleString('en-IN')
</script>
<template>
  <div ref="root" class="mf-bar-chart">
    <div class="mf-bar-chart__head">
      <span class="mf-tooltip mf-num" aria-live="polite">{{ data[sel].label }} · {{ fmt(data[sel].value) }}</span>
      <span class="mf-overline mf-num">{{ totalLabel }} · {{ fmt(total) }}</span>
    </div>
    <div class="mf-bar-chart__bars">
      <button v-for="(d, i) in data" :key="d.label" type="button" class="mf-bar-chart__col"
        :aria-pressed="sel === i" :aria-label="`${d.label} ${fmt(d.value)}`" @click="sel = i">
        <span class="mf-bar-chart__bar" :class="{ 'is-selected': sel === i }"
          :style="{ height: shown ? (d.value / max * 140) + 'px' : '0px', transitionDelay: (i * 45) + 'ms' }" />
        <span class="mf-bar-chart__day" :class="{ 'is-selected': sel === i }">{{ d.label }}</span>
      </button>
    </div>
  </div>
</template>
