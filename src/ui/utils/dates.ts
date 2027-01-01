// Local-date helpers (no UTC shift): ISO strings are yyyy-mm-dd local dates.
export const MONTHS = ['January','February','March','April','May','June','July',
  'August','September','October','November','December']
export const MONTHS_SHORT = MONTHS.map(m => m.slice(0, 3))
export const pad = (n: number) => String(n).padStart(2, '0')
export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const parseISODate = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}
export const addDays = (iso: string, days: number) => {
  const d = parseISODate(iso); d.setDate(d.getDate() + days); return toISODate(d)
}
export const monthStart = (iso: string) => `${iso.slice(0, 7)}-01`
export const monthEnd = (iso: string) => {
  const d = parseISODate(iso)
  return toISODate(new Date(d.getFullYear(), d.getMonth() + 1, 0))
}
export const shiftMonth = (iso: string, delta: number) => {
  const d = parseISODate(iso)
  return toISODate(new Date(d.getFullYear(), d.getMonth() + delta, 1))
}
/** 28 Dec 2026 */
export const formatDateShort = (iso: string) => {
  const d = parseISODate(iso)
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`
}
/** December 2026 from yyyy-mm or yyyy-mm-dd */
export const formatMonth = (iso: string) => {
  const d = parseISODate(iso.length === 7 ? `${iso}-01` : iso)
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}
