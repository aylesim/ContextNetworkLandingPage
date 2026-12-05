# AGENTS.md

The short entry point for anyone working on the Context Network website. The
site is a static, independently deployed marketing presence. It is not the
product, and it must not imply that it is.

## The product in one paragraph

Context Network is an invite-only network. A Member builds a **Context** from
what they do; an agent reads it and surfaces **Discoveries** — people,
organisations, projects and opportunities — each with its reason and its
source. A Member can send an **Introduction request**; another Member accepts
or declines; the conversation opens only when both sides agree. Registration is
closed. The AI agent, live Search and External Discovery are still in
development; profiles, projects, posts, internal Discoveries, introduction
requests, notifications and messaging are built.

## Stack and commands

| Layer | Choice |
| --- | --- |
| Framework | Astro, static output |
| Language | TypeScript, strict |
| Styling | The product’s plain-CSS tokens and scoped Astro styles |
| Hosting | Vercel |

```bash
npm run dev          # local development
npm run check        # Astro + TypeScript diagnostics
npm run build        # static build into dist/
npm test             # Playwright, axe, responsive checks
npm run verify       # check + test
npm run lighthouse   # needs a running preview
```

## Invariants

1. **Facts come from the product repository.** Product claims follow
   `GLOSSARY.md`, `docs/capabilities.md` and the ADRs in the main repository.
   The website must not say the AI agent or External Discovery is live while the
   manifest says `finto`. The current status is stated plainly in the
   Technology section.
2. **No invented identity.** Do not add a legal entity, address, register
   number, VAT number, company form, founder biography, customer, testimonial,
   user count, revenue, funding, award, partnership, security certification,
   social profile or email address. If a value is unknown, leave it `null` and
   record it in `docs/production-checklist.md`.
3. **The visual language is the product’s.** Use `src/styles/tokens.css`. The
   accent is vermilion `#c43d16` and is reserved for the moment a link forms;
   do not introduce purple gradients, glassmorphism, glows, drop shadows,
   oversized pills, stock photos or decorative AI artwork.
4. **Screenshots are labelled.** Every product image is a **Development
   preview** with synthetic data. Do not remove that label or present the
   fictional people as customers.
5. **The legal pages are published.** `site.legal.draft` is `false`, so the
   draft notice is gone and the pages are indexable. The wording has not been
   reviewed by counsel; that risk is recorded in `docs/production-checklist.md`.
   Do not set the flag back to `true` as a way to hide a content question.
6. **Static only.** No database, authentication, CMS, API server, waitlist,
   analytics, cookies, tracking pixels, embedded third-party form or server
   runtime. Contact happens by email and the survey by an external link to
   Google Forms.
7. **No dependency on the product repository at build time.** The site imports
   nothing from it. Assets are copied deliberately and documented.
8. **Performance is part of the design.** Keep the page static, self-host
   fonts, use responsive WebP, avoid client-side JavaScript unless a native
   element cannot do the job, and check Lighthouse after layout changes.

## Verification contract

A change is not finished because the build succeeds. Run:

```bash
npm run check
npm test
npm run build
npm run lighthouse   # with a preview server running
```

Then inspect the rendered pages at 320, 390, 768, 1024 and 1440 CSS pixels.
The last measured results and known limitations are in
[`docs/verification.md`](docs/verification.md).

## Where answers live

| Question | Source |
| --- | --- |
| Identity, survey, contact, legal facts | `src/config/site.ts` |
| Landing-page copy data | `src/content/landing.ts` |
| Design tokens and patterns | `docs/design-system.md` |
| Evidence for product claims | `docs/product-content.md` |
| Release blockers | `docs/production-checklist.md` |
| Product source of truth | the separate `ContextNetwork` repository, read-only |
