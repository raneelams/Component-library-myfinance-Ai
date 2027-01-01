<script setup lang="ts">import MfIcon from './MfIcon.vue'
defineProps<{categories:{value:string;label:string;icon:string}[];modelValue?:string}>()
defineEmits<{'update:modelValue':[string]}>()</script>
<template><div class="mf-cat-grid"><button v-for="c in categories" :key="c.value" class="mf-cat-tile"
:aria-pressed="modelValue===c.value" @click="$emit('update:modelValue',c.value)">
<MfIcon :name="(c.icon as any)"/>{{c.label}}</button></div></template>
