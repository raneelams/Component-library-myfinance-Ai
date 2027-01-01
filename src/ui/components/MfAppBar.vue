<script setup lang="ts">
import MfAvatar from './MfAvatar.vue'
import MfIconButton from './MfIconButton.vue'
// Top app bars, height 56–64. Root: avatar + greeting/title + actions.
// Detail: back chevron + centred 17/700 title + one action. Large: 22/800 title + subtitle + action.
// `framed` renders the surface/border container used in the design-system specimens.
withDefaults(defineProps<{title:string;variant?:'root'|'detail'|'large';subtitle?:string;
 greeting?:string;avatarName?:string;back?:boolean;actionIcon?:string;actionLabel?:string;
 framed?:boolean}>(),{variant:'detail'})
defineEmits<{back:[];action:[]}>()
</script>
<template>
<header v-if="variant==='root'" class="mf-appbar mf-appbar--root" :class="{'is-framed':framed}">
 <MfAvatar v-if="avatarName" :name="avatarName" :size="48" gradient/>
 <div class="mf-appbar__titles">
  <span v-if="greeting" class="mf-appbar__greeting">{{greeting}}</span>
  <h1 class="mf-appbar__name">{{title}}</h1></div>
 <div class="mf-appbar__actions"><slot/>
  <MfIconButton v-if="actionIcon" circle :icon="actionIcon" :label="actionLabel??'Action'" @click="$emit('action')"/></div>
</header>
<header v-else-if="variant==='large'" class="mf-appbar mf-appbar--large" :class="{'is-framed':framed}">
 <div class="mf-appbar__titles">
  <h1 class="mf-appbar__title-lg">{{title}}</h1>
  <span v-if="subtitle" class="mf-appbar__subtitle">{{subtitle}}</span></div>
 <div class="mf-appbar__actions"><slot/>
  <MfIconButton v-if="actionIcon" circle :icon="actionIcon" :label="actionLabel??'Action'" @click="$emit('action')"/></div>
</header>
<header v-else class="mf-appbar mf-appbar--detail" :class="{'is-framed':framed}">
 <MfIconButton v-if="back" circle icon="chev-l" label="Back" @click="$emit('back')"/>
 <span v-else class="mf-appbar__spacer"/>
 <h1 class="mf-appbar__title-centred">{{title}}</h1>
 <slot/>
 <MfIconButton v-if="actionIcon" circle :icon="actionIcon" :label="actionLabel??'Action'" @click="$emit('action')"/>
 <span v-else class="mf-appbar__spacer"/>
</header></template>
