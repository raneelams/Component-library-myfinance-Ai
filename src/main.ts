import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
// ORDER MATTERS: Vuetify first, design-system CSS after it.
// Design-system font, bundled (no Google Fonts request): Manrope 400-800 + IBM Plex Mono 500/600.
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/manrope/800.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/ibm-plex-mono/600.css'
import 'vuetify/styles'
import './ui/styles/index.css'
import './app.css'
import App from './App.vue'
import { mfLight, mfDark, mfDefaults } from './ui/plugins/vuetify-theme'
const vuetify = createVuetify({ components, directives, theme: { defaultTheme: 'mfLight', themes: { mfLight, mfDark } }, defaults: mfDefaults })
createApp(App).use(vuetify).mount('#app')
