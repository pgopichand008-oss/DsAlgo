# DSA Blueprint

**DSA Blueprint** is a beginner-friendly, visual Data Structures and Algorithms knowledge platform — designed for deep conceptual understanding, structured learning, and research-backed clarity rather than competitive coding drills.

> **Project Status:** Phase 1 — Project Initialization complete. Core educational modules, visualizations, and backend services are planned for subsequent phases.

## Vision & Planned Ecosystem

- Complete DSA knowledge taxonomy
- Beginner-to-advanced learning roadmaps
- A–Z algorithmic pattern library
- Data structure and pattern relationships
- Detailed, research-backed educational documentation with credible references
- Interactive algorithm visualizations and original diagrams
- Library of legally accessible free books and PDFs
- Student learning progress and bookmarks

## Technology Stack

### Current (Frontend Foundation)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Oxlint](https://oxc.rs/)

### Planned (Future Phases)
- Node.js
- Express
- MongoDB

## Project Structure

```text
DsAlgo/
├── public/
│   ├── assets/          # Public static assets (future diagrams, illustrations)
│   └── favicon.svg      # Project icon
├── src/
│   ├── components/      # Shared reusable UI components
│   ├── data/            # Structured registries and verified data modules
│   ├── features/        # Feature-scoped modules
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Application and page layouts
│   ├── lib/             # Utility helpers and configuration
│   ├── pages/           # Route-level page components
│   ├── styles/
│   │   └── index.css    # Tailwind CSS entry and global theme styles
│   ├── types/           # Shared TypeScript interfaces and types
│   ├── App.tsx          # Initial project identity screen
│   └── main.tsx         # Application entrypoint
├── AGENTS.md            # Product vision and engineering guidelines
├── index.html           # HTML entrypoint
├── package.json         # Scripts and dependencies
├── tsconfig.json        # TypeScript project references
└── vite.config.ts       # Vite & Tailwind CSS plugin configuration
```

## Getting Started

### Prerequisites
- Node.js (LTS or newer)
- npm

### Installation

```bash
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and produce a production build |
| `npm run lint` | Lint source files with Oxlint |
| `npm run preview` | Preview the production build locally |

## Contributing & Guidelines

See [AGENTS.md](./AGENTS.md) for architectural conventions, coding standards, and phased development rules.
