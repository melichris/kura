# KURA-005b: Dark/light theme toggle

**Phase:** 1 — Public Portfolio
**Epic:** Public Portfolio
**Estimate:** 2h (1h 30m base + 30 min buffer)
**Status:** Queued

---

### Summary

Add dual-mode token support (dark default + `light` override block) to
the generator, a no-flash inline boot script that applies the visitor's
stored or OS-preferred theme before paint, and a toggle button in the
NavBar.

---

### User Story

As a visitor to the portfolio,
I want the site to match my OS light/dark preference automatically,
and to be able to toggle it manually,
so that the portfolio is comfortable to read in any lighting.

---

### Context / Background

Design decision (see `kura-docs/03-design-tokens.md` section 1a):
token files may declare a `light` block; the generator emits a
`prefers-color-scheme` media query AND a `[data-theme]` override so
both automatic and manual switching work from the same CSS. Default
behavior follows OS preference on first visit; a manual toggle persists
to `localStorage` and wins over OS preference thereafter.

---

### Detailed Description

1. Update `lib/tokens/generator.ts` — emit the dual-mode CSS block
   (dark default, `@media (prefers-color-scheme: light)` scoped block,
   `[data-theme="light"]` and `[data-theme="dark"]` override blocks)
   per the exact structure in `03-design-tokens.md` section 1a
2. Update `lib/tokens/validator.ts` — `light` is an optional top-level
   key, same shape as the dark groups (colors/gradients/typography/etc.)
3. Update `lib/tokens/defaults.ts` — `DEFAULT_TOKEN_CSS` gains a light
   override block using the About section's cream/dark-text palette
   already defined in `05-sections.md`
4. Add a no-flash inline boot script in `app/(portfolio)/layout.tsx`
   — runs via a `<script dangerouslySetInnerHTML>` placed before any
   stylesheet, reads `localStorage.getItem('kura-theme')`, sets
   `document.documentElement.dataset.theme` synchronously
5. Create `components/portfolio/ThemeToggle.tsx` — client component,
   small icon button (sun/moon), toggles `data-theme` + localStorage
6. Add `ThemeToggle` to `NavBar.tsx`, right side, before the "Let's talk" CTA

**Out of scope:**

- No per-section custom theme overrides (tokens are portfolio-wide only)
- No admin UI for editing the light block (that's KURA-030, token upload ticket)
- No theme transition animation beyond a simple CSS color transition

---

### Acceptance Criteria

- [ ] `generateRootCSS()` emits dark default + media query + both `[data-theme]` blocks when a `light` key exists
- [ ] `generateRootCSS()` output is unchanged (single `:root {}`) when no `light` key exists — fully backward compatible
- [ ] `TokenFileSchema` accepts an optional `light` key with the same shape as dark groups
- [ ] `DEFAULT_TOKEN_CSS` includes a light override block
- [ ] No flash of wrong theme on page load (verified by hard refresh in both OS modes)
- [ ] Toggle button renders in NavBar, right side
- [ ] Clicking toggle flips `data-theme` and persists to `localStorage`
- [ ] On revisit, stored preference is honored over OS preference
- [ ] With no stored preference, OS `prefers-color-scheme` is honored
- [ ] No `any` types, no hardcoded colors outside the generator itself
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass

---

### Technical Notes

**Generator change — `lib/tokens/generator.ts`:**

```typescript
export function generateRootCSS(
  tokenMap: TokenMap,
  lightMap?: TokenMap,
): string {
  if (tokenMap.size === 0) return DEFAULT_CSS;

  const darkDecls = Array.from(tokenMap.entries())
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join("\n");

  if (!lightMap || lightMap.size === 0) {
    return `:root {\n${darkDecls}\n}`;
  }

  const lightDecls = Array.from(lightMap.entries())
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join("\n");

  return `
:root {
${darkDecls}
}

@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
${lightDecls}
  }
}

[data-theme="light"] {
${lightDecls}
}

[data-theme="dark"] {
${darkDecls}
}
`.trim();
}
```

**Parser change — `lib/tokens/parser.ts`:**

```typescript
export function parseTokenFile(file: TokenFile): {
  dark: TokenMap;
  light: TokenMap;
} {
  const dark = parseGroups(file);
  const light = file.light ? parseGroups(file.light as TokenFile) : new Map();
  return { dark, light };
}
// Extract the existing loop body into a private parseGroups() helper
// reused for both the top-level file and the nested `light` block.
```

**Validator change — `lib/tokens/validator.ts`:**

```typescript
export const TokenFileSchema: z.ZodType = z.lazy(() =>
  z.object({
    $name: z.string().min(1).max(80),
    $description: z.string().max(300).optional(),
    $version: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/)
      .optional(),
    colors: ColorGroup.optional(),
    gradients: GradientGroup.optional(),
    typography: TypographyGroup.optional(),
    spacing: SpacingGroup.optional(),
    borders: BorderGroup.optional(),
    shadows: ShadowGroup.optional(),
    light: z
      .object({
        colors: ColorGroup.optional(),
        gradients: GradientGroup.optional(),
        typography: TypographyGroup.optional(),
        spacing: SpacingGroup.optional(),
        borders: BorderGroup.optional(),
        shadows: ShadowGroup.optional(),
      })
      .optional(),
  }),
);
```

**No-flash boot script — `app/(portfolio)/layout.tsx`:**

```typescript
const themeBootScript = `
(function() {
  try {
    var stored = localStorage.getItem('kura-theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.dataset.theme = stored;
    }
  } catch (e) {}
})();
`

// In <head>, before the kura-tokens <style> tag:
<script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
```

This must run synchronously before first paint — place it as the
very first child of `<head>`, ahead of the token `<style>` tag.

**`components/portfolio/ThemeToggle.tsx`:**

```typescript
'use client'

import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null)

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as 'light' | 'dark') ?? 'dark')
  }, [])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    localStorage.setItem('kura-theme', next)
    setTheme(next)
  }

  return (
    <button onClick={toggle} aria-label="Toggle theme" style={toggleStyle}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  )
}
```

**Rendering spec for toggle button:**

```
width: 36px, height: 36px
border-radius: 50%
background: transparent
border: 1px solid var(--color-navbar-border)
display: flex, align-items: center, justify-content: center
hover: border-color var(--color-accent)
transition: border-color 0.2s, background 0.2s
```

**`DEFAULT_TOKEN_CSS` light block** — use the About section cream
palette from `05-sections.md`: `bg: #f0ece3`, `text-primary: #1a1a1a`,
`text-muted: #666666`, `card-bg: #ffffff`, `card-border: #e0ddd4`.

---

### Test Plan

| Scenario                  | Steps                                          | Expected Result                                                                          |
| ------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| No stored pref, OS dark   | Clear localStorage, OS set to dark, load page  | Dark theme renders                                                                       |
| No stored pref, OS light  | Clear localStorage, OS set to light, load page | Light theme renders, no flash                                                            |
| Manual toggle             | Click toggle button                            | Theme flips immediately                                                                  |
| Stored pref persists      | Toggle to light, hard refresh                  | Light theme loads immediately, no flash                                                  |
| Stored pref overrides OS  | Set OS to dark, stored pref = light            | Light theme wins                                                                         |
| Token with no light block | Use a dark-only token                          | Single `:root{}`, no toggle visual change (both states look identical, which is correct) |
| TypeScript                | `npx tsc --noEmit`                             | Zero errors                                                                              |
| Lint                      | `npm run lint`                                 | Zero errors                                                                              |
| Build                     | `npm run build`                                | Passes                                                                                   |

---

### Dependencies

- Blocked by: KURA-005 ✅ (NavBar must exist to hold the toggle)
- Blocks: nothing critical — KURA-007 onward can proceed in parallel
- Related to: `kura-docs/03-design-tokens.md` section 1a (already updated)

---

### Risks & Open Points

- The boot script must run before any CSS paints — verify placement
  in `<head>` is truly first, Next.js sometimes reorders injected tags
- `prefers-color-scheme` media query and `[data-theme]` selector must
  never conflict — the `:not([data-theme="dark"])` guard in the media
  query is what prevents a manual "dark" choice from being overridden
  by an OS set to light

---

### Definition of Done

- [ ] All acceptance criteria checked
- [ ] Verified no flash of wrong theme in both OS light and dark modes
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] PR opened against `develop` — **base branch confirmed as `develop`**
- [ ] CI passes on the PR
- [ ] `kura-docs/07-build-log.md` updated

---

### Commit Message

```
feat(theme): add dark/light dual-mode tokens with no-flash toggle

Refs: #kura-005b
```

### PR Title

```
feat(theme): dark/light toggle + dual-mode token generator — KURA-005b
```
