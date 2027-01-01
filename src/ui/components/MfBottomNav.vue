<script setup lang="ts">
import MfIcon from './MfIcon.vue'
// Five destinations maximum; centre slot is the Add action, raised as a FAB.
// Labels always show. `static` renders in-flow (gallery/demo frames) instead of fixed.
withDefaults(defineProps<{modelValue?:string;static?:boolean;
 items?:{value:string;label:string;icon:string;badge?:number}[]}>(),
 {items:()=>[{value:'home',label:'Home',icon:'home'},{value:'tx',label:'Transactions',icon:'list'},
             {value:'ai',label:'AI',icon:'sparkles'},{value:'more',label:'More',icon:'settings'}]})
defineEmits<{'update:modelValue':[string];add:[]}>()
</script>
<template><nav class="mf-bottom-nav" :class="{'is-static':static}" aria-label="Primary">
 <button v-for="i in items.slice(0,2)" :key="i.value" :class="{'is-active':modelValue===i.value}"
  :aria-current="modelValue===i.value?'page':undefined"
  @click="$emit('update:modelValue',i.value)"><span class="mf-bottom-nav__ic"><MfIcon :name="(i.icon as any)" :size="23"/>
  <span v-if="i.badge" class="mf-badge mf-bottom-nav__badge">{{i.badge}}</span></span>{{i.label}}</button>
 <span style="display:grid;place-items:center"><button class="mf-fab mf-fab--centre" aria-label="Add transaction"
  @click="$emit('add')"><MfIcon name="plus" :size="26"/></button></span>
 <button v-for="i in items.slice(2)" :key="i.value" :class="{'is-active':modelValue===i.value}"
  :aria-current="modelValue===i.value?'page':undefined"
  @click="$emit('update:modelValue',i.value)"><span class="mf-bottom-nav__ic"><MfIcon :name="(i.icon as any)" :size="23"/>
  <span v-if="i.badge" class="mf-badge mf-bottom-nav__badge">{{i.badge}}</span></span>{{i.label}}</button>
</nav></template>
