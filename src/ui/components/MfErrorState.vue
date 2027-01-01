<script setup lang="ts">
import MfIcon from './MfIcon.vue'
import MfSpinner from './MfSpinner.vue'
withDefaults(defineProps<{title?:string;body?:string;retry?:string;icon?:string;
 framed?:boolean;loading?:boolean}>(),
 {title:'Something went wrong',body:'Your data is safe \u2014 this is on us.',retry:'Try again',icon:'alert'})
defineEmits<{retry:[]}>()
</script>
<template><section class="mf-state" :class="{'is-framed':framed}">
 <span class="mf-state__art"><MfIcon :name="(icon as any)" :size="32"/></span>
 <h2 class="mf-state__title">{{title}}</h2>
 <p class="mf-state__body">{{body}}</p>
 <button type="button" class="mf-btn mf-btn--primary mf-state__retry" :class="{'is-loading':loading}" :disabled="loading"
  :aria-busy="loading||undefined" @click="!loading&&$emit('retry')">
  <MfSpinner v-if="loading" :size="20" class="mf-state__spin"/>{{loading?'Retrying\u2026':retry}}</button>
 <slot/></section></template>
