import { useMemo, useState } from 'react'
import { Calendar, FileText, Pin } from 'lucide-react'
import type { DB, Locale, UpdateCategory } from '../lib/storage'
import { formatDate } from '../lib/storage'
import { t } from '../lib/i18n'
import { Badge, Card, Container, Input, Section } from '../components/ui'
import { usePageMeta } from '../lib/seo'

export default function Updates(props: { db: DB; locale: Locale }) {
  const { db, locale } = props
  usePageMeta(locale === 'hi' ? 'भालूवारा | समाचार / अपडेट' : 'Bhaluwara | News / Updates')

  const [category, setCategory] = useState<UpdateCategory | 'All'>('All')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const base = db.updates
      .filter((u) => (category === 'All' ? true : u.category === category))
      .filter((u) => {
        const s = `${u.title}\n${u.summary}\n${u.body}`.toLowerCase()
        return s.includes(q.toLowerCase().trim())
      })

    return base.sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1) || b.dateISO.localeCompare(a.dateISO))
  }, [db.updates, category, q])

  return (
    <Container>
      <Section>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">{t(locale, 'updates.title')}</h1>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <Input value={q} onChange={setQ} placeholder={`${t(locale, 'common.search')}…`} />
          </div>
          <div className="md:col-span-1">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="All">{t(locale, 'updates.categories.all')}</option>
              <option value="Announcement">{t(locale, 'updates.categories.Announcement')}</option>
              <option value="Scheme">{t(locale, 'updates.categories.Scheme')}</option>
              <option value="Meeting">{t(locale, 'updates.categories.Meeting')}</option>
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          {list.length === 0 ? (
            <Card className="p-6">
              <div className="text-sm font-semibold text-slate-700">
                {locale === 'hi' ? 'कोई परिणाम नहीं मिला।' : 'No results found.'}
              </div>
            </Card>
          ) : (
            list.map((u) => (
              <Card key={u.id} className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="text-base font-extrabold text-slate-900 md:text-lg">{u.title}</div>
                      {u.pinned && (
                        <Badge tone="amber">
                          <Pin className="h-3.5 w-3.5" /> Pinned
                        </Badge>
                      )}
                      <Badge tone={u.category === 'Announcement' ? 'green' : u.category === 'Scheme' ? 'blue' : 'default'}>
                        {u.category}
                      </Badge>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" /> {formatDate(locale, u.dateISO)}
                    </div>

                    <div className="mt-3 text-sm leading-6 text-slate-700">{u.body}</div>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-50">
                    <FileText className="h-5 w-5 text-slate-700" />
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </Section>
    </Container>
  )
}
