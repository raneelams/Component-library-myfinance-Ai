<script setup lang="ts">
withDefaults(defineProps<{variant?:'primary'|'secondary'|'outline'|'ghost'|'danger'|'danger-soft'|'success'|'ai';size?:'xs'|'sm'|'md'|'lg';loading?:boolean;disabled?:boolean;block?:boolean}>(),{variant:'primary',size:'md'})
defineEmits<{click:[MouseEvent]}>()
</script>
<template><v-btn variant="flat" :ripple="false" elevation="0"
 :class="['mf-btn',`mf-btn--${variant}`,size!=='md'?`mf-btn--${size}`:'',block?'mf-btn--block':'',loading?'is-loading':'']"
 :disabled="disabled||loading" :aria-disabled="disabled||loading||undefined" :block="block" @click="!(disabled||loading)&&$emit('click',$event)"><slot/></v-btn></template>
