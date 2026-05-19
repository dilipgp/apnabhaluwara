export type Locale = 'en' | 'hi'

export type UpdateCategory = 'Announcement' | 'Scheme' | 'Meeting'
export type ProjectStatus = 'Completed' | 'Ongoing' | 'Upcoming'
export type GalleryCategory = 'Events' | 'Development' | 'Festivals' | 'People' | 'Nature'

export type UpdateItem = {
  id: string
  title: string
  category: UpdateCategory
  dateISO: string
  summary: string
  body: string
  pinned?: boolean
}

export type ProjectItem = {
  id: string
  title: string
  status: ProjectStatus
  department: string
  startISO?: string
  endISO?: string
  progress?: number
  budgetINR?: number
  location?: string
  details: string
  lastUpdatedISO: string
}

export type GalleryAlbum = {
  id: string
  title: string
  category: GalleryCategory
  description?: string
  coverImageId?: string
  createdISO: string
  updatedISO: string
}

export type GalleryImage = {
  id: string
  albumId: string
  title?: string
  dateISO?: string
  tags?: string[]
  width?: number
  height?: number
  dataUrl: string
  createdISO: string
}

export type FeedbackItem = {
  id: string
  name: string
  phone?: string
  ward?: string
  message: string
  createdISO: string
}

export type SiteSettings = {
  locale: Locale
  panchayatNameEn: string
  panchayatNameHi: string
  district: string
  state: string
  taglineEn: string
  taglineHi: string
  officeAddressEn: string
  officeAddressHi: string
  officePhone: string
  officeEmail: string
  googleMapsQuery: string
}

export type DB = {
  version: number
  settings: SiteSettings
  updates: UpdateItem[]
  projects: ProjectItem[]
  albums: GalleryAlbum[]
  images: GalleryImage[]
  feedback: FeedbackItem[]
}

const STORAGE_KEY = 'gp_bhaluwara_db_v1'

function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`
}

export function formatINR(value?: number) {
  if (value === undefined || value === null || Number.isNaN(value)) return ''
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
}

export function formatDate(locale: Locale, iso: string) {
  const d = new Date(iso)
  const loc = locale === 'hi' ? 'hi-IN' : 'en-IN'
  return new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'short', day: '2-digit' }).format(d)
}

export function loadDB(): DB {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try {
      return JSON.parse(raw) as DB
    } catch {
      // fallthrough
    }
  }

  const now = new Date().toISOString()
  const seed: DB = {
    version: 1,
    settings: {
      locale: 'en',
      panchayatNameEn: 'Gram Panchayat Bhaluwara',
      panchayatNameHi: 'ग्राम पंचायत भालूवारा',
      district: 'Siwan',
      state: 'Bihar',
      taglineEn: 'Bhaluwara — Growing Together',
      taglineHi: 'भालूवारा — साथ मिलकर विकास',
      officeAddressEn: 'Panchayat Bhawan, Bhaluwara, Siwan, Bihar, India',
      officeAddressHi: 'पंचायत भवन, भालूवारा, सिवान, बिहार, भारत',
      officePhone: '+91 00000 00000',
      officeEmail: 'bhaluwara.panchayat@example.com',
      googleMapsQuery: 'Gram Panchayat Bhaluwara Siwan Bihar',
    },
    updates: [
      {
        id: uid('upd'),
        title: 'Monthly Gram Sabha Meeting – Agenda & Notes',
        category: 'Meeting',
        dateISO: now,
        summary: 'Agenda includes sanitation drive review, water supply status, and new road proposal submissions.',
        body: 'Residents are invited to participate. Key notes: (1) Drain cleaning schedule approved. (2) Handpump repair list finalized. (3) Road patchwork priority areas recorded.',
        pinned: true,
      },
      {
        id: uid('upd'),
        title: 'Government Scheme Update: PMAY (Gramin) Support Desk',
        category: 'Scheme',
        dateISO: now,
        summary: 'Help desk available at Panchayat Bhawan for document verification and application status.',
        body: 'Bring Aadhaar, ration card, and bank passbook. Office hours: 10:00 AM – 4:00 PM (working days).',
      },
      {
        id: uid('upd'),
        title: 'Village Announcement: Water Tank Cleaning Schedule',
        category: 'Announcement',
        dateISO: now,
        summary: 'Routine cleaning will take place this week. Water supply may be interrupted for short durations.',
        body: 'Please store drinking water in advance. We appreciate your cooperation.',
      },
    ],
    projects: [
      {
        id: uid('prj'),
        title: 'PCC Road Repair – Main Bazaar to School',
        status: 'Ongoing',
        department: 'Rural Works / Panchayat',
        startISO: now,
        progress: 55,
        budgetINR: 850000,
        location: 'Main road segment near school gate',
        details: 'Work includes patch repair, side drainage improvement, and safety markings near the school.',
        lastUpdatedISO: now,
      },
      {
        id: uid('prj'),
        title: 'Solar Street Light Installation – Ward 3 & 4',
        status: 'Upcoming',
        department: 'Energy / Panchayat',
        progress: 0,
        budgetINR: 420000,
        location: 'Ward 3 & Ward 4',
        details: 'Installation of solar street lights at identified dark spots and intersections for improved safety.',
        lastUpdatedISO: now,
      },
      {
        id: uid('prj'),
        title: 'Handpump Repair & Water Quality Testing Drive',
        status: 'Completed',
        department: 'PHED / Panchayat',
        endISO: now,
        progress: 100,
        budgetINR: 120000,
        location: 'All wards (priority list)',
        details: 'Repairs completed for non-functional handpumps. Basic water quality tests conducted and recorded.',
        lastUpdatedISO: now,
      },
    ],
    albums: [
      {
        id: uid('alb'),
        title: 'Festivals',
        category: 'Festivals',
        description: 'Community celebrations and cultural moments.',
        createdISO: now,
        updatedISO: now,
      },
      {
        id: uid('alb'),
        title: 'Development Works',
        category: 'Development',
        description: 'Photos documenting completed and ongoing work.',
        createdISO: now,
        updatedISO: now,
      },
      {
        id: uid('alb'),
        title: 'Village Events',
        category: 'Events',
        description: 'Meetings, drives, and public participation.',
        createdISO: now,
        updatedISO: now,
      },
    ],
    images: [],
    feedback: [],
  }

  saveDB(seed)
  return seed
}

export function saveDB(db: DB) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
}

export function resetDB() {
  localStorage.removeItem(STORAGE_KEY)
}

export function createUpdate(input: Omit<UpdateItem, 'id'>): UpdateItem {
  return { ...input, id: uid('upd') }
}

export function createProject(input: Omit<ProjectItem, 'id' | 'lastUpdatedISO'>): ProjectItem {
  return { ...input, id: uid('prj'), lastUpdatedISO: new Date().toISOString() }
}

export function createAlbum(input: Omit<GalleryAlbum, 'id' | 'createdISO' | 'updatedISO'>): GalleryAlbum {
  const now = new Date().toISOString()
  return { ...input, id: uid('alb'), createdISO: now, updatedISO: now }
}

export function createImage(input: Omit<GalleryImage, 'id' | 'createdISO'>): GalleryImage {
  return { ...input, id: uid('img'), createdISO: new Date().toISOString() }
}

export function createFeedback(input: Omit<FeedbackItem, 'id' | 'createdISO'>): FeedbackItem {
  return { ...input, id: uid('fb'), createdISO: new Date().toISOString() }
}

export async function fileToDataUrl(file: File, maxDimension = 2200, quality = 0.85): Promise<{ dataUrl: string; width: number; height: number }>{
  const img = document.createElement('img')
  const url = URL.createObjectURL(file)
  img.src = url

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve()
    img.onerror = () => reject(new Error('Could not load image'))
  })

  const w = img.naturalWidth
  const h = img.naturalHeight

  const scale = Math.min(1, maxDimension / Math.max(w, h))
  const tw = Math.round(w * scale)
  const th = Math.round(h * scale)

  const canvas = document.createElement('canvas')
  canvas.width = tw
  canvas.height = th
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas not supported')

  ctx.drawImage(img, 0, 0, tw, th)
  const dataUrl = canvas.toDataURL('image/jpeg', quality)

  URL.revokeObjectURL(url)

  return { dataUrl, width: tw, height: th }
}
