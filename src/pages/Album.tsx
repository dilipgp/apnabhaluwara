import { useMemo, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Download, Image as ImageIcon, Search, X } from 'lucide-react'
import type { DB, Locale } from '../lib/storage'
import { Button, Card, Container, Input, Section } from '../components/ui'
import { usePageMeta } from '../lib/seo'

export default function AlbumPage(props: { db: DB; locale: Locale }) {
  const { db, locale } = props
  const { albumId } = useParams()
  const nav = useNavigate()

  const album = db.albums.find((a) => a.id === albumId)
  usePageMeta(
    album ? `${album.title} | Gallery` : 'Gallery Album',
    album?.description ?? 'Village photo gallery album',
  )

  const [q, setQ] = useState('')
  const [lightboxId, setLightboxId] = useState<string | null>(null)

  const images = useMemo(() => {
    if (!album) return []
    return db.images
      .filter((im) => im.albumId === album.id)
      .filter((im) => {
        const s = `${im.title ?? ''} ${(im.tags ?? []).join(' ')}`.toLowerCase()
        return s.includes(q.toLowerCase().trim())
      })
      .slice()
      .sort((a, b) => b.createdISO.localeCompare(a.createdISO))
  }, [album, db.images, q])

  const activeIndex = lightboxId ? images.findIndex((i) => i.id === lightboxId) : -1
  const active = activeIndex >= 0 ? images[activeIndex] : null

  const download = (dataUrl: string, fileName = 'photo.jpg') => {
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  if (!album) {
    return (
      <Container>
        <Section>
          <Button variant="ghost" onClick={() => nav(-1)}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Card className="mt-6 p-6">
            <div className="text-sm font-semibold text-slate-700">Album not found.</div>
          </Card>
        </Section>
      </Container>
    )
  }

  return (
    <Container>
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Link to="/gallery" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800">
              <ArrowLeft className="h-4 w-4" /> {locale === 'hi' ? 'गैलरी' : 'Gallery'}
            </Link>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">{album.title}</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 md:text-base">{album.description ?? ''}</p>
          </div>
          <div className="w-full max-w-md">
            <Input value={q} onChange={setQ} placeholder={`${Search.name ? '' : ''}${'Search photos…'}`} />
          </div>
        </div>

        {images.length === 0 ? (
          <Card className="mt-6 p-6">
            <div className="text-sm font-semibold text-slate-700">
              {locale === 'hi' ? 'इस एल्बम में अभी फोटो नहीं है।' : 'No photos in this album yet.'}
            </div>
          </Card>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((im) => (
              <button
                key={im.id}
                onClick={() => setLightboxId(im.id)}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
              >
                <img
                  src={im.dataUrl}
                  alt={im.title ?? 'Photo'}
                  loading="lazy"
                  className="h-full w-full object-cover transition group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-2 opacity-0 transition group-hover:opacity-100">
                  <div className="truncate text-left text-xs font-semibold text-white">{im.title ?? 'Photo'}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {active && (
          <div className="fixed inset-0 z-50 bg-black/80 p-4" role="dialog" aria-modal="true">
            <div className="mx-auto flex h-full max-w-5xl flex-col">
              <div className="flex items-center justify-between gap-2 py-3">
                <div className="min-w-0 text-sm font-semibold text-white">{active.title ?? 'Photo'}</div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" onClick={() => download(active.dataUrl, `${album.title}.jpg`)}>
                    <Download className="h-4 w-4" /> Download
                  </Button>
                  <Button variant="ghost" onClick={() => setLightboxId(null)}>
                    <X className="h-4 w-4" /> Close
                  </Button>
                </div>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-black">
                <img src={active.dataUrl} alt={active.title ?? 'Photo'} className="max-h-full max-w-full object-contain" />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-white/80">
                <button
                  className="rounded-lg bg-white/10 px-3 py-2 font-semibold hover:bg-white/15"
                  onClick={() => setLightboxId(images[Math.max(0, activeIndex - 1)].id)}
                  disabled={activeIndex <= 0}
                >
                  Prev
                </button>
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" /> {activeIndex + 1}/{images.length}
                </div>
                <button
                  className="rounded-lg bg-white/10 px-3 py-2 font-semibold hover:bg-white/15"
                  onClick={() => setLightboxId(images[Math.min(images.length - 1, activeIndex + 1)].id)}
                  disabled={activeIndex >= images.length - 1}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </Section>
    </Container>
  )
}
