# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run lint     # Run ESLint
```

No test runner is configured. Type-check with:
```bash
npx tsc --noEmit
```

## Architecture

This is a **Next.js 16 App Router** project using:
- **React 19** with TypeScript (strict mode)
- **Tailwind CSS v4** — configured via `app/globals.css` (no `tailwind.config.*` file; uses `@import "tailwindcss"`)
- **shadcn/ui** (new-york style) — components go in `components/ui/`, add via `npx shadcn add <component>`
- **Radix UI** primitives + **Lucide React** icons + **class-variance-authority** for variant composition
- `lib/utils.ts` exports `cn()` (clsx + tailwind-merge) — use this for all className merging

### Path aliases
`@/` maps to the project root. Key aliases from `components.json`:
- `@/components` → UI components
- `@/components/ui` → shadcn primitives
- `@/lib` → utilities
- `@/hooks` → custom hooks

### CSS tokens
Design tokens are defined as CSS custom properties in `app/globals.css` using `oklch()` color space. The `@theme inline` block maps them to Tailwind utilities (e.g., `bg-background`, `text-foreground`, `border-border`). Dark mode uses the `.dark` class strategy.

### OpenSpec workflow
The `openspec/` directory manages spec-driven development:
- `openspec/config.yaml` — project context for AI artifact generation
- `openspec/specs/` — living specs
- `openspec/changes/` — in-progress changes; `archive/` holds completed ones

Use the `/openspec-*` or `/opsx:*` skills to create, apply, and archive changes.
