<script setup lang="ts">
defineProps<{options:{value:string;label:string}[];modelValue:string}>()
defineEmits<{'update:modelValue':[string]}>()</script>
<template><div class="mf-segmented" role="group"><button v-for="o in options" :key="o.value"
:aria-pressed="modelValue===o.value" @click="$emit('update:modelValue',o.value)">{{o.label}}</button></div></template>
