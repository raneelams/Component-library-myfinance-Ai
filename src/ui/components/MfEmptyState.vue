<script setup lang="ts">
withDefaults(defineProps<{title?:string;message?:string}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><div class="mf-empty"><h3>{{title}}</h3><p>{{message}}</p><slot/></div></template>
