<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{title?:string;body?:string;retry?:string;icon?:string}>(),
{title:'Something went wrong',body:'Your data is safe — this is on us.',retry:'Try again',icon:'alert'})
defineEmits<{retry:[]}>()</script>
<template><section class="mf-state"><span class="mf-state__art"
style="background:var(--mf-error-bg);color:var(--mf-error)"><MfIcon :name="(icon as any)" :size="32"/></span>
<h2 class="mf-heading">{{title}}</h2><p class="mf-body mf-text-2">{{body}}</p>
<button class="mf-btn mf-btn--primary" @click="$emit('retry')">{{retry}}</button><slot/></section></template>
