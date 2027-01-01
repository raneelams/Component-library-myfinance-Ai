// Exact design-system colours. Use for charts/canvas where CSS vars can't reach.
export const mfColors = {
  primary: {50:'#EEF0FE',100:'#E0E3FD',200:'#C7CBFB',300:'#A5A9F6',400:'#818CF8',
    500:'#6366F1',600:'#4F46E5',700:'#4338CA',800:'#3730A3',900:'#2A2470'},
  neutral: {bg:'#F5F6FA',surface:'#FFFFFF',surface2:'#F8F9FC',surface3:'#EFF1F7',
    text:'#0F172A',text2:'#475569',text3:'#94A3B8',border:'#E5E8F0',borderStrong:'#CBD5E1'},
  accent: {violet:'#7C3AED',violetBg:'#F1EAFE',teal:'#0D9488',tealBg:'#E0F5F2',
    pink:'#EC4899',pinkBg:'#FDF0F6',amber:'#F59E0B'},
  money: {income:'#16A34A',incomeBg:'#E8F7EE',expense:'#DC2626',expenseBg:'#FDECEC',
    savings:'#0D9488',savingsBg:'#E0F5F2',investment:'#7C3AED',investmentBg:'#F1EAFE',
    transfer:'#2563EB',transferBg:'#E8EFFE',family:'#EC4899',familyBg:'#FDF0F6',
    card:'#D97706',cardBg:'#FEF3E2',refund:'#0D9488',refundBg:'#E0F5F2'},
  feedback: {success:'#16A34A',successBg:'#E8F7EE',warning:'#D97706',warningBg:'#FEF3E2',
    error:'#DC2626',errorBg:'#FDECEC',info:'#2563EB',infoBg:'#E8EFFE'},
  dark: {bg:'#0A0E1C',surface:'#131A2E',surface2:'#171F36',surface3:'#1E2742',
    text:'#F1F5F9',text2:'#A8B3C7',text3:'#64748B',border:'#232C47',borderStrong:'#33415F',
    primary600:'#6366F1',primary700:'#818CF8',income:'#4ADE80',expense:'#F87171',
    savings:'#2DD4BF',warning:'#FBBF24',info:'#60A5FA'},
} as const
/** Categorical chart sequence (13): indigo, teal, amber, pink, violet, blue, slate.
 *  Never red/green unless the data is literally income vs expense.
 *  ECharts: option.color = mfChartPalette · Chart.js: backgroundColor: mfChartPalette */
export const mfChartPalette = ['#4F46E5','#0D9488','#F59E0B','#EC4899','#7C3AED','#2563EB','#94A3B8']
export const mfChartPaletteDark = ['#818CF8','#2DD4BF','#FBBF24','#F472B6','#A78BFA','#60A5FA','#64748B']
export const mfGradients = {
  hero: 'linear-gradient(145deg,#4F46E5 0%,#3730A3 58%,#2A2470 100%)',
  ai: 'linear-gradient(140deg,#6366F1,#7C3AED)',
  warm: 'linear-gradient(140deg,#F59E0B,#EC4899)',
} as const
