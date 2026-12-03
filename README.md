# Context Network — website

The official public website of **Context Network**, an invite-only network being
built in Berlin around what people actually do. The site explains the product,
shows its interface, and invites visitors into the research survey that leads to
the closed pilot.

This is an independent, static project. It is not part of the Context Network
application monorepo, does not import it at build time, and deploys on its own.

> **Status: development preview.** The site is built and tested, but it is not
> ready for production publication. The operator’s legal identity, address,
> representative and contact mailbox are still unconfirmed. See
> [`docs/production-checklist.md`](docs/production-checklist.md).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Astro 6.4.8, static output |
| Language | TypeScript, strict |
| Styling | The product’s plain-CSS tokens, scoped Astro styles |
| Hosting | Vercel, with one serverless function for the contact form |
| Images | Astro's Sharp pipeline, WebP, responsive `srcset` |
| Fonts | Newsreader, Schibsted Grotesk, IBM Plex Mono, self-hosted Latin WOFF2 |
| JavaScript | One small progressive-enhancement script for the mobile menu |

Tailwind is intentionally not used. The product has a small, exact token
vocabulary (`--bg`, `--surface`, `--ink`, `--accent`, one 4px spacing ladder).
Plain CSS keeps those values literal and avoids a second styling vocabulary.
The reasoning is recorded in [`docs/design-system.md`](docs/design-system.md).

## Requirements

- Node.js **22.12 or newer** (tested on 22.21.1).
- npm 10 or newer.
- Google Chrome for the Playwright checks and screenshots.

Astro 6 is pinned deliberately: Astro 7.4 requires Node 22.23.4, which is newer
than the machine this project was verified on. The project builds and passes
its checks on Astro 6.4.8. `npm audit` reports one advisory in Astro itself, in
features this static build does not use. Overrides pin the image and dev
dependencies that had separate advisories. See
[`docs/production-checklist.md`](docs/production-checklist.md#dependency-notes).

## Local development

```bash
npm ci
npm run dev          # http://localhost:4321
```

## Build and verify

```bash
npm run check        # astro check (TypeScript + Astro diagnostics)
npm run build        # static build into dist/
npm test             # Playwright: links, routes, axe, responsive checks
npm run verify       # check + test (the test server builds first)
```

Other useful commands:

```bash
npm run preview      # serve dist/ at http://localhost:4321
npm run screenshots  # QA screenshots into screenshots/ (needs preview running)
npm run lighthouse   # Lighthouse mobile + desktop (needs preview running)
npm run images       # regenerate og.png and apple-touch-icon.png
```

## Project structure

```text
public/
  fonts/             self-hosted WOFF2 + OFL licences
  images/            og.png, apple-touch-icon.png
  scripts/nav.js     the only client-side script
  favicon.svg
  robots.txt
  site.webmanifest
src/
  assets/product/    screenshot sources for Astro's image pipeline
  components/
    layout/          Header, Footer
    legal/           LegalDraftNotice
    sections/        Hero, Problem, Idea, HowItWorks, Showcase, Scenarios,
                     Technology, About, Pilot, DiscoveryPreview
    ui/              BrandMark, Glyph, ProductShot, SectionIntro
  config/site.ts     identity, survey, contact, SEO, legal facts
  content/landing.ts navigation copy, problems, steps, scenarios, status
  layouts/           BaseLayout, LegalLayout
  pages/             index, privacy, imprint, contact, 404
  styles/            tokens.css, global.css
api/
  contact.js         serverless function: contact form → Zoho SMTP
docs/
  discovery.md       Phase A findings from the product repository
  design-system.md   extracted tokens and design decisions
  fonts.md           font provenance and licences
  product-content.md the evidence behind the product claims
  production-checklist.md  release blockers and exact actions
  verification.md    what was tested, and the measured results
```

## Configuration

All identity, contact, survey and legal values live in
[`src/config/site.ts`](src/config/site.ts). Components read from it; do not
duplicate an email, domain or survey URL in markup.

| What | Where |
| --- | --- |
| Domain, title, description, OG image | `src/config/site.ts` → `site` |
| Research survey URL and duration | `src/config/site.ts` → `site.survey` |
| Contact and privacy mailboxes | `src/config/site.ts` → `site.contact` |
| Legal identity and draft flag | `src/config/site.ts` → `site.legal` |
| Section copy and navigation data | `src/content/landing.ts`, `src/config/site.ts` |
| Colour, type, spacing, radii | `src/styles/tokens.css` |
| Shared primitives | `src/styles/global.css` |
| Security headers and CSP | `vercel.json` |

### Content updates

- Edit the home-page data in `src/content/landing.ts` or the relevant section
  component in `src/components/sections/`.
- Keep product vocabulary consistent with the application's `GLOSSARY.md`:
  **Context**, **Discovery**, **Introduction**, **Internal Network**, **External
  Discovery**. Do not substitute "profile", "match", "recommendation" or
  "suggestion" where the glossary forbids them.
- Any change to a product claim must be checked against
  `docs/product-content.md` and the application's `docs/capabilities.md`.
- Screenshots are crops from the frozen product mockup. If the product changes,
  replace them with new captures and keep the "Development preview" label
  honest.

### Legal updates

The privacy policy and imprint are drafts. They render a visible draft notice
and are `noindex` while `site.legal.draft` is `true`.

To publish them:

1. Complete every item in
   [`docs/production-checklist.md`](docs/production-checklist.md).
2. Fill the confirmed values in `site.legal` and `site.contact`.
3. Update the version and date in `site.legal`.
4. Have the final text reviewed by counsel.
5. Set `site.legal.draft` to `false`, rebuild, and verify that the notice and
   `noindex` are gone.

Do not put placeholder addresses, invented companies or inferred VAT numbers in
the site.

## Deployment

The site is a static Astro build served by **Vercel** at
`contextnetworklandingpage.vercel.app`. There is no database and no
authentication. The only server-side code is the `/api/contact` function.

Configuration lives in [`vercel.json`](vercel.json):

- `cleanUrls: true`, because `astro.config.mjs` builds with
  `build.format: "file"` and Vercel does not resolve `/privacy` to
  `privacy.html` on its own. Without it the footer links to `/privacy` and
  `/imprint` return 404;
- the security headers and the Content-Security-Policy, including the SHA-256
  hash of the inline JSON-LD script;
- long-lived immutable caching for `/_astro/*` and `/fonts/*`.

The CSP hash is tied to the JSON-LD in `src/layouts/BaseLayout.astro`. If that
string changes, `tests/routes.spec.ts` fails and the hash in `vercel.json` must
be updated. Header changes only take effect on the next deployment, not in
`astro dev` or `astro preview`.

Deployment is driven by Vercel from the GitHub repository: `main` deploys to
production, pull requests get preview URLs. Build command `npm run build`,
output directory `dist`. The `api/` directory is detected automatically as a
serverless function.

The contact form needs three environment variables in the Vercel project:
`ZOHO_SMTP_USER`, `ZOHO_SMTP_PASS` and optionally `CONTACT_TO`. They are listed
in `.env.example` and must never be committed. Without them the form answers
with a generic error and nothing is logged but the fact of the misconfiguration.

`.github/workflows/verify.yml` runs the checks on every pull request and on
`main`. Preview deployments are indexable unless `SITE_NOINDEX=true` is set in
the Vercel project's preview environment variables.

The domain is registered with Porkbun and email runs through Zoho Mail. At the
time of writing the zone uses Porkbun nameservers, with Zoho MX and SPF records;
DKIM and DMARC were not observed and must be confirmed with Zoho. Pointing
`contextnet.work` at Vercel means adding the domain in the Vercel project and
replacing only the web host records. Do not touch MX, SPF, DKIM or DMARC, and do
not change nameservers before the mail records are exported and checked. This
repository does not contain credentials and does not modify DNS.

## Verification

The last local run, on 3 December 2026:

| Check | Result |
| --- | --- |
| `astro check` | 0 errors, 0 warnings |
| `npm run build` | 5 pages, static, no errors |
| Playwright | 36/36 passed |
| axe (WCAG 2.2 AA tags) | 0 violations on `/`, `/privacy`, `/imprint`, `/contact`, `/404` |
| Lighthouse mobile | Performance 100, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse desktop | Performance 100, Accessibility 100, Best Practices 100, SEO 100 |
| LCP / CLS | 1.2 s / 0 mobile; 0.3 s / 0 desktop |

Measured with Chrome headless through Lighthouse 13.6, mobile emulation at
390×844 with 4× CPU throttling, and desktop at 1350×940 with no throttling.
The full method and raw reports are in [`docs/verification.md`](docs/verification.md).
Do not quote these numbers as production guarantees: they describe this build
on this machine.

## What is intentionally absent

No CMS, database, API server, authentication, waitlist database, cookie banner,
analytics, tracking scripts, embedded Google Form, stock photography, social
profile links, testimonials, customer logos, invented statistics or fabricated
company details.

## Source material

The product repository is the source of truth for vocabulary and capability
status. This website was built from it read-only:

- `README.md`, `AGENTS.md`, `GLOSSARY.md`
- `docs/BRIEF.md`, `docs/PROJECT_OVERVIEW.md`, `docs/ROADMAP.md`,
  `docs/capabilities.md`, `docs/privacy-policy-outline.md`
- `mockup/` (frozen design mockup) and `screenshots/`

The main repository was not modified.

## Licence and assets

The site code is part of the Context Network project. The product screenshots
show synthetic data from the frozen mockup. Fonts are under the SIL Open Font
License; their licence files are in `public/fonts/`. See
[`docs/fonts.md`](docs/fonts.md).
