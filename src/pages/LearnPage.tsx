import {
  ArrowRight,
  BookOpen,
  Compass,
  GitBranch,
  Layers,
  LayoutGrid,
  Map,
  Search,
  Sparkles,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const ROADMAP_LEVELS = [
  {
    tier: 'Level 01',
    title: 'Beginner',
    description: 'Initial placeholder track for foundational DSA concepts.',
    icon: Compass,
  },
  {
    tier: 'Level 02',
    title: 'Intermediate',
    description: 'Initial placeholder track for connecting structures and patterns.',
    icon: Layers,
  },
  {
    tier: 'Level 03',
    title: 'Advanced',
    description: 'Initial placeholder track for complex algorithms and references.',
    icon: Sparkles,
  },
] as const

const CORE_TOPICS = [
  {
    id: 'data-structures',
    eyebrow: 'Data Structures',
    title: 'Core Data Structures',
    description:
      'Placeholder section reserved for visual guides covering how data is structured, stored, and accessed.',
    icon: LayoutGrid,
  },
  {
    id: 'algorithms',
    eyebrow: 'Algorithms',
    title: 'Core Algorithms',
    description:
      'Placeholder section reserved for step-by-step explanations of fundamental algorithmic approaches.',
    icon: GitBranch,
  },
  {
    id: 'patterns',
    eyebrow: 'Patterns',
    title: 'Problem-Solving Patterns',
    description:
      'Placeholder section reserved for the planned A–Z algorithmic pattern library and structure links.',
    icon: Target,
  },
] as const

export function LearnPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-12 px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      {/* Workspace Intro */}
      <section aria-labelledby="learn-heading">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              Learning Platform
            </p>
            <h1
              id="learn-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              DsAlgo Learning Hub
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Welcome to the main learning interface. Each section below is an
              initial placeholder outlining where content and interactive tools
              will live in future phases.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-blue-200 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Landing Page
          </Link>
        </div>

        {/* Section jump links */}
        <nav
          aria-label="Learning hub sections"
          className="mt-6 flex flex-wrap gap-2"
        >
          {[
            { label: 'Explore', href: '#explore' },
            { label: 'Roadmap', href: '#roadmap' },
            { label: 'Data Structures', href: '#data-structures' },
            { label: 'Algorithms', href: '#algorithms' },
            { label: 'Patterns', href: '#patterns' },
            { label: 'Books', href: '#books' },
            { label: 'Blog Search', href: '#blog-search' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </section>

      {/* Explore */}
      <section
        id="explore"
        aria-labelledby="explore-hub-heading"
        className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Explore
              </p>
              <h2
                id="explore-hub-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900"
              >
                Knowledge Taxonomy Explorer
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                Placeholder for exploring how Data Structures, Algorithms, and
                Patterns connect across the DsAlgo knowledge map.
              </p>
            </div>
          </div>
          <Link
            to="/explore"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <span>Open Explore</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" aria-labelledby="roadmap-hub-heading" className="scroll-mt-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-blue-600">
              <Map className="h-4 w-4" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold uppercase tracking-widest">
                Roadmap
              </p>
            </div>
            <h2
              id="roadmap-hub-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900"
            >
              Learning Roadmap
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Initial starting tiers before detailed curricula are added.
            </p>
          </div>
          <Link
            to="/roadmap"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
          >
            <span>Open full roadmap</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ROADMAP_LEVELS.map((level) => {
            const Icon = level.icon
            return (
              <Link
                key={level.title}
                to="/roadmap"
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-500">
                    {level.tier}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {level.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {level.description}
                </p>
                <span className="mt-4 inline-flex w-fit rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                  Curriculum pending
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Data Structures, Algorithms, Patterns */}
      <section aria-label="Core DSA topic placeholders">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CORE_TOPICS.map((topic) => {
            const Icon = topic.icon
            return (
              <article
                key={topic.id}
                id={topic.id}
                className="scroll-mt-24 flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                    Placeholder
                  </span>
                </div>
                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                  {topic.eyebrow}
                </p>
                <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
                  {topic.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {topic.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      {/* Books & Blog Search */}
      <section aria-label="Learning resources">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article
            id="books"
            className="scroll-mt-24 flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                Placeholder
              </span>
            </div>
            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              Books
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
              Free Books &amp; PDF Library
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              Placeholder for verified, legally accessible books and academic
              references.
            </p>
            <Link
              to="/books"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
            >
              <span>Open Books</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          <article
            id="blog-search"
            className="scroll-mt-24 flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                Placeholder
              </span>
            </div>
            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              Blog Search
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
              Search Articles &amp; Notes
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              Placeholder for searching future articles, explanations, and
              research-backed study notes.
            </p>
            <Link
              to="/blog"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
            >
              <span>Open Blog Search</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>
    </div>
  )
}
