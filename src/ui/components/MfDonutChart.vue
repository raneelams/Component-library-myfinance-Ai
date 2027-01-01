<script setup lang="ts">
import { computed, ref } from 'vue'
import { useInView } from '../composables/useInView'
// 13 · Chart container — donut. 15px stroke, 4px gaps between segments,
// centre total, legend right with percentages right-aligned in tabular
// numerals. Segment colours are chart tokens, so dark mode adapts.
const p = withDefaults(defineProps<{
  data: { label: string; value: number }[]
  centreLabel?: string
  centreValue?: string
  animated?: boolean
}>(), { animated: true })

const R = 72, C = 2 * Math.PI * R
const total = computed(() => p.data.reduce((a, d) => a + d.value, 0) || 1)
const segs = computed(() => {
  let acc = 0
  return p.data.map((d, i) => {
    const frac = d.value / total.value
    const s = {
      ...d, color: `var(--mf-chart-${(i % 7) + 1})`, pct: Math.round(frac * 100),
      len: Math.max(frac * C - 4, 0), offset: -acc * C,
    }
    acc += frac
    return s
  })
})
const active = ref(-1)
const { root, shown } = useInView(p.animated)
const fmt = (n: number) => '₹' + n.toLocaleString('en-IN')
</script>
<template>
  <div ref="root" class="mf-donut">
    <div class="mf-donut__ring" role="img"
      :aria-label="data.map(d => `${d.label} ${fmt(d.value)}`).join(', ')">
      <svg width="168" height="168" viewBox="0 0 168 168" aria-hidden="true">
        <circle cx="84" cy="84" :r="R" fill="none" stroke="var(--mf-chart-track)" stroke-width="15" />
        <circle v-for="(s, i) in segs" :key="s.label" cx="84" cy="84" :r="R" fill="none"
          class="mf-donut__seg" :class="{ 'is-dim': active >= 0 && active !== i, 'is-active': active === i }"
          :stroke="s.color" :stroke-width="active === i ? 17 : 15"
          :stroke-dasharray="`${shown ? s.len : 0} ${C}`" :stroke-dashoffset="s.offset"
          :style="{ transitionDelay: (i * 90) + 'ms' }"
          @mouseenter="active = i" @mouseleave="active = -1" @click="active = active === i ? -1 : i" />
      </svg>
      <span class="mf-donut__centre">
        <strong class="mf-num">{{ centreValue }}</strong>
        <span class="mf-overline">{{ centreLabel }}</span>
      </span>
    </div>
    <ul class="mf-legend mf-donut__legend">
      <li v-for="(s, i) in segs" :key="s.label">
        <button type="button" class="mf-donut__row" :class="{ 'is-dim': active >= 0 && active !== i }"
          :aria-label="`${s.label} ${s.pct}% ${fmt(s.value)}`"
          @mouseenter="active = i" @mouseleave="active = -1"
          @focus="active = i" @blur="active = -1" @click="active = active === i ? -1 : i">
          <span class="mf-donut__name"><i :style="{ background: s.color }" />{{ s.label }}</span>
          <span class="mf-donut__value mf-num">{{ s.pct }}% · {{ fmt(s.value) }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>
