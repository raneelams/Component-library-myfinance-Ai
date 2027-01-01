<script setup lang="ts">
withDefaults(defineProps<{title?:string}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><div style="display:flex;justify-content:space-between;align-items:center;margin:20px 0 12px"><h3 style="margin:0;font:800 17px var(--mf-font)">{{title}}</h3><slot/></div></template>
