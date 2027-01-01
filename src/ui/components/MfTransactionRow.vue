<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{title:string;meta?:string;amount:string;
kind?:'income'|'expense'|'savings'|'transfer';icon?:string}>(),{kind:'expense',icon:'receipt'})</script>
<template><button class="mf-list-item"><span class="mf-icon-tile"
:style="`background:var(--mf-${kind}-bg);color:var(--mf-${kind})`"><MfIcon :name="(icon as any)"/></span>
<span style="flex:1;min-width:0"><strong class="mf-body-sm" style="display:block">{{title}}</strong>
<span v-if="meta" class="mf-caption">{{meta}}</span></span>
<strong class="mf-money" :class="`mf-money--${kind}`">{{amount}}</strong></button></template>
