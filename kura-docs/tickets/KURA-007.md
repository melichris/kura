# KURA-007: AboutSection component

**Phase:** 1 — Public Portfolio
**Epic:** Public Portfolio
**Estimate:** 2h (1h 30m base + 30 min buffer)
**Status:** Queued

---

### Summary

Build the AboutSection component following the exact pattern
established in KURA-006 (schema → fetch → parse → render), rendering
the cream-background "about me" section per `kura-docs/05-sections.md`
section 2.

---

### User Story

As a visitor to the portfolio,
I want to read a short "about" section that explains who the person is
and what they do,
so that I get context beyond the hero headline.

---

### Context / Background

Full content schema, seed data, and pixel-level rendering spec are in
`kura-docs/05-sections.md` section 2 — read it in full before building.
This ticket follows the identical pattern KURA-006 established: Zod
schema in `lib/types/sections.ts`, fetch via `getPortfolioBySlug`
(already extended to return all sections), find by `type`, parse with
schema defaults, render.

This section needs `id="about"` on its root element — the NavBar
(KURA-005) already links to `#about`.

---

### Detailed Description

1. Add `AboutContentSchema` to `lib/types/sections.ts` (copy exactly
   from `05-sections.md` section 2)
2. Create `components/portfolio/AboutSection.tsx`
3. Update `app/(portfolio)/page.tsx` to find the `about` section, parse
   its content, and render `<AboutSection content={parsed} />` below
   `<HeroSection />`
4. Insert `about` section seed data into kura-dev (manual SQL, see
   Technical Notes)

**Out of scope:**

- No other section types (Work, HowIWork, etc. — later tickets)
- No fade-in scroll animation yet (KURA-014)

---

### Acceptance Criteria

- [ ] `AboutSection.tsx` renders exactly per `05-sections.md` section 2 rendering spec
- [ ] Root element has `id="about"`
- [ ] Background is cream (`var(--color-bg-cream)`), text uses dark tokens
- [ ] Two-column layout (left 40%, right 55%) on desktop, stacks on mobile
- [ ] Headline + italic subtitle render correctly
- [ ] Both body paragraphs render from `content`
- [ ] GitHub link renders with underline, correct href
- [ ] All text from `content` prop — no hardcoded strings
- [ ] No `any` types, no hardcoded colors/fonts/sizes
- [ ] No data fetching inside the component
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass

---

### Technical Notes

**`AboutContentSchema`** (from `05-sections.md` section 2 — copy exactly):

```typescript
export const AboutContentSchema = z.object({
  section_label: z.string().max(60).default("01 / A LITTLE ABOUT ME"),
  headline: z.string().max(60).default("More than code."),
  headline_italic: z.string().max(60).default("A builder's mindset."),
  body_1: z.string().max(400).default(""),
  body_2: z.string().max(400).default(""),
  github_link_label: z.string().max(40).default("Explore my GitHub"),
  github_link_url: z.string().default(""),
});

export type AboutContent = z.infer<typeof AboutContentSchema>;
```

**`page.tsx` pattern** (extends the KURA-006 pattern):

```typescript
const aboutSection = sections.find((s) => s.type === 'about')
const aboutContent = AboutContentSchema.parse(aboutSection?.content ?? {})

return (
  <main>
    <HeroSection content={heroContent} portfolio={portfolio} />
    <AboutSection content={aboutContent} />
  </main>
)
```

**Rendering spec:** full pixel-level spec in `kura-docs/05-sections.md`
section 2 — cream background, 40%/55% columns, label style, headline +
italic subtitle (dark grey, not a token — fixed per spec since it's
cream-bg-specific), body paragraphs, underlined GitHub link with dark
hover (not lime, since lime has poor contrast on cream).

**Seed data — insert into kura-dev:**

```sql
INSERT INTO sections (portfolio_id, user_id, type, order_index, is_visible, content)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000001',
  'about',
  1,
  true,
  '{
    "section_label": "01 / A LITTLE ABOUT ME",
    "headline": "More than code.",
    "headline_italic": "A builder''s mindset.",
    "body_1": "I work from requirements through design, development, testing, and deployment. I enjoy solving complex technical problems and working with teams to build products people can rely on.",
    "body_2": "I lead software engineering at LIONGATE SARL. I''m also the founder, CEO, and technical lead at DeduSoft, where I work on products including custom digital solutions for organizations.",
    "github_link_label": "Explore my GitHub",
    "github_link_url": "https://github.com/melichris"
  }'::jsonb
);
```

Note the doubled apostrophes (`''`) in the SQL string — this is standard
Postgres string escaping for `builder's` and `I'm`, not shell escaping.
Apply to kura-dev first, then kura-prod once verified.

---

### Test Plan

| Scenario        | Steps                       | Expected Result                            |
| --------------- | --------------------------- | ------------------------------------------ |
| About renders   | `npm run dev` → scroll down | Cream section with real content below hero |
| NavBar link     | Click "About" in NavBar     | Smooth scrolls to this section             |
| Missing content | Section content = `{}`      | Falls back to schema defaults              |
| Responsive      | Resize to 375px             | Stacks to single column                    |
| TypeScript      | `npx tsc --noEmit`          | Zero errors                                |
| Lint            | `npm run lint`              | Zero errors                                |
| Build           | `npm run build`             | Passes                                     |

---

### Dependencies

- Blocked by: KURA-006 ✅
- Blocks: KURA-008 (WorkSection follows the same pattern)
- Related to: `kura-docs/05-sections.md` section 2

---

### Risks & Open Points

- The hover color on the GitHub link should NOT be `var(--color-accent)`
  in light-mode contexts — lime on cream is poor contrast. Use a dark
  hover color per the spec note, not the token.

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
feat(portfolio): add AboutSection component

Refs: #kura-007
```

### PR Title

```
feat(portfolio): AboutSection component — KURA-007
```
