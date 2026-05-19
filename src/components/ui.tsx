import { PropsWithChildren } from 'react'

export function Container({ children }: PropsWithChildren) {
  return <div className="mx-auto w-full max-w-6xl px-4 md:px-6">{children}</div>
}

export function Section({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <section className={`py-10 md:py-14 ${className}`}>{children}</section>
}

export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`shine rounded-2xl border border-slate-200/70 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur supports-[backdrop-filter]:bg-white/60 ${className}`}
    >
      {children}
    </div>
  )
}

export function Badge({ children, tone = 'default' }: PropsWithChildren<{ tone?: 'default' | 'green' | 'blue' | 'amber' }>) {
  const cls =
    tone === 'green'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
      : tone === 'blue'
        ? 'border-blue-200 bg-blue-50 text-blue-900'
        : tone === 'amber'
          ? 'border-amber-200 bg-amber-50 text-amber-900'
          : 'border-slate-200 bg-slate-50 text-slate-800'
  return <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${cls}`}>{children}</span>
}

export function Button(
  props: PropsWithChildren<{
    onClick?: () => void
    type?: 'button' | 'submit'
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    className?: string
    disabled?: boolean
  }>,
) {
  const { children, onClick, type = 'button', variant = 'primary', className = '', disabled } = props
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:translate-y-[0.5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 disabled:cursor-not-allowed disabled:opacity-60'
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-b from-emerald-600 to-emerald-700 text-white shadow-sm shadow-emerald-900/10 hover:from-emerald-600 hover:to-emerald-800'
      : variant === 'secondary'
        ? 'bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-sm shadow-blue-900/15 hover:from-blue-600 hover:to-blue-900 focus-visible:ring-blue-500/50'
        : variant === 'danger'
          ? 'bg-gradient-to-b from-rose-600 to-rose-700 text-white shadow-sm shadow-rose-900/10 hover:from-rose-600 hover:to-rose-800 focus-visible:ring-rose-500/50'
          : 'bg-transparent text-slate-700 hover:bg-slate-100'
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles} ${className}`} disabled={disabled}>
      {children}
    </button>
  )
}

export function Input(props: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  className?: string
}) {
  return (
    <input
      value={props.value}
      onChange={(e) => props.onChange(e.target.value)}
      placeholder={props.placeholder}
      type={props.type ?? 'text'}
      className={`w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${props.className ?? ''}`}
    />
  )
}

export function Textarea(props: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
  className?: string
}) {
  return (
    <textarea
      value={props.value}
      onChange={(e) => props.onChange(e.target.value)}
      placeholder={props.placeholder}
      rows={props.rows ?? 4}
      className={`w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${props.className ?? ''}`}
    />
  )
}

export function Divider() {
  return <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
}
