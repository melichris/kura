# Kura — Build Log

> Updated after every session. Every AI agent reads this first.
> Never summarize — always append. This is the source of truth for
> what has been built, what is in progress, and what comes next.

---

## Current State

**Phase:** 0 — Foundation
**Phase:** 1 — Public Portfolio
**Last completed ticket:** KURA-005b — Dark/light theme toggle ✅
**Next ticket:** KURA-006 — HeroSection component
**Blockers:** None

---

## Phase Gates

| Phase | Name                | Status         |
| ----- | ------------------- | -------------- |
| 0     | Foundation          | ✅ Complete    |
| 1     | Public portfolio    | 🔵 In progress |
| 2     | Admin CMS           | ⏳ Not started |
| 3     | Design token engine | ⏳ Not started |
| 4     | SaaS layer          | ⏳ Not started |
| 5     | VPS migration       | ⏳ Not started |

---

## Documentation Status

| File                     | Status       |
| ------------------------ | ------------ |
| 00-overview.md           | ✅ Complete  |
| 01-architecture.md       | ✅ Complete  |
| 02-database.md           | ✅ Complete  |
| 03-design-tokens.md      | ✅ Complete  |
| 04-admin-ux.md           | ✅ Complete  |
| 05-sections.md           | ✅ Complete  |
| 06-saas-plan.md          | ✅ Complete  |
| 07-build-log.md          | ✅ This file |
| 08-deployment.md         | ✅ Complete  |
| 09-project-management.md | ✅ Complete  |

---

## Ticket Queue

### Phase 0 — Foundation

| ID       | Title                                      | Status  | Estimate |
| -------- | ------------------------------------------ | ------- | -------- |
| KURA-001 | Scaffold Next.js monorepo + tooling        | ✅ Done | 2h 30m   |
| KURA-002 | Supabase project setup + initial migration | ✅ Done | 2h 30m   |
| KURA-003 | Vercel project + env vars + CI pipeline    | ✅ Done | 1h 30m   |

### Phase 1 — Public Portfolio

| ID        | Title                                                | Status    | Estimate |
| --------- | ---------------------------------------------------- | --------- | -------- |
| KURA-004  | Public portfolio layout + design token CSS injection | ✅ Done   | 2h 30m   |
| KURA-005  | NavBar component                                     | ✅ Done   | 1h 30m   |
| KURA-005b | Dark/light theme toggle (inserted)                   | ✅ Done   | 2h       |
| KURA-006  | HeroSection component                                | ⏳ Queued | 3h 30m   |
| KURA-007  | AboutSection component                               | ⏳ Queued | 2h       |
| KURA-008  | WorkSection + ProjectCard components                 | ⏳ Queued | 4h 30m   |
| KURA-009  | HowIWorkSection component                            | ⏳ Queued | 2h       |
| KURA-010  | ExperienceSection component                          | ⏳ Queued | 2h 30m   |
| KURA-011  | ContactSection + FooterSection components            | ⏳ Queued | 2h       |
| KURA-012  | Seed DB with Meli's portfolio data                   | ⏳ Queued | 1h 30m   |
| KURA-013  | Responsive pass + Lighthouse audit                   | ⏳ Queued | 2h 30m   |
| KURA-014  | Scroll animations (IntersectionObserver fade-in)     | ⏳ Queued | 1h 30m   |

### Phase 2 — Admin CMS

| ID       | Title                                                 | Status    | Estimate |
| -------- | ----------------------------------------------------- | --------- | -------- |
| KURA-015 | Admin shell layout + sidebar nav                      | ⏳ Queued | 2h 30m   |
| KURA-016 | Admin auth — login page + Supabase OAuth + magic link | ⏳ Queued | 2h 30m   |
| KURA-017 | Onboarding flow (3 steps)                             | ⏳ Queued | 3h       |
| KURA-018 | Dashboard page                                        | ⏳ Queued | 2h       |
| KURA-019 | Profile editor (identity + links + company + photo)   | ⏳ Queued | 3h 30m   |
| KURA-020 | Projects list + reorder                               | ⏳ Queued | 2h 30m   |
| KURA-021 | Project form (add/edit) + card preview                | ⏳ Queued | 3h 30m   |
| KURA-022 | Sections manager (reorder + toggle visibility)        | ⏳ Queued | 2h 30m   |
| KURA-023 | Section content editors (per type)                    | ⏳ Queued | 4h       |
| KURA-024 | Experience manager (work + education)                 | ⏳ Queued | 2h 30m   |
| KURA-025 | CV upload + version history                           | ⏳ Queued | 2h       |
| KURA-026 | Settings page (slug, publish toggle, danger zone)     | ⏳ Queued | 2h       |

### Phase 3 — Design Token Engine

| ID       | Title                                                  | Status    | Estimate |
| -------- | ------------------------------------------------------ | --------- | -------- |
| KURA-027 | Token validator (Zod schema) + parser + generator      | ⏳ Queued | 3h       |
| KURA-028 | POST /api/tokens route                                 | ⏳ Queued | 2h       |
| KURA-029 | PATCH /api/tokens/:id/activate route                   | ⏳ Queued | 1h 30m   |
| KURA-030 | TokenUploader admin component + live preview iframe    | ⏳ Queued | 3h 30m   |
| KURA-031 | Public layout reads active token from DB + injects CSS | ⏳ Queued | 1h 30m   |
| KURA-032 | Token history list + restore                           | ⏳ Queued | 1h 30m   |
| KURA-033 | Starter token file + download link in admin            | ⏳ Queued | 30m      |

### Phase 4 — SaaS (defined after Phase 3 gate)

Tickets to be written after Phase 3 is complete.

---

## Session Log

### Session 001 — 2026-11-20

**Type:** Planning + documentation
**Completed:**

- Product name decided: Kura
- Full architecture decisions locked
- All 10 documentation files written (00–09)
- Ticket queue populated for Phases 0–3

**Open decisions:** None
**Next session starts at:** KURA-001

---

### Session 002 — 2026-11-20

**Type:** Process setup
**Completed:**

- Documented AI agent workflow and senior dev proposal (`10-agent-workflow.md`)
- Decision: branch protection is two-stage. PR-required and no-bypass now; required status checks (typecheck, lint, build) are added after KURA-001 merges, because GitHub only lists checks that have run at least once.

**Open decisions:** None
**Next session starts at:** GitHub setup (repo, `develop` branch, labels, Stage 1 protection), then KURA-001

### Session 003 — 2026-11-23

**Type:** Build
**Completed:**

- KURA-001 merged (noted: merged to main directly — corrected, develop synced)
- Stage 2 branch protection enabled on main and develop
- Commit message convention clarified: `Refs: #kura-XXX` (with space)
- PR template committed to `.github/PULL_REQUEST_TEMPLATE.md`
- Ticket file convention established: `kura-docs/tickets/KURA-XXX.md`
- KURA-002 ticket written and filed

**Corrections carried forward:**

- All PRs must target `develop`, never `main` directly
- PR template must be fully filled (all sections) before requesting review

**Next session starts at:** KURA-002

### Session 004 — 2026-12-01

**Type:** Build
**Completed:**

- Supabase CLI installed on Ubuntu via binary download
- kura-dev Supabase project created and linked
- All 10 migration files written and applied via `supabase db push --remote`
- All 8 tables confirmed in dashboard with RLS active
- TypeScript types generated: `lib/types/database.types.ts`
- Type stub files updated to re-export from database.types.ts
- `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass
- PR #3 merged to develop ✅

**Corrections carried forward:**

- All PRs must target `develop` — change base branch before merging
- `npm run build` must be checked in DoD before every PR
- `Refs: #kura-XXX` must have a space after colon on every commit

**Next session starts at:** KURA-003

### Session 005 — 2026-12-07

**Type:** Build + Phase Gate
**Completed:**

- KURA-003: Vercel project created and linked to melichris/kura
- kura-prod migrations applied (all 10)
- Production env vars set (kura-prod credentials)
- Preview env vars set (kura-dev credentials)
- Both production and preview deployments verified
- Health checks passing: prod + preview ✅
- supabase/.temp/ and tarball removed from repo
- .gitignore updated to exclude supabase temp files
- Phase 0 gate passed — develop and main in sync ✅

**Corrections carried forward:**

- Every ticket must use a feature branch — no direct pushes to develop
- supabase/.temp/ must always be in .gitignore from project start

**Phase 0 → Phase 1 transition complete.**
**Next session starts at:** KURA-004

### Session 006 — 2026-12-08

**Type:** Build
**Completed:**

- Seed data (1 user + 1 portfolio, slug `melichris`) inserted manually in kura-dev
- KURA-004: public layout, placeholder page, getPortfolioBySlug, DEFAULT_TOKEN_CSS
- Fonts switched from manual `<link>` to `next/font/google` (Syne, Inter) as CSS variables
- PR #5 merged (again to main by mistake — develop/main confirmed in sync)
- `09-project-management.md` updated: mandatory pre-PR base-branch check added

**Next session starts at:** KURA-005

### Session 007 — 2026-12-09

**Type:** Build + Infra fix
**Completed:**

- Discovered `permission denied for table` on anon/authenticated roles — RLS alone insufficient, base GRANTs missing
- Added `supabase/migrations/20261120000011_grants.sql`, applied to kura-dev and kura-prod
- Documented grants requirement in `02-database.md` section 3a
- KURA-004 files found only on feature branch, never merged — fast-forward merged into develop, confirmed working locally
- KURA-005 (NavBar) built, verified, PR #6 merged to develop
- Inserted KURA-005b (dark/light theme toggle) ahead of KURA-006, decided dual-mode token format (light block + prefers-color-scheme + data-theme)
- `03-design-tokens.md` updated with section 1a (dual-mode spec)
- `10-agent-workflow.md` updated: pre-PR base-branch check + RLS/GRANT warning added to Agent Context Prompt

**Next session starts at:** KURA-005b

<!-- APPEND NEW SESSIONS BELOW THIS LINE -->

### Session 008 — 2026-12-18

**Type:** Build
**Completed:**

- KURA-005b: added Zod token validation with optional dual-mode `light` block
- Created token parser returning separate dark and light CSS variable maps
- Created token generator with backward-compatible single-mode output and scoped light/dark overrides
- Added light overrides to `DEFAULT_TOKEN_CSS`
- Added no-flash theme boot script before token styles
- Added persistent light/dark `ThemeToggle` to the NavBar
- Added approved `zod` dependency
- Verification passed: `npx tsc --noEmit`, `npm run lint`, `npm run build`

**Open decisions:** None
**Next session starts at:** KURA-006

### Session 009 — 2026-12-18

**Type:** Build — blocked on external seed access
**Completed:**

- Implemented `HeroSection` with token-driven responsive layout and avatar fallback
- Added `HeroContentSchema` and typed hero content
- Extended portfolio data loading with visible, ordered sections
- Replaced the placeholder page with DB-driven hero rendering
- Verification passed: `npx tsc --noEmit`, `npm run lint`, `npm run build`

**Blocker:** The required hero row has not been inserted into kura-dev because this
checkout has no Supabase CLI, project link, environment credentials, or database
connector available.

**Next session starts at:** Insert KURA-006 hero seed in kura-dev, verify, then complete the ticket
