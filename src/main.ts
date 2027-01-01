import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
// ORDER MATTERS: Vuetify first, design-system CSS after it.
import 'vuetify/styles'
import './ui/styles/index.css'
import './app.css'
import App from './App.vue'
import { mfLight, mfDark, mfDefaults } from './ui/plugins/vuetify-theme'
const vuetify = createVuetify({ theme: { defaultTheme: 'mfLight', themes: { mfLight, mfDark } }, defaults: mfDefaults })
createApp(App).use(vuetify).mount('#app')
