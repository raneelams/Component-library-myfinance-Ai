<script setup lang="ts">defineProps<{modelValue:boolean;label?:string}>()
defineEmits<{'update:modelValue':[boolean]}>()</script>
<template><button class="mf-switch" role="switch" :aria-checked="modelValue" :aria-label="label"
@click="$emit('update:modelValue',!modelValue)"/></template>
