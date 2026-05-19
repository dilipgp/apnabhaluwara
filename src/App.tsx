import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { loadDB, saveDB, type DB, type Locale } from './lib/storage'
import Home from './pages/Home'
import About from './pages/About'
import Development from './pages/Development'
import Gallery from './pages/Gallery'
import AlbumPage from './pages/Album'
import Updates from './pages/Updates'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import { SiteHeader } from './components/SiteHeader'
import { SiteFooter } from './components/SiteFooter'

function AppShell() {
  const [db, setDB] = useState<DB>(() => loadDB())

  const locale: Locale = db.settings.locale
  const onToggleLocale = () => {
    const nextLocale: Locale = locale === 'en' ? 'hi' : 'en'
    const next = { ...db, settings: { ...db.settings, locale: nextLocale } }
    setDB(next)
    saveDB(next)
  }

  useEffect(() => {
    document.documentElement.lang = locale === 'hi' ? 'hi' : 'en'
  }, [locale])

  const bg = useMemo(
    () =>
      'min-h-screen bg-[radial-gradient(80%_80%_at_10%_0%,rgba(16,185,129,0.16),transparent_60%),radial-gradient(80%_80%_at_90%_10%,rgba(59,130,246,0.15),transparent_55%)]',
    [],
  )

  return (
    <div className={bg}>
      <SiteHeader locale={locale} onToggleLocale={onToggleLocale} />
      <main>
        <Routes>
          <Route path="/" element={<Home db={db} locale={locale} />} />
          <Route path="/about" element={<About db={db} locale={locale} />} />
          <Route path="/development" element={<Development db={db} locale={locale} />} />
          <Route path="/gallery" element={<Gallery db={db} locale={locale} />} />
          <Route path="/gallery/:albumId" element={<AlbumPage db={db} locale={locale} />} />
          <Route path="/updates" element={<Updates db={db} locale={locale} />} />
          <Route path="/contact" element={<Contact db={db} setDB={setDB} locale={locale} />} />
          <Route path="/admin" element={<Admin db={db} setDB={setDB} locale={locale} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
