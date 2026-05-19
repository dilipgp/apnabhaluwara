import type { DB, Locale } from '../lib/storage'
import { Card, Container, Section } from '../components/ui'
import { t } from '../lib/i18n'
import { usePageMeta } from '../lib/seo'

export default function About(props: { db: DB; locale: Locale }) {
  const { db, locale } = props
  usePageMeta(locale === 'hi' ? 'भालूवारा | गाँव परिचय' : 'Bhaluwara | About Village')

  return (
    <Container>
      <Section>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">{t(locale, 'about.title')}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 md:text-base">
          {locale === 'hi'
            ? 'यह पेज गाँव के इतिहास, स्थान/जनसांख्यिकी और संस्कृति की संक्षिप्त जानकारी देता है।'
            : 'This page shares a concise overview of the village history, location/demographics, and culture.'}
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card className="p-6 md:col-span-1">
            <div className="text-sm font-extrabold text-slate-900">{t(locale, 'about.historyTitle')}</div>
            <div className="mt-3 text-sm leading-6 text-slate-600">{t(locale, 'about.historyBody')}</div>
          </Card>
          <Card className="p-6 md:col-span-1">
            <div className="text-sm font-extrabold text-slate-900">{t(locale, 'about.locationTitle')}</div>
            <div className="mt-3 text-sm leading-6 text-slate-600">{t(locale, 'about.locationBody')}</div>
          </Card>
          <Card className="p-6 md:col-span-1">
            <div className="text-sm font-extrabold text-slate-900">{t(locale, 'about.cultureTitle')}</div>
            <div className="mt-3 text-sm leading-6 text-slate-600">{t(locale, 'about.cultureBody')}</div>
          </Card>
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
          {locale === 'hi'
            ? 'यदि पंचायत के पास आधिकारिक जनसंख्या, वार्ड-वार आँकड़े, विद्यालय/आंगनवाड़ी सूची आदि उपलब्ध हों, तो इन्हें यहाँ प्रकाशित किया जा सकता है।'
            : 'If official ward-wise demographics, school/anganwadi lists, and public resources are available, they can be published here for easy access.'}
        </div>

        <Card className="mt-6 p-6">
          <div className="text-sm font-extrabold text-slate-900">Panchayat details</div>
          <div className="mt-3 grid gap-3 text-sm text-slate-700 md:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-500">Name</div>
              <div className="mt-1 font-bold text-slate-900">
                {locale === 'hi' ? db.settings.panchayatNameHi : db.settings.panchayatNameEn}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-500">District</div>
              <div className="mt-1 font-bold text-slate-900">{db.settings.district}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-500">State</div>
              <div className="mt-1 font-bold text-slate-900">{db.settings.state}</div>
            </div>
          </div>
        </Card>
      </Section>
    </Container>
  )
}
