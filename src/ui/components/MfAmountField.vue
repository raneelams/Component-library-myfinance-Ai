<script setup lang="ts">
withDefaults(defineProps<{modelValue:string|number;label?:string;error?:string}>(),{label:'Amount'})
defineEmits<{'update:modelValue':[string]}>()</script>
<template><label class="mf-field"><span class="mf-field__label">{{label}}</span>
<input class="mf-input mf-input--amount" :class="{'is-error':error}" inputmode="decimal"
:value="modelValue" placeholder="₹0" @input="$emit('update:modelValue',($event.target as HTMLInputElement).value)">
<span v-if="error" class="mf-field__error">{{error}}</span></label></template>
