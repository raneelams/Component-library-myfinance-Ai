<script setup lang="ts">withDefaults(defineProps<{name?:string;size?:number}>(),{name:'R',size:44})</script>
<template><span class="mf-avatar" :style="{width:size+'px',height:size+'px'}">{{name.slice(0,1).toUpperCase()}}</span></template>
