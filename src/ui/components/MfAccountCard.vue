<script setup lang="ts">import MfIcon from './MfIcon.vue'
defineProps<{name:string;last4?:string;balance:string;delta?:string}>()</script>
<template><section class="mf-card mf-row"><span class="mf-icon-tile"><MfIcon name="bank"/></span>
<span style="flex:1"><strong class="mf-body-sm" style="display:block">{{name}}
<template v-if="last4"> ····{{last4}}</template></strong>
<span v-if="delta" class="mf-caption" style="color:var(--mf-income)">{{delta}}</span></span>
<strong class="mf-num">{{balance}}</strong></section></template>
