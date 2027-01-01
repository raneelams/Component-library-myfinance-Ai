<script setup lang="ts">
import { ref } from 'vue'
import { MfAccountCard, MfAmountField, MfAvatar, MfBanner, MfBottomNav, MfBudgetBar, MfButton,
 MfCategoryGrid, MfChip, MfDonutChart, MfGoalCard, MfIcon, MfIconButton, MfSearchField,
 MfSegmentedControl, MfSummaryCard, MfSwitch, MfTransactionRow } from '../ui'
const nav=ref('home'), q=ref(''), amt=ref('1248'), cat=ref('groceries'), seg=ref('Expense')
const alerts=ref(true), dark=ref(false)
const cats=[{value:'groceries',label:'Groceries',icon:'bag'},{value:'food',label:'Food',icon:'utensils'},
 {value:'transport',label:'Transport',icon:'car'},{value:'bills',label:'Bills',icon:'zap'},
 {value:'health',label:'Health',icon:'heart'},{value:'subs',label:'Subscriptions',icon:'repeat'},
 {value:'goals',label:'Goals',icon:'target'},{value:'other',label:'Other',icon:'more'}]
const txs=[['Swiggy','Food · Yesterday','−₹486','utensils','expense'],['BigBasket','Groceries · Today','−₹1,248','bag','expense'],
 ['Salary — TCS','Income · 1 Dec','+₹75,000','briefcase','income'],['Petrol — HP','Transport · 28 Nov','−₹1,500','car','expense'],
 ['SIP — Index Fund','Investments · 5 Dec','−₹10,000','chart','savings'],['Electricity — TSSPDCL','Bills · 3 Dec','−₹1,120','zap','expense']] as const
</script>
<template><div class="phones">
<div><div class="phone"><div class="scr">
 <div class="row" style="justify-content:space-between"><div><div class="mf-caption">Good morning</div>
 <div class="mf-title">Ramesh</div></div><div class="row"><MfIconButton icon="bell" label="Notifications" :badge="3"/><MfAvatar name="Ramesh"/></div></div>
 <div style="height:18px"/><MfSummaryCard hero label="Free to spend · Dec" value="₹22,359" sub="Income − expenses − savings − investments"/>
 <div class="grid2" style="gap:12px;margin-top:14px">
  <MfSummaryCard label="Income" value="₹75,000" sub="Dec"/><MfSummaryCard label="Spent" value="₹41,236" sub="86 transactions"/></div>
 <div class="lbl">Accounts</div><MfAccountCard name="HDFC Bank" last4="4821" balance="₹98,240.18" delta="▲ ₹12,400 this month"/>
 <div class="lbl">Recent</div><div class="mf-card" style="padding:4px 0">
  <MfTransactionRow v-for="t in txs.slice(0,3)" :key="t[0]" :title="t[0]" :meta="t[1]" :amount="t[2]" :icon="t[3]" :kind="t[4]"/></div>
 <div style="height:14px"/><MfBanner kind="warning" title="Dining budget at 92%">₹5,520 of ₹6,000 spent.</MfBanner>
</div><div class="phone-nav" style="height:68px"><MfBottomNav v-model="nav"/></div></div>
<div class="phone-cap">Dashboard</div></div>

<div><div class="phone"><div class="scr">
 <div class="mf-title">Transactions</div><div style="height:14px"/><MfSearchField v-model="q"/>
 <div class="row" style="margin:14px 0"><MfChip selected>All</MfChip><MfChip>Income</MfChip><MfChip>Expenses</MfChip><MfChip>Dec</MfChip></div>
 <div class="mf-card" style="padding:4px 0">
  <MfTransactionRow v-for="t in txs" :key="t[0]" :title="t[0]" :meta="t[1]" :amount="t[2]" :icon="t[3]" :kind="t[4]"/></div>
 <div style="height:16px"/><MfButton block variant="secondary"><MfIcon name="upload" :size="18"/>Import statement (CSV / PDF)</MfButton>
</div><div class="phone-nav" style="height:68px"><MfBottomNav :model-value="'tx'"/></div></div>
<div class="phone-cap">Transactions</div></div>

<div><div class="phone"><div class="scr">
 <div class="mf-title">Add transaction</div><div style="height:16px"/>
 <MfSegmentedControl v-model="seg" :options="['Expense','Income','Transfer'].map(v=>({value:v,label:v}))"/>
 <div style="height:16px"/><MfAmountField v-model="amt"/>
 <div class="lbl">Category</div><MfCategoryGrid v-model="cat" :categories="cats"/>
 <div class="lbl">Paid from</div><MfAccountCard name="HDFC Bank" last4="4821" balance="₹98,240.18"/>
 <div style="height:20px"/><MfButton block>Save transaction</MfButton>
 <div style="height:10px"/><MfButton block variant="ghost">Cancel</MfButton>
</div></div><div class="phone-cap">Add transaction</div></div>

<div><div class="phone"><div class="scr">
 <div class="mf-title">Budgets · Dec</div><div style="height:16px"/>
 <div style="display:flex;flex-direction:column;gap:20px">
  <MfBudgetBar label="Groceries" spent="₹8,420" budget="₹12,000" :percent="70" :pace="90"/>
  <MfBudgetBar label="Dining out" spent="₹5,520" budget="₹6,000" :percent="92" :pace="90"/>
  <MfBudgetBar label="Transport" spent="₹4,120" budget="₹6,000" :percent="69" :pace="90"/>
  <MfBudgetBar label="Shopping" spent="₹6,300" budget="₹5,000" :percent="126" :pace="90"/></div>
 <div style="height:20px"/><section class="mf-chart-card"><MfDonutChart centre-value="₹41,236" centre-label="Dec spending"
  :data="[{label:'Food & Groceries',value:14020},{label:'Housing & Bills',value:11546},{label:'Transport',value:7422},{label:'Shopping',value:4948},{label:'Other',value:3300}]"/></section>
 <div style="height:16px"/><MfButton block variant="secondary"><MfIcon name="plus" :size="18"/>New budget</MfButton>
</div><div class="phone-nav" style="height:68px"><MfBottomNav :model-value="'tx'"/></div></div>
<div class="phone-cap">Budgets</div></div>

<div><div class="phone"><div class="scr">
 <div class="mf-title">Savings goals</div><div style="height:16px"/>
 <div style="display:flex;flex-direction:column;gap:14px">
  <MfGoalCard title="Emergency Fund" saved="₹1,44,000" target="₹2,00,000" :percent="72"/>
  <MfGoalCard title="New Bike" saved="₹38,500" target="₹1,20,000" :percent="32"/>
  <MfGoalCard title="Goa Trip" saved="₹21,000" target="₹30,000" :percent="70"/></div>
 <div style="height:16px"/><MfButton block><MfIcon name="plus" :size="18"/>New goal</MfButton>
 <div class="lbl">Investments</div><MfAccountCard name="Index Fund SIP" last4="7789" balance="₹1,24,580" delta="▲ 12.4% XIRR"/>
</div><div class="phone-nav" style="height:68px"><MfBottomNav :model-value="'home'"/></div></div>
<div class="phone-cap">Goals &amp; investments</div></div>

<div><div class="phone"><div class="scr">
 <div class="row"><span class="mf-icon-tile" style="background:var(--mf-violet-bg);color:var(--mf-violet)"><MfIcon name="sparkles"/></span>
 <div class="mf-title">AI Insights</div></div><div style="height:16px"/>
 <div class="mf-card" style="display:flex;flex-direction:column;gap:10px">
  <span class="mf-tag mf-tag--ai" style="align-self:flex-start">AI suggestion · Dec 1–31</span>
  <div class="mf-heading">Dining is up 38% vs November</div>
  <p class="mf-body-sm" style="color:var(--mf-text-2);margin:0">₹5,520 this month vs ₹4,000 last month, mostly weekend orders. Capping weekend orders could save ~₹1,200/month.</p></div>
 <div style="height:14px"/><div class="mf-card" style="display:flex;flex-direction:column;gap:10px">
  <span class="mf-tag mf-tag--calculated" style="align-self:flex-start">Verified calculation · Dec</span>
  <div class="mf-heading">You saved ₹18,000 (24% of income)</div>
  <p class="mf-body-sm" style="color:var(--mf-text-2);margin:0">SIP ₹10,000 + goal deposits ₹8,000, from your imported transactions.</p></div>
 <div class="lbl">Ask anything</div>
 <div class="row"><MfChip>Where did my salary go?</MfChip><MfChip>Recurring expenses?</MfChip><MfChip>Upcoming payments?</MfChip></div>
 <div style="height:16px"/><MfButton block variant="ai"><MfIcon name="sparkles" :size="18"/>Ask AI assistant</MfButton>
</div><div class="phone-nav" style="height:68px"><MfBottomNav :model-value="'ai'"/></div></div>
<div class="phone-cap">AI Insights</div></div>

<div><div class="phone"><div class="scr">
 <div class="mf-title">Settings</div><div style="height:16px"/>
 <div class="mf-card row"><MfAvatar name="Ramesh" :size="52"/><div><div class="mf-heading">Ramesh</div>
 <div class="mf-caption">INR · Financial month starts 1st</div></div></div>
 <div class="lbl">Preferences</div><div class="mf-card" style="display:flex;flex-direction:column;gap:18px">
  <div class="row" style="justify-content:space-between"><span class="mf-body-sm">Budget alerts</span><MfSwitch v-model="alerts" label="Budget alerts"/></div>
  <div class="row" style="justify-content:space-between"><span class="mf-body-sm">Dark mode</span><MfSwitch v-model="dark" label="Dark mode"/></div>
  <div class="row" style="justify-content:space-between"><span class="mf-body-sm">Currency</span><span class="mf-cat-chip">INR ₹</span></div></div>
 <div class="lbl">Data &amp; security</div><div class="mf-card" style="padding:4px 0">
  <MfTransactionRow title="Bank accounts" meta="2 connected" amount="" icon="bank" kind="transfer"/>
  <MfTransactionRow title="Import history" meta="Last: HDFC Dec statement" amount="" icon="upload" kind="transfer"/>
  <MfTransactionRow title="Export data" meta="CSV / PDF reports" amount="" icon="download" kind="transfer"/>
  <MfTransactionRow title="Security" meta="Password · Biometric" amount="" icon="shield" kind="transfer"/></div>
 <div style="height:16px"/><MfButton block variant="danger-soft">Log out</MfButton>
</div><div class="phone-nav" style="height:68px"><MfBottomNav :model-value="'more'"/></div></div>
<div class="phone-cap">Settings</div></div>
</div></template>
