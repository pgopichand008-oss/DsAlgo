import { ArrowLeft, Compass, Layers, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

interface TrackCard {
  id: string
  tier: string
  title: string
  summary: string
  icon: typeof Compass
}

const ROADMAP_TRACKS: readonly TrackCard[] = [
  {
    id: 'beginner',
    tier: 'Level 01',
    title: 'Beginner',
    summary:
      'Foundational track reserved for learners getting started with core DSA concepts.',
    icon: Compass,
  },
  {
    id: 'intermediate',
    tier: 'Level 02',
    title: 'Intermediate',
    summary:
      'Structured track reserved for building connections across data structures and patterns.',
    icon: Layers,
  },
  {
    id: 'advanced',
    tier: 'Level 03',
    title: 'Advanced',
    summary:
      'Deep-dive track reserved for complex algorithms, trade-offs, and research references.',
    icon: Sparkles,
  },
]

export function RoadmapPage() {
  return (
    <section
      aria-labelledby="roadmap-heading"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div>
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-slate-600 transition-colors hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Learning Hub</span>
        </Link>

        <div className="mt-6 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
            Learning Roadmap
          </p>
          <h1
            id="roadmap-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Choose your starting point
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            These initial tracks mark the structure of the DsAlgo roadmap.
            Detailed visual guides and curated resources will be published in
            upcoming phases.
          </p>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {ROADMAP_TRACKS.map((track) => {
          const Icon = track.icon
          return (
            <article
              key={track.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-medium text-slate-500">
                  {track.tier}
                </span>
              </div>

              <h2 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                {track.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {track.summary}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-600">
                  Curriculum pending
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
