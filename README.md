# MyFinance AI — UI Reference App

The MyFinance AI design system as a **runnable app**: Vue 3 + Vuetify 3 + Vite + TypeScript.
Foundations 01–19, 43 components, 70 icons, charts, light/dark tokens, and 7 phone screens
(Dashboard, Transactions, Add transaction, Budgets, Goals, AI Insights, Settings) composed
from the same components. Sample numbers are illustrative.

## Run it
Requires Node 18+ (built/verified on Node 24 / npm 10).

```bash
npm install     # exact versions pinned in package.json + package-lock.json
npm run dev     # open the printed URL — Gallery tab + Phone Screens tab
npm run build   # typecheck + production build into dist/
npm run preview # preview the production build
```

## Verify it matches the design system
- **Component Gallery** tab: sections 01–19 + Iconography in design-system order, every
  specimen live. Section 06 buttons: height 52, radius 16, padding-x 22, label 15/700,
  pressed scale 98%, icon buttons 44×44, FAB 60×60 radius 20.
- **Phone Screens** tab: 390×844 previews with bottom nav + centre + button.
- Moon toggle (top right): switches CSS tokens **and** the Vuetify theme together.

## Use it in your real app (component library reference)
Copy `src/ui/` into your app (e.g. as `src/ui/`), then in `main.ts` — **order matters**:

```ts
import 'vuetify/styles'              // 1. Vuetify first
import './ui/styles/index.css'       // 2. design system after it
import { createVuetify } from 'vuetify'
import { mfLight, mfDark, mfDefaults } from './ui/plugins/vuetify-theme'
const vuetify = createVuetify({ theme: { defaultTheme: 'mfLight', themes: { mfLight, mfDark } }, defaults: mfDefaults })
```

Manrope (400/500/600/700/800) + IBM Plex Mono (500/600) are bundled via `@fontsource/*` imports in `src/main.ts` — keep them; no Google Fonts link needed. Prefer `Mf*` components
from `src/ui` (barrel export). Never hard-code hex/radius/shadow in screens — use `--mf-*` tokens.

## Why Antigravity's version looked different
Tokens alone don't restyle Vuetify: it paints its own height (36px), radius, uppercase text
and grey hover overlay. Plain `.mf-btn` rules tie in specificity with Vuetify's `.v-btn`, so
import order decided the winner. This app fixes it in
`src/ui/styles/vuetify-overrides.css` with high-specificity `.v-btn.mf-btn` rules that always
win, plus correct import order and `ripple=false / elevation=0` on `MfButton`. **Do not drop
that file or reorder the imports.**

## Structure
```
src/ui/            the library — copy this into your app
  styles/          tokens.css · components.css · vuetify-overrides.css (the fix)
  components/      43 Mf* components   icons/  70-icon set (MfIcon + SVGs)
  plugins/         Vuetify theme + defaults   composables/ useMfTheme (dark)
  tokens/ utils/   colour tokens, INR formatting
src/pages/         Gallery.vue (01–19) · Screens.vue (7 phone screens)
COVERAGE.md        section 01–19 → file map    FOUNDATIONS.md  exact specs
ANTIGRAVITY_PROMPT.md  paste-ready prompt for Antigravity
```

## Troubleshooting
- Buttons small/square/uppercase → library CSS imported **before** `vuetify/styles`, or
  `vuetify-overrides.css` missing. Fix the order above.
- Font looks default → `@fontsource/manrope` imports missing from `src/main.ts`, or Vuetify Roboto defaults not overridden (see top of `vuetify-overrides.css`).
- Dark mode half-applied → toggle via `useMfTheme(useTheme())`, not tokens alone.
"# Component-library-myfinance-Ai" 
