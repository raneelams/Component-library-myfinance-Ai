<script setup lang="ts">import MfIcon from './MfIcon.vue'
// tint overrides the kind-based icon-tile colours (category tints in design
// section 11: pink food, green income, grey settings). chevron = navigates row.
const p=withDefaults(defineProps<{title:string;meta?:string;amount?:string;
kind?:'income'|'expense'|'savings'|'transfer';icon?:string;
tint?:'pink'|'green'|'grey'|'indigo'|'teal'|'amber'|'violet'|'blue';chevron?:boolean}>(),
{kind:'expense',icon:'receipt',amount:''})
const tints:Record<string,string>={pink:'background:var(--mf-pink-bg);color:var(--mf-pink)',
green:'background:var(--mf-income-bg);color:var(--mf-income)',
grey:'background:var(--mf-surface-3);color:var(--mf-text-2)',
indigo:'background:var(--mf-primary-50);color:var(--mf-primary-600)',
teal:'background:var(--mf-savings-bg);color:var(--mf-savings)',
amber:'background:var(--mf-warning-bg);color:var(--mf-warning)',
violet:'background:var(--mf-violet-bg,var(--mf-primary-50));color:var(--mf-violet,var(--mf-primary-600))',
blue:'background:var(--mf-info-bg,var(--mf-primary-50));color:var(--mf-info,var(--mf-primary-600))'}
const tileStyle=()=>p.tint?tints[p.tint]:`background:var(--mf-${p.kind}-bg);color:var(--mf-${p.kind})`</script>
<template><button type="button" class="mf-list-item"><span class="mf-icon-tile"
:style="tileStyle()"><MfIcon :name="(icon as any)"/></span>
<span style="flex:1;min-width:0"><strong class="mf-list-item__title">{{title}}</strong>
<span v-if="meta" class="mf-caption" style="display:block">{{meta}}</span></span>
<strong v-if="amount" class="mf-money" :class="`mf-money--${kind}`">{{amount}}</strong>
<MfIcon v-if="chevron" name="chev-r" :size="20" class="mf-list-item__chev"/></button></template>
