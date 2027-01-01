<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{icon:string;label:string;badge?:number;badgeDot?:boolean;circle?:boolean}>(),{})</script>
<template><button class="mf-btn mf-btn--icon" :class="{'mf-icon-btn--circle':circle}" :aria-label="label" style="position:relative">
<MfIcon :name="(icon as any)"/><span v-if="badge" class="mf-badge"
style="position:absolute;top:2px;right:2px">{{badge}}</span>
<span v-else-if="badgeDot" class="mf-badge-dot" aria-hidden="true"/></button></template>
