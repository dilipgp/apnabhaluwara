import { Link, NavLink, useLocation } from 'react-router-dom'
import { Globe, Menu, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { Locale } from '../lib/storage'
import { Button, Container } from './ui'
import { t } from '../lib/i18n'

export function SiteHeader(props: { locale: Locale; onToggleLocale: () => void }) {
  const { locale, onToggleLocale } = props
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [loc.pathname])

  const items = useMemo(
    () => [
      { to: '/', label: t(locale, 'nav.home') },
      { to: '/about', label: t(locale, 'nav.about') },
      { to: '/development', label: t(locale, 'nav.development') },
      { to: '/gallery', label: t(locale, 'nav.gallery') },
      { to: '/updates', label: t(locale, 'nav.updates') },
      { to: '/contact', label: t(locale, 'nav.contact') },
      { to: '/admin', label: t(locale, 'nav.admin') },
    ],
    [locale],
  )

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-blue-50 text-blue-950' : 'text-slate-700 hover:bg-slate-100'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/55">
      <Container>
        <div className="flex h-18 items-center justify-between gap-3 py-2">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-700 to-blue-950 text-white shadow-sm shadow-blue-900/10">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <div className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">Bhaluwara</div>
              <div className="text-sm font-semibold text-slate-600">Siwan, Bihar</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {items.map((it) => (
              <NavLink key={it.to} to={it.to} className={navLinkClass} end={it.to === '/'}>
                {it.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={onToggleLocale} className="hidden sm:inline-flex">
              <Globe className="h-4 w-4" />
              <span className="text-sm">{locale === 'en' ? 'हिन्दी' : 'English'}</span>
            </Button>
            <Button variant="ghost" onClick={() => setOpen((v) => !v)} className="lg:hidden" aria-label="Menu">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {open && (
          <div className="pb-4 lg:hidden">
            <div className="grid gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <Button variant="ghost" onClick={onToggleLocale} className="justify-start">
                <Globe className="h-4 w-4" />
                <span>{locale === 'en' ? 'हिन्दी' : 'English'}</span>
              </Button>
              <div className="h-px bg-slate-200" />
              {items.map((it) => (
                <NavLink key={it.to} to={it.to} className={navLinkClass} end={it.to === '/'}>
                  {it.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </Container>
    </header>
  )
}
