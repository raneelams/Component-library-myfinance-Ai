<script setup lang="ts">
withDefaults(defineProps<{modelValue:number;min?:number;max?:number;step?:number}>(),{min:0,step:1})
const emit=defineEmits<{'update:modelValue':[number]}>()
const set=(v:number)=>emit('update:modelValue',Math.max(0,v))</script>
<template><div class="mf-row"><button class="mf-btn mf-btn--icon" aria-label="Decrease"
@click="set(modelValue-(step??1))">−</button><strong class="mf-num">{{modelValue}}</strong>
<button class="mf-btn mf-btn--icon" aria-label="Increase" @click="set(modelValue+(step??1))">+</button></div></template>
