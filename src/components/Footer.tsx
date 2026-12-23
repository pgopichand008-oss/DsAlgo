import { Code2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_LINKS = [
  { label: 'Learn', to: '/learn' },
  { label: 'Explore', to: '/explore' },
  { label: 'Roadmap', to: '/roadmap' },
  { label: 'Books', to: '/books' },
  { label: 'Blog Search', to: '/blog' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              aria-label="DsAlgo Home"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white">
                <Code2 className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold tracking-tight leading-none">
                <span className="text-blue-600">Ds</span>
                <span className="text-slate-900">Algo</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              A beginner-friendly, visual Data Structures and Algorithms
              knowledge platform focused on clear conceptual understanding.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-md text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} DsAlgo. Early homepage implementation.</p>
          <p className="font-mono">Content &amp; interactive tools coming in future phases</p>
        </div>
      </div>
    </footer>
  )
}
