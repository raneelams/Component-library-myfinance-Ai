<script setup lang="ts">import {computed} from 'vue'
// 118px, 11px stroke, round cap, centre value (section 12).
const p=withDefaults(defineProps<{percent:number;label?:string;size?:number}>(),{size:118})
const r=computed(()=>(p.size-11)/2), c=computed(()=>2*Math.PI*r.value)</script>
<template><div style="position:relative;display:inline-grid;place-items:center" role="img"
:aria-label="`${percent}% ${label??''}`"><svg :width="size" :height="size" style="transform:rotate(-90deg)">
<circle :cx="size/2" :cy="size/2" :r="r" fill="none" stroke="var(--mf-chart-track)" stroke-width="11"/>
<circle :cx="size/2" :cy="size/2" :r="r" fill="none" stroke="var(--mf-savings)" stroke-width="11"
stroke-linecap="round" :stroke-dasharray="c" :stroke-dashoffset="c*(1-Math.min(percent,100)/100)"/></svg>
<span style="position:absolute;text-align:center"><strong class="mf-title mf-num">{{percent}}%</strong>
<span v-if="label" class="mf-caption" style="display:block">{{label}}</span></span></div></template>
