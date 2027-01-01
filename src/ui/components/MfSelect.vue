<script setup lang="ts">
defineProps<{label:string;modelValue:string;options:{value:string;label:string}[];error?:string}>()
defineEmits<{'update:modelValue':[string]}>()</script>
<template><label class="mf-field"><span class="mf-field__label">{{label}}</span>
<select class="mf-input" :class="{'is-error':error}" :value="modelValue"
@change="$emit('update:modelValue',($event.target as HTMLSelectElement).value)">
<option v-for="o in options" :key="o.value" :value="o.value">{{o.label}}</option></select>
<span v-if="error" class="mf-field__error">{{error}}</span></label></template>
