<script setup lang="ts">import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{name:string;last4?:string;balance:string;delta?:string;icon?:string}>(),{icon:'card'})</script>
<template><section class="mf-card mf-account-card">
 <div class="mf-row"><span class="mf-icon-tile"><MfIcon :name="(icon as any)"/></span>
  <strong class="mf-account-card__name">{{name}}</strong>
  <span v-if="last4" class="mf-account-card__last4 mf-num">···· {{last4}}</span></div>
 <strong class="mf-account-card__balance mf-num">{{balance}}</strong>
 <span v-if="delta" class="mf-account-card__delta">{{delta}}</span>
</section></template>
