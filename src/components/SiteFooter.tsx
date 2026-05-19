import { Link } from 'react-router-dom'
import { Container, Divider } from './ui'

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-slate-200/70 bg-gradient-to-b from-white to-slate-50">
      <Container>
        <div className="py-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="text-lg font-extrabold tracking-tight text-slate-900">Gram Panchayat Bhaluwara</div>
              <div className="mt-2 text-sm text-slate-600">
                Official information hub for residents — development transparency, updates, and community participation.
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Quick links</div>
              <div className="mt-3 grid gap-2 text-sm">
                <Link className="text-slate-600 hover:text-slate-900" to="/development">
                  Development
                </Link>
                <Link className="text-slate-600 hover:text-slate-900" to="/updates">
                  News / Updates
                </Link>
                <Link className="text-slate-600 hover:text-slate-900" to="/gallery">
                  Photo Gallery
                </Link>
                <Link className="text-slate-600 hover:text-slate-900" to="/contact">
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Notes</div>
              <div className="mt-3 text-sm text-slate-600">
                This website can be extended with a secure backend for multi-user publishing. Content is currently stored locally for
                demo and fast offline-friendly performance.
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Divider />
            <div className="mt-6 flex flex-col gap-2 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
              <div>© {new Date().getFullYear()} Gram Panchayat Bhaluwara (Siwan, Bihar)</div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-800">Transparent</span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-800">Mobile-friendly</span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-800">Fast</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
