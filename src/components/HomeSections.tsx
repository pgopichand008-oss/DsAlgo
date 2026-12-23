import {
  ArrowRight,
  BookOpen,
  Compass,
  Eye,
  GitBranch,
  Layers,
  LayoutGrid,
  Library,
  Search,
  Sparkles,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const ROADMAP_LEVELS = [
  {
    level: 'Level 01',
    title: 'Beginner',
    description:
      'Placeholder track for learners building foundational familiarity with core DSA concepts.',
    icon: Compass,
  },
  {
    level: 'Level 02',
    title: 'Intermediate',
    description:
      'Placeholder track for connecting data structures with common problem-solving patterns.',
    icon: Layers,
  },
  {
    level: 'Level 03',
    title: 'Advanced',
    description:
      'Placeholder track for complex algorithms, trade-offs, and research-backed references.',
    icon: Sparkles,
  },
] as const

const EXPLORE_GROUPS = [
  {
    title: 'Data Structures',
    description:
      'Future taxonomy covering how data is organized, stored, and accessed.',
    icon: LayoutGrid,
  },
  {
    title: 'Algorithms',
    description:
      'Future documentation explaining core algorithmic ideas and reasoning.',
    icon: GitBranch,
  },
  {
    title: 'Problem-Solving Patterns',
    description:
      'Planned A–Z library mapping recurring patterns to their underlying structures.',
    icon: Target,
  },
] as const

const VISUAL_PILLARS = [
  {
    title: 'Original Diagrams',
    description: 'Clean visual representations planned for each core concept.',
  },
  {
    title: 'Step-by-Step Explanations',
    description: 'Structured walkthroughs designed for comfortable reading.',
  },
  {
    title: 'Interactive Tools (Planned)',
    description: 'Future visualizers reserved for upcoming platform phases.',
  },
] as const

const WHY_DSALGO = [
  {
    title: 'Concept-First Learning',
    description:
      'Built to explain how and why things work — not as a competitive coding clone.',
    icon: BookOpen,
  },
  {
    title: 'Visual Clarity',
    description:
      'Designed around diagrams, clear typography, and calm academic spacing.',
    icon: Eye,
  },
  {
    title: 'Structured Knowledge',
    description:
      'Organized around a clear taxonomy connecting structures, algorithms, and patterns.',
    icon: GitBranch,
  },
  {
    title: 'Research-Backed Direction',
    description:
      'Planned to link concepts with credible references and legally accessible books.',
    icon: Library,
  },
] as const

export function HomeSections() {
  return (
    <>
      {/* 1. Learning Roadmap */}
      <section
        id="learning-roadmap"
        aria-labelledby="roadmap-section-heading"
        className="border-t border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Learning Roadmap
              </p>
              <h2
                id="roadmap-section-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                A structured path from first steps to depth
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Initial roadmap tiers are outlined below. Detailed curricula and
                learning milestones will be added in future phases.
              </p>
            </div>
            <Link
              to="/roadmap"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>View roadmap</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROADMAP_LEVELS.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-colors hover:border-blue-200 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-500">
                      {item.level}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <span className="mt-5 inline-flex w-fit rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-500">
                    Planned
                  </span>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2. Explore DSA */}
      <section
        id="explore-dsa"
        aria-labelledby="explore-section-heading"
        className="border-t border-slate-200 bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                Explore DSA
              </p>
              <h2
                id="explore-section-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                One connected knowledge taxonomy
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Placeholder overview for the upcoming DsAlgo explorer. Actual
                topic pages and concept relationships are not yet implemented.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Go to Explore</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXPLORE_GROUPS.map((group) => {
              const Icon = group.icon
              return (
                <article
                  key={group.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {group.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Visual Learning */}
      <section
        id="visual-learning"
        aria-labelledby="visual-section-heading"
        className="border-t border-slate-200 bg-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              Visual Learning
            </p>
            <h2
              id="visual-section-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              See how structures behave before memorizing code
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              This section outlines how visual explanations will fit into
              DsAlgo. Interactive visualizers will be built in a later phase.
            </p>

            <ul className="mt-8 space-y-4">
              {VISUAL_PILLARS.map((pillar) => (
                <li
                  key={pillar.title}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-4"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="font-mono text-xs font-semibold text-slate-700">
                  Visual Preview Placeholder
                </span>
                <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                  Coming soon
                </span>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 py-6">
                {['0', '1', '2', '3', '4'].map((slot) => (
                  <div
                    key={slot}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-200 bg-white font-mono text-sm font-semibold text-blue-700 shadow-xs">
                      —
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      [{slot}]
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-slate-500">
                Placeholder layout reserved for future interactive diagrams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why DsAlgo? */}
      <section
        id="why-dsalgo"
        aria-labelledby="why-section-heading"
        className="border-t border-slate-200 bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              Why DsAlgo?
            </p>
            <h2
              id="why-section-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Calm, academic learning built for understanding
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_DSALGO.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Learning Resources */}
      <section
        id="learning-resources"
        aria-labelledby="resources-section-heading"
        className="border-t border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              Learning Resources
            </p>
            <h2
              id="resources-section-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Books, references, and searchable notes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Resource sections are reserved below. Curated books and articles
              will be added once verified.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              to="/books"
              className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-colors hover:border-blue-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:p-8"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Free Books &amp; PDFs
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Placeholder for the future library of legally accessible books
                and academic reading material.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                <span>Open Books</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/blog"
              className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-colors hover:border-blue-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:p-8"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Blog Search
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                Placeholder for searching future articles, deep dives, and
                structured concept notes.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                <span>Open Blog Search</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
