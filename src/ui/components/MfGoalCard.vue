<script setup lang="ts">import MfProgressBar from './MfProgressBar.vue'
defineProps<{title:string;saved:string;target:string;percent:number}>()</script>
<template><section class="mf-card mf-stack-sm"><div class="mf-row-between">
<strong class="mf-body-sm">{{title}}</strong><span class="mf-num" style="color:var(--mf-savings)">{{percent}}%</span></div>
<MfProgressBar :value="percent" kind="savings"/>
<span class="mf-caption mf-num">{{saved}} of {{target}}</span></section></template>
