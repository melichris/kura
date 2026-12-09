# KURA-005: NavBar component

**Phase:** 1 — Public Portfolio
**Epic:** Public Portfolio
**Estimate:** 1h 30m (1h base + 30 min buffer)
**Status:** Queued

---

### Summary

Build the fixed public-site NavBar: logo, nav links with scroll-active
highlight, and the "Let's talk" CTA pill. Renders inside the portfolio
layout, above all sections.

---

### User Story

As a visitor to the portfolio,
I want a fixed navbar with working section links,
so that I can jump to any section and always see where I am on the page.

---

### Context / Background

Rendering spec and exact styling are in `kura-docs/05-sections.md` is
section-specific; the NavBar itself is specified in
`kura-docs/03-design-tokens.md` (navbar color tokens) and the original
design brief's NAVBAR block. Use the values below — they are the full
spec, no need to re-derive.

---

### Detailed Description

1. Create `components/portfolio/NavBar.tsx` — client component
   (needs scroll listener for active-link highlight)
2. Render inside `app/(portfolio)/layout.tsx`, above `{children}`
3. Logo: small square box (white bg, black bold letter — use portfolio's
   first initial), plus `"{slug} / engineer"` text, lime dot below
4. Center nav links: About, Selected work, Experience, Contact —
   anchor links to `#about`, `#work`, `#experience`, `#contact`
5. Right: "Let's talk" pill button → anchor to `#contact`
6. Active section highlight: use `IntersectionObserver` to detect which
   section is in view, apply lime color to the matching nav link
7. Smooth scroll on all anchor clicks (`scroll-behavior: smooth` is not
   enough alone for fixed-navbar offset — use `scrollIntoView` with
   offset compensation, see Technical Notes)

**Out of scope:**
- No mobile hamburger menu yet (polish pass, later ticket)
- No actual section content yet (sections render as empty anchors for now)

---

### Acceptance Criteria

- [ ] `NavBar` renders fixed at top, full width
- [ ] Background `var(--color-navbar-bg)`, bottom border `var(--color-navbar-border)`
- [ ] Logo box + "{slug} / engineer" text + lime dot render correctly
- [ ] 4 nav links render, centered
- [ ] "Let's talk" pill button renders on the right
- [ ] Clicking a nav link smooth-scrolls to the matching section
- [ ] Active nav link turns lime when its section is in view
- [ ] Hover state on nav links turns lime
- [ ] No `any` types, no hardcoded values outside this ticket's fixed spec
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass

---

### Technical Notes

**Component shell:**
```typescript
'use client'

import { useEffect, useState } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Selected work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const

export function NavBar({ slug }: { slug: string }) {
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-40% 0px -40% 0px' }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (!target) return
    const navHeight = parseInt(
      getComputedStyle(document.documentElement)
        .getPropertyValue('--spacing-navbar-height')
    )
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <nav style={navStyle}>
      {/* logo block, nav links, CTA — see rendering spec below */}
    </nav>
  )
}
```

**Rendering spec (exact values):**
```
CONTAINER:
  position: fixed, top: 0, left: 0, right: 0, z-index: 50
  height: var(--spacing-navbar-height)
  background: var(--color-navbar-bg)
  border-bottom: 1px solid var(--color-navbar-border)
  display: flex, align-items: center, justify-content: space-between
  padding: 0 var(--spacing-section-padding-x)
  max-width: var(--spacing-content-max-width), margin: 0 auto (inner wrapper)

LOGO BLOCK (left):
  display: flex, align-items: center, gap: 12px
  · square box: 36px × 36px, background #fff, border-radius 6px
      center a bold black letter = slug[0].toUpperCase()
      font: var(--font-heading), 1.1rem, weight 800, color: #000
  · text: "{slug} / engineer"
      font: var(--font-body), 0.9rem, color: var(--color-text-primary)
  · lime dot: 6px circle, background var(--color-accent)
      position: absolute, below the logo box, left-aligned

CENTER NAV (flex, gap: 32px):
  Each link:
    font: var(--font-body), 0.9rem, color: var(--color-text-primary)
    text-decoration: none
    transition: color 0.2s
    hover: color var(--color-accent)
    active (matches activeSection): color var(--color-accent)

RIGHT CTA:
  "Let's talk" pill:
    background: var(--color-navbar-bg)
    color: var(--color-text-primary)
    border: 1px solid #3a3a3a
    border-radius: var(--border-button-border-radius)
    padding: 10px 20px
    font: var(--font-body), 0.85rem
    hover: background rgba(255,255,255,0.05)

MOBILE (<768px):
  Center nav links hidden (hamburger menu — future ticket)
  Logo + CTA remain visible
```

**Usage in layout:**
```typescript
// app/(portfolio)/layout.tsx — add inside <body>, before {children}
<NavBar slug={portfolio.slug} />
```

---

### Test Plan

| Scenario | Steps | Expected Result |
|----------|-------|-----------------|
| Fixed position | Scroll page | NavBar stays at top |
| Nav click | Click "Selected work" | Smooth scrolls to `#work`, accounts for navbar height |
| Active highlight | Scroll to a section | Matching nav link turns lime |
| Hover | Hover any nav link | Turns lime |
| CTA | Click "Let's talk" | Scrolls to `#contact` |
| TypeScript | `npx tsc --noEmit` | Zero errors |
| Lint | `npm run lint` | Zero errors |
| Build | `npm run build` | Passes |

---

### Dependencies

- Blocked by: KURA-004 ✅
- Blocks: KURA-006 (needs `#hero` not applicable, but sections below need matching ids)
- Related to: `kura-docs/05-sections.md`, `kura-docs/03-design-tokens.md`

---

### Risks & Open Points

- Anchors (`#about`, `#work`, `#experience`, `#contact`) must match the
  `id` attribute given to each section wrapper in later tickets
  (KURA-007, KURA-008, KURA-010, KURA-011) — note this explicitly in
  those tickets so ids are consistent
- `IntersectionObserver` requires sections to exist in the DOM — until
  KURA-006+ land, test with placeholder `<div id="...">` anchors

---

### Definition of Done

- [ ] All acceptance criteria checked
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] PR opened against `develop` — **base branch confirmed as `develop`**
- [ ] CI passes on the PR
- [ ] `kura-docs/07-build-log.md` updated

---

### Commit Message

```
feat(portfolio): add NavBar component with scroll-active links

Refs: #kura-005
```

### PR Title

```
feat(portfolio): NavBar component — KURA-005
```
