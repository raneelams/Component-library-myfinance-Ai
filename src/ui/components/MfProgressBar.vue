<script setup lang="ts">
import {computed} from 'vue'
const p=withDefaults(defineProps<{value?:number;max?:number;tone?:'good'|'warn'|'over'|''}>(),{})
defineEmits(['click','add','update:modelValue'])
const pct=computed(()=>Math.min(100,Math.max(0,((p.value??0)/(p.max||100))*100)))
</script>
<template><div :class="['mf-progress',tone&&`is-${tone}`]" role="progressbar" :aria-valuenow="pct"><span :style="{width:pct+'%' }"/></div></template>
