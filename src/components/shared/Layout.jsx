import { Link, useLocation } from 'react-router-dom'
import { Zap } from 'lucide-react'
import usePageMeta from '../../hooks/usePageMeta'
import { AUTHOR, EXPERTMATCH_URL } from '../../seo/site'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About' },
]

export default function Layout({ children }) {
  const { pathname } = useLocation()
  usePageMeta()

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-bg-base/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold text-gray-100 hover:text-solar-400 transition-colors">
            <Zap size={18} className="text-solar-500" />
            Solar Screener
          </Link>
          <nav className="flex items-center gap-6">
            {navLinks.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm transition-colors ${
                  pathname === l.to
                    ? 'text-solar-400'
                    : 'text-gray-400 hover:text-gray-100'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} Solar Screener</span>
          <span>Solar production data: NREL PVWatts v8 · Utility rates: NREL URDB · Educational use only — not financial advice</span>
        </div>
        {/* Who built it, and where else to find them (src/seo/site.js). */}
        <div className="max-w-6xl mx-auto px-6 mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-gray-600">
          <span>
            Built by{' '}
            <Link to="/about" className="text-gray-400 hover:text-solar-400 transition-colors">
              {AUTHOR.name}
            </Link>
          </span>
          <a
            href={AUTHOR.website}
            target="_blank"
            rel="me noopener"
            className="hover:text-gray-300 transition-colors"
          >
            Website
          </a>
          {AUTHOR.links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="me noopener noreferrer"
              className="hover:text-gray-300 transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href={EXPERTMATCH_URL}
            target="_blank"
            rel="noopener"
            className="hover:text-gray-300 transition-colors"
          >
            ExpertMatch
          </a>
        </div>
      </footer>
    </div>
  )
}
