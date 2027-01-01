<script setup lang="ts">
// Budget progress with pace marker: pace = % of month elapsed. Colour: indigo
// normal, amber >=85%, red over. Always paired with rupee amounts (never colour alone).
const p=withDefaults(defineProps<{label:string;spent:string;budget:string;percent:number;pace?:number}>(),{})
const tone=()=>p.percent>100?'is-over':p.percent>=85?'is-warn':''</script>
<template><div class="mf-stack-sm"><div class="mf-row-between"><span class="mf-body-sm">{{label}}</span>
<span class="mf-caption mf-num">{{spent}} / {{budget}}</span></div>
<div class="mf-progress" :class="tone()" role="progressbar" :aria-valuenow="Math.min(percent,100)"
aria-valuemin="0" aria-valuemax="100"><span :style="{width:Math.min(percent,100)+'%'}"/>
<i v-if="pace!==undefined" class="mf-progress__pace" :style="{left:pace+'%'}"/></div></div></template>
