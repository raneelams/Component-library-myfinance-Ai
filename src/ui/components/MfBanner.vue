<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{kind?:'warning'|'error'|'info'|'success';title?:string}>(),{kind:'info'})
defineEmits<{dismiss:[]}>()</script>
<template><div class="mf-banner" :class="`mf-banner--${kind}`" role="status">
<MfIcon :name="kind==='success'?'check':kind==='info'?'info':'alert'" :size="20"/>
<span style="flex:1"><strong v-if="title" style="display:block">{{title}}</strong><slot/></span>
<button class="mf-btn mf-btn--icon" style="width:36px;height:36px;min-height:36px;color:inherit"
aria-label="Dismiss" @click="$emit('dismiss')"><MfIcon name="x" :size="18"/></button></div></template>
