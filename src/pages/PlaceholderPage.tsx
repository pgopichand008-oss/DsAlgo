import { ArrowLeft, BookOpen, Compass, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

interface PlaceholderPageProps {
  section: 'explore' | 'books' | 'blog'
}

const SECTION_META = {
  explore: {
    eyebrow: 'Explore',
    title: 'Knowledge Explorer',
    description:
      'The complete DSA taxonomy and pattern relationship view will live here once developed.',
    icon: Compass,
  },
  books: {
    eyebrow: 'Books',
    title: 'Free Books & PDF Library',
    description:
      'Verified, legally accessible books and academic references will be curated here in a future phase.',
    icon: BookOpen,
  },
  blog: {
    eyebrow: 'Blog Search',
    title: 'Search Articles & Notes',
    description:
      'Search across structured DSA explanations and research-backed articles once the library is added.',
    icon: Search,
  },
} as const

export function PlaceholderPage({ section }: PlaceholderPageProps) {
  const meta = SECTION_META[section]
  const Icon = meta.icon

  return (
    <section
      aria-labelledby="placeholder-heading"
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>

        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
          {meta.eyebrow}
        </p>
        <h1
          id="placeholder-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          {meta.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {meta.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Learning Hub</span>
          </Link>
          <Link
            to="/roadmap"
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            View Roadmap
          </Link>
        </div>
      </div>
    </section>
  )
}
