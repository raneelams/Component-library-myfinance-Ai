<script setup lang="ts">defineProps<{count?:number}>()</script>
<template><span class="mf-badge"><slot>{{count}}</slot></span></template>
