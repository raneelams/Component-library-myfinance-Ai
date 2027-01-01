<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
// In-screen tab bar: underline 3px, indigo active, underline slides between tabs.
const props = defineProps<{tabs:string[];modelValue:string}>()
defineEmits<{'update:modelValue':[string]}>()
const root = ref<HTMLElement|null>(null)
const ink = ref({ left: 0, width: 0, ready: false })
const measure = () => {
  const el = root.value?.querySelector<HTMLElement>('button[aria-selected="true"]')
  if (el) ink.value = { left: el.offsetLeft, width: el.offsetWidth, ready: true }
}
onMounted(() => nextTick(measure))
watch(() => props.modelValue, () => nextTick(measure))
</script>
<template><div ref="root" class="mf-tabs" role="tablist">
 <button v-for="t in tabs" :key="t" role="tab" :aria-selected="modelValue===t"
  @click="$emit('update:modelValue',t)">{{t}}</button>
 <span class="mf-tabs__ink" :class="{'is-ready':ink.ready}"
  :style="{transform:`translateX(${ink.left}px)`,width:ink.width+'px'}"/></div></template>
