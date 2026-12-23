import { ArrowRight, Code2, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroIllustration } from '../components/HeroIllustration.tsx'

export function HomePage() {
  return (
    <main className="hero-backdrop relative flex min-h-svh items-center overflow-x-clip overflow-y-hidden">
      {/* Subtle organic background shapes inspired by the approved design */}
      <svg
        viewBox="0 0 460 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-10 h-64 w-72 opacity-80 sm:h-80 sm:w-[26rem]"
      >
        <path
          d="M0 0 H390 C310 92 238 112 168 205 C112 280 50 302 0 336 Z"
          fill="#DBEAFE"
        />
      </svg>
      <svg
        viewBox="0 0 380 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-0 hidden h-72 w-80 opacity-85 lg:block"
      >
        <path
          d="M200 0 H380 V290 C295 270 228 212 200 128 C184 78 192 32 200 0 Z"
          fill="#BFDBFE"
          fillOpacity="0.7"
        />
      </svg>
      <svg
        viewBox="0 0 420 290"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-44 w-64 opacity-80 sm:h-64 sm:w-[22rem]"
      >
        <path
          d="M420 290 H0 C78 220 175 186 276 122 C338 82 384 40 420 0 Z"
          fill="#BFDBFE"
          fillOpacity="0.68"
        />
      </svg>

      <section
        aria-labelledby="hero-heading"
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:py-20"
      >
        {/* Left section */}
        <div className="mx-auto flex max-w-xl flex-col items-center text-center lg:col-span-5 lg:mx-0 lg:items-start lg:text-left">
          <div className="mb-3 inline-flex items-center text-blue-400" aria-hidden="true">
            <Code2 className="h-9 w-9 sm:h-11 sm:w-11" strokeWidth={2.4} />
          </div>

          <div className="relative inline-block">
            <span className="text-5xl font-extrabold tracking-tight leading-none sm:text-6xl xl:text-[4.5rem]">
              <span className="text-blue-600">Ds</span>
              <span className="text-slate-900">Algo</span>
            </span>
            <svg
              viewBox="0 0 260 22"
              fill="none"
              aria-hidden="true"
              className="mt-1 h-4 w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M4 17 C75 4, 175 2, 256 6"
                stroke="#2563EB"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl xl:text-[2.65rem] xl:leading-[1.15]"
          >
            Understand DSA.
            <br />
            One <span className="text-blue-600">concept</span> at a time.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
            Learn Data Structures, Algorithms and Problem-Solving Patterns with
            Visuals, Examples and Interactive Tools.
          </p>

          <Link
            to="/learn"
            className="cta-shadow group mt-8 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:px-8 sm:py-4"
          >
            <Play
              className="h-4 w-4 fill-current transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            />
            <span>Start Learning</span>
            <ArrowRight
              className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Right section: original SVG/React DSA illustration */}
        <div className="lg:col-span-7">
          <HeroIllustration />
        </div>
      </section>
    </main>
  )
}
