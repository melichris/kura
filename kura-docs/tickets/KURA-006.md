# KURA-006: HeroSection component

**Phase:** 1 — Public Portfolio
**Epic:** Public Portfolio
**Estimate:** 3h 30m (3h base + 30 min buffer)
**Status:** Queued

---

### Summary

Build the HeroSection component — the first real section on the public
portfolio page, rendered from `content` JSONB data per the schema and
rendering spec in `kura-docs/05-sections.md` section 1.

---

### User Story

As a visitor to the portfolio,
I want to see a strong hero section with headline, subtext, and CTAs,
so that I immediately understand who the portfolio owner is and what
they do.

---

### Context / Background

This is the first ticket that renders real portfolio data instead of a
placeholder. The full content schema, seed data, and pixel-level
rendering spec are already written in `kura-docs/05-sections.md`
section 1 — read it in full, do not re-derive values.

The NavBar (KURA-005) already anchors to `#hero` is not applicable —
NavBar links to `#about`, `#work`, `#experience`, `#contact`. The hero
section itself needs `id="hero"` is optional since nothing links to it,
but add it anyway for consistency with the IntersectionObserver pattern
sections will share.

---

### Detailed Description

1. Create `components/portfolio/HeroSection.tsx`
2. Define `HeroContentSchema` (Zod) in `lib/types/sections.ts` per
   `05-sections.md` section 1
3. Replace the placeholder `app/(portfolio)/page.tsx` with a real
   implementation that:
   - Fetches the portfolio's `sections` where `type = 'hero'`
   - Parses `content` through `HeroContentSchema` (fills defaults for
     any missing keys)
   - Renders `<HeroSection content={parsed} portfolio={portfolio} />`
4. Update `lib/portfolio/getData.ts` — extend `getPortfolioBySlug` to
   also fetch `sections` (ordered by `order_index`, filtered by
   `is_visible = true`)
5. Insert a `hero` section row into the seed portfolio in kura-dev
   (manual SQL, see Technical Notes) so the component has real data

**Out of scope:**

- No other section types yet (About, Work, etc. — later tickets)
- No fade-in scroll animation yet (KURA-014, polish pass)
- No avatar image upload — photo placeholder only, per spec

---

### Acceptance Criteria

- [ ] `HeroSection.tsx` renders exactly per `05-sections.md` section 1 rendering spec
- [ ] All text content comes from `content` prop — no hardcoded strings
- [ ] Headline 3-line structure renders correctly (line 1 plain, line 2 italic+suffix, line 3 with lime period)
- [ ] Two CTA buttons render with correct styles and hrefs
- [ ] Photo placeholder renders initials when no `avatar_url`, real image when present
- [ ] Bottom 3-tag row renders with divider
- [ ] Responsive: stacks to single column below 768px
- [ ] `HeroContentSchema` validates and fills defaults per `05-sections.md`
- [ ] `page.tsx` fetches and renders the hero section from real DB data
- [ ] No `any` types, no hardcoded colors/fonts/sizes (CSS custom properties only)
- [ ] No data fetching inside `HeroSection.tsx` itself — data comes from props
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass

---

### Technical Notes

**`lib/types/sections.ts` — add HeroContentSchema** (copy exactly from
`05-sections.md` section 1, do not modify field names or defaults):

```typescript
import { z } from "zod";

export const HeroContentSchema = z.object({
  label: z
    .string()
    .max(120)
    .default("LEAD SOFTWARE ENGINEER, DOUALA, CAMEROON"),
  headline_1: z.string().max(60).default("Building software"),
  headline_2_italic: z.string().max(60).default("that moves"),
  headline_2_suffix: z.string().max(60).default("things"),
  headline_3: z.string().max(60).default("forward."),
  subtext: z.string().max(300).default(""),
  cta_primary_label: z.string().max(40).default("Explore my work"),
  cta_primary_url: z.string().default("#work"),
  cta_secondary_label: z.string().max(40).default("Get in touch"),
  cta_secondary_url: z.string().default("#contact"),
  photo_overlay: z.string().max(20).default("MC / 001"),
  bottom_tags: z
    .array(z.string().max(40))
    .length(3)
    .default(["ENGINEER FOR SCALE", "DESIGN FOR PEOPLE", "SHIP WITH CARE"]),
});

export type HeroContent = z.infer<typeof HeroContentSchema>;
```

**`getPortfolioBySlug` extension:**

```typescript
const { data: portfolio } = await supabase
  .from("portfolios")
  .select(
    `
    *,
    design_tokens!active_token_id(generated_css),
    sections(*)
  `,
  )
  .eq("slug", slug)
  .single();

// Filter + sort sections after fetch (Supabase doesn't support
// ORDER BY on nested select the way we need here)
const sections = (portfolio?.sections ?? [])
  .filter((s: { is_visible: boolean }) => s.is_visible)
  .sort(
    (a: { order_index: number }, b: { order_index: number }) =>
      a.order_index - b.order_index,
  );
```

**`page.tsx` pattern:**

```typescript
import { getPortfolioBySlug } from '@/lib/portfolio/getData'
import { HeroContentSchema } from '@/lib/types/sections'
import { HeroSection } from '@/components/portfolio/HeroSection'

export default async function PortfolioPage() {
  const slug = process.env.DEFAULT_PORTFOLIO_SLUG ?? 'melichris'
  const { portfolio, sections } = await getPortfolioBySlug(slug)

  const heroSection = sections.find((s) => s.type === 'hero')
  const heroContent = HeroContentSchema.parse(heroSection?.content ?? {})

  return (
    <main>
      <HeroSection content={heroContent} portfolio={portfolio} />
    </main>
  )
}
```

**Rendering spec:** full pixel-level spec is in `kura-docs/05-sections.md`
section 1 — follow it exactly (layout %, fonts, colors via CSS custom
properties, button styles, photo placeholder logic, bottom tag row).

**Seed data — insert into kura-dev (manual SQL):**

```sql
INSERT INTO sections (portfolio_id, user_id, type, order_index, is_visible, content)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000001',
  'hero',
  0,
  true,
  '{
    "label": "LEAD SOFTWARE ENGINEER, DOUALA, CAMEROON",
    "headline_1": "Building software",
    "headline_2_italic": "that moves",
    "headline_2_suffix": "things",
    "headline_3": "forward.",
    "subtext": "I build web products and backend systems, lead engineering teams, and help ship reliable software.",
    "cta_primary_label": "Explore my work",
    "cta_primary_url": "#work",
    "cta_secondary_label": "Get in touch",
    "cta_secondary_url": "#contact",
    "photo_overlay": "MC / 001",
    "bottom_tags": ["ENGINEER FOR SCALE", "DESIGN FOR PEOPLE", "SHIP WITH CARE"]
  }'::jsonb
);
```

Apply this to kura-dev before testing, and to kura-prod once verified.

---

### Test Plan

| Scenario             | Steps                          | Expected Result                                              |
| -------------------- | ------------------------------ | ------------------------------------------------------------ |
| Hero renders         | `npm run dev` → localhost:3000 | Full hero section with real content                          |
| No avatar            | avatar_url is null             | Initials placeholder shows                                   |
| CTA links            | Click both buttons             | Navigate to `#work` and `#contact` (no-op until those exist) |
| Missing content keys | Section content = `{}`         | Falls back to schema defaults                                |
| Responsive           | Resize to 375px                | Stacks to single column                                      |
| TypeScript           | `npx tsc --noEmit`             | Zero errors                                                  |
| Lint                 | `npm run lint`                 | Zero errors                                                  |
| Build                | `npm run build`                | Passes                                                       |

---

### Dependencies

- Blocked by: KURA-005b ✅
- Blocks: KURA-007 (AboutSection follows the same pattern)
- Related to: `kura-docs/05-sections.md` section 1

---

### Risks & Open Points

- This ticket establishes the pattern (schema → fetch → parse → render)
  every subsequent section ticket will follow — get it right here
- `cta_primary_url` / `cta_secondary_url` point to `#work` / `#contact`
  which don't exist as real sections yet — expected, harmless no-op

---

### Definition of Done

- [ ] All acceptance criteria checked
- [ ] Seed data inserted in kura-dev
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] PR opened against `develop` — **base branch confirmed as `develop`**
- [ ] CI passes on the PR
- [ ] `kura-docs/07-build-log.md` updated

---

### Commit Message

```
feat(portfolio): add HeroSection component with real data rendering

Refs: #kura-006
```

### PR Title

```
feat(portfolio): HeroSection component — KURA-006
```
