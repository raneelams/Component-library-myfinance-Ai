# Coverage — Foundations 01–19 + Iconography → this library
Real numbering/titles from the MyFinance AI Design System space. Nothing omitted:
visual-guidance sections ship as tokens + classes + spec (FOUNDATIONS.md).

| # | Design-system section | Implemented by |
|---|---|---|
| 01 | Primary palette — Indigo (+ Secondary Neutrals, Accent Violet & Teal, Semantic money colours) | `tokens.css` `--mf-primary-*`, neutrals, `--mf-violet/teal/pink/amber`, money aliases (income/expense/savings/investment/transfer/family/card/refund) light+dark; `src/tokens/colors.ts`; `tokens.json`; Vuetify theme colours |
| 02 | Typography scale (Manrope, tabular numerals) | `--mf-display/title-lg/title/heading/body/body-sm/caption/label`; `.mf-display`…`.mf-caption`, `.mf-num`, `.mf-mono` |
| 03 | Font weights 400–800 | type tokens above; money never below 500 (FOUNDATIONS.md) |
| 04 | Spacing — 8-point grid | `--mf-space-1…16` (4/8/12/16/20/24/32/40/48/64), gutter 20, card pad 18, section gap 24; `.mf-stack/.mf-row/.mf-grid-2` |
| 05 | Border radius (+ Elevation, 3 levels) | `--mf-r-sm…full` 8/12/16/20/24/999; `--mf-shadow-sm/md/lg/primary`; scrim 52% |
| 06 | Buttons | `MfButton` (primary/secondary/outline/ghost/danger + success/ai classes), `MfFab` (60 centre), `MfIconButton` 44, `MfBadge`, `MfAvatar`; hover/press/focus/disabled/loading in CSS + Vuetify overrides |
| 07 | Input fields (+ states, date fields) | `MfTextField`, `MfAmountField` (66px), `MfSearchField`, `MfDateField` + `MfCalendar` (54/r16 shell, calendar popover r20), `.mf-field/__label/__hint/__error/__ok`, error/success/warning/disabled/password spec |
| 08 | Dropdowns / Selectors (chips, switches, radio cards, month & range) | `MfSelect`, `.mf-menu`, `MfChip`, `MfCategoryChip`, `MfSegmentedControl`, `MfSwitch`, `MfRadioCard`, `MfStepper`, `MfCategoryGrid` (4-col 76px tiles), `MfMonthSelector` pill, `MfDateRangeField` + preset chips |
| 09 | Bottom sheets | `MfBottomSheet`, `MfAddTransactionSheet` (segmented type, ₹ amount, 4×2 category grid, note, save/cancel), `.mf-sheet/__handle`, `.mf-scrim`; popup motion tokens `--mf-motion-fast/base/sheet` + `--mf-ease-out/in/standard`, sheet slide-up/down, dialog fade+scale .96, menu/calendar fade+-4px, snackbar slide-up (enter+exit, reduced-motion safe) |
| 10 | Dialogs & confirmation modals | `MfDialog` (≤400, radius 28, semantic icon tile 64/r20, tone danger/success/primary, Cancel outline + solid confirm h56, Esc/backdrop close, aria alertdialog/dialog), soft trigger buttons (danger-soft / secondary), never stack dialogs |
| 11 | Cards & list items (radius 20 · padding 18 · list row ≥64px) | `MfCard`, `MfSummaryCard` (hero gradient), `MfAccountCard` (stacked: tile+name+····last4, big balance, green delta), `MfBudgetCard` (label+%, spent/of, amber bar, left note), `MfGoalCard`, `MfListItem`, `MfTransactionRow` (category tints, chevron row), `.mf-list-card` inset dividers, `MfSectionHeader`, `.mf-icon-tile` 44/r14, `.mf-divider` |
| 12 | Progress bars — track 10px · radius full · animated width (+ ring) | `MfProgressBar` (label + ₹ value pairing, thin 6px variant, auto tone: indigo normal / teal savings / amber ≥85% / red ≥100% capped fill, 700ms ease-out on view, reduced-motion safe), `MfBudgetBar` (pace marker), `MfProgressRing` 118/11 |
| 13 | Chart containers — bar / line-area / donut | `MfBarChart`, `MfLineChart`, `MfDonutChart`, `MfSparkline`, `.mf-chart-card/.mf-legend/.mf-tooltip`, `mfChartPalette` (ECharts/Chart.js) |
| 14 | Navigation (mobile only — no sidebars) | `MfBottomNav` (68 + safe area, targets ≥52, centre raised FAB 60/r20 opens Add sheet, labels always, active indigo 800 / inactive slate, `static` demo mode, item badges), `MfTabs` (3px indigo underline, slides), `MfAppBar` root (gradient avatar + greeting + circle actions, bell dot) / detail (back + centred 17/700 + one action) / large (22/800 + subtitle + Ask AI pill), rules list |
| 15 | Empty states (15–18 States & feedback) | `MfEmptyState` tall card (96/r28 icon tile indigo/teal, title/body, primary or soft action, mono caption; compact no-results variant search icon + Clear filters), `.mf-state/__art` anatomy |
| 16 | Loading skeletons | `MfSkeleton` showcase (avatar+lines, hero card, list rows with amount pill) + rows variant, `.mf-skeleton` shimmer 1.4s, `MfSpinner` inline (button & pull-to-refresh only), reduced-motion |
| 17 | Error states — banner · inline · full-screen | `MfBanner` (error/warning/info/success tint+border, semantic title, dismiss animates out), `MfErrorState` framed dashed full-screen + Try again loading, `MfOfflineBanner`, inline field errors |
| 18 | Success notifications — toast 4s · snackbar with Undo · banner | `MfSnackbar` anatomy: dark #131A2E both themes, radius 16, floats 18px above safe area, semantic icon tile 34×34, message 14/600, single indigo-300 action (Undo/Retry), aria-live polite, slide/fade motion; success `MfBanner` |
| 19 | Dark mode tokens | `.v-theme--dark`/`[data-theme=dark]` full token swap, token mapping table (15 tokens, light→dark, tap hex to copy) in Gallery §19 + FOUNDATIONS.md, `useMfTheme` composable, `mfDark` Vuetify theme |
| — | Iconography (after 19) | `MfIcon` + `src/icons/icons.ts` registry + `src/icons/svg/*.svg` — 70 icons (51 core in design-system order + 19 additional), exact paths from the space, 24 grid / 1.8 stroke / 18·24·28, long-name aliases (chevron-down etc.), tap tile to copy name |

Also: `examples/ComponentGallery.vue` (all sections on one page),
`examples/UsageExample.vue`, `src/utils/format.ts` (INR Indian grouping),
`src/index.ts` barrel, `package.json`, `ANTIGRAVITY_PROMPT.md`.
Dark accent/chart tints (violet/pink brightened) follow the section-19 rule
"semantic colours brighten for contrast" — the space defines dark values only
for primary/semantic/neutral tokens, which are copied exactly.
