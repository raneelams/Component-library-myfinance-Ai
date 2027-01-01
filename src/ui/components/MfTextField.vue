<script setup lang="ts">
withDefaults(defineProps<{modelValue?:string|number;label?:string;error?:string;type?:string;inputmode?:'search'|'text'|'none'|'decimal'|'tel'|'url'|'email'|'numeric';placeholder?:string}>(),{type:'text'})
defineEmits<{'update:modelValue':[string]}>()
</script>
<template><label class="mf-field"><span v-if="label" class="mf-field__label">{{label}}</span>
<input class="mf-input" :class="{'is-error':error}" :type="type" :inputmode="inputmode" :placeholder="placeholder"
:value="modelValue" @input="$emit('update:modelValue',($event.target as HTMLInputElement).value)">
<span v-if="error" class="mf-field__error">{{error}}</span></label></template>
