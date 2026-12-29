# KURA-008: WorkSection + ProjectCard components

**Phase:** 1 — Public Portfolio
**Epic:** Public Portfolio
**Estimate:** 4h 30m (4h base + 30 min buffer)
**Status:** Queued

---

### Summary

Build the Selected Work section: section header, a 2-column grid of
`ProjectCard`s driven by the `projects` table, the "There's more behind
the work" archive box, and the collapsible Project Directory with
filter pills and search. This is the largest and richest section —
follow `kura-docs/05-sections.md` sections 3, 3a, 3b, 3c exactly.

---

### User Story

As a visitor to the portfolio,
I want to browse featured projects as cards, and optionally expand to
see the full project archive with search and filters,
so that I can explore the portfolio owner's work at whatever depth I want.

---

### Context / Background

This ticket differs from KURA-006/007 in one key way: **this section's
real content comes from the `projects` table, not from `sections.content`**.
`sections.content` for type `work` only holds the section header copy
(`section_label`, `headline_1`, `headline_2`, `body`) — the project
cards themselves are separate rows fetched from `projects`.

Full schema, seed data for all 6 projects, and pixel-level rendering
specs for the card, archive box, and directory are in
`kura-docs/05-sections.md` sections 3, 3a, 3b, 3c — read all four in
full before building.

The Project Directory starts collapsed and expands client-side (no
new data fetch — same `projects` data, just unfiltered-by-featured and
with search/filter applied in the browser).

This section needs `id="work"` — the NavBar already links to `#work`.

---

### Detailed Description

1. Add `WorkContentSchema` to `lib/types/sections.ts` (from
   `05-sections.md` section 3)
2. Update `lib/portfolio/getData.ts` to also fetch `projects`
   (ordered by `order_index`, filtered `archived_at IS NULL`)
3. Create `components/portfolio/ProjectCard.tsx` — presentational,
   receives one `project` row as props
4. Create `components/portfolio/WorkSection.tsx` — renders header +
   grid of featured `ProjectCard`s + the archive box
5. Create `components/portfolio/ProjectDirectory.tsx` — client
   component (needs search/filter state), receives the FULL `projects`
   array as props, renders the collapsible directory
6. Update `app/(portfolio)/page.tsx` to find the `work` section, fetch
   projects, and render `<WorkSection content={workContent} projects={projects} />`
7. Insert `work` section row + all 6 project rows into kura-dev seed
   data (manual SQL, see Technical Notes)

**Out of scope:**

- No admin project management (that's KURA-020/021, Phase 2)
- No fade-in scroll animation yet (KURA-014)
- No real "Read case study" / "Visit company" destination pages —
  links use `href="#"` placeholders per the original design brief,
  exactly as the archived prompt specified

---

### Acceptance Criteria

- [ ] `WorkSection.tsx` renders header exactly per `05-sections.md` section 3
- [ ] Root element has `id="work"`
- [ ] 2-column grid renders one `ProjectCard` per featured, non-archived project, ordered by `order_index`
- [ ] `ProjectCard.tsx` renders exactly per section 3a — gradient banner, abbreviation, decorative shapes, tag line, title, role, description, 3 tags, 2 links + "Public reference"
- [ ] Card hover: border turns lime, `translateY(-4px)`, shadow applied
- [ ] Gradient banner uses the correct `--gradient-card-{project.card_gradient}` token per project
- [ ] Archive box renders per section 3b with correct copy and button
- [ ] Clicking "View all projects" expands the Project Directory; button text changes to "Hide full archive"
- [ ] Project Directory renders per section 3c: numbered rows, filter pills (All + one per distinct company), search input, entry count
- [ ] Filter pills filter the list client-side by company
- [ ] Search input filters the list client-side by title/description/skills (case-insensitive substring match)
- [ ] "All" pill is active by default, styled lime
- [ ] No `any` types, no hardcoded colors/fonts/sizes
- [ ] No data fetching inside any of the three components — data comes from props
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass

---

### Technical Notes

**`WorkContentSchema`** (from `05-sections.md` section 3):

```typescript
export const WorkContentSchema = z.object({
  section_label: z.string().max(60).default("02 / SELECTED WORK"),
  headline_1: z.string().max(80).default("Products, platforms,"),
  headline_2: z.string().max(80).default("and real-world impact."),
  body: z
    .string()
    .max(300)
    .default(
      "A selection of work across entrepreneurship, engineering leadership, fintech, telecommunications, commerce, and education. Some client work remains private.",
    ),
  show_archive: z.boolean().default(true),
});

export type WorkContent = z.infer<typeof WorkContentSchema>;
```

**`getPortfolioBySlug` extension** — add projects to the existing select:

```typescript
const { data: portfolio } = await supabase
  .from("portfolios")
  .select(
    `
    *,
    design_tokens!active_token_id(generated_css),
    sections(*),
    projects(*)
  `,
  )
  .eq("slug", slug)
  .single();

const projects = (portfolio?.projects ?? [])
  .filter((p: { archived_at: string | null }) => p.archived_at === null)
  .sort(
    (a: { order_index: number }, b: { order_index: number }) =>
      a.order_index - b.order_index,
  );
```

**`page.tsx` pattern:**

```typescript
const workSection = sections.find((s) => s.type === 'work')
const workContent = WorkContentSchema.parse(workSection?.content ?? {})

return (
  <main>
    <HeroSection content={heroContent} portfolio={portfolio} />
    <AboutSection content={aboutContent} />
    <WorkSection content={workContent} projects={projects} />
  </main>
)
```

**`ProjectCard` props type:**

```typescript
import type { Project } from "@/lib/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  // ...
}
```

**`WorkSection` structure:**

```typescript
export function WorkSection({
  content,
  projects,
}: {
  content: WorkContent
  projects: Project[]
}) {
  const [showArchive, setShowArchive] = useState(false) // needs 'use client' or lift state
  const featured = projects.filter((p) => p.is_featured)

  return (
    <section id="work" style={sectionStyle}>
      {/* header per section 3 */}
      <div style={gridStyle}>
        {featured.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
      {content.show_archive && (
        <>
          <div style={archiveBoxStyle}>
            {/* per section 3b */}
            <button onClick={() => setShowArchive(!showArchive)}>
              {showArchive ? 'Hide full archive' : 'View all projects'}
            </button>
          </div>
          {showArchive && <ProjectDirectory projects={projects} />}
        </>
      )}
    </section>
  )
}
```

Since this needs `useState`, `WorkSection.tsx` must be `'use client'`.
`ProjectCard.tsx` can remain a server/presentational component (no
state), but since its parent is a client component, it will render as
part of the client tree — that's fine, no need to mark it `'use client'`
itself unless it adds its own interactivity later.

**`ProjectDirectory` client component:**

```typescript
'use client'

import { useState } from 'react'
import type { Project } from '@/lib/types/portfolio'

export function ProjectDirectory({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>('All')
  const [search, setSearch] = useState('')

  const companies = ['All', ...Array.from(new Set(projects.map((p) => p.company)))]

  const filtered = projects.filter((p) => {
    const matchesFilter = filter === 'All' || p.company === filter
    const matchesSearch = search === '' || [
      p.title, p.description, ...p.tags
    ].some((field) => field.toLowerCase().includes(search.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  return (
    <div style={directoryStyle}>
      {/* header, filter pills, search per section 3c */}
      {filtered.map((p, i) => (
        <div key={p.id} style={rowStyle}>
          {/* number, tag, title, description, role, links per section 3c */}
        </div>
      ))}
    </div>
  )
}
```

**Rendering specs:** full pixel-level specs are in `kura-docs/05-sections.md`
sections 3 (header), 3a (ProjectCard), 3b (archive box), 3c (directory)
— follow exactly, including the decorative CSS-only shapes in the card
banner, the collapse/expand animation, and the divider lines between
directory rows.

**Seed data — insert into kura-dev.** All 6 projects from the original
design brief, exactly as specified in `05-sections.md` section 3
"6 cards data":

```sql
-- Work section header
INSERT INTO sections (portfolio_id, user_id, type, order_index, is_visible, content)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000001',
  'work', 2, true,
  '{
    "section_label": "02 / SELECTED WORK",
    "headline_1": "Products, platforms,",
    "headline_2": "and real-world impact.",
    "body": "A selection of work across entrepreneurship, engineering leadership, fintech, telecommunications, commerce, and education. Some client work remains private.",
    "show_archive": true
  }'::jsonb
);

-- 6 projects
INSERT INTO projects (portfolio_id, user_id, abbreviation, company, category, title, role, description, tags, card_gradient, links, is_featured, order_index)
VALUES
('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
 'DS', 'DEDUSOFT', 'LEADERSHIP', 'DeduSoft', 'Founder / CEO / Technical Lead',
 'My software company: shaping product direction, leading technical architecture, and delivering practical digital solutions for organizations.',
 ARRAY['Founder & CEO', 'Technical leadership', 'Digital products'], 'green',
 '[{"label":"Read case study","url":"#"},{"label":"Visit company","url":"#"}]'::jsonb, true, 0),

('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
 'MN', 'NEXAH', 'PRODUCTS', 'NEXAH MobileNews and Orange Max it', 'Engineering contribution',
 'Digital press access delivered through the Orange Max it ecosystem, bringing Cameroonian newspaper titles closer to mobile readers.',
 ARRAY['Digital media', 'Mobile services', 'Partner integration'], 'orange',
 '[{"label":"Read case study","url":"#"},{"label":"Explore Max it","url":"#"}]'::jsonb, true, 1),

('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
 'SMS', 'NEXAH', 'PRODUCTS', 'NEXAH SMS Platform', 'Engineering contribution',
 'High-volume transactional and marketing SMS campaigns, customer communication, reporting, and platform workflows.',
 ARRAY['Messaging', 'Web platforms', 'APIs'], 'blue',
 '[{"label":"Read case study","url":"#"},{"label":"Visit SMS platform","url":"#"}]'::jsonb, true, 2),

('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
 'PAY', 'NEXAH', 'PRODUCTS', 'NEXAH Pay', 'Engineering contribution',
 'Mobile-money payment services for businesses, including payment integrations and transaction-oriented workflows.',
 ARRAY['Fintech', 'Mobile money', 'Integrations'], 'purple',
 '[{"label":"Read case study","url":"#"},{"label":"Explore NEXAH Pay","url":"#"}]'::jsonb, true, 3),

('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
 'LG', 'LIONGATE', 'WEBSITES', 'Liongate corporate website', 'Engineering / quality contribution',
 'Public-facing company website with contributions across frontend implementation, technical quality, SEO, and security improvements.',
 ARRAY['Next.js', 'Quality', 'Web experience'], 'teal',
 '[{"label":"Read case study","url":"#"},{"label":"Visit website","url":"#"}]'::jsonb, true, 4),

('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001',
 'PL', 'LIONGATE', 'CLIENT WORK', 'Paligo marketplace', 'External client contribution via Liongate',
 'Marketplace engineering, performance investigations, complex delivery-zone workflows, bug fixes, and test coverage.',
 ARRAY['E-commerce', 'Vue', 'Performance'], 'gold',
 '[{"label":"Read case study","url":"#"},{"label":"Visit marketplace","url":"#"}]'::jsonb, true, 5);
```

Apply to kura-dev first, verify, then apply the same to kura-prod.

---

### Test Plan

| Scenario       | Steps                          | Expected Result                             |
| -------------- | ------------------------------ | ------------------------------------------- |
| Grid renders   | `npm run dev` → scroll to work | 6 cards in 2-column grid                    |
| Card styling   | Inspect a card                 | Correct gradient, abbreviation, tags, links |
| Hover          | Hover a card                   | Border lime, lifts up, shadow appears       |
| NavBar link    | Click "Selected work"          | Smooth scrolls to `#work`                   |
| Expand archive | Click "View all projects"      | Directory expands, button text changes      |
| Filter         | Click "NEXAH" pill             | Only NEXAH projects shown                   |
| Search         | Type "fintech"                 | Only matching projects shown                |
| Collapse       | Click "Hide full archive"      | Directory collapses                         |
| TypeScript     | `npx tsc --noEmit`             | Zero errors                                 |
| Lint           | `npm run lint`                 | Zero errors                                 |
| Build          | `npm run build`                | Passes                                      |

---

### Dependencies

- Blocked by: KURA-007 ✅
- Blocks: KURA-009 (HowIWorkSection)
- Related to: `kura-docs/05-sections.md` sections 3, 3a, 3b, 3c

---

### Risks & Open Points

- This is the largest section ticket in Phase 1 — if time runs long,
  the Project Directory (3c) can be split into its own follow-up
  ticket; flag this to Meli if the agent reports it's blocking progress
- `card_gradient` values must exactly match the CSS variable suffixes
  in `03-design-tokens.md` (`green`, `orange`, `blue`, `purple`, `teal`, `gold`)
- Array literals in Postgres (`ARRAY[...]`) — confirm this matches the
  `tags TEXT[]` column type from `02-database.md`

---

### Definition of Done

- [ ] All acceptance criteria checked
- [ ] Seed data (1 section + 6 projects) inserted in kura-dev
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] PR opened against `develop` — **base branch confirmed as `develop`**
- [ ] CI passes on the PR
- [ ] `kura-docs/07-build-log.md` updated

---

### Commit Message

```
feat(portfolio): add WorkSection, ProjectCard, and ProjectDirectory components

Refs: #kura-008
```

### PR Title

```
feat(portfolio): WorkSection + ProjectCard + ProjectDirectory — KURA-008
```
