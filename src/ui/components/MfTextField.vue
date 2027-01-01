<script setup lang="ts">
withDefaults(defineProps<{modelValue?:string|number;label?:string;error?:string;type?:string;inputmode?:string}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><v-text-field :model-value="modelValue" :label="label" :error-messages="error" :type="type" :inputmode="inputmode" @update:model-value="$emit('update:modelValue',$event)"/></template>
