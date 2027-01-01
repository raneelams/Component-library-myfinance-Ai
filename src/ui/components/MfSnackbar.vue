<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import MfIcon from './MfIcon.vue'
import type { MfIconName } from '../icons/icons'
/* Toast/snackbar anatomy (section 18): dark #131A2E both themes, radius 16,
   floats 18px above safe area, semantic icon tile 34x34, message 14/600,
   optional single action in indigo-300, aria-live polite, never blocks input. */
const props=withDefaults(defineProps<{modelValue?:boolean;message?:string;
 tone?:'success'|'error'|'warning'|'info'|'delete';icon?:MfIconName;actionLabel?:string;timeout?:number}>(),
 {tone:'success',timeout:4000})
const emit=defineEmits<{action:[];'update:modelValue':[boolean]}>()
let timer:ReturnType<typeof setTimeout>|undefined
const close=()=>emit('update:modelValue',false)
watch(()=>props.modelValue,on=>{clearTimeout(timer)
 if(on&&props.timeout>0)timer=setTimeout(close,props.timeout)},{immediate:true})
onBeforeUnmount(()=>clearTimeout(timer))
const icon=()=>props.icon??(props.tone==='success'?'check':props.tone==='delete'?'trash':props.tone==='info'?'info':'alert')
</script>
<template><Transition name="mf-snackbar-up">
 <div v-if="modelValue" class="mf-snackbar mf-snackbar--fixed" :class="`is-${tone}`"
  role="status" aria-live="polite">
  <span class="mf-snackbar__tile"><MfIcon :name="icon()" :size="18"/></span>
  <span class="mf-snackbar__msg"><slot>{{message}}</slot></span>
  <button v-if="actionLabel" type="button" class="mf-snackbar__action"
   @click="emit('action');close()">{{actionLabel}}</button>
  <slot name="actions"/>
 </div></Transition></template>
