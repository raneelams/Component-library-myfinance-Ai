<script setup lang="ts">import {computed} from 'vue'
const p=withDefaults(defineProps<{data:number[];tone?:string}>(),{tone:'var(--mf-primary-600)'})
const line=computed(()=>{const mx=Math.max(...p.data),mn=Math.min(...p.data),rg=(mx-mn)||1
  return p.data.map((v,i)=>`${i/(p.data.length-1)*96},${4+(1-(v-mn)/rg)*28}`).join(' ')})</script>
<template><svg viewBox="0 0 96 36" width="96" height="36" aria-hidden="true">
<polyline :points="line" fill="none" :stroke="tone" stroke-width="2.5"
stroke-linecap="round" stroke-linejoin="round"/></svg></template>
