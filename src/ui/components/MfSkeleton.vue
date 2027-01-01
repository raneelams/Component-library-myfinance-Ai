<script setup lang="ts">
withDefaults(defineProps<{rows?:number}>(),{rows:3})</script>
<template><div class="mf-stack-sm" aria-busy="true" aria-label="Loading">
<div class="mf-skeleton" style="height:120px;border-radius:20px"/>
<div v-for="i in rows" :key="i" class="mf-row"><div class="mf-skeleton" style="width:44px;height:44px;border-radius:14px"/>
<div style="flex:1" class="mf-stack-sm"><div class="mf-skeleton" style="height:14px;width:60%"/>
<div class="mf-skeleton" style="height:12px;width:40%"/></div></div></div></template>
