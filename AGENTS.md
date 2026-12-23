# DSA Blueprint — Agent & Development Guidelines

## Product Vision

**DSA Blueprint** is a comprehensive, beginner-friendly, visual Data Structures and Algorithms (DSA) knowledge platform.

It is **not** a coding practice website or a LeetCode clone.

Its goal is to build a structured, research-backed learning ecosystem containing:

- Complete DSA knowledge taxonomy
- Beginner-to-advanced learning roadmaps
- A–Z algorithmic pattern library
- Data structure and algorithmic pattern relationships
- Detailed educational documentation
- Interactive algorithm visualizations
- Original diagrams and illustrations
- Research-backed content with credible references
- A library of legally accessible free books and PDFs
- Student learning progress and bookmarks

## Technology Stack

### Active Frontend (Phase 1)
- **TypeScript** (strict bundler config with `verbatimModuleSyntax` and `erasableSyntaxOnly`)
- **React 19**
- **Vite 8**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Oxlint** for linting

### Planned Backend (Future Phases — Do Not Install Yet)
- **Node.js**
- **Express**
- **MongoDB**

## Folder Structure

```text
public/
  assets/          Static public assets (diagrams, icons, media)
src/
  components/      Reusable UI primitives and shared presentation components
  data/            Verified static metadata, schemas, and curated content registries
  features/        Self-contained feature modules (domain logic, views, subcomponents)
  hooks/           Reusable custom React hooks
  layouts/         Application shells and page layout wrappers
  lib/             Pure utilities, helpers, and configuration modules
  pages/           Route-level page components
  styles/          Global stylesheet, Tailwind CSS entry, and design tokens
  types/           Shared TypeScript types and interfaces
```

## Development Rules

1. **Follow Phased Scope**: Implement only what belongs to the current approved phase. Do not build future phases, unrequested pages, or speculative abstractions.
2. **No Premature Backend Dependencies**: Do not add Node/Express/MongoDB packages, ORMs, or auth libraries until the backend phase begins.
3. **No Fabricated Educational Content**: Never invent fake algorithm explanations, fake benchmarks, fake citations, or unverified book links. External references and free PDFs must be credible and legally accessible.
4. **Inspect Before Overwriting**: Always read existing files before modifying or replacing them.
5. **Minimal, Compatible Dependencies**: Keep dependencies lean and prefer stable versions compatible with the installed React, Vite, TypeScript, and Tailwind versions.
6. **TypeScript Hygiene**:
   - Keep `strict` safety (no `any`, no unused locals/parameters).
   - Use `import type` for type-only imports (`verbatimModuleSyntax: true`).
   - Avoid non-erasable TypeScript syntax such as `enum` or parameter properties (`erasableSyntaxOnly: true`).
7. **Styling & Accessibility**:
   - Use Tailwind CSS v4 utilities and CSS custom properties defined in `src/styles/index.css`.
   - Maintain semantic HTML, keyboard focus visibility, and accessible color contrast.
   - Ensure layouts scale cleanly from mobile to desktop.
8. **Code Organization**:
   - Place global styles in `src/styles/index.css` (imported by `src/main.tsx`).
   - Co-locate domain-specific logic inside `src/features/<feature-name>/` as features are introduced.
   - Keep components focused, composable, and easy to read.
9. **Environment & Secrets**: Never commit `.env` files, API keys, or database credentials. Keep `.gitignore` up to date.

## Standard Commands

```bash
npm run dev      # Start the local Vite development server
npm run build    # Type-check with tsc -b and build for production
npm run lint     # Run Oxlint checks
npm run preview  # Preview the production build locally
```

## Verification Expectations

Before completing a phase or change:
1. Run `npm run lint` and resolve any warnings/errors introduced.
2. Run `npm run build` to confirm TypeScript compilation and bundling succeed.
3. Verify the running application serves cleanly without console or runtime errors.
