# KURA-004: Public portfolio layout + design token CSS injection

**Phase:** 1 — Public Portfolio
**Epic:** Public Portfolio
**Estimate:** 2h 30m (2h base + 30 min buffer)
**Status:** Queued

---

### Summary

Create the public portfolio route group with a server-side layout that
fetches the active design token from Supabase and injects it as a
`:root {}` CSS block into the page `<head>`. This is the foundation
every section component in Phase 1 builds on.

---

### User Story

As a visitor to the portfolio,
I want the page to load with the correct theme applied instantly,
so that there is no flash of unstyled content and the design token
system works end to end.

---

### Context / Background

The design token engine is documented in full in `kura-docs/03-design-tokens.md`.
The public portfolio layout is the entry point for the entire public site.
It must:
1. Read the active design token CSS from the DB
2. Inject it into `<head>` as a `<style>` tag
3. Fall back to default tokens if none are active
4. Load Google Fonts (Syne + Inter)
5. Set up the base HTML structure all sections inherit

Reference files:
- `kura-docs/03-design-tokens.md` — token engine, CSS generation, default CSS
- `kura-docs/01-architecture.md` — layout data flow
- `kura-docs/05-sections.md` — section component checklist

---

### Detailed Description

1. Create `app/(portfolio)/layout.tsx` — server component that:
   - Reads `DEFAULT_PORTFOLIO_SLUG` from env
   - Fetches portfolio + active design token from Supabase
   - Injects generated CSS into `<head>`
   - Loads Google Fonts: Syne (700, 800) + Inter (400, 500, 600)
   - Sets `<html>` and `<body>` base styles via CSS custom properties

2. Create `app/(portfolio)/page.tsx` — placeholder for now:
   - Returns a single `<main>` with a "Portfolio coming soon" message
   - Will be replaced section by section in KURA-005 onwards

3. Create `lib/portfolio/getData.ts`:
   - `getPortfolioBySlug(slug)` — fetches portfolio row + active token
   - Returns `{ portfolio, tokenCSS }` — typed, handles null case

4. Create `lib/tokens/defaults.ts`:
   - Exports `DEFAULT_TOKEN_CSS` — the full `:root {}` fallback string
   - Copied exactly from `kura-docs/03-design-tokens.md` section 6

5. Update `app/(portfolio)/layout.tsx` to use `notFound()` if portfolio
   is not found or `is_published = false`

**Out of scope:**
- No section components yet (KURA-005 onwards)
- No navbar yet (KURA-005)
- No actual portfolio data rendering yet
- No admin token upload yet (KURA-030)

---

### Acceptance Criteria

- [ ] `app/(portfolio)/layout.tsx` exists as a server component
- [ ] Layout fetches active design token from Supabase on every request
- [ ] Generated CSS is injected as `<style id="kura-tokens">` in `<head>`
- [ ] Falls back to `DEFAULT_TOKEN_CSS` when no active token exists
- [ ] Google Fonts (Syne + Inter) load correctly
- [ ] `app/(portfolio)/page.tsx` returns a valid placeholder page
- [ ] `lib/portfolio/getData.ts` exports `getPortfolioBySlug`
- [ ] `lib/tokens/defaults.ts` exports `DEFAULT_TOKEN_CSS`
- [ ] `notFound()` called when portfolio slug not found or not published
- [ ] No `any` TypeScript types
- [ ] No hardcoded colors, fonts, or sizes in layout
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes

---

### Technical Notes

**`app/(portfolio)/layout.tsx`:**
```typescript
import { notFound } from 'next/navigation'
import { getPortfolioBySlug } from '@/lib/portfolio/getData'
import { DEFAULT_TOKEN_CSS } from '@/lib/tokens/defaults'

export default async function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const slug = process.env.DEFAULT_PORTFOLIO_SLUG ?? 'melichris'
  const { portfolio, tokenCSS } = await getPortfolioBySlug(slug)

  if (!portfolio || !portfolio.is_published) {
    notFound()
  }

  const css = tokenCSS ?? DEFAULT_TOKEN_CSS

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <style id="kura-tokens" dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body style={{ margin: 0, padding: 0, background: 'var(--color-bg)' }}>
        {children}
      </body>
    </html>
  )
}
```

**`lib/portfolio/getData.ts`:**
```typescript
import { createClient } from '@/lib/supabase/server'

export async function getPortfolioBySlug(slug: string) {
  const supabase = await createClient()

  const { data: portfolio } = await supabase
    .from('portfolios')
    .select(`
      *,
      design_tokens!active_token_id(generated_css)
    `)
    .eq('slug', slug)
    .single()

  const tokenCSS = (portfolio?.design_tokens as { generated_css: string } | null)
    ?.generated_css ?? null

  return { portfolio, tokenCSS }
}
```

**`lib/tokens/defaults.ts`:**
Copy the full DEFAULT_TOKEN_CSS string from
`kura-docs/03-design-tokens.md` section 6 (generator.ts DEFAULT_CSS).
Expand it to include ALL tokens from the full example in section 2.

**Important — portfolio must be seeded before this works:**
The `portfolios` table is empty. For testing locally, manually insert
a row via Supabase dashboard SQL editor:

```sql
-- Run in kura-dev SQL editor
INSERT INTO users (id, email, full_name)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'melichris.work@gmail.com',
  'Meli Christian'
);

INSERT INTO portfolios (
  id, user_id, slug, display_name, tagline, location,
  bio_short, email, github_url, linkedin_url,
  company_name, is_published
)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000001',
  'melichris',
  'Meli Christian',
  'Lead Software Engineer',
  'Douala, Cameroon',
  'I build web products and backend systems, lead engineering teams, and help ship reliable software.',
  'melichris.work@gmail.com',
  'https://github.com/melichris',
  'https://linkedin.com/in/meli-christian/',
  'LIONGATE SARL',
  true
);
```

This seed is temporary — the full seed migration comes in KURA-012.

---

### Test Plan

| Scenario | Steps | Expected Result |
|----------|-------|-----------------|
| Layout renders | `npm run dev` → visit localhost:3000 | Placeholder page loads, no errors |
| Token CSS injected | Inspect `<head>` in browser | `<style id="kura-tokens">` present with `:root {}` |
| Fonts load | Check Network tab | Syne and Inter loaded from Google Fonts |
| No token fallback | Remove active_token_id from portfolio | Falls back to DEFAULT_TOKEN_CSS |
| Unpublished | Set is_published = false | Returns 404 |
| Wrong slug | Visit with unknown slug | Returns 404 |
| TypeScript | `npx tsc --noEmit` | Zero errors |
| Lint | `npm run lint` | Zero errors |
| Build | `npm run build` | Completes successfully |

---

### Dependencies

- Blocked by: KURA-003 ✅
- Blocks: KURA-005 (NavBar), KURA-006 (HeroSection) and all section tickets
- Related to: `kura-docs/03-design-tokens.md`, `kura-docs/01-architecture.md`

---

### Risks & Open Points

- `portfolios` table is empty — seed data must be inserted manually
  before testing. Full seed comes in KURA-012.
- `design_tokens!active_token_id` join syntax requires the FK added
  in migration `20261120000008_portfolios_fk.sql` — already applied ✅
- `dangerouslySetInnerHTML` is safe here — CSS is generated by our
  own system, never from user input directly

---

### Definition of Done

- [ ] All acceptance criteria checked
- [ ] Seed data inserted in kura-dev for testing
- [ ] Layout renders with token CSS in `<head>`
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] PR opened against `develop` using PR template
- [ ] CI passes on the PR
- [ ] `kura-docs/07-build-log.md` updated

---

### Commit Message

```
feat(portfolio): add public layout with design token CSS injection

Refs: #kura-004
```

### PR Title

```
feat(portfolio): public layout + design token injection — KURA-004
```
