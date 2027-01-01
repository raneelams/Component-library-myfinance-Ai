import { ref, watch } from 'vue'
// Light/dark from one token set (section 19). Syncs Vuetify theme name +
// data-theme attribute; persists choice; 'system' follows the OS.
export type MfThemeChoice = 'light' | 'dark' | 'system'
const choice = ref<MfThemeChoice>((localStorage.getItem('mf-theme') as MfThemeChoice) || 'system')
export function useMfTheme(vuetifyTheme?: { global: { name: { value: string } } }) {
  const apply = () => {
    const dark = choice.value === 'dark' ||
      (choice.value === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    if (vuetifyTheme) vuetifyTheme.global.name.value = dark ? 'mfDark' : 'mfLight'
    localStorage.setItem('mf-theme', choice.value)
  }
  watch(choice, apply, { immediate: true })
  return { choice, toggle: () => { const dark = choice.value === 'dark' || (choice.value === 'system' && matchMedia('(prefers-color-scheme: dark)').matches); choice.value = dark ? 'light' : 'dark' }, apply }
}
