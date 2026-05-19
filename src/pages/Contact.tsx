import { useMemo, useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import type { DB, Locale } from '../lib/storage'
import { createFeedback, saveDB } from '../lib/storage'
import { t } from '../lib/i18n'
import { Button, Card, Container, Input, Section, Textarea } from '../components/ui'
import { usePageMeta } from '../lib/seo'

export default function Contact(props: { db: DB; setDB: (db: DB) => void; locale: Locale }) {
  const { db, setDB, locale } = props
  usePageMeta(locale === 'hi' ? 'भालूवारा | संपर्क' : 'Bhaluwara | Contact')

  const mapSrc = useMemo(() => {
    const q = encodeURIComponent(db.settings.googleMapsQuery)
    return `https://www.google.com/maps?q=${q}&output=embed`
  }, [db.settings.googleMapsQuery])

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [ward, setWard] = useState('')
  const [message, setMessage] = useState('')
  const [done, setDone] = useState(false)

  const submit = () => {
    if (!name.trim() || !message.trim()) return
    const fb = createFeedback({ name: name.trim(), phone: phone.trim() || undefined, ward: ward.trim() || undefined, message: message.trim() })
    const next = { ...db, feedback: [fb, ...db.feedback] }
    setDB(next)
    saveDB(next)
    setName('')
    setPhone('')
    setWard('')
    setMessage('')
    setDone(true)
    setTimeout(() => setDone(false), 2500)
  }

  return (
    <Container>
      <Section>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">{t(locale, 'contact.title')}</h1>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card className="p-6">
            <div className="text-sm font-extrabold text-slate-900">{t(locale, 'contact.office')}</div>
            <div className="mt-4 grid gap-3 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-emerald-700" />
                <div>
                  <div className="font-semibold text-slate-900">{locale === 'hi' ? db.settings.officeAddressHi : db.settings.officeAddressEn}</div>
                  <div className="mt-1 text-xs text-slate-600">{db.settings.district}, {db.settings.state}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-emerald-700" />
                <div className="font-semibold">{db.settings.officePhone}</div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-emerald-700" />
                <div className="font-semibold">{db.settings.officeEmail}</div>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <iframe title="Map" src={mapSrc} className="h-72 w-full" loading="lazy" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="text-sm font-extrabold text-slate-900">{t(locale, 'contact.feedbackTitle')}</div>
            <div className="mt-4 grid gap-3">
              <div>
                <div className="mb-1 text-xs font-semibold text-slate-600">{t(locale, 'contact.name')} *</div>
                <Input value={name} onChange={setName} placeholder={t(locale, 'contact.name')} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1 text-xs font-semibold text-slate-600">{t(locale, 'contact.phone')}</div>
                  <Input value={phone} onChange={setPhone} placeholder="+91…" />
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold text-slate-600">{t(locale, 'contact.ward')}</div>
                  <Input value={ward} onChange={setWard} placeholder="Ward" />
                </div>
              </div>
              <div>
                <div className="mb-1 text-xs font-semibold text-slate-600">{t(locale, 'contact.message')} *</div>
                <Textarea value={message} onChange={setMessage} placeholder={t(locale, 'contact.message')} rows={6} />
              </div>

              <div className="flex items-center gap-3">
                <Button onClick={submit} disabled={!name.trim() || !message.trim()}>
                  {t(locale, 'contact.submit')}
                </Button>
                {done && <div className="text-sm font-semibold text-emerald-700">{t(locale, 'contact.thanks')}</div>}
              </div>

              <div className="text-xs text-slate-500">
                {locale === 'hi'
                  ? 'यह फॉर्म संदेश को इसी डिवाइस में सेव करता है (डेमो)। भविष्य में इसे आधिकारिक सर्वर से जोड़ा जा सकता है।'
                  : 'This form saves feedback on this device (demo). It can be connected to an official server later.'}
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </Container>
  )
}
