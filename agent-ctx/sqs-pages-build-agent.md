# SQS Pages Build — Work Record

## Task: Create 7 pages for Steenkamp Quantity Surveyors

### Files Created

1. **`/src/app/work/page.tsx`** — Server component. Editorial empty state with datum-line identity device. "Selected work will be published after client approval." Explains confidentiality verification. CTA to Book a consultation. No fake projects.

2. **`/src/app/contact/page.tsx`** — Client component (`'use client'`). Full enquiry form with react-hook-form + zod v4 validation. Fields: name, email, phone (optional), project type dropdown (6 options), project stage dropdown (6 options), message textarea, consent checkbox. Honeypot hidden field. Demo success state: "Your enquiry has been received. This is a client demo — no data has been transmitted." Loading spinner during simulated submit. Uses `/images/generated/contact-cta-dusk.webp` hero image. Verified info shown: Windhoek, Namibia, +264 81 234 1896, ewald@steenkampqs.com. No street address (unresolved conflict).

3. **`/src/app/brand/page.tsx`** — Server component. 8-section designed brand guidelines page: Logo (light/dark lockup and mark variants with usage rules), Colour system (7 swatches with roles and accessibility constraints), Typography (Montserrat noted as PROVISIONAL with specimen and fluid type scale), Datum line (identity device with vertical and horizontal demos), Iconography (Phosphor Regular service icons with rules), Imagery (approved and prohibited approach), Motion (duration/easing tokens with principles), Layout (design tokens with principles). Green datum line贯穿全文.

4. **`/src/app/privacy/page.tsx`** — Server component. Truthful DEMO privacy notice. 7 sections: Demo notice (dark panel stating this is a client demo), Data collection (what is and isn't collected), Cookies (no non-essential cookies), Data usage (no production data stored), Your rights (future production rights documented), Third parties (no tracking), Security (HTTPS + honeypot), Contact (SQS contact details). No em dashes.

5. **`/src/app/sitemap/page.tsx`** — Server component. Human-readable sitemap with 4 groups: Core pages (Home, About, Work, Contact), Service pages (all 4 SQS services), Utility pages (Brand, Privacy, Sitemap), Status pages (Maintenance, Offline). Each link shows path and description. Datum-line styling.

6. **`/src/app/maintenance/page.tsx`** — Server component. Centered layout with SQS mark, "This site is temporarily undergoing scheduled maintenance." Expected return window, direct contact fallback. Matches SQS identity.

7. **`/src/app/offline/page.tsx`** — Server component. Centered layout with SQS mark, "You appear to be offline. Check your connection and try again." Direct contact info (email as plain text, phone as link, city/country). Matches SQS identity.

### Key Decisions

- **Zod v4 compatibility**: Changed `z.literal(true, { errorMap: () => ({ message: ... }) })` to `z.literal(true, { message: ... })` — Zod v4 uses `message` key instead of `errorMap`.
- **min-height**: All pages use `min-h-[100dvh]` not `min-h-screen` or `min-h-[100vh]`.
- **No em dashes**: All content uses plain hyphens, per SQS style rule.
- **SQS brand tokens**: All pages use CSS custom properties (--step-X, --section-space, --gutter, --content-max, --measure, --rule-light, --duration-fast, --ease-measured) and SQS color classes (sqs-green, sqs-ink, sqs-ink-soft, sqs-paper, sqs-sand, sqs-concrete, sqs-white).
- **Datum line identity**: .datum-line (vertical 2px green rule) and .measurement-line (horizontal gradient) used throughout as identity device.
- **Pill radius**: Used `rounded-[9999px]` instead of `rounded-sqs-pill` since that token is not in the @theme inline block.
- **Data source**: All content derived exclusively from SITE/SERVICES exports in site-data.ts.

### Lint Status

- 0 errors in all 7 new pages
- 2 pre-existing errors in other files (dispute-resolution parser error, search-overlay setState issue)
