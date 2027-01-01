<script setup lang="ts">
withDefaults(defineProps<{modelValue?:boolean}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><v-bottom-sheet transition="mf-v-sheet" :model-value="modelValue" @update:model-value="$emit('update:modelValue',$event)"><div class="mf-sheet"><div class="mf-sheet__handle"/><slot/></div></v-bottom-sheet></template>
