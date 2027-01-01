<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{icon:string;label:string;badge?:number}>(),{})</script>
<template><button class="mf-btn mf-btn--icon" :aria-label="label" style="position:relative">
<MfIcon :name="(icon as any)"/><span v-if="badge" class="mf-badge"
style="position:absolute;top:2px;right:2px">{{badge}}</span></button></template>
