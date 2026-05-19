import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Images } from 'lucide-react'
import type { DB, Locale } from '../lib/storage'
import { t } from '../lib/i18n'
import { Badge, Button, Card, Container, Section } from '../components/ui'
import { usePageMeta } from '../lib/seo'

export default function Gallery(props: { db: DB; locale: Locale }) {
  const { db, locale } = props
  usePageMeta(locale === 'hi' ? 'भालूवारा | फोटो गैलरी' : 'Bhaluwara | Photo Gallery')

  const [category, setCategory] = useState<string>('All')

  const categories = useMemo(() => {
    const set = new Set(db.albums.map((a) => a.category))
    return ['All', ...Array.from(set)]
  }, [db.albums])

  const albums = useMemo(() => {
    const base = db.albums
      .filter((a) => (category === 'All' ? true : a.category === category))
      .slice()
      .sort((a, b) => b.updatedISO.localeCompare(a.updatedISO))
    return base
  }, [db.albums, category])

  const imagesByAlbum = useMemo(() => {
    const map = new Map<string, number>()
    for (const im of db.images) map.set(im.albumId, (map.get(im.albumId) ?? 0) + 1)
    return map
  }, [db.images])

  const coverFor = (albumId: string) => {
    const album = db.albums.find((a) => a.id === albumId)
    if (album?.coverImageId) {
      const img = db.images.find((i) => i.id === album.coverImageId)
      if (img) return img.dataUrl
    }
    const first = db.images.find((i) => i.albumId === albumId)
    return first?.dataUrl
  }

  return (
    <Container>
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">{t(locale, 'gallery.title')}</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 md:text-base">
              {locale === 'hi'
                ? 'एल्बम के अनुसार फोटो व्यवस्थित हैं। एडमिन पैनल से बड़े पैमाने पर फोटो अपलोड किया जा सकता है।'
                : 'Photos are organized by albums. Bulk uploads are supported from the Admin panel.'}
            </p>
          </div>
          <Link to="/admin?tab=gallery">
            <Button>
              <Camera className="h-4 w-4" /> {t(locale, 'gallery.manage')}
            </Button>
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                category === c
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {albums.length === 0 ? (
          <Card className="mt-6 p-6">
            <div className="text-sm font-semibold text-slate-700">{t(locale, 'gallery.empty')}</div>
          </Card>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((a) => {
              const cover = coverFor(a.id)
              const count = imagesByAlbum.get(a.id) ?? 0
              return (
                <Link key={a.id} to={`/gallery/${a.id}`} className="group">
                  <Card className="overflow-hidden">
                    <div className="aspect-[16/10] w-full bg-slate-100">
                      {cover ? (
                        <img src={cover} alt={a.title} className="h-full w-full object-cover transition group-hover:scale-[1.02]" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-slate-500">
                          <Images className="h-7 w-7" />
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-extrabold text-slate-900">{a.title}</div>
                          <div className="mt-1 text-xs text-slate-600">{a.description ?? ''}</div>
                        </div>
                        <Badge tone="blue">{count} photos</Badge>
                      </div>
                      <div className="mt-3 text-xs font-semibold text-slate-500">Category: {a.category}</div>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </Section>
    </Container>
  )
}
