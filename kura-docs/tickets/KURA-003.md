# KURA-003: Vercel project + env vars + CI pipeline

**Phase:** 0 — Foundation
**Epic:** Foundation
**Estimate:** 1h 30m (1h base + 30 min buffer)
**Status:** Queued

---

### Summary

Link the Kura repo to Vercel, configure all production environment variables,
verify the CI pipeline is fully gated on `main` and `develop`, and confirm
a clean production deployment.

---

### User Story

As a developer working on Kura,
I want the repo linked to Vercel with all env vars set and CI gated,
so that every merge to `develop` deploys a preview and every merge to
`main` deploys to production automatically.

---

### Context / Background

KURA-001 created the repo and CI workflow file. KURA-002 created the
Supabase schema. This ticket connects everything to Vercel and locks
down the deployment pipeline. After this ticket, Phase 0 is complete
and we move to Phase 1 (public portfolio).

Reference: `kura-docs/08-deployment.md` — Vercel setup section.

---

### Detailed Description

1. Import the `kura` GitHub repo into Vercel
2. Set all production environment variables in Vercel dashboard
3. Set preview environment variables (pointing to `kura-dev`)
4. Verify auto-deploy rules: `main` → production, `develop` → preview
5. Confirm Stage 2 branch protection is active on both `main` and `develop`
6. Trigger a test deployment and confirm it passes
7. Add `NEXT_PUBLIC_APP_URL` to `.env.example` with the live Vercel URL

**Out of scope:**
- No custom domain yet (Phase 4)
- No wildcard subdomain yet (Phase 4)
- No Stripe env vars yet (Phase 4)

---

### Acceptance Criteria

- [ ] Vercel project created and linked to `melichris/kura` GitHub repo
- [ ] All production env vars set in Vercel (see Technical Notes)
- [ ] All preview env vars set in Vercel (pointing to `kura-dev`)
- [ ] `main` branch auto-deploys to production on push
- [ ] `develop` branch auto-deploys to preview on push
- [ ] Production deployment URL is live and returns 200
- [ ] `/api/health` returns `{ "status": "ok" }` on the live URL
- [ ] CI checks (typecheck, lint, build) are required on both `main` and `develop`
- [ ] `.env.example` updated with live `NEXT_PUBLIC_APP_URL`
- [ ] `npm run build` passes locally

---

### Technical Notes

**Vercel setup steps (you do these manually — not the agent):**

```
1. Go to vercel.com → Add New Project
2. Import from GitHub → select melichris/kura
3. Framework preset: Next.js (auto-detected)
4. Root directory: . (repo root)
5. Build command: next build (default)
6. Output directory: .next (default)
7. Click Deploy
```

**Production environment variables to set in Vercel:**

```env
NEXT_PUBLIC_SUPABASE_URL         = https://<kura-prod-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY    = <kura-prod-anon-key>
SUPABASE_SERVICE_ROLE_KEY        = <kura-prod-service-role-key>
NEXT_PUBLIC_APP_URL              = https://<your-vercel-url>.vercel.app
NEXT_PUBLIC_ROOT_DOMAIN          = <your-vercel-url>.vercel.app
DEFAULT_PORTFOLIO_SLUG           = melichris
ADMIN_EMAIL                      = melichris.work@gmail.com
```

**Preview environment variables (same names, kura-dev values):**

```env
NEXT_PUBLIC_SUPABASE_URL         = https://cnxkrajznbtczvkrksnz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY    = <kura-dev-anon-key>
SUPABASE_SERVICE_ROLE_KEY        = <kura-dev-service-role-key>
NEXT_PUBLIC_APP_URL              = https://develop.<your-vercel-url>.vercel.app
NEXT_PUBLIC_ROOT_DOMAIN          = develop.<your-vercel-url>.vercel.app
DEFAULT_PORTFOLIO_SLUG           = melichris
ADMIN_EMAIL                      = melichris.work@gmail.com
```

**In Vercel, set each variable for the correct environment:**
- Production vars → Environment: Production only
- Preview vars → Environment: Preview only
- Never mix kura-prod and kura-dev credentials

**`.env.example` update (agent does this):**
```env
# App — update with your live Vercel URL after KURA-003
NEXT_PUBLIC_APP_URL=https://<your-vercel-url>.vercel.app
NEXT_PUBLIC_ROOT_DOMAIN=<your-vercel-url>.vercel.app
```

**Stage 2 branch protection verification:**
Confirm in GitHub → Settings → Branches that both `main` and `develop`
require these status checks:
```
typecheck
lint
build
```
If not yet set, add them now — CI has run on PRs #2 and #3 so the
checks are selectable in the dropdown.

---

### Test Plan

| Scenario | Steps | Expected Result |
|----------|-------|-----------------|
| Production deploy | Merge to main | Vercel deploys automatically |
| Live URL | Open production URL | Returns 200, no errors |
| Health check | GET /api/health on live URL | `{ "status": "ok" }` |
| Preview deploy | Push to develop | Vercel preview URL generated |
| CI gate | Open a test PR | All 3 checks required before merge |
| Local build | `npm run build` | Passes with zero errors |

---

### Dependencies

- Blocked by: KURA-002 ✅
- Blocks: KURA-004 and all Phase 1 tickets
- Related to: `kura-docs/08-deployment.md`

---

### Risks & Open Points

- Production Supabase project (`kura`) has no migrations yet — it needs
  the same migrations as `kura-dev`. Run `supabase db push --remote`
  against the production project before setting production env vars.
- Never commit real env var values — `.env.example` uses placeholders only.

---

### Definition of Done

- [ ] All acceptance criteria checked
- [ ] Production URL live and health check passes
- [ ] `npm run build` passes locally
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run lint` passes
- [ ] PR opened against `develop` using PR template
- [ ] CI passes on the PR
- [ ] `kura-docs/07-build-log.md` updated

---

### Commit Message

```
chore(deploy): configure Vercel project and update env example

Refs: #kura-003
```

### PR Title

```
chore(deploy): Vercel setup + env vars — KURA-003
```
