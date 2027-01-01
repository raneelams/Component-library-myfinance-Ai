<script setup lang="ts">defineProps<{title:string;subtitle?:string;checked?:boolean}>()
defineEmits<{select:[]}>()</script>
<template><button class="mf-radio-card" role="radio" :aria-checked="!!checked" @click="$emit('select')">
<span style="flex:1"><span class="mf-body-sm" style="display:block">{{title}}</span>
<span v-if="subtitle" class="mf-caption">{{subtitle}}</span></span>
<span v-if="checked" class="mf-cat-chip">Default</span></button></template>
