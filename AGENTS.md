<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Portfolio Project – Architecture & Agent Instructions

This file is the permanent source of development rules for this portfolio project. Follow all instructions below automatically for every future task without requiring repetition.

## 1. Tech Stack & Scope

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` and `@theme inline` in `app/globals.css`)
- **Initial Phase:** Frontend-only development.
  - Do not create backend APIs or Route Handlers unless explicitly requested later.
  - Do not configure a database.
  - Do not introduce authentication.
  - Do not create unnecessary mock backend services.
  - Keep portfolio content manageable through structured data files in `data/` where appropriate.

## 2. File & Folder Architecture (Single Source of Truth)

There must be **only ONE folder** for each architectural category across the entire project.

> **Current Layout Note:** The project is initialized with root-level `app/` and `@/*` mapped to `./*` in `tsconfig.json` (no `src/` directory). Keep all architectural folders at the same root level (or migrate everything consistently under `src/` only if explicitly instructed). Never split folders across both root and `src/`.

### Canonical Directories

- `app/` – Next.js App Router pages, layouts, and global styles (`app/page.tsx` composes sections only).
- `components/`
  - `components/common/` – reusable UI elements.
  - `components/layout/` – shared layout elements (header, footer, navigation, shells).
  - `components/sections/` – individual portfolio sections (each section owns its section-specific components and supporting files when necessary).
- `types/` – single location for all TypeScript types and interfaces.
- `services/` – external service integrations and future API communication.
- `lib/` – libraries and shared infrastructure (e.g., animation presets, third-party wrappers).
- `hooks/` – reusable React hooks.
- `utils/` – pure helper functions.
- `constants/` – shared constant values.
- `data/` – structured portfolio content.
- `config/` – application configuration.

### Strictly Forbidden Duplication

Never create duplicate folders serving the same purpose, such as:
- `types/` and `type/`
- `interfaces/` and `types/`
- Multiple `services/` folders inside different sections
- Duplicate component directories serving the same purpose

## 3. Types Management

- All TypeScript types and interfaces must live inside the single `types/` directory.
- Organize them using descriptive, domain/page-specific filenames, created **only when required**:
  - `home.types.ts`
  - `about.types.ts`
  - `skills.types.ts`
  - `experience.types.ts`
  - `projects.types.ts`
  - `contact.types.ts`
  - `navigation.types.ts`
- Never define the same interface or type repeatedly in multiple components.

## 4. Separation of Responsibilities & Code Reuse

- Keep code organized by responsibility across the canonical directories above.
- Do not put everything into one component or page file.
- `app/page.tsx` must only compose the portfolio sections in order—never put full section implementations inside `page.tsx`.
- Before creating any new file:
  1. Search for existing components, hooks, utilities, types, and services.
  2. Reuse existing implementations wherever appropriate.
  3. Extend existing files when that is the right architectural choice.
  4. Avoid duplicate functions and repeated business logic.
  5. Avoid unnecessary dependencies, abstractions, or overengineering.
  6. Do not rename, move, or delete existing files without a valid reason.
  7. Do not modify unrelated sections.

## 5. Section-by-Section Implementation Workflow

The portfolio is developed **one section at a time** (e.g., Hero, About, Skills, Experience, Projects, Contact).

For every new section:
1. **Wait** for the user's design reference (screenshots, images, videos, animations) and implementation instructions.
2. **Inspect** the existing architecture before making changes.
3. **Understand** the reference design, layout, interactions, and animations.
4. **Identify** existing files, types, hooks, data, and components that can be reused.
5. **Create** only the files required for that section.
6. **Implement** only the requested section.
7. **Preserve** all previously completed sections and functionality.
8. **Test** the implementation (`npm run lint`, type-checking / `next build`, and visual/behavioral checks as applicable) and check for errors.
9. **Report** all files created or modified.

**Strict Rules:**
- Never implement multiple sections unless explicitly requested.
- Never independently invent or decide the design of sections for which no reference has been provided.

## 6. Design, Performance & Animation Quality

This is an interactive, animation-focused developer portfolio. Prioritize:
- Smooth and intentional animations with reusable animation logic (e.g., in `lib/` or `hooks/`).
- Responsive layouts across viewports.
- Clean component architecture.
- Strong runtime performance and accessibility (semantic HTML, keyboard navigation, reduced-motion support).
- Consistent design implementation matching the provided references.
- Install an animation library only when it provides a genuine benefit, and never install multiple libraries for the same purpose.

