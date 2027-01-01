<script setup lang="ts">
import { ref } from 'vue'
import MfIcon from './MfIcon.vue'
withDefaults(defineProps<{kind?:'warning'|'error'|'info'|'success';title?:string;dismissible?:boolean}>(),
 {kind:'info',dismissible:true})
const emit=defineEmits<{dismiss:[]}>()
const gone=ref(false)
const dismiss=()=>{gone.value=true;emit('dismiss')}
</script>
<template><Transition name="mf-banner-out">
 <div v-if="!gone" class="mf-banner" :class="`mf-banner--${kind}`" role="status">
  <MfIcon class="mf-banner__icon" :name="kind==='success'?'check':kind==='info'?'info':'alert'" :size="22"/>
  <span class="mf-banner__copy"><strong v-if="title" class="mf-banner__title">{{title}}</strong>
   <span class="mf-banner__body"><slot/></span></span>
  <button v-if="dismissible" type="button" class="mf-banner__x" aria-label="Dismiss" @click="dismiss">
   <MfIcon name="x" :size="18"/></button>
 </div></Transition></template>
