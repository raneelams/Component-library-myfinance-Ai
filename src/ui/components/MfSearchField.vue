<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{modelValue:string;placeholder?:string}>(),{placeholder:'Search transactions'})
defineEmits<{'update:modelValue':[string]}>()</script>
<template><label class="mf-row" style="position:relative"><MfIcon name="search" :size="20"
style="position:absolute;left:14px;color:var(--mf-text-3)"/>
<input class="mf-input" type="search" :value="modelValue" :placeholder="placeholder" style="padding-left:44px"
@input="$emit('update:modelValue',($event.target as HTMLInputElement).value)"></label></template>
