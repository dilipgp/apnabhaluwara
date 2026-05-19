import { useMemo, useState } from 'react'
import type { DB, Locale, ProjectStatus } from '../lib/storage'
import { formatDate, formatINR } from '../lib/storage'
import { t } from '../lib/i18n'
import { Badge, Card, Container, Section } from '../components/ui'
import { usePageMeta } from '../lib/seo'

function toneForStatus(status: ProjectStatus) {
  if (status === 'Completed') return 'green'
  if (status === 'Ongoing') return 'blue'
  return 'default'
}

export default function Development(props: { db: DB; locale: Locale }) {
  const { db, locale } = props
  usePageMeta(locale === 'hi' ? 'भालूवारा | विकास कार्य' : 'Bhaluwara | Development')
  const [tab, setTab] = useState<ProjectStatus>('Ongoing')

  const list = useMemo(() => db.projects.filter((p) => p.status === tab), [db.projects, tab])

  return (
    <Container>
      <Section>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">{t(locale, 'development.title')}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 md:text-base">{t(locale, 'development.note')}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { label: t(locale, 'development.tabs.completed'), value: 'Completed' as const },
              { label: t(locale, 'development.tabs.ongoing'), value: 'Ongoing' as const },
              { label: t(locale, 'development.tabs.upcoming'), value: 'Upcoming' as const },
            ]
          ).map((it) => (
            <button
              key={it.value}
              onClick={() => setTab(it.value)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                tab === it.value
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {it.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4">
          {list.length === 0 ? (
            <Card className="p-6">
              <div className="text-sm font-semibold text-slate-700">
                {locale === 'hi' ? 'इस श्रेणी में अभी कोई परियोजना नहीं है।' : 'No projects in this category yet.'}
              </div>
            </Card>
          ) : (
            list
              .slice()
              .sort((a, b) => b.lastUpdatedISO.localeCompare(a.lastUpdatedISO))
              .map((p) => (
                <Card key={p.id} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="text-base font-extrabold text-slate-900 md:text-lg">{p.title}</div>
                        <Badge tone={toneForStatus(p.status) as any}>{p.status}</Badge>
                      </div>
                      <div className="mt-2 grid gap-1 text-xs text-slate-600 md:grid-cols-3">
                        <div>
                          <span className="font-semibold text-slate-700">{t(locale, 'development.department')}: </span>
                          {p.department}
                        </div>
                        {p.location && (
                          <div>
                            <span className="font-semibold text-slate-700">{t(locale, 'development.location')}: </span>
                            {p.location}
                          </div>
                        )}
                        <div>
                          <span className="font-semibold text-slate-700">{t(locale, 'development.lastUpdated')}: </span>
                          {formatDate(locale, p.lastUpdatedISO)}
                        </div>
                        {typeof p.budgetINR === 'number' && (
                          <div>
                            <span className="font-semibold text-slate-700">{t(locale, 'development.budget')}: </span>
                            {formatINR(p.budgetINR)}
                          </div>
                        )}
                      </div>
                      <div className="mt-3 text-sm leading-6 text-slate-700">{p.details}</div>
                    </div>

                    {typeof p.progress === 'number' && (
                      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 md:w-72">
                        <div className="text-xs font-semibold text-slate-700">{t(locale, 'development.progress')}</div>
                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-2 rounded-full ${p.status === 'Completed' ? 'bg-emerald-600' : 'bg-blue-600'}`}
                            style={{ width: `${Math.min(100, Math.max(0, p.progress))}%` }}
                          />
                        </div>
                        <div className="mt-2 text-xs font-semibold text-slate-700">{Math.round(p.progress)}%</div>
                      </div>
                    )}
                  </div>
                </Card>
              ))
          )}
        </div>
      </Section>
    </Container>
  )
}
