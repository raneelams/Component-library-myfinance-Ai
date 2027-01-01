<script setup lang="ts">import {computed} from 'vue'
// 2.5px indigo line, 12% area fill, end dot + value (section 13).
const p=withDefaults(defineProps<{data:number[];endLabel?:string;height?:number}>(),{height:150})
const pts=computed(()=>{const mx=Math.max(...p.data),mn=Math.min(...p.data),rg=(mx-mn)||1
  return p.data.map((v,i)=>[i/(p.data.length-1)*320, 12+(1-(v-mn)/rg)*(p.height-32)] as const)})
const line=computed(()=>pts.value.map(q=>q.join(',')).join(' '))
const area=computed(()=>`0,${p.height} ${line.value} 320,${p.height}`)</script>
<template><div role="img" :aria-label="`Trend ending ${endLabel??data[data.length-1]}`">
<svg viewBox="0 0 320 160" style="width:100%;height:auto" preserveAspectRatio="none">
<polygon :points="area" fill="var(--mf-primary-600)" opacity="0.12"/>
<polyline :points="line" fill="none" stroke="var(--mf-primary-600)" stroke-width="2.5"
stroke-linecap="round" stroke-linejoin="round"/>
<circle :cx="pts[pts.length-1][0]" :cy="pts[pts.length-1][1]" r="5" fill="var(--mf-primary-600)"/></svg>
<div v-if="endLabel" class="mf-row-between"><span class="mf-caption">Balance</span>
<strong class="mf-num">{{endLabel}}</strong></div></div></template>
