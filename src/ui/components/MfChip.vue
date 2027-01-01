<script setup lang="ts">
withDefaults(defineProps<{selected?:boolean}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><button type="button" :class="['mf-chip',selected&&'is-selected']" @click="$emit('click',$event)"><slot/></button></template>
