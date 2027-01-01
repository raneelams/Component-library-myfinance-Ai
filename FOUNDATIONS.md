# Foundations spec (01–19 + icons) — exact design-system values
## 01 Colour
Primary indigo 50 #EEF0FE · 100 #E0E3FD · 200 #C7CBFB · 300 #A5A9F6 · 400 #818CF8 ·
500 #6366F1 · **600 #4F46E5 action** · 700 #4338CA hover/pressed · 800 #3730A3 · 900 #2A2470.
Neutrals: bg #F5F6FA, surface #FFFFFF, surface-2 #F8F9FC, surface-3 #EFF1F7,
text #0F172A, text-2 #475569, text-3 #94A3B8, border #E5E8F0, border-strong #CBD5E1.
Accent: violet #7C3AED / tint #F1EAFE (AI only), teal #0D9488 / #E0F5F2 (savings),
pink #EC4899 / #FDF0F6 + amber #F59E0B (chart only). Never for primary actions.
Semantic money (solid + tint bg): income #16A34A/#E8F7EE, expense #DC2626/#FDECEC,
savings #0D9488/#E0F5F2, warning #D97706/#FEF3E2, info #2563EB/#E8EFFE.
Meaning is never colour-alone — always +/− sign or icon + label.
Chart sequence: indigo, teal, amber, pink, violet, blue, slate; red/green only
when data is literally income vs expense. Hero gradient 145deg #4F46E5→#3730A3→#2A2470.
## 02–03 Type
Manrope; display 36/42·800·−3%, title-lg 28/34·800, title 22/28·800, heading 17/24·700,
body 15/22·500, body-sm 13.5/20·600, caption 12/16·600, mono IBM Plex Mono 12/18.
Weights: 400 copy, 500 secondary, 600 labels, 700 buttons/headings, 800 amounts/display.
Amounts: tabular-nums, Indian grouping ₹1,26,425, never below weight 500.
## 04–05 Spacing, radius, elevation
8pt grid 4/8/12/16/20/24/32/40/48/64; gutter 20, card padding 18, section gap 24.
Radius 8/12/16/20/24/999 (controls 8–12, cards 20, hero/sheets 24–28, pills full).
Elevation 3 only: sm cards (border+shadow), md menus/FAB, lg sheets/dialogs over 52% scrim.
## 06–11 Components
Buttons h52 r16 pad-x22 label 15/700, one primary/screen, pressed scale .98, small 40,
icon 44×44, FAB 60×60 r20. Inputs h54 r16 border 1.5, focus = primary border + 4px
primary-50 halo, labels always visible, amount field 66px display type, 16px input
font (no iOS zoom). Dropdown menu r16 item 46 shadow-lg. Sheets r28 top, grab handle,
scrim 52%, safe-area padding. Dialogs ≤360 r24 centred, destructive confirm red.
Cards radius 20 · padding 18 · list row ≥64px, icon tiles 44×44 r14 semantic tint.
## 12 Progress bars
Track 10px (thin variant 6px, list rows) · radius full · animated width 700ms
ease-out on scroll into view (reduced-motion: final width immediately). Colour
encodes health: indigo normal, teal savings, amber ≥85%, red over budget
(≥100%, fill capped at 100%); always paired with the ₹ amounts. Pace marker =
% of month elapsed. Ring 118px/11 stroke.
## 13 Charts
Bar: selected solid indigo, rest indigo-100, tooltip chip day + amount, total
eyebrow right; tap a bar for its value; bars grow on scroll into view.
Line/area: 2.5px indigo smooth line, 12% area fill gradient, end dot with value
label, dashed border-token gridlines, caption axis labels, series chip + delta;
line draws in on view. Donut: 15px stroke, 4px gaps, centre total, legend right
with % · ₹ right-aligned tabular; hover/tap segment or legend highlights it.
Chart cards radius 20 · padding 18. All chart animation ease-out, reduced-motion safe.
## 14 Navigation
Mobile only — no sidebars, ever. Five destinations maximum; centre slot is the Add
action, raised as a FAB (60×60, radius 20). Bottom nav height 68 + safe area, tap
targets ≥52, labels always show, active tab indigo with filled-weight (800) label,
inactive slate. In-screen tab bar: underline 3px indigo active, slides between tabs.
Top app bars height 56–64: root = gradient avatar + greeting/title + circle actions
(bell badge dot for actionable counts only); detail = back chevron + centred title
17/700 + one action; large = title 22/800 + subtitle + Ask AI pill. Back returns to
the previous screen; bottom-nav taps reset that tab's stack; Android gesture bar and
iOS home indicator get safe-area padding.
Badges only actionable counts. Content bottom padding = nav + safe area + 16.
## 15–18 States & feedback
No dead ends: empty explains + next action; error plain language + one-tap retry;
success toast 4s; destructive → snackbar with Undo. Skeleton shimmer 1.4s, >300ms
loads only, reduced-motion respected. Toast: dark #131A2E both themes, r16, floats
18px above safe area, icon tile 34, message 14/600, max one action (indigo-300).
## 19 Dark tokens (light → dark)
bg #F5F6FA→#0A0E1C · surface #FFFFFF→#131A2E · surface-2 #F8F9FC→#171F36 ·
surface-3 #EFF1F7→#1E2742 · text #0F172A→#F1F5F9 · text-2 #475569→#A8B3C7 ·
text-3 #94A3B8→#64748B · border #E5E8F0→#232C47 · primary-600 #4F46E5→#6366F1 ·
primary-50 #EEF0FE→#1B1F3D · income #16A34A→#4ADE80 · expense #DC2626→#F87171 ·
savings #0D9488→#2DD4BF · warning #D97706→#FBBF24 · info #2563EB→#60A5FA.
Contrast: body ≥7:1, secondary/semantic ≥4.5:1 both themes.
## Icons
One outline set, 24px grid, 1.8 stroke, round caps/joins; 18 inline / 24 default /
28 FAB-hero; inherit currentColor; category tiles tint semantically; never mix
filled + outline in one row. AI content always carries the sparkles tag.
## Shell, motion, a11y
Canvas 390×844, fluid 320–430, gutter 20. Popup motion, one family everywhere:
tokens --mf-motion-fast 160ms / --mf-motion-base 240ms / --mf-motion-sheet 320ms,
--mf-ease-out cubic-bezier(.16,1,.3,1) enter, --mf-ease-in cubic-bezier(.7,0,.84,0)
exit, --mf-ease-standard cubic-bezier(.2,0,0,1) backdrop. Sheets slide up/down +
backdrop fade, dialogs fade + scale .96, menus/calendars fade + -4px + scale .98,
snackbar slide-up/fade; exit animations always play. Tab crossfade, no decorative
animation, prefers-reduced-motion removes transforms. Targets ≥48
(44 absolute min), visible pressed + focus ring, dynamic type to 130%.
