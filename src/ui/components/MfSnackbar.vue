<script setup lang="ts">
withDefaults(defineProps<{modelValue?:boolean;message?:string}>(),{})
defineEmits(['click','add','update:modelValue'])
</script>
<template><v-snackbar transition="mf-v-snackbar" :model-value="modelValue" @update:model-value="$emit('update:modelValue',$event)">{{message}}<template #actions><slot name="actions"/></template></v-snackbar></template>
