<script setup lang="ts">import {computed} from 'vue'
import {mfChartPalette} from '../tokens/colors'
// 15px stroke, 4px gaps, centre total, legend right (section 13). No dependency.
const p=defineProps<{data:{label:string;value:number}[];centreLabel?:string;centreValue?:string}>()
const total=computed(()=>p.data.reduce((a,d)=>a+d.value,0)||1)
const segs=computed(()=>{let acc=0;const C=2*Math.PI*62
  return p.data.map((d,i)=>{const frac=d.value/total.value
    const s={...d,color:mfChartPalette[i%mfChartPalette.length],pct:Math.round(frac*100),
      dash:`${Math.max(frac*C-4,0)} ${C}`,offset:-acc*C};acc+=frac;return s})})</script>
<template><div class="mf-row" role="img" :aria-label="data.map(d=>`${d.label} ${d.value}`).join(', ')">
<div style="position:relative;flex:none"><svg width="150" height="150" style="transform:rotate(-90deg)">
<circle cx="75" cy="75" r="62" fill="none" stroke="var(--mf-chart-track)" stroke-width="15"/>
<circle v-for="s in segs" :key="s.label" cx="75" cy="75" r="62" fill="none" :stroke="s.color"
stroke-width="15" :stroke-dasharray="s.dash" :stroke-dashoffset="s.offset"/></svg>
<span style="position:absolute;inset:0;display:grid;place-content:center;text-align:center">
<strong class="mf-heading mf-num">{{centreValue}}</strong>
<span class="mf-overline">{{centreLabel}}</span></span></div>
<ul class="mf-legend" style="flex:1;list-style:none;margin:0;padding:0">
<li v-for="s in segs" :key="s.label" class="mf-row-between">
<span><i :style="{background:s.color}"/>{{s.label}}</span>
<strong class="mf-num">{{s.pct}}%</strong></li></ul></div></template>
