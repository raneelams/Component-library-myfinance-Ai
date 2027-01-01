<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{open:boolean;title:string;body?:string;confirm?:string;danger?:boolean;icon?:string}>(),
{confirm:'Confirm',icon:'alert'})
defineEmits<{close:[];confirm:[]}>()</script>
<template><div v-if="open" class="mf-scrim" style="display:grid;place-items:center;padding:20px" @click.self="$emit('close')">
<section class="mf-dialog" role="alertdialog" :aria-label="title">
<span class="mf-icon-tile" style="margin:0 auto 14px;width:56px;height:56px;border-radius:18px"
:style="danger?'background:var(--mf-expense-bg);color:var(--mf-expense)':''"><MfIcon :name="(icon as any)" :size="28"/></span>
<h2 class="mf-heading">{{title}}</h2><p v-if="body" class="mf-body mf-text-2">{{body}}</p>
<div class="mf-stack-sm" style="margin-top:18px"><button class="mf-btn" :class="danger?'mf-btn--danger':'mf-btn--primary'"
style="width:100%" @click="$emit('confirm')">{{confirm}}</button>
<button class="mf-btn mf-btn--outline" style="width:100%" @click="$emit('close')">Cancel</button></div>
</section></div></template>
