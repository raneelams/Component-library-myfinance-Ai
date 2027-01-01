<script setup lang="ts">
// Budget card (design section 11): label + % right, spent bold / of budget muted,
// amber progress when near limit, left/days note under the bar.
const p=withDefaults(defineProps<{label:string;spent:string;budget:string;percent:number;note?:string}>(),{})
const tone=()=>p.percent>100?'is-over':p.percent>=85?'is-warn':''
const noteTone=()=>p.percent>100?'is-over':p.percent>=85?'is-warn':''</script>
<template><section class="mf-card mf-budget-card">
 <div class="mf-row-between"><strong class="mf-budget-card__label">{{label}}</strong>
  <span class="mf-budget-card__pct mf-num">{{percent}}%</span></div>
 <p class="mf-budget-card__amount"><strong class="mf-num">{{spent}}</strong>
  <span class="mf-budget-card__of">of {{budget}}</span></p>
 <div class="mf-progress mf-budget-card__bar" :class="tone()" role="progressbar"
  :aria-valuenow="Math.min(percent,100)" aria-valuemin="0" aria-valuemax="100"
  :aria-label="`${label}: ${spent} of ${budget}`">
  <span :style="{width:Math.min(percent,100)+'%'}"/></div>
 <p v-if="note" class="mf-budget-card__note" :class="noteTone()">{{note}}</p>
</section></template>
