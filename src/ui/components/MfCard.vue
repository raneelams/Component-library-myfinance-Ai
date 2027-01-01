<script setup lang="ts">
withDefaults(defineProps<{clickable?:boolean}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><v-card :class="['mf-card',clickable&&'mf-card--clickable']" @click="$emit('click',$event)"><slot/></v-card></template>
