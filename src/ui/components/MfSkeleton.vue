<script setup lang="ts">
withDefaults(defineProps<{ rows?: number; variant?: 'rows' | 'showcase' }>(), { rows: 3, variant: 'rows' })
</script>
<template>
  <div v-if="variant === 'showcase'" class="mf-skeleton-showcase" aria-busy="true" aria-label="Loading">
    <div class="mf-skeleton-row">
      <div class="mf-skeleton mf-skeleton--avatar" />
      <div class="mf-skeleton-lines">
        <div class="mf-skeleton mf-skeleton--line" style="width:72%" />
        <div class="mf-skeleton mf-skeleton--line is-short" style="width:46%" />
      </div>
    </div>
    <div class="mf-skeleton mf-skeleton--hero" />
    <div v-for="i in 2" :key="i" class="mf-skeleton-row">
      <div class="mf-skeleton mf-skeleton--tile" />
      <div class="mf-skeleton-lines">
        <div class="mf-skeleton mf-skeleton--line" style="width:78%" />
        <div class="mf-skeleton mf-skeleton--line is-short" style="width:52%" />
      </div>
      <div class="mf-skeleton mf-skeleton--amount" />
    </div>
  </div>
  <div v-else class="mf-stack-sm" aria-busy="true" aria-label="Loading">
    <div class="mf-skeleton" style="height:120px;border-radius:20px" />
    <div v-for="i in rows" :key="i" class="mf-row">
      <div class="mf-skeleton" style="width:44px;height:44px;border-radius:14px" />
      <div style="flex:1" class="mf-stack-sm">
        <div class="mf-skeleton" style="height:14px;width:60%" />
        <div class="mf-skeleton" style="height:12px;width:40%" />
      </div>
    </div>
  </div>
</template>
