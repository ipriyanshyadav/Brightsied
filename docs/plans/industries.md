# Plan: Industry pages (phase 1)

Status: built 3 December 2026 (not yet released; see docs/NOTES.md). Questions below were settled with the defaults: "Industries", "Transport & logistics", MRP for the Manufacturing demo form, no work section where there is none.

Idea taken from UiPath's Solutions section: the same products shown a second way, by the buyer's
industry. An industry page picks the parts of one or more products that matter to that industry
and tells the story in that industry's words. Departments (Purchasing, Finance, Operations…) are
the same idea from a second angle and are left for phase 2.

## Scope

In:
- Hub page `/industries` and three industry pages: **Manufacturing**, **Transport & logistics**,
  **Education**.
- An "Industries" item in the nav. On desktop it opens a small panel listing each industry and
  its two or three solutions. On mobile it is a plain link to the hub.
- Sanity schema, seed content, sitemap and share images for the new pages.

Out (later, or never):
- Department pages (phase 2, once these pages have proved themselves).
- Distribution & trading: today it would only be a copy of Source-to-Pay. Add it when there is
  more to say.
- Stats, customer logos and quotes. We show none until they are real and we may publish them
  (same rule as `CaseStudy.outcome`).
- New 3D scenes. Industry journeys reuse the existing scene keys in `src/lib/scenes.ts`.

## Routes

| Route | What it is |
|---|---|
| `/industries` | Hub: one card per industry with a one-line benefit and its solutions |
| `/industries/[slug]` | One industry: `manufacturing`, `logistics`, `education` |

Short URLs instead of UiPath's `/solutions/industry/…`. Phase 2 adds `/departments/[slug]`
beside it, so no route has to move.

## Content model

New type in `src/lib/content/types.ts`:

```ts
/** One way an industry uses our products: a group of modules from a single product. */
export type IndustrySolution = {
  /** Page anchor, e.g. /industries/education#schools. */
  id: string;
  name: string;
  summary: string;
  /** Four short results, plain words, no figures we can't back up. */
  points: string[];
  product: string;      // product slug
  modules: string[];    // module ids of that product, in the order shown
};

export type Industry = {
  slug: string;
  name: string;              // "Education"
  tile: TileKind;
  /** One line for the hub card and the nav panel. */
  summary: string;
  headline: string;          // page hero title
  intro: string;
  audience: string[];        // "Schools", "Colleges and universities", …
  /** What goes wrong today, in the buyer's words. Three items. */
  challenges: { title: string; body: string }[];
  /** The industry's own end-to-end story, across products; each step names an existing scene. */
  steps: ProductStep[];
  solutions: IndustrySolution[];
  /** Slugs of services offered when something isn't covered. */
  services: string[];
  faqs: { q: string; a: string }[];
};
```

Why a separate `steps` journey and not just the product's journey: Manufacturing crosses two
products (plan in MRP, buy in Source-to-Pay). Its story only reads right when it's told as one
journey, and every step can still use a scene that already exists.

Checked at build time, failing the build with a clear message instead of rendering a gap:
- every `solution.product` exists and every `solution.modules` id exists in that product;
- every `step.scene` exists in `scenes.ts`;
- every `services` slug exists.

## Page template (`/industries/[slug]`)

Same visual language as the product pages, in this order:

1. **Hero** (`PageHero`, dark): headline, intro, "Request a demo" and "See how it works".
2. **What gets in the way**: the three `challenges` as cards.
3. **How it works for you**: `StepScroller` with the industry's `steps` (2D first, live 3D when
   allowed, exactly as on product pages).
4. **Solutions**: one card per `IndustrySolution`, with name, summary, four points, the module
   names as small tags, and "See it in [product]", which links to
   `/products/<product>#<first module>`. This works because `ProductModules` already opens the
   module named in the address.
5. **Not on the list?**: a short band offering the listed `services` (custom builds, AI), which
   leads into Services. UiPath can't offer this; we can.
6. **Related work**: case studies whose `caseStudy.product` is one of the industry's products.
   The section is hidden when there are none.
7. **FAQ** (details/summary, keyboard-friendly, no JS needed).
8. **Demo form**: `DemoForm` for the industry's main product, then `CtaBand`.

Plus Organization/Service JSON-LD and an `opengraph-image.tsx` using `src/lib/og.tsx`.

## Files

New:
- `src/content/seed/industries.ts`: the three industries.
- `src/app/(site)/industries/page.tsx`: the hub.
- `src/app/(site)/industries/[slug]/page.tsx`: the industry page.
- `src/app/(site)/industries/[slug]/opengraph-image.tsx` and one for the hub.
- `src/components/sections/IndustrySolutions.tsx`: the solution cards.
- `src/components/sections/Faq.tsx`, if no shared FAQ block already exists (check the service pages first and reuse it if there is one).
- `src/sanity/schemaTypes/industry.ts`.

Changed:
- `src/lib/content/types.ts`: `Industry`, `IndustrySolution`.
- `src/lib/content/index.ts`: `getIndustries()`, `getIndustry(slug)`, plus the reference checks.
- `src/lib/cms/queries.ts`: `industriesQuery`, `industryQuery`, coalescing nulls to the type's shape.
- `src/sanity/schemaTypes/index.ts`: register `industry`. Use a product reference plus a module-id list, and services as references.
- `scripts/seed-sanity.ts`: `industry-<slug>` documents (dashed ids).
- `src/content/seed/site.ts`: nav gets `{ label: "Industries", href: "/industries", note: "Manufacturing, logistics and education" }`, between Services and Products.
- `src/components/nav/Nav.tsx`: the desktop panel. Its items come from `getIndustries()`, passed in by `(site)/layout.tsx`, so the menu and the hub page always come from the same data and can't disagree.
- `src/app/sitemap.ts`: `/industries` and each industry.

## Release

Same two steps as the earlier product releases, run close together:
1. Push to `main`.
2. `npm run cms:seed -- -- --only industry` (creates only the industry documents).

## Checks

- `npm run build` and `npm run lint` pass. The build fails on a bad module, scene or service reference.
- Each page at 390, 768, 1024, 1280 and 1440 px, with reduced motion on (2D scenes, content visible straight away).
- Every "See it in…" link opens the right module on the product page.
- The nav panel works with the keyboard (open, arrow or tab through, Escape closes) and a screen reader announces it as expanded or collapsed.
- Lighthouse on one industry page, about the same as the product pages.

## Questions for you

1. **Name in the nav:** "Industries" (plain) or "Solutions" (UiPath's word, and room for departments later)? The plan assumes **Industries**.
2. **Logistics title:** "Transport & logistics" or just "Logistics"?
3. **Manufacturing demo form:** should it offer MRP, Source-to-Pay, or let the visitor choose?
4. **Related work:** S2P and MRP have case studies; Logistics and Institute don't. Is it fine that those pages show no work section for now?

---

## Draft copy: Education

Written for school owners, principals, college administrators and coaching heads. Plain words,
no technology names, no figures.

**Hub card summary:** Admissions, fees, tests and results for schools, colleges and coaching institutes.

**Headline:** Run your school on one system, not ten registers.

**Intro:** Brightseid helps schools, colleges and coaching institutes handle the whole year in one
place: from the first enquiry, through daily attendance and fees, to exams and results parents can
see on their phone.

**Made for:** Schools · Colleges and universities · Coaching and training institutes

### What gets in the way

- **Enquiries go cold.** Walk-ins and calls are written in a notebook, and nobody knows who was
  called back.
- **Fees take the whole office.** Receipts by hand, reminders by phone, and a register that never
  quite matches the bank.
- **Results arrive too late to help.** Marks sit in spreadsheets, so weak subjects show up after
  the board exam instead of before it.

### How it works for you (journey, existing scenes)

1. **An enquiry, followed up.** Every walk-in, call and website enquiry goes into one list, with a reminder to call back. *(edu-lead-follow)*
2. **Admitted the same day.** One form sets up the student, their class and their fee plan. *(edu-erp-admit)*
3. **Fees paid from the phone.** Parents pay in the app and get the receipt straight away. *(edu-app-pay)*
4. **Tests that mark themselves.** Students test on screen from your own question bank, and scores are ready at once. *(edu-cbt-mark)*
5. **Weak spots seen early.** Results by subject and section show where to help before the board exams. *(edu-cbse-subjects)*

### Solutions

**For schools** (`schools` → Institute: school-erp, exams, cbse-results, mobile-app)
Admissions, attendance, fees, exams and board results for the whole school.
- Attendance in a tap, with parents told the same day
- Fees collected online, receipts sent automatically
- Report cards made from the marks, not retyped
- Board results broken down by subject and section

**For colleges and universities** (`colleges` → Institute: college, exams, online-assessment)
Courses, semesters, credits, hostels and placements in one place.
- Each student's credits always up to date
- Exams planned, marked and published from one place
- Online tests for large batches, marked automatically
- Hostel rooms and placement drives tracked

**For coaching and training institutes** (`coaching` → Institute: institute, online-assessment, mobile-app)
Batches, fee instalments, tests and progress you can show parents.
- Batches and timetables without clashes
- Instalments with reminders before they're due
- Regular tests from your own question bank
- Progress reports parents can see in the app

**For admissions and outreach** (`admissions` → Institute: enquiries, blogary, ai-assistant)
Turn more enquiries into admissions, and keep your websites up to date.
- Every enquiry logged, with follow-ups that don't slip
- See which sources bring real admissions
- Publish news and blog posts to all your websites at once
- Ask questions about your school and get answers from your own records

### Not on the list?

Every institute runs a little differently. If you need a report, a link to software you already
use, or something new, we build it. → AI systems · Product engineering

### FAQ (draft)

- **Can we start with just fees and attendance?** Yes. Start with the modules you need most and add the rest when you're ready.
- **Do parents need to install anything?** Only the school app, which works on any phone. Everything else runs in the browser.
- **Can we bring in our current student records?** Yes. We move your existing lists and fee details across as part of setting up.
- **Who can see a student's details?** Staff see what their role allows. Parents see only their own child.

---

## Outline: Manufacturing and Logistics (copy to be written the same way)

**Manufacturing.** Journey across MRP and Source-to-Pay: demand comes in (`demand-collect`) →
materials worked out (`mrp-explode`) → shortfall turned into a request (`request-create`) → best
quote chosen (`compare-decide`) → invoice matched to order and receipt (`invoice-match`).
Solutions: *Material planning* (MRP: demand-planning, bills-of-materials, material-planning,
inventory), *Production on the floor* (MRP: production-scheduling, work-orders, quality),
*Purchasing* (S2P: purchase-requests, quotes, quote-comparison, purchase-orders), *Paying
suppliers right* (S2P: invoice-matching, spend-analytics).

**Transport & logistics.** Journey from the Logistics Suite's own steps. Solutions: *Bookings
and trips* (bookings, trips, proof-of-delivery), *Hired trucks and brokers* (vehicles,
contracts), *Billing and payments* (billing, payments), *Fleet costs and safety* (fleet-costs,
alerts, profit-reports). Mention the Fleet and Enterprise editions and link to them on the
product page.
