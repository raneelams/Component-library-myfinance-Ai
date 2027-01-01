<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{icon?:string;label?:string;centre?:boolean}>(),{icon:'plus',label:'Add'})</script>
<template><button class="mf-fab" :class="{'mf-fab--centre':centre}" :aria-label="label">
<MfIcon :name="(icon as any)" :size="centre?26:24"/></button></template>
