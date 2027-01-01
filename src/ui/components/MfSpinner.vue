<script setup lang="ts">
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 20, label: 'Loading' })
</script>
<template>
  <span class="mf-spinner" role="status" :aria-label="label"
    :style="{ width: size + 'px', height: size + 'px' }" />
</template>
