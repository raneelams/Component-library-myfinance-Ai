<script setup lang="ts">
import {computed} from 'vue'
const p=withDefaults(defineProps<{amount?:number;tone?:'income'|'expense'|'savings'|''}>(),{})
defineEmits(['click','add','update:modelValue'])
const formatted=computed(()=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(p.amount??0))
</script>
<template><span :class="['mf-money',tone&&`mf-money--${tone}`]">{{formatted}}</span></template>
