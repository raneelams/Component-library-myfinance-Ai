<script setup lang="ts">
import { computed } from 'vue'
import { mfIcons, resolveMfIcon, type MfIconAlias, type MfIconName } from '../icons/icons'
const props = withDefaults(defineProps<{ name: MfIconName | MfIconAlias; size?: number; label?: string }>(),
  { size: 24 })
const inner = computed(() => mfIcons[resolveMfIcon(props.name)] ?? '')
</script>
<template>
  <svg class="mf-icon" :width="size" :height="size" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
    :role="label ? 'img' : undefined" :aria-label="label" :aria-hidden="label ? undefined : true"
    v-html="inner" />
</template>
<style scoped>.mf-icon{flex:none;display:inline-block;vertical-align:middle}</style>
