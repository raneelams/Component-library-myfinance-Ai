<script setup lang="ts">
import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{modelValue?:string;items?:{value:string;label:string;icon:string}[]}>(),
 {items:()=>[{value:'home',label:'Home',icon:'home'},{value:'tx',label:'Transactions',icon:'list'},
             {value:'ai',label:'AI',icon:'sparkles'},{value:'more',label:'More',icon:'settings'}]})
defineEmits<{'update:modelValue':[string];add:[]}>()
</script>
<template><nav class="mf-bottom-nav">
 <button v-for="i in items.slice(0,2)" :key="i.value" :class="{'is-active':modelValue===i.value}"
  @click="$emit('update:modelValue',i.value)"><MfIcon :name="(i.icon as any)" :size="23"/>{{i.label}}</button>
 <span style="display:grid;place-items:center"><button class="mf-fab mf-fab--centre" aria-label="Add transaction"
  @click="$emit('add')"><MfIcon name="plus" :size="28"/></button></span>
 <button v-for="i in items.slice(2)" :key="i.value" :class="{'is-active':modelValue===i.value}"
  @click="$emit('update:modelValue',i.value)"><MfIcon :name="(i.icon as any)" :size="23"/>{{i.label}}</button>
</nav></template>
