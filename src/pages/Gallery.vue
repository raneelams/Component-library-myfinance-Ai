<script setup lang="ts">
import { ref } from 'vue'
import { MfAddTransactionSheet, MfAmountField, MfAvatar, MfBadge, MfBanner, MfBarChart, MfBudgetBar, MfBudgetCard, MfButton,
 MfAppBar, MfBottomNav, MfCategoryGrid, MfChip, MfDialog, MfDonutChart, MfEmptyState, MfErrorState, MfFab,
 MfGoalCard, MfIcon, MfIconButton, MfLineChart, MfOfflineBanner, MfProgressBar, MfProgressRing,
 MfRadioCard, MfSearchField, MfSnackbar, MfSegmentedControl, MfSelect, MfSkeleton, MfSpinner, MfSparkline,
 MfStepper, MfSummaryCard, MfSwitch, MfTabs, MfTextField, MfTransactionRow,
 MfDateField, MfDateRangeField, MfMonthSelector, addDays, monthEnd, monthStart, shiftMonth,
 MfAccountCard, mfIconNames, type MfDateRange } from '../ui'
const seg=ref('Expense'), tab=ref('Reports'), navDemo=ref('home'), sw=ref(true), dlg=ref(false), dlgSuccess=ref(false), sheet=ref(false)
// 18 toast/snackbar anatomy: dark #131A2E, icon tile, one action, auto-dismiss
const toast=ref(false), toastMsg=ref(''), toastTone=ref<'success'|'error'|'warning'|'info'|'delete'>('success')
const toastAction=ref(''), toastTimeout=ref(4000)
let toastOnAction:(()=>void)|undefined
const showToast=(msg:string,tone:typeof toastTone.value='success',action='',timeout=4000,onAction?:()=>void)=>{
  toastMsg.value=msg; toastTone.value=tone; toastAction.value=action; toastTimeout.value=timeout
  toastOnAction=onAction; toast.value=false
  requestAnimationFrame(()=>{toast.value=true})}
const showSnack=(msg:string)=>showToast(msg)
const onTxnSave=(t:{type:string;amount:number;category:string;note:string})=>{
  showToast(`${t.type} saved · ₹${t.amount.toLocaleString('en-IN')} · ${t.category}`,'success','Undo',6000)}
const onDeleteConfirm=()=>{dlg.value=false
  showToast('Transaction deleted · BigBasket −₹1,248','delete','Undo',6000,
    ()=>showToast('Transaction restored · BigBasket −₹1,248'))}
// 17 banners: dismiss animates out; reset remounts them
const bannerKey=ref(0), dismissed=ref(0)
const retrying=ref(false)
const onRetry=()=>{retrying.value=true
  setTimeout(()=>{retrying.value=false; showToast('Insights loaded')},900)}
const amt=ref('1248'), q=ref(''), cat=ref('groceries'), acct=ref('hdfc'), step=ref(2), name=ref('BigBasket')
const chip=ref('Expenses')
const catSel=ref('groceries'), defaultAcct=ref('hdfc')
const swSummary=ref(false), swHide=ref(true)
// 07 input states (design-system screenshot values)
const budget=ref('₹0'), upi=ref('ramesh@okhdfc'), savingsTarget=ref('₹45,000'), pin=ref('12345678')
// 07 date fields / 08 month + range selectors — sample "today" anchor 28 Dec 2026 (design-system sample data)
const TODAY = '2026-12-28'
const txnDate = ref(TODAY), emptyDate = ref(''), dueDate = ref('2027-01-01')
const month = ref('2026-12')
const monthSub = () => month.value === '2026-12' ? 'as of 28 Dec'
  : month.value === '2027-01' ? 'no data yet' : ''
const range = ref<MfDateRange>({ start: '2026-12-01', end: TODAY })
const preset = ref('This month')
const rangeField = ref<InstanceType<typeof MfDateRangeField> | null>(null)
let presetApplying = false
const applyPreset = (name: string) => {
  preset.value = name
  if (name === 'Custom') { rangeField.value?.open(); return }
  presetApplying = true
  if (name === 'This month') range.value = { start: monthStart(TODAY), end: TODAY }
  else if (name === 'Last month') { const m = shiftMonth(TODAY, -1); range.value = { start: m, end: monthEnd(m) } }
  else if (name === 'Last 30 days') range.value = { start: addDays(TODAY, -29), end: TODAY }
  presetApplying = false
}
const onRange = (r: MfDateRange) => { range.value = r; if (!presetApplying) preset.value = 'Custom' }

const cats=[{value:'groceries',label:'Groceries',icon:'bag'},{value:'food',label:'Food',icon:'utensils'},
 {value:'transport',label:'Transport',icon:'car'},{value:'bills',label:'Bills',icon:'zap'},
 {value:'health',label:'Health',icon:'heart'},{value:'subs',label:'Subscriptions',icon:'repeat'},
 {value:'goals',label:'Goals',icon:'target'},{value:'other',label:'Other',icon:'more'}]
const swatches:[string,string][]=[['Primary 600','#4F46E5'],['Primary 700','#4338CA'],['Primary 50','#EEF0FE'],
 ['Income','#16A34A'],['Expense','#DC2626'],['Savings / Teal','#0D9488'],['Warning','#D97706'],
 ['Info','#2563EB'],['Violet (AI)','#7C3AED'],['Pink (chart)','#EC4899'],['Text','#0F172A'],
 ['Text 2','#475569'],['Border','#E5E8F0'],['Background','#F5F6FA'],['Surface','#FFFFFF']]
// 19 token mapping (design-system screenshot): light -> dark, values verified
// against tokens.css --mf-* equivalents; tap a hex to copy it.
const tokenMap:[string,string,string,string][]=[
 ['--bg','#F5F6FA','#0A0E1C','App background'],
 ['--surface','#FFFFFF','#131A2E','Cards, sheets, nav'],
 ['--surface-2','#F8F9FC','#171F36','Nested surfaces, inputs'],
 ['--surface-3','#EFF1F7','#1E2742','Tracks, segmented bg'],
 ['--text','#0F172A','#F1F5F9','Primary text, amounts'],
 ['--text-2','#475569','#A8B3C7','Secondary text'],
 ['--text-3','#94A3B8','#64748B','Captions, placeholders'],
 ['--border','#E5E8F0','#232C47','Card & divider borders'],
 ['--primary-600','#4F46E5','#6366F1','Primary action (brightened)'],
 ['--primary-50','#EEF0FE','#1B1F3D','Tinted surfaces, focus halo'],
 ['--income','#16A34A','#4ADE80','Credits, positive deltas'],
 ['--expense','#DC2626','#F87171','Debits, destructive'],
 ['--savings','#0D9488','#2DD4BF','Goals, auto-save'],
 ['--warning','#D97706','#FBBF24','Budget alerts'],
 ['--info','#2563EB','#60A5FA','Neutral notices']]
const copyHex=async(hex:string)=>{
  try{await navigator.clipboard.writeText(hex); showToast(`Copied ${hex}`,'info')}
  catch{showToast(hex,'info')}}
// Iconography: 51 core icons in design-system screenshot order; extras below
const coreIcons=['home','chart','wallet','plus','user','bell','search','sliders','arrow-ur','arrow-dr','chev-d','chev-r','eye','eye-off','mail','calendar','tag','card','target','sparkles','check','x','alert','info','trash','pencil','download','copy','sun','moon','filter','more','receipt','trend','shield','coffee','bag','car','briefcase','repeat','lock','zap','heart','utensils','plane','settings','arrow-r','fingerprint','faceid','laptop','play'] as const
const extraIcons=mfIconNames.filter(n=>!(coreIcons as readonly string[]).includes(n))
const selectedIcon=ref<string>('home')
const copyIcon=async(name:string)=>{selectedIcon.value=name
  try{await navigator.clipboard.writeText(name); showToast(`Copied '${name}'`,'info')}
  catch{showToast(name,'info')}}
</script>
<template>
<section class="spec"><h2><span class="no">01</span>Colour</h2>
 <p class="desc">Indigo primary, neutrals, violet (AI) &amp; teal (savings) accents, semantic money colours. Never colour alone — sign + label always.</p>
 <div class="swatches"><div class="sw" v-for="[n,h] in swatches" :key="n"><i :style="{background:h}"/><b>{{n}}</b><span>{{h}}</span></div></div>
 <div class="lbl">Semantic money chips</div><div class="row">
  <span class="mf-cat-chip" style="background:var(--mf-income-bg);color:var(--mf-income)">+ Income</span>
  <span class="mf-cat-chip" style="background:var(--mf-expense-bg);color:var(--mf-expense)">− Expense</span>
  <span class="mf-cat-chip" style="background:var(--mf-savings-bg);color:var(--mf-savings)">Savings</span>
  <span class="mf-cat-chip" style="background:var(--mf-violet-bg);color:var(--mf-violet)">AI insight</span>
  <span class="mf-cat-chip">Groceries</span></div></section>

<section class="spec"><h2><span class="no">02–03</span>Typography &amp; weights</h2>
 <p class="desc">Manrope 400/500/600/700/800. Amounts always tabular-nums, Indian grouping (₹1,24,580).</p>
 <div class="mf-display mf-num">₹1,24,580.42</div><div class="mf-title-lg">Free to spend</div>
 <div class="mf-title">Transactions</div><div class="mf-heading">Heading 17/700</div>
 <p class="mf-body">Body 15/22 — your December spending is ₹41,236 across 86 transactions.</p>
 <p class="mf-body-sm">Body small 13.5/600 · <span class="mf-caption">CAPTION 12/16</span></p>
 <p class="mf-overline">Overline label</p></section>

<section class="spec"><h2><span class="no">04–05</span>Spacing, radius &amp; elevation</h2>
 <p class="desc">4pt spacing scale · gutter 20 · card padding 18 · radius 8/12/16/20/24/full · calm shadows, lift only when clickable.</p>
 <div class="row"><span v-for="r in [8,12,16,20,24]" :key="r" :style="{width:'64px',height:'64px',background:'var(--mf-primary-50)',border:'1.5px solid var(--mf-primary-200)',borderRadius:r+'px',display:'grid',placeItems:'center',font:'700 12px var(--mf-mono)'}">{{r}}</span></div>
 <div class="row" style="margin-top:16px">
  <span class="mf-card" style="padding:14px 18px">shadow-sm</span>
  <span class="mf-card" style="padding:14px 18px;box-shadow:var(--mf-shadow-md)">shadow-md</span>
  <span class="mf-card" style="padding:14px 18px;box-shadow:var(--mf-shadow-lg)">shadow-lg</span></div></section>

<section class="spec"><h2><span class="no">06</span>Buttons <span class="anno">height 52 · radius 16 · padding-x 22 · label 15/700 · min target 44</span></h2>
 <p class="desc">One primary button per screen. Destructive actions are never primary-styled until confirmed. Pressed state scales to 98%. Hover (desktop) = darker + shadow, zero movement. Disabled = 45% opacity, not clickable.</p>
 <div class="grid2"><div><div class="lbl">Primary / Secondary / Outline / Ghost</div>
  <div class="row"><MfButton>Save transaction</MfButton><MfButton variant="secondary">Add money</MfButton>
  <MfButton variant="outline">Cancel</MfButton><MfButton variant="ghost">Skip for now</MfButton></div></div>
 <div><div class="lbl">Destructive / Success / AI</div>
  <div class="row"><MfButton variant="danger"><MfIcon name="trash" :size="18"/>Delete</MfButton>
  <MfButton variant="danger-soft">Remove account</MfButton>
  <MfButton variant="success"><MfIcon name="check" :size="18"/>Confirm payment</MfButton>
  <MfButton variant="ai"><MfIcon name="sparkles" :size="18"/>Ask AI</MfButton></div></div></div>
 <div class="grid2"><div><div class="lbl">With icon · small (40px)</div>
  <div class="row"><MfButton size="xs"><MfIcon name="plus" :size="16"/>New goal</MfButton>
  <MfButton size="xs" variant="outline"><MfIcon name="download" :size="16"/>Export CSV</MfButton>
  <MfButton size="xs" variant="secondary"><MfIcon name="sparkles" :size="16"/>Ask AI</MfButton></div></div>
 <div><div class="lbl">Loading / Disabled (45% · not clickable)</div>
  <div class="row"><MfButton loading>Saving…</MfButton><MfButton disabled>Save transaction</MfButton>
  <MfButton variant="outline" disabled>Export</MfButton></div></div></div>
 <div class="lbl">Full-width (form submit) · Icon buttons (44 × 44) · FAB (60 × 60, radius 20)</div>
 <div class="row" style="align-items:center"><div style="flex:1;min-width:240px"><MfButton block>Continue</MfButton></div>
  <MfIconButton icon="search" label="Search"/><MfIconButton icon="bell" label="Notifications" :badge="3"/>
  <MfIconButton icon="pencil" label="Edit"/><MfIconButton icon="more" label="More"/>
  <span style="padding-top:28px"><MfFab centre/></span><MfAvatar name="Ramesh"/><MfBadge :count="3"/></div></section>

<section class="spec" id="inputs"><h2><span class="no">07</span>Input fields <span class="anno">input height 54 · radius 16 · 16px text (no iOS zoom)</span></h2>
 <p class="desc">Fields you type or pick a value into. Indigo focus ring, error = red border + message, labels always visible.</p>
 <div class="grid2"><div style="display:flex;flex-direction:column;gap:16px">
  <MfAmountField v-model="amt"/><MfTextField v-model="name" label="Merchant"/>
  <MfSearchField v-model="q"/></div>
 <div>
  <h3 style="font:800 20px var(--mf-font);margin:0;letter-spacing:-.02em">Input states
   <span class="anno" style="font:600 13px var(--mf-mono);color:var(--mf-text-3)">error · success · disabled · password</span></h3>
  <p class="desc" style="margin:8px 0 18px">Validation messages sit under the field with an icon; the field border carries the semantic colour.</p>
  <div style="display:flex;flex-direction:column;gap:18px">
   <MfTextField v-model="budget" label="Monthly budget" state="error" inputmode="decimal"
    message="Budget must be at least ₹100."/>
   <MfTextField v-model="upi" label="UPI ID" state="success"
    message="Verified — Ramesh Neelamsetti"/>
   <MfTextField v-model="savingsTarget" label="Savings target" state="warning" inputmode="decimal"
    message="That's 52% of income — ambitious but doable."/>
   <MfTextField v-model="pin" label="App PIN / Password" type="password" password-toggle prefix-icon="lock"/>
   <MfTextField :model-value="'HDFC Bank ••••4821'" label="Account (locked)" disabled/>
  </div></div></div>
 <div class="lbl" style="margin-top:22px">Date fields · calendar popover radius 20 · sample “today” 28 Dec 2026</div>
 <p class="desc">Same 54px / radius-16 input shell. Tap a field — calendar opens, selected day is indigo, today is ringed. Disabled = 45% opacity, not clickable.</p>
 <div class="grid2"><div style="display:flex;flex-direction:column;gap:16px">
  <MfDateField v-model="txnDate" label="Transaction date" :today="TODAY" :max="TODAY"
   hint="Future dates are blocked (max = today)"/>
  <MfDateField v-model="emptyDate" label="Statement date" :today="TODAY"/>
  <MfDateField :model-value="'2027-01-05'" label="Transaction date" :today="TODAY"
   error="Date can't be in the future"/>
  <MfDateField :model-value="TODAY" label="Locked period" disabled :today="TODAY"/>
 </div><div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
  <div style="width:100%"><div class="lbl">Due date + quick chips</div>
   <MfDateField v-model="dueDate" label="Payment due date" :today="TODAY" :min="TODAY"/>
   <div class="row" style="margin-top:10px">
    <MfChip :selected="dueDate===TODAY" @click="dueDate=TODAY">Today</MfChip>
    <MfChip :selected="dueDate===addDays(TODAY,1)" @click="dueDate=addDays(TODAY,1)">Tomorrow</MfChip>
    <MfChip :selected="dueDate==='2027-01-01'" @click="dueDate='2027-01-01'">1 Jan</MfChip></div></div>
 </div></div>
</section>

<section class="spec" id="selectors"><h2><span class="no">08</span>Selectors <span class="anno">dropdowns · chips · segmented · switches · month &amp; range</span></h2>
 <p class="desc">Controls you choose an option from. Selected = indigo fill or ring, never colour alone — check icon or label always confirms.</p>
 <div class="grid2"><div style="display:flex;flex-direction:column;gap:16px">
  <MfSelect label="Category" v-model="catSel" :options="[
   {value:'groceries',label:'Groceries',icon:'bag',tint:'peach'},
   {value:'food',label:'Food & Dining',icon:'utensils',tint:'pink'},
   {value:'transport',label:'Transport',icon:'car',tint:'blue'},
   {value:'utilities',label:'Utilities',icon:'zap',tint:'violet'},
   {value:'health',label:'Health',icon:'heart',tint:'teal'}]"/>
  <MfSelect label="Paid from" v-model="acct" :options="[
   {value:'hdfc',label:'HDFC Bank ····4821'},{value:'sbi',label:'SBI Savings ····9034'},
   {value:'icici',label:'ICICI Bank ····2210'},{value:'cash',label:'Cash'}]"/>
  <MfSegmentedControl v-model="seg" :options="['Expense','Income','Transfer'].map(v=>({value:v,label:v}))"/>
  <div><div class="lbl" style="margin-top:0">Filter chips (single-select)</div>
   <div class="row">
    <MfChip v-for="c in ['All','Income','Expenses','Subscriptions','Goals']" :key="c"
     :selected="chip===c" @click="chip=c">{{c}}</MfChip></div></div>
  <div><div class="lbl" style="margin-top:0">Settings switches</div>
   <div class="mf-setting-row"><div><div class="mf-setting-row__title">Budget alerts</div>
     <div class="mf-setting-row__sub">Notify at 80% and 100% of budget</div></div>
    <MfSwitch v-model="sw" label="Budget alerts"/></div>
   <div class="mf-setting-row"><div><div class="mf-setting-row__title">AI weekly summary</div>
     <div class="mf-setting-row__sub">Every Sunday, 9 AM</div></div>
    <MfSwitch v-model="swSummary" label="AI weekly summary"/></div>
   <div class="mf-setting-row"><div><div class="mf-setting-row__title">Hide balances</div>
     <div class="mf-setting-row__sub">Blur amounts on Home</div></div>
    <MfSwitch v-model="swHide" label="Hide balances"/></div></div>
  <div><div class="lbl" style="margin-top:0">Radio cards — default account</div>
   <div style="display:flex;flex-direction:column;gap:12px">
    <MfRadioCard title="HDFC Bank ····4821" subtitle="Balance ₹98,240"
     :checked="defaultAcct==='hdfc'" @select="defaultAcct='hdfc'"/>
    <MfRadioCard title="SBI Savings ····9034" subtitle="Balance ₹26,340"
     :checked="defaultAcct==='sbi'" @select="defaultAcct='sbi'"/></div></div>
  <div class="row"><MfStepper v-model="step"/></div>
  <MfCategoryGrid v-model="cat" :categories="cats"/></div>
 <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
  <div><div class="lbl">Month selector (dashboard pill)</div>
   <MfMonthSelector v-model="month" :sublabel="monthSub()"/>
   <p class="desc" style="margin-top:8px">Try Jan 2027 — empty month, “no data yet”. Oct / Nov 2026 have data.</p></div>
  <div style="width:100%"><div class="lbl">Date range + presets</div>
   <div class="row" style="margin-bottom:12px">
    <MfChip v-for="p in ['This month','Last month','Last 30 days','Custom']" :key="p"
     :selected="preset===p" @click="applyPreset(p)">{{p}}</MfChip></div>
   <MfDateRangeField ref="rangeField" :model-value="range" label="Report period"
    :today="TODAY" @update:model-value="onRange"/>
   <p class="desc" style="margin-top:8px">Last month = 1–30 Nov 2026. Custom: tap start, tap end, Apply.</p></div>
 </div></div>
</section>

<section class="spec"><h2><span class="no">09–10</span>Sheets &amp; dialogs</h2>
 <p class="desc">Bottom sheet radius 28 top, handle bar, safe-area padding. Dialogs centred, destructive confirm in red.</p>
 <div style="max-width:560px;display:flex;flex-direction:column;gap:14px;align-items:stretch">
  <MfButton size="lg" block @click="sheet=true"><MfIcon name="plus" :size="20"/>Open “Add transaction” sheet</MfButton>
  <p class="desc" style="margin:10px 0 0">Reserved for irreversible or money-moving decisions. Icon tile carries the
   semantic colour; destructive confirm is red, cancel is outline.</p>
  <div style="display:flex;gap:12px;flex-wrap:wrap">
   <MfButton size="lg" variant="danger-soft" style="flex:1;min-width:220px" @click="dlg=true">
    <MfIcon name="trash" :size="20"/>Delete confirmation</MfButton>
   <MfButton size="lg" variant="secondary" style="flex:1;min-width:220px" @click="dlgSuccess=true">
    <MfIcon name="check" :size="20"/>Success dialog</MfButton></div>
  <p class="desc" style="margin:0">Never stack dialogs. One decision per dialog; body copy states the
   consequence in one sentence.</p></div>
 <MfAddTransactionSheet v-model="sheet" @save="onTxnSave"/>
 <MfSnackbar v-model="toast" :message="toastMsg" :tone="toastTone"
  :action-label="toastAction" :timeout="toastTimeout" @action="toastOnAction?.()"/>
 <MfDialog :open="dlg" tone="danger" icon="trash" title="Delete this transaction?" confirm="Delete"
  body="“BigBasket −₹1,248” will be removed and your December totals will update. This can’t be undone."
  @close="dlg=false" @confirm="onDeleteConfirm"/>
 <MfDialog :open="dlgSuccess" tone="success" icon="check" title="Payment successful" confirm="Done"
  body="₹5,000 added to Emergency Fund. You’re now at 72% of your goal."
  @close="dlgSuccess=false" @confirm="dlgSuccess=false"/></section>

<section class="spec"><h2><span class="no">11</span>Cards &amp; lists <span class="anno">radius 20 · padding 18 · list row ≥64px</span></h2>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-bottom:16px">
  <MfAccountCard name="HDFC Bank" last4="4821" balance="₹98,240.18" delta="▲ ₹12,400 this month"/>
  <MfBudgetCard label="Food budget" spent="₹5,520" budget="₹6,000" :percent="92" note="₹480 left · 6 days to go"/>
  <div class="mf-card mf-list-card">
   <MfTransactionRow title="Interest credit" meta="Savings · Today" amount="+₹1,240" kind="income" icon="arrow-ur" tint="green"/>
   <MfTransactionRow title="Swiggy" meta="Food · Yesterday" amount="−₹486" icon="utensils" tint="pink"/>
   <MfTransactionRow title="Settings row" meta="Chevron = navigates" icon="sun" tint="grey" chevron/>
  </div></div>
 <div class="grid2"><div style="display:flex;flex-direction:column;gap:14px">
  <MfSummaryCard hero label="Free to spend · Dec" value="₹22,359" sub="Income − expenses − savings − investments"/>
  <MfGoalCard title="Emergency Fund" saved="₹1,44,000" target="₹2,00,000" :percent="72"/></div>
 <div class="mf-card mf-list-card" style="height:fit-content">
  <MfTransactionRow title="Salary — TCS" meta="Income · 1 Dec" amount="+₹75,000" kind="income" icon="briefcase"/>
  <MfTransactionRow title="BigBasket" meta="Groceries · Today" amount="−₹1,248" icon="bag"/>
  <MfTransactionRow title="SIP — Index Fund" meta="Investments · 5 Dec" amount="−₹10,000" kind="savings" icon="chart"/>
 </div></div></section>

<section class="spec"><h2><span class="no">12</span>Progress bars <span class="anno">track 10px · radius full · animated width</span></h2>
 <p class="desc">Colour encodes health: indigo normal, teal savings, amber ≥85%, red over
  budget. Always paired with the ₹ amounts.</p>
 <div class="mf-progress-list" style="max-width:720px">
  <MfProgressBar label="Groceries" :value="4120" :max="8000" value-label="₹4,120 / ₹8,000"/>
  <MfProgressBar label="Emergency Fund" kind="savings" :percent="72" value-label="72% saved"/>
  <MfProgressBar label="Dining out" :percent="92" value-label="92% · ₹480 left"/>
  <MfProgressBar label="Shopping" :percent="108" value-label="108% · ₹640 over"/>
  <MfProgressBar label="Thin variant (list rows)" thin :percent="38" value-label="38%"/>
 </div>
 <p class="desc" style="margin-top:22px">Budget bar with pace marker (where you should be by today).</p>
 <div style="display:flex;flex-direction:column;gap:14px;max-width:560px">
  <MfBudgetBar label="Dining out" spent="₹5,520" budget="₹6,000" :percent="92" :pace="90"/>
  <MfBudgetBar label="Groceries" spent="₹8,420" budget="₹12,000" :percent="70" :pace="90"/>
  <MfBudgetBar label="Shopping" spent="₹6,300" budget="₹5,000" :percent="126" :pace="90"/></div>
 <div class="row" style="margin:18px 0"><MfProgressRing :percent="72" label="saved"/><MfSparkline :data="[3,5,4,7,6,9]"/></div>
</section>

<section class="spec"><h2><span class="no">13</span>Chart container — bar <span class="anno">tap a bar for its value</span></h2>
 <p class="desc">Weekly spending. Selected bar is solid indigo; the rest are indigo-100. Tooltip chip states day + amount.</p>
 <MfBarChart :initial-selected="2" :data="[['Mon',1240],['Tue',860],['Wed',1980],['Thu',2840],['Fri',1620],['Sat',2210],['Sun',880]].map(([label,value])=>({label:label as string,value:value as number}))"/>
 <div class="grid2" style="margin-top:28px">
  <section class="mf-chart-card">
   <h3 class="mf-chart-title">Chart container — line / area <span class="anno">balance trend · 30 days</span></h3>
   <p class="mf-chart-desc">2.5px indigo line, 12% area fill, end-point dot with value label. Gridlines are border-token dashed, labels caption size.</p>
   <MfLineChart :data="[90,91.5,94,100,104.5,106.5,110,112.5,118,121.5,124.58]" end-label="₹1,24,580"
    :x-labels="['1 Dec','15 Dec','31 Dec']"
    :y-labels="[{value:90,label:'₹90k'},{value:110,label:'₹1.1L'},{value:130,label:'₹1.3L'}]"
    series-label="Balance" delta-label="+34.2% this month"/></section>
  <section class="mf-chart-card">
   <h3 class="mf-chart-title">Chart container — donut <span class="anno">category share · centre total</span></h3>
   <p class="mf-chart-desc">15px stroke, 4px gaps between segments, legend right with percentages right-aligned in tabular numerals.</p>
   <MfDonutChart centre-value="₹41,236" centre-label="Dec spending"
    :data="[{label:'Food & Groceries',value:14020},{label:'Housing & Bills',value:11546},{label:'Transport',value:7422},{label:'Shopping',value:4948},{label:'Other',value:3300}]"/></section>
 </div></section>

<section class="spec"><h2 style="font-size:26px"><span class="no" style="background:var(--mf-primary-600);color:#fff">14</span>Navigation<span class="mf-nav-pill">MOBILE ONLY — NO SIDEBARS, EVER</span></h2>
 <p class="desc">Five destinations maximum. The centre slot is the Add action, raised as a FAB. Active tab is indigo with a filled-weight label; inactive tabs are slate. Labels always show — icon-only nav fails first-time users.</p>
 <div class="grid2">
  <div class="mf-card" style="padding:18px">
   <h3 class="mf-chart-title">Bottom navigation <span class="anno">height 68 + safe area · tap targets ≥52</span></h3>
   <p class="mf-chart-desc">Tap the tabs — the active state moves. In the app this bar is fixed and content scrolls beneath it.</p>
   <div class="mf-nav-demo">
    <div class="mf-nav-demo__screen">{{ {home:'Home',insights:'Insights',accounts:'Accounts',profile:'Profile'}[navDemo] }} screen</div>
    <MfBottomNav static v-model="navDemo" @add="sheet=true" :items="[
     {value:'home',label:'Home',icon:'home'},{value:'insights',label:'Insights',icon:'chart'},
     {value:'accounts',label:'Accounts',icon:'wallet'},{value:'profile',label:'Profile',icon:'user'}]"/>
   </div>
   <h3 class="mf-chart-title" style="margin-top:26px">Tab bar (in-screen) <span class="anno">underline 3px · indigo active</span></h3>
   <MfTabs v-model="tab" :tabs="['Overview','Budgets','Goals','Reports']"/>
  </div>
  <div class="mf-card" style="padding:18px">
   <h3 class="mf-chart-title">Top app bars <span class="anno">height 56–64 · title 22/800 or 17/700 centred</span></h3>
   <p class="mf-chart-desc">Root screens: large left-aligned title + avatar/actions. Detail screens: back chevron + centred title + one action.</p>
   <div style="display:flex;flex-direction:column;gap:14px">
    <MfAppBar framed variant="root" greeting="Good morning" title="Ramesh" avatar-name="Ramesh">
     <MfIconButton circle icon="search" label="Search"/>
     <MfIconButton circle icon="bell" label="Notifications" badge-dot/>
    </MfAppBar>
    <MfAppBar framed variant="detail" back title="Transaction details" action-icon="pencil" action-label="Edit"/>
    <MfAppBar framed variant="large" title="Insights" subtitle="December 2026">
     <button type="button" class="mf-ask-ai"><MfIcon name="sparkles" :size="17"/>Ask AI</button>
    </MfAppBar>
   </div>
   <h3 class="mf-chart-title" style="margin-top:26px">Rules</h3>
   <ul class="mf-nav-rules">
    <li>Back always returns to the previous screen; bottom-nav taps reset that tab's stack.</li>
    <li>Badges only for actionable counts (alerts), never marketing.</li>
    <li>Android gesture bar and iOS home indicator get safe-area padding — content never hides under them.</li>
   </ul>
  </div>
 </div></section>

<section class="spec"><h2 style="font-size:26px"><span class="no" style="background:var(--mf-primary-600);color:#fff">15–18</span>States &amp; feedback<span class="mf-nav-pill">EMPTY · LOADING · ERROR · SUCCESS</span></h2>
 <p class="desc">No dead ends: every empty state explains and offers the next action, every error says what happened and how to recover, every success confirms briefly and gets out of the way.</p>
 <div class="mf-states-grid">
  <MfEmptyState icon="receipt" tone="indigo" title="No transactions yet"
   message="Add your first expense or connect an account and we'll import them automatically."
   action-label="Add transaction" action-icon="plus" caption="15 · EMPTY — first use" @action="sheet=true"/>
  <MfEmptyState icon="target" tone="teal" title="No goals yet"
   message="Set a target — a trip, a laptop, an emergency fund — and AI will plan the monthly saving."
   action-label="Create a goal" action-variant="secondary"
   caption="15 · EMPTY — no results variant uses search icon + “Clear filters”"
   @action="showSnack('Create a goal — AI will plan the monthly saving')"/>
  <div class="mf-skeleton-card">
   <h3 class="mf-skeleton-card__title">16 · Loading skeletons</h3>
   <p class="mf-skeleton-card__anno">shimmer 1.4s · respects reduced-motion</p>
   <p class="mf-skeleton-card__desc">Skeleton shapes mirror the real layout so content doesn't jump. Shown for &gt;300ms loads only.</p>
   <MfSkeleton variant="showcase"/>
   <div class="mf-skeleton-card__foot">
    <MfSpinner :size="20"/>
    <p class="mf-skeleton-card__spinner-caption">Inline spinner — button &amp; pull-to-refresh only</p>
   </div>
  </div>
 </div>
 <div style="display:flex;flex-direction:column;gap:14px;margin-top:16px">
  <MfEmptyState compact icon="search" tone="neutral" title="No results found"
   message="Nothing matches your search and filters. Try a different merchant or clear the filters to see everything."
   action-label="Clear filters" action-variant="secondary" caption="15 · EMPTY — no results"
   @action="showSnack('Filters cleared')"/>
  <MfOfflineBanner :queued="2"/>
 </div>
 <div class="mf-feedback-grid" :key="bannerKey">
  <div class="mf-feedback-card">
   <h3 class="mf-feedback-card__title">17 · Error states<span class="anno">banner · inline · full-screen</span></h3>
   <p class="mf-feedback-card__desc">Plain language, no error codes in the UI. Retry is always one tap.</p>
   <MfBanner kind="error" title="Couldn't sync HDFC Bank" @dismiss="dismissed++">Last updated 2 hours ago. Check your connection and try again.</MfBanner>
   <MfBanner kind="warning" title="Budget almost reached" @dismiss="dismissed++">Dining is at 92% of ₹6,000 with 6 days left in December.</MfBanner>
   <MfBanner kind="info" title="Statement ready" @dismiss="dismissed++">Your December statement will be available on 1 January.</MfBanner>
   <button v-if="dismissed" type="button" class="mf-feedback-reset"
    @click="bannerKey++;dismissed=0">Reset banners</button>
   <MfErrorState framed :loading="retrying"
    body="We couldn't load your insights. Your data is safe — this is on us." @retry="onRetry"/>
  </div>
  <div class="mf-feedback-card">
   <h3 class="mf-feedback-card__title">18 · Success notifications<span class="anno">toast 4s · snackbar with Undo · banner</span></h3>
   <p class="mf-feedback-card__desc">Toasts confirm and auto-dismiss; destructive actions get a snackbar with Undo instead of a confirmation dialog where possible.</p>
   <MfBanner kind="success" title="Goal reached 🎉" @dismiss="dismissed++">Emergency Fund hit ₹1,44,000 — 72% of your target.</MfBanner>
   <div class="mf-toast-btns">
    <MfButton variant="success" @click="showToast('Goal reached · Emergency Fund at 72%')">
     <MfIcon name="check" :size="18"/>Show success toast</MfButton>
    <MfButton variant="outline" @click="showToast('Transaction deleted · BigBasket −₹1,248','delete','Undo',6000,()=>showToast('Transaction restored · BigBasket −₹1,248'))">Show Undo snackbar</MfButton>
    <MfButton variant="outline" @click="showToast('Couldn\'t sync HDFC Bank','error','Retry',6000,()=>showToast('HDFC Bank synced'))">Show error toast</MfButton>
   </div>
   <p class="mf-anatomy-eyebrow">ANATOMY</p>
   <ul class="mf-anatomy">
    <li>Dark surface (<code>#131A2E</code>) in both themes, radius 16, floats 18px above the safe area.</li>
    <li>Semantic icon tile 34×34; message 14/600, one line where possible.</li>
    <li>Optional single action (Undo / View) in indigo-300; never two actions.</li>
    <li>Announced politely to screen readers; never blocks input.</li>
   </ul>
  </div>
 </div></section>

<section class="spec"><h2><span class="no">19</span>Dark mode tokens</h2>
 <p class="desc">Same components, swapped tokens. Use the moon toggle (top right) — it switches BOTH the CSS tokens and the Vuetify theme together.</p>
 <div class="row"><MfButton>Primary</MfButton><MfButton variant="secondary">Secondary</MfButton>
 <MfButton variant="outline">Outline</MfButton><span class="mf-cat-chip">Chip</span></div>
 <h3 class="mf-token-map__title">Token mapping <span class="anno">light → dark</span></h3>
 <p class="desc mf-token-map__desc">Contrast: body text ≥ 7:1, secondary ≥ 4.5:1, semantic colours ≥ 4.5:1 on their tint backgrounds in both themes.</p>
 <div class="mf-token-map__scroll"><table class="mf-token-map">
  <thead><tr><th>TOKEN</th><th>LIGHT</th><th>DARK</th><th>USED FOR</th></tr></thead>
  <tbody><tr v-for="[token,light,dark,used] in tokenMap" :key="token">
   <td class="mf-token-map__token">{{token}}</td>
   <td><button type="button" class="mf-token-map__hex" :aria-label="`Copy ${light}`" @click="copyHex(light)"><i :style="{background:light}"/>{{light}}</button></td>
   <td><button type="button" class="mf-token-map__hex" :aria-label="`Copy ${dark}`" @click="copyHex(dark)"><i :style="{background:dark}"/>{{dark}}</button></td>
   <td class="mf-token-map__used">{{used}}</td></tr></tbody>
 </table></div></section>

<section class="spec"><h2><span class="no">Icons</span>Iconography <span class="anno">{{mfIconNames.length}} icons · 24px grid · stroke 1.8 · tap to copy name</span></h2>
 <div class="mf-icon-grid-card"><div class="mf-icon-grid">
  <button v-for="n in coreIcons" :key="n" type="button" class="mf-icon-grid__tile"
   :class="{'is-selected':selectedIcon===n}" :aria-label="`Copy icon name ${n}`" @click="copyIcon(n)">
   <MfIcon :name="n"/><span>{{n}}</span></button>
 </div></div>
 <h3 class="mf-icon-grid__extra-title">Additional icons <span class="anno">{{extraIcons.length}} more in the library</span></h3>
 <div class="mf-icon-grid-card"><div class="mf-icon-grid">
  <button v-for="n in extraIcons" :key="n" type="button" class="mf-icon-grid__tile"
   :class="{'is-selected':selectedIcon===n}" :aria-label="`Copy icon name ${n}`" @click="copyIcon(n)">
   <MfIcon :name="n"/><span>{{n}}</span></button>
 </div></div></section>
</template>
