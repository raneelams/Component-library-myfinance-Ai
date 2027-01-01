<script setup lang="ts">
import { computed } from 'vue'
import { useInView } from '../composables/useInView'
// 13 · Chart container — line / area. 2.5px indigo line, 12% area fill,
// end-point dot with value label. Gridlines are border-token dashed,
// labels caption size. Pure SVG, smooth (Catmull-Rom) curve.
const p = withDefaults(defineProps<{
  data: number[]
  endLabel?: string
  height?: number
  xLabels?: string[]
  yLabels?: { value: number; label: string }[]
  seriesLabel?: string
  deltaLabel?: string
  animated?: boolean
}>(), { height: 190, animated: true })

const W = 560, PAD_L = 52, PAD_R = 16, PAD_T = 34, PAD_B = 30
const lo = computed(() => Math.min(...p.data, ...(p.yLabels?.map(y => y.value) ?? [])))
const hi = computed(() => Math.max(...p.data, ...(p.yLabels?.map(y => y.value) ?? [])))
const x = (i: number) => PAD_L + i / (p.data.length - 1) * (W - PAD_L - PAD_R)
const y = (v: number) => PAD_T + (1 - (v - lo.value) / ((hi.value - lo.value) || 1)) * (p.height - PAD_T - PAD_B)
const pts = computed(() => p.data.map((v, i) => [x(i), y(v)] as const))

const smooth = computed(() => {
  const q = pts.value
  let d = `M ${q[0][0]} ${q[0][1]}`
  for (let i = 0; i < q.length - 1; i++) {
    const p0 = q[Math.max(i - 1, 0)], p1 = q[i], p2 = q[i + 1], p3 = q[Math.min(i + 2, q.length - 1)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d
})
const area = computed(() => `${smooth.value} L ${x(p.data.length - 1)} ${p.height - PAD_B} L ${x(0)} ${p.height - PAD_B} Z`)
const end = computed(() => pts.value[pts.value.length - 1])
const { root, shown } = useInView(p.animated)
</script>
<template>
  <div ref="root" class="mf-line-chart" role="img"
    :aria-label="`${seriesLabel ?? 'Trend'} ending ${endLabel ?? data[data.length - 1]}`">
    <svg :viewBox="`0 0 ${W} ${height}`" class="mf-line-chart__svg" aria-hidden="true">
      <defs>
        <linearGradient id="mf-line-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--mf-primary-600)" stop-opacity="0.12" />
          <stop offset="100%" stop-color="var(--mf-primary-600)" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g v-for="g in yLabels" :key="g.label">
        <line :x1="PAD_L" :x2="W - PAD_R" :y1="y(g.value)" :y2="y(g.value)"
          class="mf-line-chart__grid" />
        <text :x="PAD_L - 10" :y="y(g.value) + 4" text-anchor="end" class="mf-line-chart__axis">{{ g.label }}</text>
      </g>
      <path :d="area" fill="url(#mf-line-area)" class="mf-line-chart__area" :class="{ 'is-shown': shown }" />
      <path :d="smooth" fill="none" pathLength="1" class="mf-line-chart__line" :class="{ 'is-shown': shown }" />
      <circle :cx="end[0]" :cy="end[1]" r="5" class="mf-line-chart__dot" :class="{ 'is-shown': shown }" />
      <text v-if="endLabel" :x="end[0] - 8" :y="end[1] - 14" text-anchor="end"
        class="mf-line-chart__end mf-num">{{ endLabel }}</text>
      <text v-for="(l, i) in xLabels" :key="l"
        :x="PAD_L + i / Math.max((xLabels?.length ?? 1) - 1, 1) * (W - PAD_L - PAD_R)"
        :y="height - 6" :text-anchor="i === 0 ? 'start' : i === (xLabels?.length ?? 1) - 1 ? 'end' : 'middle'"
        class="mf-line-chart__axis">{{ l }}</text>
    </svg>
    <div v-if="seriesLabel" class="mf-line-chart__foot">
      <span class="mf-line-chart__chip"><i />{{ seriesLabel }}</span>
      <strong v-if="deltaLabel" class="mf-line-chart__delta mf-num">{{ deltaLabel }}</strong>
    </div>
  </div>
</template>
