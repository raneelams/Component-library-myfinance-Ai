<script setup lang="ts">
import MfProgressBar from './MfProgressBar.vue'
// Budget progress with pace marker: pace = % of month elapsed. Colour encodes
// health (indigo normal, amber >=85%, red over budget) via MfProgressBar;
// always paired with rupee amounts, never colour alone.
withDefaults(defineProps<{label:string;spent:string;budget:string;percent:number;pace?:number}>(),{})
</script>
<template>
 <MfProgressBar :label="label" :value-label="`${spent} / ${budget}`"
  :percent="percent" :pace="pace"/>
</template>
