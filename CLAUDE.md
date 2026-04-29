# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000, hot reload)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a **Next.js App Router** project (TypeScript + Tailwind CSS v4) — an early-stage matching platform called "Korea Buddy" that connects Korean travelers / new exchange students with experienced senior exchange students.

**Routing:** File-based via `app/` directory. All components default to React Server Components; add `'use client'` only when client-side interactivity is needed.

**Styling:** Tailwind CSS v4 via PostCSS. Path alias `@/*` resolves to the project root.

**Current state:** Static landing page only — no API routes, no database, no auth. The UI is in Japanese. The main CTA buttons ("Request Help" / "Register as Helper") are placeholder stubs.

**Key files:**
- `app/layout.tsx` — root HTML shell + metadata
- `app/page.tsx` — home page with service cards (data is hardcoded inline)
- `app/globals.css` — Tailwind directives + root styles
