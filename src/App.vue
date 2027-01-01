<script setup lang="ts">
import { ref } from 'vue'
import { useTheme } from 'vuetify'
import Gallery from './pages/Gallery.vue'
import Screens from './pages/Screens.vue'
import { MfIconButton, MfSegmentedControl, useMfTheme } from './ui'
const page = ref(location.hash === '#screens' ? 'Screens' : 'Gallery')
const { toggle, choice } = useMfTheme(useTheme())
const setPage = (v: string) => { page.value = v; location.hash = v === 'Screens' ? 'screens' : 'gallery' }
</script>
<template><v-app><div>
 <header class="ref-top">
  <h1>MyFinance AI <span style="color:var(--mf-primary-600)">UI Reference</span></h1>
  <span class="mf-cat-chip">Foundations 01–19 · 43 components · 70 icons</span>
  <div style="margin-left:auto;display:flex;gap:12px;align-items:center">
   <div style="width:230px"><MfSegmentedControl :model-value="page" @update:model-value="setPage"
    :options="[{value:'Gallery',label:'Component Gallery'},{value:'Screens',label:'Phone Screens'}]"/></div>
   <MfIconButton :icon="choice==='dark'?'sun':'moon'" label="Toggle dark mode" @click="toggle"/>
  </div>
 </header>
 <main class="ref-wrap">
  <p class="mf-body" style="color:var(--mf-text-2);margin:0 0 22px">
   This app <b>is</b> the design system, running. Every specimen below is the real component with its real
   states — press, hover, toggle dark. Copy <code>src/ui/</code> into your app; do not restyle.</p>
  <Gallery v-if="page==='Gallery'"/><Screens v-else/>
 </main>
</div></v-app></template>
