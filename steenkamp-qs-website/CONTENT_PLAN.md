# CONTENT_PLAN.md — Steenkamp Quantity Surveyors Content Plan

---

## Content guardrails

These guardrails are absolute. They apply to every page, every section and every sentence on the SQS website.

1. **Never invent projects**: No project names, descriptions, scopes, budgets, locations, timelines or outcomes may be written unless they are verified and approved by the client. The Work page remains in its empty editorial state until explicit client approval is received for each project reference.

2. **Never invent testimonials**: No client quotes, endorsements, satisfaction ratings or review summaries may appear anywhere on the site.

3. **Never invent metrics**: No percentage savings, cost reduction figures, project counts, client counts, completion rates or performance statistics may be stated unless verified by the client.

4. **Never invent team details**: No biographical depth, qualification lists, professional registration numbers, years of experience counts or career histories beyond what is explicitly provided by the client.

5. **Never invent addresses**: The street address is unresolved. Only city and country (Windhoek, Namibia) may be displayed until the client confirms a physical address.

6. **Never invent service capabilities beyond what is documented**: Service descriptions, capabilities, stages and outcomes must align with `src/lib/site-data.ts` and may only be expanded with verified client input.

7. **Source of truth**: All content derives from `src/lib/site-data.ts`. If `site-data.ts` does not contain a fact, that fact does not appear on the website.

---

## Approved positioning

| Element | Value | Source |
|---------|-------|--------|
| Eyebrow | `INTEGRITY · TRUST · STEWARDSHIP` | `SITE.positioning.eyebrow` in `site-data.ts` |
| H1 headline | `Clarity in construction.` | `SITE.positioning.headline` in `site-data.ts` |
| Lead paragraph | `Independent quantity surveying that protects your investment, controls costs and brings structure to complex projects.` | `SITE.positioning.lead` in `site-data.ts` |

These three elements are the only approved positioning statements. They may appear on the Home page hero, the About page hero, the Services page hero and the footer brand column. No alternative positioning, taglines or slogans may be introduced without client approval.

---

## Page-by-page content

### Home (`/`)

| Element | Content |
|---------|---------|
| Eyebrow | `INTEGRITY · TRUST · STEWARDSHIP` |
| H1 | `Clarity in construction.` |
| Lead | `Independent quantity surveying that protects your investment, controls costs and brings structure to complex projects.` |

**Key sections:**

1. **Hero**: Full-width hero image (`hero-construction-clarity.webp`) with dark overlay. Eyebrow, H1, lead paragraph and CTA button ("Book a consultation").
2. **Service cards**: Four Phosphor-icon cards linking to each service detail page. Each card shows the service icon, name, description and "View detail" link.
3. **Measurement line divider**: Green-to-transparent horizontal gradient.
4. **About preview**: Two-column editorial composition. Left column: positioning statement and practice introduction. Right column: datum-line flanked image (`about-cost-planning.webp`). Link to `/about`.
5. **Closing CTA**: Deep Charcoal panel with "Need principled cost oversight?" headline, lead paragraph and "Book a consultation" button.

---

### About (`/about`)

| Element | Content |
|---------|---------|
| Eyebrow | `INTEGRITY · TRUST · STEWARDSHIP` |
| H1 | `Principled oversight. Clear decisions.` |

**Key sections:**

1. **Hero**: Two-column editorial. Left: eyebrow, H1, two paragraphs of practice introduction, CTA button. Right: datum-line flanked about image.
2. **Values**: Three-column grid, each with datum line. "Integrity" (green label), "Trust" (green label), "Stewardship" (green label). Each value has a substantive paragraph explaining what it means in practice, not as a marketing claim.
3. **Practice and people**: Two-column composition. Left (7-col): "Registered and accountable" — registration claim, founding year, location. Right (5-col): Deep Charcoal panel — "Ewald Steenkamp, Quantity Surveyor + Project Manager". Biographical detail noted as pending client approval.
4. **Closing CTA**: "Need principled cost oversight?" with link to `/contact`.

---

### Services index (`/services`)

| Element | Content |
|---------|---------|
| Eyebrow | `INTEGRITY · TRUST · STEWARDSHIP` |
| H1 | `Services` |

**Key sections:**

1. **Hero**: Eyebrow, H1, two paragraphs introducing the four connected services.
2. **Lifecycle editorial index**: Vertical list of four service rows, each with:
   - Lifecycle stage label (Inception, Execution, Delivery, Resolution)
   - Phosphor service icon
   - Service name, description, capabilities list
   - "View [Service] detail" link
   - Step indicator (Step 1 of 4, etc.)
3. **Connected practice**: Two-column grid explaining how the four services relate across a project lifecycle.
4. **Closing CTA**: "Which service fits your project?" with link to `/contact`.

---

### Service detail pages

Each service detail page follows the same editorial template:

#### Quantity Surveying (`/services/quantity-surveying`)

| Element | Content |
|---------|---------|
| H1 | `Quantity Surveying` |
| Lead | `End-to-end cost management that protects your investment from first estimate to final account.` |

Sections: Problem, Role, Stages (5), Outcomes (5), Closing CTA.

#### Project Management (`/services/project-management`)

| Element | Content |
|---------|---------|
| H1 | `Project Management` |
| Lead | `Structured coordination that keeps projects on time, on scope and accountable.` |

Sections: Problem, Role, Stages (5), Outcomes (5), Closing CTA.

#### Contractor Assistance (`/services/contractor-assistance`)

| Element | Content |
|---------|---------|
| H1 | `Contractor Assistance` |
| Lead | `Commercial and measurement support that helps contractors deliver with confidence.` |

Sections: Problem, Role, Stages (5), Outcomes (5), Closing CTA.

#### Dispute Resolution (`/services/dispute-resolution`)

| Element | Content |
|---------|---------|
| H1 | `Dispute Resolution` |
| Lead | `Independent guidance for claims, contracts and amicable resolution.` |

Sections: Problem, Role, Stages (5), Outcomes (5), Closing CTA.

---

### Work (`/work`)

| Element | Content |
|---------|---------|
| Eyebrow | `Selected Work` |
| H1 | `Project portfolio` |

**Status: Empty editorial state. No verified projects.**

The Work page does not list, describe or reference any projects. It contains:

1. Measurement line accent.
2. Eyebrow ("Selected Work"), H1 ("Project portfolio"), lead paragraph explaining that project details require explicit client approval.
3. **Empty state composition**: A datum-line flanked panel with:
   - Status indicator: Concrete dot + "Awaiting publication" label.
   - Headline: "Selected work will be published after client approval."
   - Explanation: SQS has completed projects, but details are pending verification and written consent.
   - Confidentiality statement.
   - Measurement line divider.
   - CTA: "Book a consultation" (link to `/contact`) + "View our services" (link to `/services`).
4. **Service capability reminder**: "Project types" section noting that work has been delivered across all four service areas and will be categorised by type, stage and sector when published.

**No project cards, no project images, no project names, no project timelines, no client references.**

---

### Contact (`/contact`)

| Element | Content |
|---------|---------|
| Eyebrow | `Contact` |
| H1 | `Get in touch` |

**Key sections:**

1. **Hero image**: Contact CTA dusk image with dark overlay. Eyebrow, H1, lead paragraph.
2. **Two-column layout**: Contact info (2-col) + Form (3-col).

**Contact info column (verified data only):**
- Practice name: Steenkamp Quantity Surveyors
- Practice type: Registered Quantity Surveying practice
- Location: Windhoek, Namibia (street address noted as "pending client confirmation")
- Telephone: +264 81 234 1896
- Email: ewald@steenkampqs.com
- Professional registration claim
- Social links: Facebook, LinkedIn

**Form column (demo mode):**
- Demo notice: "This is a demo form. No data will be transmitted or stored."
- Honeypot field (hidden, anti-spam)
- Name (required, min 2 chars)
- Email (required, valid format)
- Phone (optional)
- Project type dropdown (Residential, Commercial, Industrial, Institutional, Civil infrastructure, Other)
- Project stage dropdown (Pre-design/feasibility, Design and tendering, Construction, Post-completion, Dispute or claim, Not sure yet)
- Message (required, min 10 chars)
- Consent checkbox (required, literal `true`): "I understand this is a client demo website. No personal data will be transmitted, stored or processed."
- Submit button with loading spinner
- **No data transmission. Simulated 1.2s delay. Success state discards all data.**

**Success state:**
- Green dot + "Received" label
- "Your enquiry has been received." headline
- Demo disclaimer: "This is a client demo. No data has been transmitted, stored or forwarded to Steenkamp Quantity Surveyors."
- Interim contact suggestion: email and phone for real enquiries.
- "Submit another enquiry" and "View our services" links.

---

### Brand guidelines (`/brand`)

| Element | Content |
|---------|---------|
| Eyebrow | `Brand Guidelines` |
| H1 | `Visual identity` |

**Key sections:**

1. **Logo (01)**: Lockup variants on dark and light surfaces. Mark variants at display and minimum sizes. Usage rules (static, no animation, preserve proportions, SVG paths require no external font, minimum 180px lockup / 32px mark).
2. **Colour system (02)**: Seven-colour palette with swatches, hex values, roles and accessibility constraints.
3. **Typography (03)**: Montserrat as PROVISIONAL match. Headlines, labels and body copy specimens. Fluid type scale reference table. Typographic behaviour rules.
4. **Datum line (04)**: Vertical datum line and measurement line demonstrations. Application rules.
5. **Iconography (05)**: Four Phosphor Regular service icons. Icon rules.
6. **Imagery (06)**: Approved approach (Namibian light, faces absent, documentary realism, green once). Prohibited approach.
7. **Motion (07)**: Duration tokens, easing tokens, motion principles, reduced-motion behavior.
8. **Layout (08)**: Content max, measure, gutter, section space, rule colours. Layout principles.

---

### Privacy (`/privacy`)

| Element | Content |
|---------|---------|
| Eyebrow | `Privacy` |
| H1 | `Privacy notice` |

**Key sections:**

1. Demo notice (Deep Charcoal panel): "This is a client demo website. No production data collection occurs."
2. Data collection (01): What is collected (nothing in production; server logs only). What is not collected (no analytics, no tracking cookies, no fingerprinting, no form data transmission).
3. Cookies (02): No persistent cookies. No third-party cookies. No cookie consent banner needed.
4. Data usage (03): No data to use, share or sell. Future production deployment intentions documented.
5. Your rights (04): Access, correction, deletion, objection, portability — documented for future production.
6. Third parties (05): No integrations, no tracking, no data brokers.
7. Security (06): HTTPS, no database, honeypot anti-spam.
8. Contact (07): Practice name, city/country, email, phone.

---

### Sitemap (`/sitemap`)

| Element | Content |
|---------|---------|
| Eyebrow | `Sitemap` |
| H1 | `All pages` |

**Key sections:**

1. Core pages: Home, About, Work, Contact — with route paths and descriptions.
2. Service pages: Four service detail pages — with route paths and descriptions.
3. Brand and legal: Brand guidelines, Privacy notice, Sitemap — with route paths and descriptions.
4. Status pages: Maintenance, Offline — noted as intermittent, not in primary navigation.

---

### Maintenance (`/maintenance`)

| Element | Content |
|---------|---------|
| Eyebrow | `Scheduled maintenance` |
| H1 | `This site is temporarily undergoing scheduled maintenance.` |

Content: Explanation, expected return window (2 hours), direct contact fallback (phone, email).

---

### Offline (`/offline`)

| Element | Content |
|---------|---------|
| Eyebrow | `No connection` |
| H1 | `You appear to be offline.` |

Content: Explanation, instruction to retry, cached contact details (phone, email, city/country).

---

### Custom 404 (`not-found.tsx`)

| Element | Content |
|---------|---------|
| Eyebrow | `404` |
| H1 | `Page not found` |

Content: Explanation, "Return home" CTA, "Contact us" CTA.

---

### Custom 500 (`error.tsx`)

| Element | Content |
|---------|---------|
| Eyebrow | `500` |
| H1 | `Something went wrong` |

Content: Demo-safe explanation ("no production data is affected"), "Return home" CTA, "Contact us" CTA.

---

## Address policy

**Only Windhoek, Namibia may be displayed as a location.**

The street address is unresolved. No guessed, inferred or partially-verified street address may appear anywhere on the site. The contact page explicitly notes: "Street address pending client confirmation." When the client provides a confirmed physical address, it will be added to `SITE.location` in `site-data.ts` and propagated to all pages that reference location data.

---

## Content source hierarchy

1. **`src/lib/site-data.ts`** — Primary source. All facts, figures, names, descriptions and positioning statements are defined here.
2. **Client-provided documents** — Secondary source. When the client supplies verified project references, team biographies, address details or font files, these are added to `site-data.ts` first, then propagated to pages.
3. **Nothing else** — No AI-generated content, no inferred facts, no assumed details. If a fact is not in `site-data.ts` and not provided by the client, it does not appear on the website.
