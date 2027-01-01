<script setup lang="ts">
withDefaults(defineProps<{label?:string}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><span class="mf-cat-chip"><slot>{{label}}</slot></span></template>
