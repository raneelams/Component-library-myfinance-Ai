<script setup lang="ts">defineProps<{tabs:string[];modelValue:string}>()
defineEmits<{'update:modelValue':[string]}>()</script>
<template><div class="mf-tabs" role="tablist"><button v-for="t in tabs" :key="t" role="tab"
:aria-selected="modelValue===t" @click="$emit('update:modelValue',t)">{{t}}</button></div></template>
