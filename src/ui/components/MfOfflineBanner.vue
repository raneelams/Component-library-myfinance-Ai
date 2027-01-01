<script setup lang="ts">import MfBanner from './MfBanner.vue'
withDefaults(defineProps<{queued?:number}>(),{queued:0})</script>
<template><MfBanner kind="warning" title="You're offline">
Showing saved data<template v-if="queued"> · {{queued}} change(s) will sync when you reconnect</template>.
</MfBanner></template>
