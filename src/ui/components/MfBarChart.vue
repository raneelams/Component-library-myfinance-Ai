<script setup lang="ts">import {computed,ref} from 'vue'
// Selected bar solid indigo, rest indigo-100; tap shows day + amount (section 13).
const p=defineProps<{data:{label:string;value:number}[]}>()
const max=computed(()=>Math.max(...p.data.map(d=>d.value),1))
const sel=ref(p.data.reduce((a,d,i)=>d.value>p.data[a].value?i:a,0))</script>
<template><div><div class="mf-tooltip mf-num" style="display:inline-block;margin-bottom:12px">
{{data[sel].label}} · ₹{{data[sel].value.toLocaleString('en-IN')}}</div>
<div style="display:flex;align-items:flex-end;gap:10px;height:140px" role="img"
:aria-label="data.map(d=>`${d.label} ${d.value}`).join(', ')">
<button v-for="(d,i) in data" :key="d.label" :aria-pressed="sel===i" @click="sel=i"
style="flex:1;border:0;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;height:100%;justify-content:flex-end">
<span :style="{width:'100%',maxWidth:'34px',borderRadius:'10px 10px 4px 4px',
height:(d.value/max*100)+'%',background:sel===i?'var(--mf-primary-600)':'var(--mf-primary-100)'}"/>
<span class="mf-caption">{{d.label}}</span></button></div></div></template>
