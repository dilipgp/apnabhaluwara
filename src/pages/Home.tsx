import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, CheckCircle2, Construction, FileText, Image as ImageIcon, Newspaper, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import type { DB, Locale, ProjectItem, UpdateItem } from '../lib/storage'
import { formatDate } from '../lib/storage'
import { t } from '../lib/i18n'
import { Badge, Button, Card, Container, Section } from '../components/ui'
import { usePageMeta } from '../lib/seo'

function takeLatest(updates: UpdateItem[], n: number) {
  return [...updates]
    .sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1) || b.dateISO.localeCompare(a.dateISO))
    .slice(0, n)
}

function snapshot(projects: ProjectItem[]) {
  const completed = projects.filter((p) => p.status === 'Completed').length
  const ongoing = projects.filter((p) => p.status === 'Ongoing').length
  const upcoming = projects.filter((p) => p.status === 'Upcoming').length
  return { completed, ongoing, upcoming }
}

export default function Home(props: { db: DB; locale: Locale }) {
  const { db, locale } = props
  usePageMeta(
    locale === 'hi' ? 'भालूवारा ग्राम पंचायत | होम' : 'Bhaluwara Gram Panchayat | Home',
    'Official information hub for Gram Panchayat Bhaluwara (Siwan, Bihar). Development updates, projects, gallery, and contact.',
  )

  const latest = takeLatest(db.updates, 4)
  const snap = snapshot(db.projects)

  return (
    <div>
      <div className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white">
        <div className="absolute inset-0 opacity-70">
          <div className="absolute -top-24 right-[-80px] h-72 w-72 rounded-full bg-blue-200 blur-3xl" />
          <div className="absolute top-24 left-[-100px] h-72 w-72 rounded-full bg-blue-300 blur-3xl" />
          <div className="absolute -bottom-24 left-[-80px] h-72 w-72 rounded-full bg-emerald-200 blur-3xl" />
          <div className="absolute -bottom-36 right-[-120px] h-80 w-80 rounded-full bg-blue-100 blur-3xl" />
        </div>

        <Container>
          <Section className="relative">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="green">
                    <ShieldCheck className="h-3.5 w-3.5" /> Official
                  </Badge>
                  <Badge tone="blue">Siwan, Bihar</Badge>
                  <Badge>Transparency • Updates • Gallery</Badge>
                </div>

                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                  {t(locale, 'home.heroTitle')}
                </h1>
                <p className="mt-3 text-lg font-semibold text-slate-700 md:text-xl">{t(locale, 'home.heroTagline')}</p>

                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-900">Updates</span>
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-900">Development</span>
                  <span className="rounded-full border border-blue-300 bg-blue-100 px-3 py-1 text-blue-950">Gallery</span>
                  <span className="rounded-full border border-slate-300 bg-slate-900 px-3 py-1 text-white">Contact</span>
                </div>

                <p className="mt-5 max-w-xl text-sm leading-6 text-slate-600 md:text-base">
                  {t(locale, 'home.introBody')}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link to="/updates">
                    <Button>
                      <Newspaper className="h-4 w-4" /> {t(locale, 'home.latestUpdates')}
                    </Button>
                  </Link>
                  <Link to="/development">
                    <Button variant="secondary">
                      <Construction className="h-4 w-4" /> {t(locale, 'home.developmentSnapshot')}
                    </Button>
                  </Link>
                  <Link to="/gallery">
                    <Button variant="ghost" className="border border-slate-200">
                      <ImageIcon className="h-4 w-4" /> {t(locale, 'nav.gallery')} <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>

                <div className="mt-6 text-xs text-slate-500">{t(locale, 'home.transparencyNote')}</div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid gap-4"
              >
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-extrabold text-slate-900">{t(locale, 'home.developmentSnapshot')}</div>
                    <Badge tone="green">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Live
                    </Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-emerald-50 p-3">
                      <div className="text-xs font-semibold text-emerald-900">Completed</div>
                      <div className="mt-1 text-2xl font-extrabold text-emerald-900">{snap.completed}</div>
                    </div>
                    <div className="rounded-xl bg-blue-50 p-3">
                      <div className="text-xs font-semibold text-blue-900">Ongoing</div>
                      <div className="mt-1 text-2xl font-extrabold text-blue-900">{snap.ongoing}</div>
                    </div>
                    <div className="rounded-xl bg-slate-900 p-3">
                      <div className="text-xs font-semibold text-white/85">Upcoming</div>
                      <div className="mt-1 text-2xl font-extrabold text-white">{snap.upcoming}</div>
                    </div>
                  </div>
                  <div className="mt-4 text-xs text-slate-500">
                    Tip: Admin can publish project status, timelines, and photos from a mobile phone.
                  </div>
                </Card>

                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-extrabold text-slate-900">{t(locale, 'home.latestUpdates')}</div>
                    <Link to="/updates" className="text-xs font-semibold text-emerald-700 hover:text-emerald-800">
                      {t(locale, 'common.viewAll')} →
                    </Link>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {latest.map((u) => (
                      <div key={u.id} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
                        <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg bg-slate-50">
                          <FileText className="h-4 w-4 text-slate-700" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="truncate text-sm font-bold text-slate-900">{u.title}</div>
                            {u.pinned && <Badge tone="amber">Pinned</Badge>}
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                            <Calendar className="h-3.5 w-3.5" /> {formatDate(locale, u.dateISO)}
                            <span className="text-slate-300">•</span>
                            <span className="font-medium text-slate-600">{u.category}</span>
                          </div>
                          <div className="mt-2 line-clamp-2 text-xs text-slate-600 md:text-sm">{u.summary}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>
          </Section>
        </Container>
      </div>

      <Container>
        <Section>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-5">
              <div className="text-sm font-extrabold text-slate-900">{t(locale, 'home.quickLinks')}</div>
              <div className="mt-3 grid gap-2 text-sm">
                <Link className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50" to="/about">
                  {t(locale, 'nav.about')}
                </Link>
                <Link
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                  to="/development"
                >
                  {t(locale, 'nav.development')}
                </Link>
                <Link
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                  to="/gallery"
                >
                  {t(locale, 'nav.gallery')}
                </Link>
                <Link className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50" to="/contact">
                  {t(locale, 'nav.contact')}
                </Link>
              </div>
            </Card>

            <Card className="p-5 md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-slate-900">Public services</div>
                  <div className="mt-1 text-xs text-slate-600">Common requests residents raise in Panchayat office</div>
                </div>
                <Badge tone="blue">Fast on slow internet</Badge>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { title: 'Birth/Death certificate guidance', desc: 'Checklist, where to apply, office timings' },
                  { title: 'Water & sanitation complaints', desc: 'Register issues and track follow-up' },
                  { title: 'Road & drainage issues', desc: 'Report damaged roads, clogged drains' },
                  { title: 'Scholarship / scheme support', desc: 'Help desk for forms and status' },
                ].map((it) => (
                  <div key={it.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-sm font-bold text-slate-900">{it.title}</div>
                    <div className="mt-1 text-xs text-slate-600">{it.desc}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Section>
      </Container>
    </div>
  )
}
