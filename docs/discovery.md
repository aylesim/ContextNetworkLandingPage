# Phase A — discovery findings

Read-only audit of the Context Network product repository, performed on
1 December 2026. The product repository was not modified.

Sources inspected:

- `README.md`, `AGENTS.md`, `GLOSSARY.md`
- `docs/BRIEF.md`, `docs/PROJECT_OVERVIEW.md`, `docs/ROADMAP.md`,
  `docs/capabilities.md`, `docs/privacy-policy-outline.md`,
  `docs/legal/STATUS.md`, `docs/legal/privacy-policy.draft.md`
- `docs/adr/` (access, discoveries, introductions, privacy, external persons,
  payment/consent, inference boundary)
- `mockup/` (frozen Next.js static mockup; `mockup/README.md`)
- `screenshots/` (landing, onboarding, discover, detail, profile, organisation,
  context, assistant, network, feed, settings, notifications, request flow,
  introduction flow)
- `src/app/globals.css` (current product token sheet)
- `mockup/src/app/globals.css`, `mockup/src/components/Art.tsx`,
  `mockup/src/components/ContextMap.tsx`, `mockup/src/app/page.tsx`

## Product positioning

Context Network is an invitation-only network where a Member builds a **Context**
from what they do. An agent reads the Context and surfaces **Discoveries**:
people, organisations, projects and opportunities, each with its reason and its
source. A Member may send an **Introduction request**; another Member accepts or
declines; the conversation opens only when both agree.

It is explicitly not a recruiting tool, a job board, a general social feed or a
chatbot bolted onto a network. Success is the quality of the connections, not
followers, likes or time spent. The central principle is:

> You shouldn’t need to know who or what to look for to discover something that
> could matter to you.

The intended audience is broad: artists, musicians, designers, developers,
researchers, interdisciplinary professionals, founders, independent builders,
studios, labs, collectives, cultural organisations and the audiences around
them. It is designed for hybrid identities that a job title cannot capture.

## Verified functionality

From `docs/capabilities.md` (rows marked `reale`, with running proofs):

- Member and Organisation profiles, editing, public fields, signed media,
  domain verification.
- Saving across sessions and devices (Postgres).
- Internal Discoveries, with evidence on both sides.
- Sending an Introduction request, with a frozen text and send receipt.
- Accepting a request, with exactly one Introduction and a seed, plus emails.
- The Introduction conversation between participants, with closed-state rules.
- The Feed and posts.
- Notifications.

The invitation gate is still closed. Registration, the public access form and
the pilot itself are not open.

## Development-stage functionality

From `docs/capabilities.md` (rows marked `finto`):

- The AI agent: Context summary, Discovery reasons, request drafts and the
  Introduction seed are currently written from templates, not by a model.
- External Discovery: an external subject is not a real fetched source yet.
- Live Search in the Assistant: answers are prepared in advance.

The interface labels simulated content. The public website must not present
these as live. The site says the agent is "designed to" read the Context, and
the Technology section states exactly what is built and what is not.

`docs/capabilities.md` also records `moderation` as absent: a post has no report
action until the mechanism exists.

## Design system

Extracted from `src/app/globals.css` and the mockup:

| Token | Value |
| --- | --- |
| Background | `#f3f1ec` warm paper |
| Surface | `#fbfaf7` |
| Surface 2 | `#ebe8e1` |
| Ink | `#141413` |
| Ink 2 | `#33312d` |
| Muted | `#5b5750` |
| Hairline | `#d9d5cc` |
| Strong hairline | `#b6b0a4` |
| Accent (vermilion) | `#c43d16` |
| Accent hover | `#a8320f` |
| Accent soft | `#f5e2d8` |
| Display | Newsreader, 200–800, editorial serif |
| Body | Schibsted Grotesk, 18px / 1.6 |
| Mono | IBM Plex Mono, 15px meta |
| Radius | 4px cards, 6px buttons, 3px chips/badges |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96 |
| Type scale | 15, 16, 18, clamp 19–22, 21–25, 26–34, 34–54, 44–92 |

Recurring motif: a **filled dot** means "on this network"; a **ring** means
"found on the web"; a **ring, vermilion line and filled dot** means a web result
was matched to a verified member by official domain. The brand mark is the
matched glyph. The accent is reserved for the moment a link forms: the matched
line, Request introduction, Accept, the primary action.

The product has no shadows, no glassmorphism, no gradient branding and no
illustrative imagery outside deterministic abstract SVG artworks. Icons are
thin-stroke. Motion is CSS only.

## Mockup and assets

The mockup is **frozen history**, not the product. Its own README says it has no
backend, no live AI, canned replies and synthetic data. Its decisions are
recorded as history and superseded by the ADRs. It must not be imported by the
product, and it is not imported by this website.

Reusable assets:

- The brand mark and provenance glyphs (`mockup/src/components/Art.tsx`).
- The abstract context map (`mockup/src/components/ContextMap.tsx`), not used as
  a main visual.
- The design tokens and component patterns (buttons, chips, badges, cards,
  trail, section rules).
- The screenshot set in `screenshots/`, with the fictional Sofia Moretti /
  Orbita Studio story.

The website uses:

- `03-discover-desktop.png` and `03-discover-mobile.png` as the basis for the
  Discover product preview (the mobile image was re-captured from the running
  mockup as a clean element, without the mockup's fixed bottom navigation).
- `07-my-context-desktop.png` and `07-my-context-mobile.png` for My Context.
- `flow-C-request-modal-desktop.png` and `-mobile.png` for the introduction
  request.
- The brand mark and the three provenance glyphs, redrawn as Astro components.

The hero card is a static HTML reconstruction of the actual Discovery card,
using the mockup's own copy, tokens and trail. It is labelled as a development
preview and is not interactive. It is not a new dashboard.

## Missing information

- The operator is the two individuals Alessandro Miracapillo and Eduardo
  Pesole, privately; there is no legal entity, legal form, register entry or
  VAT number, and no postal address is published (decided 3 December 2026, see
  `docs/production-checklist.md`).
- The contact mailbox is confirmed: `hi@contextnet.work`.
- No confirmed professional contact mailbox, privacy mailbox or removal channel.
- No confirmed social profiles.
- No confirmed register court, register number or VAT identification.
- No confirmed DPA/transfer/retention positions for the marketing site's hosting
  and survey providers.
- No current-product screenshots: the available UI images are from the frozen
  mockup. The website labels them as development previews.
- No confirmed date for the closed pilot or public registration.

These are recorded as release blockers in
[`production-checklist.md`](production-checklist.md). The website does not
invent any of them.

## Discrepancies between the brief and the repository

The repository and its glossary are the source of truth. Where the website
brief differs, the site follows the repository:

| Brief | Repository | Website decision |
| --- | --- | --- |
| "ContextNetwork" | "Context Network" (working name) | Use "Context Network" with a space. |
| "AI-powered discovery and professional connection platform" | An invitation-only network built around Context; the AI agent is currently simulated | Describe the agent as designed to read Context; state the development status explicitly. |
| "creatives and professionals" | Broader: artists, researchers, developers, organisations, hybrid practices | Address hybrid professional and creative practice, not only creatives. |
| "Context Engine" | Glossary uses **Context**, **My Context** and the agent; "Context Engine" is older brief language | Use **Context** and **agent**; avoid "Context Engine" as a product term. |
| Suggested four-step journey | The product’s six phases: Discovery, Interest, Drafting, Request, Mutual consent, Introduction | Compress to four honest steps: build Context, agent looks, read the reason, decide what happens next. |
| "Product screenshots" | Only the frozen mockup and its screenshots exist; the product is invite-only and not publicly accessible | Use the mockup as a clearly labelled **development preview**, with synthetic data. |
| "AI-powered" present tense | `docs/capabilities.md` marks `agent`, `external-discovery` and `search` as `finto` | Never claim live AI, live external discovery or live search. |
| "ContextNetwork" is an early-stage startup | Legal entity not confirmed; a company is being incorporated according to the legal draft | Say "independent software project in development"; do not claim incorporation. |
