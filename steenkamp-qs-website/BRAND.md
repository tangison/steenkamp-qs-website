# BRAND.md — Steenkamp Quantity Surveyors Brand Record

> Required by AI_AGENT_MASTER_PROMPT.json. This document is the authoritative brand record for all SQS website production.

---

## Typography

### Primary typeface: Montserrat — PROVISIONAL

**Status: PROVISIONAL visual match. Montserrat is NOT a verified SQS brand font.**

Evidence:
- The SQS logo SVG outlines appear Montserrat-like in their geometric proportions and letterform construction (rounded geometric sans-serif with moderate x-height).
- However, outlined letterforms in an SVG are not proof of the underlying typeface. The logo artwork is path-based and has no runtime font dependency.
- No verified SQS font files (OTF, TTF, WOFF2) or CSS evidence (e.g. a `@font-face` declaration referencing an SQS-supplied webfont) were found in the project, on the SQS Facebook page, LinkedIn profile or any other discoverable source.
- An `npm` package named "montserrat" (version 1.0.1) exists in `package.json` dependencies, but this is an open-source Google Fonts mirror package, not a client-supplied asset.
- The final typeface selection depends on an approved social-media reference and any supplied font files from the client. Until that reference is available, Montserrat serves as a reasonable geometric sans-serif for internal previews only.

**Implementation:**
- Self-hosted via `next/font/google` in `src/app/layout.tsx`.
- Loaded as variable font with weights 400, 500, 600, 700, 800.
- Display strategy: `swap` (text visible immediately, font swaps on load).
- CSS variable: `--font-montserrat` applied to `<body>` via `font-sans` Tailwind token.
- Headline tracking: `-0.02em` (tight). Label tracking: `0.08em` (generous).

**Typography hierarchy:**

| Role | Token | Weight | Size range | Tracking | Case |
|------|-------|--------|-----------|----------|------|
| Display | `--step-4` | 700 | 3.5rem to 8rem | -0.02em | Sentence |
| H1 | `--step-3` | 700 | 2.5rem to 5rem | -0.02em | Sentence |
| H2 | `--step-2` | 700 | 1.75rem to 2.75rem | -0.02em | Sentence |
| H3 | `--step-1` | 700 | 1.25rem to 1.75rem | -0.02em | Sentence |
| Body | `--step-0` | 400 | 1rem to 1.1875rem | Normal | Sentence |
| Labels | `--step--1` | 600 | 0.75rem to 0.875rem | 0.08em | Uppercase |

All sizes use CSS `clamp()` for fluid interpolation across breakpoints.

**Prohibited:**
- Condensed construction typefaces.
- Faux bold or italic via CSS on non-matching weights.
- Displaying the logo text with the webfont; the logo is always rendered via SVG paths.

---

## Color roles

The SQS palette is drawn from construction materials and the Namibian landscape. SQS Green appears sparingly as a single focal accent — like a surveyor's annotation mark — never as a dominant surface colour.

| Color name | Hex | CSS variable | Role | Text on this surface |
|-----------|-----|-------------|------|---------------------|
| SQS Green | `#86C832` | `--color-sqs-green` / `--sqs-green` | Single-precision accent. CTA buttons, active states, fine line annotations, one focal detail per composition. The datum line uses this at 60% opacity. | Deep Charcoal `#111310` |
| Deep Charcoal | `#111310` | `--color-sqs-ink` / `--sqs-ink` | Primary background and text on dark sections. Dark panels, dark headers, hero overlays. | Warm Paper `#F2EFE7` or White `#FFFFFF` |
| Soft Black | `#1B1E1A` | `--color-sqs-ink-soft` / `--sqs-ink-soft` | Panels, hover states, card backgrounds. Slightly warmer than Deep Charcoal for layered dark surfaces. | Warm Paper `#F2EFE7` |
| Warm Paper | `#F2EFE7` | `--color-sqs-paper` / `--sqs-paper` | Primary light surface. Page background, form field backgrounds, text on dark surfaces. | Deep Charcoal `#111310` |
| Mineral Sand | `#C7B59A` | `--color-sqs-sand` / `--sqs-sand` | Secondary surface, dividers, supporting warm accent. Borders on light sections. | Deep Charcoal `#111310` |
| Concrete | `#A7A49D` | `--color-sqs-concrete` / `--sqs-concrete` | Supporting neutral. Secondary text, inactive states, muted labels. | Deep Charcoal `#111310` |
| White | `#FFFFFF` | `--color-sqs-white` / `--sqs-white` | Text on dark surfaces. High-contrast pairing with Deep Charcoal and Soft Black. | Deep Charcoal `#111310` |

### Accessibility constraints

- Never use SQS Green for body text on Warm Paper or White. Insufficient contrast ratio.
- Deep Charcoal on Warm Paper is the approved long-form text pairing (high contrast, low glare).
- CTA text on SQS Green backgrounds must be Deep Charcoal.
- Mineral Sand and Concrete are decorative only; do not rely on them for critical content.
- Border opacity: light surfaces use `rgb(17 19 16 / 14%)`; dark surfaces use `rgb(255 255 255 / 16%)`.

### Implementation

All colors are defined in `src/app/globals.css` via `@theme inline` (Tailwind CSS v4 custom tokens) and duplicated in `:root` CSS variables for non-Tailwind contexts. The Tailwind utility classes `bg-sqs-green`, `text-sqs-ink`, etc. are generated from the `--color-*` tokens.

---

## Layout grid

| Parameter | Token | Value | Description |
|-----------|-------|-------|-------------|
| Maximum content width | `--content-max` | `90rem` (1440px) | All page content is contained within this max-width. |
| Text measure | `--measure` | `43rem` (~688px) | Maximum line length for body copy. Enforces 640-720px readable measure. |
| Horizontal gutter | `--gutter` | `clamp(1.25rem, 4vw, 5rem)` | Responsive page padding from mobile to desktop. |
| Section block spacing | `--section-space` | `clamp(4.5rem, 10vw, 11rem)` | Vertical spacing between major content sections. |
| Light-surface border | `--rule-light` | `rgb(17 19 16 / 14%)` | 1px borders on Warm Paper backgrounds. |
| Dark-surface border | `--rule-dark` | `rgb(255 255 255 / 16%)` | 1px borders on Deep Charcoal / Soft Black backgrounds. |

### Grid system

- **Desktop**: 12-column grid. Asymmetric splits preferred (7/5, 2/1/7/2) for editorial compositions.
- **Mobile**: 4-column grid (implicit; single-column stacking on small screens).
- **Content width**: `max-w-[90rem]` centered with responsive horizontal padding.
- **Card radius**: `--radius-sqs-content: 0.875rem` (14px) for content containers. `--radius-sqs-pill: 9999px` for CTA buttons.
- **Borders**: 1px only. Radius 0 to 14px where function requires it. No decorative rounded containers.

### Layout principles

- One dominant image or idea per section. Cards are secondary; editorial compositions are primary.
- Wide negative space. Content breathes between measured intervals.
- The SQS layout prioritises readability and documentary clarity over decorative density.

---

## Imagery rules

### Approved approach

- **Namibian light**: Warm, arid tones with soft shadows. The Khomas landscape is a subtle reference, never the subject.
- **Faces absent or secondary**: The work and the documents are the subject. People appear in context (reviewing drawings, measuring plans), not as heroic portraits.
- **Documentary realism**: Real paper, concrete, steel textures. No abstract 3D renders, no impossible buildings.
- **Green appears once**: SQS Green appears at most once per composition, with restraint — as an annotation line, a PPE detail or a single accent element.
- **Negative space for web copy**: Images are composed with intentional negative space for text overlay, headings and labels.
- **Natural Black Namibian professionals**: Shown with correct PPE where required, positioned as subjects of the work.

### Prohibited approach

- Generic corporate gradients or glassmorphism.
- AI architecture, impossible buildings or speculative renders.
- Decorative hard hats, cranes and calculators as iconographic props.
- Crowded card grids that compress multiple images into one section.
- Fake statistics, fabricated metrics or unverified performance data.
- Oversized lime-green sections that overwhelm the measured palette.

---

## Icon family

**Phosphor Regular weight** — exclusively for service and navigation icons.

| Icon | Path | Service |
|------|------|---------|
| Quantity Surveying (Ruler) | `/icons/quantity-surveying.svg` | Quantity Surveying |
| Project Management (Clipboard) | `/icons/project-management.svg` | Project Management |
| Contractor Assistance (Hard Hat) | `/icons/contractor-assistance.svg` | Contractor Assistance |
| Dispute Resolution (Gavel/Scales) | `/icons/dispute-resolution.svg` | Dispute Resolution |

### Icon rules

- Use Phosphor Regular weight exclusively for service icons.
- Icons are single-colour SVGs. Apply colour via CSS `fill` or Tailwind `text-sqs-green` / `text-sqs-ink`.
- Minimum size: 24px. Preferred size: 32px.
- Never apply shadows, gradients or rotation to service icons.
- Navigation and utility icons (search, menu, close, chevron) follow the same Phosphor Regular family.
- Icons in the mega dropdown appear at 24px with `opacity: 0.8`.
- Service page hero icons appear as inline Phosphor-style SVGs at 40px with `opacity: 0.6` (server-rendered, no font dependency).

---

## Motion

### Purpose

Motion in the SQS visual system communicates **measurement, sequence and hierarchy** — never decoration. Transitions are measured, purposeful and respect the same precision that defines the practice. Every animation must answer: "What does this motion explain?"

### Hierarchy and timing

| Tier | Duration range | Use cases |
|------|---------------|-----------|
| Micro-interactions | 150-220ms | Hover states, focus rings, icon toggles, link colour transitions |
| Menus | 220-360ms | Dropdown reveals, mobile menu panel, search overlay entry |
| Section reveals | 450-700ms | Hero image reveals, page-level composition shifts, content block entry |

**CSS custom property mapping:**

| Token | Value | Use |
|-------|-------|-----|
| `--duration-fast` | 180ms | Micro-interactions: hover states, focus rings, icon toggles |
| `--duration-base` | 360ms | Standard transitions: section reveals, dropdown menus, form feedback |
| `--duration-slow` | 520ms | Emphasis transitions: hero image reveals, page-level composition shifts |

**IMPORTANT**: These tokens are defined in `globals.css` but must NOT be referenced in Tailwind utility classes like `duration-[var(--duration-fast)]`. This pattern causes CSS parsing failures in the Turbopack dev server's RSC streaming context. Use inline `style` attributes or hardcoded `duration-200` / `duration-300` / `duration-500` values instead. See BUILD_PLAN.md for the known Turbopack bug.

### Easing

| Token | Value | Direction |
|-------|-------|-----------|
| `--ease-measured` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary easing for **enters**. Decelerates naturally, like a measured stop. |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Secondary easing for elements needing a pronounced settle. |

**Exits** are slightly faster than enters: a 360ms enter may exit in 280-300ms. This asymmetry prevents the interface from feeling sluggish when elements leave the viewport.

### Reduced-motion behavior

```css
@media (prefers-reduced-motion: reduce) {
  .motion-safe { display: none; }
  .motion-reduce { display: block; }
}
```

- All animation durations collapse to 0ms when `prefers-reduced-motion: reduce` is active.
- Decorative motion elements marked with `.motion-safe` are hidden entirely.
- Static alternatives marked with `.motion-reduce` are shown instead.
- Essential state changes (e.g. dropdown open/close visibility) rely on conditional rendering, not animation, so they function correctly even with all motion disabled.

### Performance budget

- **Animate only `transform` and `opacity`**. Never animate `width`, `height`, `top`, `left`, `margin`, `padding` or `box-shadow`.
- **No scroll-hijack**: The site never overrides native scroll behaviour or implements scroll-linked animations.
- **Logo is static**: The SQS logo never animates, rotates, pulses or transitions. It renders as an `<img>` element with static positioning.
- **No parallax on essential content**: Parallax effects are prohibited on any content that conveys essential information.
- **Image reveals**: Maximum `translateY` of 16px and opacity 0→1. No scale animations on content images.
- **Hover effects**: `translateY` of 2px maximum, only on fine-pointer devices (`@media (hover: hover)`).
- **No looping hero video**: Hero sections use static images with overlay, never auto-playing video.

---

## Logo rules

### Logo assets

| Asset | Path | Surface | Minimum size |
|-------|------|---------|-------------|
| Full lockup (light) | `/brand/logo-lockup-light.svg` | Dark surfaces (Deep Charcoal, Soft Black) | 180px width |
| Full lockup (dark) | `/brand/logo-lockup-dark.svg` | Light surfaces (Warm Paper, White) | 180px width |
| Mark (light) | `/brand/mark-light.svg` | Dark surfaces | 32px |
| Mark (dark) | `/brand/mark-dark.svg` | Light surfaces | 32px |

### Usage rules

1. **Static, never animated**: The logo must never animate, rotate, pulse, shimmer or transition. It renders as a static `<img>` element.
2. **Preserve proportions**: Always maintain the aspect ratio of the lockup and mark. Never stretch, compress or crop the logo.
3. **No external font dependency**: SVG artwork is path-based (outlined letterforms). The logo renders correctly without Montserrat or any other webfont loaded.
4. **Never recolour the green faces individually**: The interlocking mark's green elements must remain SQS Green `#86C832` on light surfaces or its light-surface equivalent on dark surfaces.
5. **Never add shadows, bevels or animation**: No decorative effects on the logo at any size.
6. **Clear space**: Maintain clear space equal to the height of the Q in the descriptor text around the lockup.
7. **Minimum digital width**: 180px for the full lockup; 32px for the mark alone.
8. **Desktop header**: Lockup displayed at `h-14` (56px) in the centred position of the 3-column navigation grid.
9. **Mobile header**: Mark displayed at `h-8` (32px) in the mobile floating header.
10. **Footer**: Mark displayed at `h-10` (40px) in the footer brand column.

### What the mark means

The SQS mark is an interlocking geometric device derived from construction measurement. The two overlapping planes represent the surveyor's dual role: measuring (the quantifiable) and interpreting (the contractual). The green faces are the accent — the annotation that makes the measurement legible.
