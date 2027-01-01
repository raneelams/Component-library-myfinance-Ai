// INR Indian grouping + en-IN dates (handoff formatting rules).
export const formatINR = (n: number, opts: { sign?: boolean; decimals?: number } = {}) => {
  const v = Math.abs(n).toLocaleString('en-IN',
    { minimumFractionDigits: opts.decimals ?? 0, maximumFractionDigits: opts.decimals ?? 0 })
  const sign = n < 0 ? '−' : opts.sign ? '+' : ''
  return `${sign}₹${v}`
}
export const formatCompactINR = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L`
  : n >= 1e3 ? `₹${(n / 1e3).toFixed(1)}k` : formatINR(n)
export const formatDateIN = (d: Date | string) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export type MoneyKind = 'income'|'expense'|'savings'|'investment'|'transfer'|'family'|'card'|'refund'
export const moneyKindMeta: Record<MoneyKind, { label: string; sign: string }> = {
  income:{label:'Income',sign:'+'}, expense:{label:'Expense',sign:'−'},
  savings:{label:'Savings',sign:''}, investment:{label:'Investment',sign:''},
  transfer:{label:'Transfer',sign:''}, family:{label:'Family support',sign:'−'},
  card:{label:'Card payment',sign:'−'}, refund:{label:'Refund',sign:'+'},
}
