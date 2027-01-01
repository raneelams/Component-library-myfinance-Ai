<script setup lang="ts">import MfIconButton from './MfIconButton.vue'
withDefaults(defineProps<{title:string;back?:boolean;actionIcon?:string;actionLabel?:string}>(),{})
defineEmits<{back:[];action:[]}>()</script>
<template><header class="mf-appbar"><MfIconButton v-if="back" icon="chev-l" label="Back" @click="$emit('back')"/>
<h1 class="mf-title" style="flex:1">{{title}}</h1><slot/>
<MfIconButton v-if="actionIcon" :icon="actionIcon" :label="actionLabel??'Action'" @click="$emit('action')"/></header></template>
