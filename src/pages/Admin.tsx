import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Download, Upload, Trash2, Plus, Image as ImageIcon, FileText, Construction, Settings } from 'lucide-react'
import type { DB, GalleryCategory, Locale, ProjectStatus, UpdateCategory } from '../lib/storage'
import {
  createAlbum,
  createImage,
  createProject,
  createUpdate,
  fileToDataUrl,
  resetDB,
  saveDB,
} from '../lib/storage'
import { t } from '../lib/i18n'
import { Badge, Button, Card, Container, Divider, Input, Section, Textarea } from '../components/ui'
import { usePageMeta } from '../lib/seo'

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export default function Admin(props: { db: DB; setDB: (db: DB) => void; locale: Locale }) {
  const { db, setDB, locale } = props
  usePageMeta(locale === 'hi' ? 'एडमिन | भालूवारा' : 'Admin | Bhaluwara')

  const [params, setParams] = useSearchParams()
  const tabParam = params.get('tab')
  const [tab, setTab] = useState<'updates' | 'projects' | 'gallery' | 'settings' | 'export'>((tabParam as any) ?? 'updates')

  useEffect(() => {
    const tval = (tabParam as any) ?? 'updates'
    setTab(tval)
  }, [tabParam])

  const switchTab = (next: typeof tab) => {
    setParams((p) => {
      p.set('tab', next)
      return p
    })
  }

  const updateCounts = useMemo(() => {
    const m = new Map<string, number>()
    for (const u of db.updates) m.set(u.category, (m.get(u.category) ?? 0) + 1)
    return m
  }, [db.updates])

  const projectCounts = useMemo(() => {
    const m = new Map<string, number>()
    for (const p of db.projects) m.set(p.status, (m.get(p.status) ?? 0) + 1)
    return m
  }, [db.projects])

  // Updates form
  const [uTitle, setUTitle] = useState('')
  const [uCategory, setUCategory] = useState<UpdateCategory>('Announcement')
  const [uSummary, setUSummary] = useState('')
  const [uBody, setUBody] = useState('')
  const [uPinned, setUPinned] = useState(false)

  // Projects form
  const [pTitle, setPTitle] = useState('')
  const [pStatus, setPStatus] = useState<ProjectStatus>('Ongoing')
  const [pDepartment, setPDepartment] = useState('Panchayat')
  const [pLocation, setPLocation] = useState('')
  const [pBudget, setPBudget] = useState('')
  const [pProgress, setPProgress] = useState('')
  const [pDetails, setPDetails] = useState('')

  // Gallery
  const [aTitle, setATitle] = useState('')
  const [aCategory, setACategory] = useState<GalleryCategory>('Events')
  const [aDescription, setADescription] = useState('')

  const [selectedAlbumId, setSelectedAlbumId] = useState<string>(() => db.albums[0]?.id ?? '')
  useEffect(() => {
    if (!selectedAlbumId && db.albums[0]?.id) setSelectedAlbumId(db.albums[0].id)
  }, [db.albums, selectedAlbumId])

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadNote, setUploadNote] = useState<string>('')

  // Settings
  const [phone, setPhone] = useState(db.settings.officePhone)
  const [email, setEmail] = useState(db.settings.officeEmail)
  const [mapsQuery, setMapsQuery] = useState(db.settings.googleMapsQuery)

  const commit = (next: DB) => {
    setDB(next)
    saveDB(next)
  }

  const addUpdate = () => {
    if (!uTitle.trim() || !uBody.trim()) return
    const item = createUpdate({
      title: uTitle.trim(),
      category: uCategory,
      dateISO: new Date().toISOString(),
      summary: uSummary.trim() || uBody.trim().slice(0, 120),
      body: uBody.trim(),
      pinned: uPinned,
    })
    commit({ ...db, updates: [item, ...db.updates] })
    setUTitle('')
    setUSummary('')
    setUBody('')
    setUPinned(false)
  }

  const deleteUpdate = (id: string) => {
    commit({ ...db, updates: db.updates.filter((u) => u.id !== id) })
  }

  const addProject = () => {
    if (!pTitle.trim() || !pDetails.trim()) return
    const item = createProject({
      title: pTitle.trim(),
      status: pStatus,
      department: pDepartment.trim() || 'Panchayat',
      location: pLocation.trim() || undefined,
      budgetINR: pBudget.trim() ? Number(pBudget.trim()) : undefined,
      progress: pProgress.trim() ? Number(pProgress.trim()) : pStatus === 'Completed' ? 100 : undefined,
      details: pDetails.trim(),
      startISO: pStatus !== 'Completed' ? new Date().toISOString() : undefined,
      endISO: pStatus === 'Completed' ? new Date().toISOString() : undefined,
    })
    commit({ ...db, projects: [item, ...db.projects] })
    setPTitle('')
    setPLocation('')
    setPBudget('')
    setPProgress('')
    setPDetails('')
  }

  const deleteProject = (id: string) => {
    commit({ ...db, projects: db.projects.filter((p) => p.id !== id) })
  }

  const addAlbum = () => {
    if (!aTitle.trim()) return
    const alb = createAlbum({ title: aTitle.trim(), category: aCategory, description: aDescription.trim() || undefined })
    commit({ ...db, albums: [alb, ...db.albums] })
    setATitle('')
    setADescription('')
    setSelectedAlbumId(alb.id)
  }

  const deleteAlbum = (id: string) => {
    const remaining = db.albums.filter((a) => a.id !== id)
    const remainingImages = db.images.filter((im) => im.albumId !== id)
    commit({ ...db, albums: remaining, images: remainingImages })
    if (selectedAlbumId === id) setSelectedAlbumId(remaining[0]?.id ?? '')
  }

  const setCover = (albumId: string, imageId: string) => {
    commit({
      ...db,
      albums: db.albums.map((a) => (a.id === albumId ? { ...a, coverImageId: imageId, updatedISO: new Date().toISOString() } : a)),
    })
  }

  const deleteImage = (id: string) => {
    commit({ ...db, images: db.images.filter((im) => im.id !== id) })
    // remove cover reference if needed
    commit({
      ...db,
      albums: db.albums.map((a) => (a.coverImageId === id ? { ...a, coverImageId: undefined } : a)),
      images: db.images.filter((im) => im.id !== id),
    })
  }

  const uploadFiles = async (files: FileList | null) => {
    if (!files || !selectedAlbumId) return
    setUploading(true)
    setUploadNote('')

    const max = 80 // limit per batch to keep memory stable
    const chosen = Array.from(files).slice(0, max)
    if (files.length > max) setUploadNote(`Uploading first ${max} photos (batch limit). You can upload remaining in next batch.`)

    try {
      const out = [] as any[]
      for (let i = 0; i < chosen.length; i++) {
        const f = chosen[i]
        const { dataUrl, width, height } = await fileToDataUrl(f)
        out.push(
          createImage({
            albumId: selectedAlbumId,
            title: f.name.replace(/\.[^/.]+$/, ''),
            dataUrl,
            width,
            height,
            createdISO: new Date().toISOString(),
          } as any),
        )
      }
      const now = new Date().toISOString()
      commit({
        ...db,
        images: [...out, ...db.images],
        albums: db.albums.map((a) => (a.id === selectedAlbumId ? { ...a, updatedISO: now } : a)),
      })
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const saveSettings = () => {
    commit({
      ...db,
      settings: {
        ...db.settings,
        officePhone: phone,
        officeEmail: email,
        googleMapsQuery: mapsQuery,
      },
    })
  }

  const doExport = () => {
    downloadText('bhaluwara-panchayat-data.json', JSON.stringify(db, null, 2))
  }

  const importRef = useRef<HTMLInputElement | null>(null)
  const doImport = async (file: File | null) => {
    if (!file) return
    const text = await file.text()
    const parsed = JSON.parse(text) as DB
    commit(parsed)
    if (importRef.current) importRef.current.value = ''
  }

  const doReset = () => {
    resetDB()
    window.location.reload()
  }

  const albums = db.albums.slice().sort((a, b) => b.updatedISO.localeCompare(a.updatedISO))
  const selectedAlbum = albums.find((a) => a.id === selectedAlbumId)
  const albumImages = selectedAlbum ? db.images.filter((im) => im.albumId === selectedAlbum.id) : []

  return (
    <Container>
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">{t(locale, 'admin.title')}</h1>
            <div className="mt-2 max-w-3xl text-sm text-slate-600">{t(locale, 'admin.subtitle')}</div>
          </div>
          <Badge tone="amber">Local-only admin</Badge>
        </div>

        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {t(locale, 'admin.warning')}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => switchTab('updates')}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              tab === 'updates' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4" /> {t(locale, 'admin.sections.updates')} ({db.updates.length})
            </span>
          </button>
          <button
            onClick={() => switchTab('projects')}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              tab === 'projects' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Construction className="h-4 w-4" /> {t(locale, 'admin.sections.projects')} ({db.projects.length})
            </span>
          </button>
          <button
            onClick={() => switchTab('gallery')}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              tab === 'gallery' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <ImageIcon className="h-4 w-4" /> {t(locale, 'admin.sections.gallery')} ({db.images.length})
            </span>
          </button>
          <button
            onClick={() => switchTab('settings')}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              tab === 'settings' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Settings className="h-4 w-4" /> {t(locale, 'admin.sections.settings')}
            </span>
          </button>
          <button
            onClick={() => switchTab('export')}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              tab === 'export' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Download className="h-4 w-4" /> {t(locale, 'admin.sections.export')}
            </span>
          </button>
        </div>

        {tab === 'updates' && (
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Card className="p-6 lg:col-span-1">
              <div className="flex items-center justify-between">
                <div className="text-sm font-extrabold text-slate-900">Create update</div>
                <Badge tone="blue">{updateCounts.get('Announcement') ?? 0} announcements</Badge>
              </div>
              <div className="mt-4 grid gap-3">
                <Input value={uTitle} onChange={setUTitle} placeholder="Title" />
                <select
                  value={uCategory}
                  onChange={(e) => setUCategory(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm"
                >
                  <option value="Announcement">Announcement</option>
                  <option value="Scheme">Scheme</option>
                  <option value="Meeting">Meeting notes</option>
                </select>
                <Textarea value={uSummary} onChange={setUSummary} placeholder="Short summary (optional)" rows={3} />
                <Textarea value={uBody} onChange={setUBody} placeholder="Full details" rows={6} />
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <input type="checkbox" checked={uPinned} onChange={(e) => setUPinned(e.target.checked)} /> Pin to top
                </label>
                <Button onClick={addUpdate} disabled={!uTitle.trim() || !uBody.trim()}>
                  <Plus className="h-4 w-4" /> Publish
                </Button>
              </div>
            </Card>

            <Card className="p-6 lg:col-span-2">
              <div className="text-sm font-extrabold text-slate-900">Recent updates</div>
              <div className="mt-4 grid gap-3">
                {db.updates
                  .slice()
                  .sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1) || b.dateISO.localeCompare(a.dateISO))
                  .slice(0, 20)
                  .map((u) => (
                    <div key={u.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="truncate text-sm font-extrabold text-slate-900">{u.title}</div>
                          {u.pinned && <Badge tone="amber">Pinned</Badge>}
                          <Badge tone={u.category === 'Announcement' ? 'green' : u.category === 'Scheme' ? 'blue' : 'default'}>
                            {u.category}
                          </Badge>
                        </div>
                        <div className="mt-1 text-xs text-slate-600">{u.summary}</div>
                      </div>
                      <Button variant="ghost" onClick={() => deleteUpdate(u.id)} className="text-rose-700 hover:bg-rose-50">
                        <Trash2 className="h-4 w-4" /> Delete
                      </Button>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'projects' && (
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Card className="p-6 lg:col-span-1">
              <div className="flex items-center justify-between">
                <div className="text-sm font-extrabold text-slate-900">Add project</div>
                <Badge tone="green">{projectCounts.get('Completed') ?? 0} completed</Badge>
              </div>
              <div className="mt-4 grid gap-3">
                <Input value={pTitle} onChange={setPTitle} placeholder="Project title" />
                <select
                  value={pStatus}
                  onChange={(e) => setPStatus(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm"
                >
                  <option value="Completed">Completed</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
                <Input value={pDepartment} onChange={setPDepartment} placeholder="Department" />
                <Input value={pLocation} onChange={setPLocation} placeholder="Location (optional)" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input value={pBudget} onChange={setPBudget} placeholder="Budget (INR)" type="number" />
                  <Input value={pProgress} onChange={setPProgress} placeholder="Progress %" type="number" />
                </div>
                <Textarea value={pDetails} onChange={setPDetails} placeholder="Details" rows={6} />
                <Button onClick={addProject} disabled={!pTitle.trim() || !pDetails.trim()}>
                  <Plus className="h-4 w-4" /> Save
                </Button>
              </div>
            </Card>

            <Card className="p-6 lg:col-span-2">
              <div className="text-sm font-extrabold text-slate-900">Projects list</div>
              <div className="mt-4 grid gap-3">
                {db.projects
                  .slice()
                  .sort((a, b) => b.lastUpdatedISO.localeCompare(a.lastUpdatedISO))
                  .slice(0, 30)
                  .map((p) => (
                    <div key={p.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="truncate text-sm font-extrabold text-slate-900">{p.title}</div>
                          <Badge tone={p.status === 'Completed' ? 'green' : p.status === 'Ongoing' ? 'blue' : 'default'}>
                            {p.status}
                          </Badge>
                        </div>
                        <div className="mt-1 text-xs text-slate-600">{p.details}</div>
                      </div>
                      <Button variant="ghost" onClick={() => deleteProject(p.id)} className="text-rose-700 hover:bg-rose-50">
                        <Trash2 className="h-4 w-4" /> Delete
                      </Button>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'gallery' && (
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Card className="p-6 lg:col-span-1">
              <div className="text-sm font-extrabold text-slate-900">Albums</div>
              <div className="mt-4 grid gap-2">
                <div className="grid gap-2">
                  <Input value={aTitle} onChange={setATitle} placeholder="Album title" />
                  <select
                    value={aCategory}
                    onChange={(e) => setACategory(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm"
                  >
                    <option value="Events">Events</option>
                    <option value="Development">Development work</option>
                    <option value="Festivals">Festivals</option>
                    <option value="People">People</option>
                    <option value="Nature">Nature</option>
                  </select>
                  <Textarea value={aDescription} onChange={setADescription} placeholder="Description (optional)" rows={3} />
                  <Button onClick={addAlbum} disabled={!aTitle.trim()}>
                    <Plus className="h-4 w-4" /> {t(locale, 'gallery.createAlbum')}
                  </Button>
                </div>

                <Divider />

                <div className="grid gap-2">
                  <div className="text-xs font-semibold text-slate-600">Select album</div>
                  <select
                    value={selectedAlbumId}
                    onChange={(e) => setSelectedAlbumId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm"
                  >
                    {albums.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.title} ({db.images.filter((im) => im.albumId === a.id).length})
                      </option>
                    ))}
                  </select>

                  {selectedAlbum && (
                    <Button
                      variant="danger"
                      onClick={() => deleteAlbum(selectedAlbum.id)}
                      className="justify-center"
                      disabled={albums.length <= 1}
                    >
                      <Trash2 className="h-4 w-4" /> Delete album
                    </Button>
                  )}

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                    Robust uploads: choose multiple photos from your phone. Images are compressed automatically for fast loading.
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-slate-900">Upload photos</div>
                  <div className="mt-1 text-xs text-slate-600">
                    {selectedAlbum ? `Album: ${selectedAlbum.title}` : 'Select an album to upload'}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => uploadFiles(e.target.files)}
                    className="block w-full max-w-xs text-sm file:mr-3 file:rounded-xl file:border-0 file:bg-emerald-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-emerald-700"
                    disabled={!selectedAlbumId || uploading}
                  />
                  <Button
                    variant="ghost"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={!selectedAlbumId || uploading}
                    className="border border-slate-200"
                  >
                    <Upload className="h-4 w-4" /> Choose files
                  </Button>
                </div>
              </div>

              {uploading && <div className="mt-3 text-sm font-semibold text-blue-700">Uploading… please wait</div>}
              {uploadNote && <div className="mt-3 text-xs font-semibold text-slate-600">{uploadNote}</div>}

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {albumImages
                  .slice()
                  .sort((a, b) => b.createdISO.localeCompare(a.createdISO))
                  .slice(0, 60)
                  .map((im) => (
                    <div key={im.id} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                      <img src={im.dataUrl} alt={im.title ?? 'Photo'} loading="lazy" className="h-32 w-full object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                        <div className="truncate text-xs font-semibold text-white">{im.title ?? 'Photo'}</div>
                      </div>
                      <div className="absolute right-2 top-2 flex gap-2 opacity-0 transition group-hover:opacity-100">
                        <button
                          onClick={() => setCover(selectedAlbumId, im.id)}
                          className="rounded-lg bg-white/90 px-2 py-1 text-xs font-bold text-slate-900"
                          title="Set as cover"
                        >
                          Cover
                        </button>
                        <button
                          onClick={() => deleteImage(im.id)}
                          className="rounded-lg bg-white/90 px-2 py-1 text-xs font-bold text-rose-700"
                          title="Delete"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
              </div>

              <div className="mt-4 text-xs text-slate-500">
                Showing latest 60 images for performance. All uploaded images remain stored and visible on the Gallery page.
              </div>
            </Card>
          </div>
        )}

        {tab === 'settings' && (
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Card className="p-6">
              <div className="text-sm font-extrabold text-slate-900">Contact settings</div>
              <div className="mt-4 grid gap-3">
                <div>
                  <div className="mb-1 text-xs font-semibold text-slate-600">Office phone</div>
                  <Input value={phone} onChange={setPhone} placeholder="+91…" />
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold text-slate-600">Office email</div>
                  <Input value={email} onChange={setEmail} placeholder="example@…" />
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold text-slate-600">Google Maps query</div>
                  <Input value={mapsQuery} onChange={setMapsQuery} placeholder="Gram Panchayat Bhaluwara Siwan Bihar" />
                </div>
                <Button onClick={saveSettings}>Save settings</Button>
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-extrabold text-slate-900">Device feedback inbox (demo)</div>
              <div className="mt-2 text-xs text-slate-600">Saved locally in this browser.</div>
              <div className="mt-4 grid gap-3">
                {db.feedback.slice(0, 12).map((f) => (
                  <div key={f.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm font-extrabold text-slate-900">{f.name}</div>
                      <div className="text-xs text-slate-500">{new Date(f.createdISO).toLocaleString()}</div>
                    </div>
                    <div className="mt-2 text-xs text-slate-600">{f.phone ? `Phone: ${f.phone}` : ''} {f.ward ? `• Ward: ${f.ward}` : ''}</div>
                    <div className="mt-2 text-sm text-slate-700">{f.message}</div>
                  </div>
                ))}
                {db.feedback.length === 0 && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    No feedback yet.
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}

        {tab === 'export' && (
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Card className="p-6">
              <div className="text-sm font-extrabold text-slate-900">Backup</div>
              <div className="mt-2 text-sm text-slate-600">Export the entire site content as a JSON file.</div>
              <div className="mt-4">
                <Button onClick={doExport}>
                  <Download className="h-4 w-4" /> {t(locale, 'admin.exportBtn')}
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-extrabold text-slate-900">Restore</div>
              <div className="mt-2 text-sm text-slate-600">Import a previously exported JSON backup.</div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <input
                  ref={importRef}
                  type="file"
                  accept="application/json"
                  onChange={(e) => doImport(e.target.files?.[0] ?? null)}
                  className="block w-full max-w-xs text-sm file:mr-3 file:rounded-xl file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
                />
                <Button variant="ghost" onClick={() => importRef.current?.click()} className="border border-slate-200">
                  <Upload className="h-4 w-4" /> {t(locale, 'admin.importBtn')}
                </Button>
              </div>
            </Card>

            <Card className="p-6 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-slate-900">Reset demo data</div>
                  <div className="mt-1 text-xs text-slate-600">Clears local storage and reloads seed content.</div>
                </div>
                <Button variant="danger" onClick={doReset}>
                  <Trash2 className="h-4 w-4" /> {t(locale, 'admin.resetBtn')}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </Section>
    </Container>
  )
}
