# Prompt for Antigravity (paste as-is)

This project (`myfinance-ai-ui-reference-app`) IS the MyFinance AI design system, running.
It is the single source of truth for all mobile UI. Rules:

1. Copy `src/ui/` from this reference app into my app unchanged. Do not restyle, rename,
   or "improve" any component, token, radius, shadow, or colour.
2. In `main.ts`, import in this exact order: `vuetify/styles` first, then
   `./ui/styles/index.css`. Wire the Vuetify theme/defaults from
   `./ui/plugins/vuetify-theme` exactly as this app's `src/main.ts` does.
3. Keep the bundled Manrope (400/500/600/700/800) + IBM Plex Mono (500/600) `@fontsource/*` imports in `src/main.ts` as this app does; do not swap in a Google Fonts link or another family.
4. Build every screen only from `Mf*` components (`src/ui`) and `--mf-*` tokens.
   Never hard-code hex colours, border-radius, shadows, or font sizes in screens.
   Never use raw `v-btn`/`v-chip`/`v-text-field` where an `Mf*` component exists.
5. Buttons must measure: height 52px, radius 16px, padding 0 22px, label 15px/700 Manrope,
   no uppercase; small 40px; icon buttons 44×44; FAB 60×60 radius 20; pressed scale .98;
   hover = darker + lift (desktop only). If a button measures anything else, the CSS
   import order or `vuetify-overrides.css` is broken — fix that, don't patch the screen.
6. Dark mode only via `useMfTheme(useTheme())` (switches tokens + Vuetify theme together).
7. Before saying done: run the reference app and my app side by side, screenshot the
   Component Gallery (section 06 Buttons) and Dashboard in both, and confirm they match.
