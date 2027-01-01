<script setup lang="ts">
withDefaults(defineProps<{}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><button type="button" class="mf-list-item" @click="$emit('click',$event)"><slot name="leading"/><span style="flex:1;min-width:0"><slot/></span><slot name="trailing"/></button></template>
