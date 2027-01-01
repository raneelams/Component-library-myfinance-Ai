<script setup lang="ts">
withDefaults(defineProps<{label:string;value:string;sub?:string;hero?:boolean}>(),{})</script>
<template><section :class="hero?'mf-hero':'mf-card'"><div class="mf-overline"
:style="hero?'color:rgba(255,255,255,.75)':''">{{label}}</div>
<div class="mf-display mf-num">{{value}}</div><div v-if="sub" class="mf-body-sm">{{sub}}</div>
<slot/></section></template>
