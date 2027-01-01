const light={dark:false,colors:{primary:'#4F46E5',secondary:'#EEF0FE',error:'#DC2626',success:'#16A34A',warning:'#D97706',info:'#2563EB',background:'#F5F6FA',surface:'#FFFFFF','surface-variant':'#F8F9FC','on-primary':'#FFFFFF','on-surface':'#0F172A','on-background':'#0F172A'}};
const dark={dark:true,colors:{primary:'#6366F1',secondary:'#1B1F3D',error:'#F87171',success:'#4ADE80',warning:'#FBBF24',info:'#60A5FA',background:'#0A0E1C',surface:'#131A2E','surface-variant':'#171F36','on-primary':'#FFFFFF','on-surface':'#F1F5F9','on-background':'#F1F5F9'}};
export const mfDefaults={VBtn:{height:52,rounded:'lg',elevation:0,flat:true},VCard:{rounded:'xl',elevation:0},VTextField:{variant:'outlined',density:'comfortable'},VSelect:{variant:'outlined',density:'comfortable'},VChip:{rounded:'pill'},VBottomNavigation:{height:68,elevation:0},VProgressLinear:{height:8,rounded:true},VSnackbar:{timeout:4000}};
export {light as mfLight,dark as mfDark};

// usage: createVuetify({theme:{defaultTheme:'mfLight',themes:{mfLight,mfDark}},defaults:mfDefaults})
