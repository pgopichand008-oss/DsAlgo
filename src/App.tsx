const FRONTEND_STACK = ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] as const

const PLATFORM_PILLARS = [
  'Complete DSA knowledge taxonomy',
  'Beginner-to-advanced learning roadmaps',
  'A–Z algorithmic pattern library',
  'Data structure & pattern relationships',
  'Interactive algorithm visualizations',
  'Research-backed documentation & references',
  'Original diagrams and illustrations',
  'Legally accessible free books & PDFs',
  'Student learning progress & bookmarks',
] as const

function BlueprintMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" fill="#0F172A" />
      <path
        d="M8 22V10L16 6L24 10V22L16 26L8 22Z"
        stroke="#60A5FA"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 10L16 14L24 10M16 14V26"
        stroke="#3B82F6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="6" r="2" fill="#93C5FD" />
      <circle cx="8" cy="10" r="1.75" fill="#60A5FA" />
      <circle cx="24" cy="10" r="1.75" fill="#60A5FA" />
      <circle cx="16" cy="14" r="2" fill="#FFFFFF" />
    </svg>
  )
}

function App() {
  return (
    <div className="blueprint-grid min-h-svh flex flex-col">
      <header className="border-b border-slate-200/90 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <BlueprintMark />
            <span className="text-base font-semibold tracking-tight text-slate-900">
              DSA Blueprint
            </span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-medium text-blue-700">
            <span
              className="h-1.5 w-1.5 rounded-full bg-blue-600"
              aria-hidden="true"
            />
            Phase 1 · Initialized
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-16">
        <section aria-labelledby="project-title" className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
            Visual Knowledge Platform
          </p>
          <h1
            id="project-title"
            className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
          >
            DSA Blueprint
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            A comprehensive, beginner-friendly, and visual Data Structures and
            Algorithms knowledge platform built for structured understanding —
            not competitive coding drills.
          </p>
        </section>

        <section
          aria-labelledby="stack-heading"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          <h2 id="stack-heading" className="sr-only">
            Initialized frontend stack
          </h2>
          {FRONTEND_STACK.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs"
            >
              {tech}
            </span>
          ))}
        </section>

        <section
          aria-labelledby="vision-heading"
          className="mt-12 rounded-xl border border-slate-200 bg-white/90 p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="vision-heading"
              className="text-sm font-semibold uppercase tracking-wider text-slate-900"
            >
              Planned Learning Ecosystem
            </h2>
            <span className="font-mono text-xs text-slate-500">
              Scope reserved for upcoming phases
            </span>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_PILLARS.map((pillar) => (
              <li
                key={pillar}
                className="flex items-start gap-2.5 text-sm leading-snug text-slate-600"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                  aria-hidden="true"
                />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-slate-200/90 bg-white/70">
        <div className="mx-auto flex max-w-4xl flex-col gap-1 px-6 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">DSA Blueprint · Foundation ready</p>
          <p>Awaiting approval for Phase 2</p>
        </div>
      </footer>
    </div>
  )
}

export default App
