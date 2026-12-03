# Product content — the evidence behind the copy

The website describes a real project. This file records where each important
claim comes from and which claims were deliberately left out. When the product
changes, change this file and the copy together.

Source of truth: the separate `ContextNetwork` repository, read-only, at the
state inspected on 1 December 2026.

## Claims on the site, and their basis

| Claim on the site | Basis | Status |
| --- | --- | --- |
| "Context Network is an invite-only network being built in Berlin." | `README.md`; `docs/adr/0013-access-and-invitation.md`; `docs/BRIEF.md` (Berlin); `docs/PROJECT_OVERVIEW.md` | True. The product is invite-only; registration is closed. |
| "Context Network is a working name." | `README.md`; `docs/PROJECT_OVERVIEW.md` | True. |
| "An AI agent is designed to read that context and surface people, projects and opportunities." | `GLOSSARY.md`; `docs/BRIEF.md`; `docs/PROJECT_OVERVIEW.md` | The design is established. The agent itself is `finto` in `docs/capabilities.md` (template output, not a model). The wording "is designed to" is deliberate. |
| Context is a readable, editable understanding, not a profile. | `GLOSSARY.md` (Context, My Context); `docs/BRIEF.md` §5 | Established product concept. The screen is shown as a development preview. |
| Internal Network and External Discovery are two linked environments. | `GLOSSARY.md`; `docs/BRIEF.md`; ADR-0014 | Established. External Discovery is `finto` today; the site says it is designed to read public pages. |
| Every Discovery is meant to carry a reason and a source. | `GLOSSARY.md` (Discovery); `docs/PROJECT_OVERVIEW.md`; ADR-0002; ADR-0004 | Internal Discoveries do, with evidence. External Discoveries do not yet fetch real sources. The site labels the preview. |
| A pending request is not a connection; the conversation opens only after both accept. | `GLOSSARY.md` (Connection, Introduction request, Introduction); ADR-0003; `docs/BRIEF.md` §7 | Implemented and proven (`request-send`, `request-accept`, `messaging` are `reale`). |
| Contact details are shared one field at a time after a connection, and can be withdrawn. | `GLOSSARY.md` (Contact details); `docs/privacy-matrix.md`; ADR-0009 | Established privacy rule. |
| Profiles, projects, posts, internal Discoveries, introduction requests, notifications and messaging are built. | `docs/capabilities.md` rows `profiles`, `persistence`, `internal-discovery`, `request-send`, `request-accept`, `messaging`, `feed-post`, `notifications` — all `reale` | True, with the proofs named in the manifest. |
| The AI agent, live Search and External Discovery are in development. | `docs/capabilities.md` rows `agent`, `search`, `external-discovery` — `finto` | True. The interface labels simulated output. |
| Public registration and the closed pilot are closed. | `README.md`; `docs/ROADMAP.md`; ADR-0013; `tests/access/registration-closed.test.ts` | True. Registration opens only at the invitation gate. |
| "Our research survey takes about nine minutes." | The live Google Form: "This survey takes about 9 minutes." Checked 1 December 2026. | Verified on the live form. Re-check before publication. |
| The survey includes an option to express interest in the closed pilot. | The live form has a "closed pilot?" question with Yes / Maybe / No, a pilot follow-up section and an optional email field. Checked 1 December 2026. | Verified on the live form. Re-check before publication. |
| "Taking the survey does not guarantee a place in the pilot." | The pilot is small and invite-only; the brief asks not to imply admission | True and required. |
| The site uses no cookies, analytics or tracking scripts. | Implementation: no analytics, no cookie code, no browser storage, no third-party embeds; fonts self-hosted | True for this build. |
| The contact form sends your name, email and message to our mailbox and is not stored in a database. | `api/contact.js`; no persistence in the function | True. Delivery depends on the Zoho SMTP credentials set in Vercel. |
| The survey is hosted by Google Forms and opens in a new tab. | `src/config/site.ts` survey URL; the links use `target="_blank"` | True. |
| The project is developed by Alessandro Miracapillo and Eduardo Pesole, presented on the site as co-founders. | `docs/PROJECT_OVERVIEW.md` §Team records the two founders; the site labels both "co-founder" at the operator’s request | True. The site no longer splits product and operations roles. |
| "The mark: a web result, a link, and a member." | `docs/PROJECT_OVERVIEW.md` visual direction; `mockup/src/components/Art.tsx` | True to the established brand motif. |
| The website is served by Vercel. | `vercel.json`; the Vercel project linked to the GitHub repository | The production host, chosen on 3 December 2026. `contextnet.work` is not attached yet. |

## Deliberately absent

The site does not claim, because the product repository does not support it:

- Live AI output, a live model, live web search or live External Discovery.
- Guaranteed relevance, accuracy or "matching".
- User numbers, growth, revenue, funding, investment or a business model.
- Customers, testimonials, case studies, partners, awards or press.
- A company, legal form, registered address, register number, VAT number or
  incorporation status.
- A launch date, public availability or a pilot date.
- Security certifications, "GDPR compliant", "anonymous", "zero retention",
  "end-to-end encrypted" or "enterprise-grade".
- AWS infrastructure, AWS Activate, cloud credits or a funding application.
- Social media profiles, because none are confirmed.
- A postal address, because the project is not a registered company.

It also avoids the generic AI-startup vocabulary the brief prohibits:
"revolutionising", "unlock", "seamless", "game-changing", "harness the power",
"the future is here", "all-in-one", "supercharge".

## Product terminology

Use the glossary, not marketing synonyms:

| Use | Do not use |
| --- | --- |
| Context | profile, bio, tags, interests |
| Discovery | suggestion, recommendation, match, lead |
| Introduction request | invite, DM, ping |
| Introduction | chat, thread |
| Connection | contact, friend, follow |
| Internal Network | platform community, database |
| External Discovery | web search, scraping, crawling |
| Member | user, account (except in legal text) |
| Organisation | company, studio, team (as a generic synonym) |

"Member" is capitalised in the product’s glossary. The public site uses
"people" and "you" for a general audience, and "Member" only where the product
model is being explained.

## Copy decisions

- **The hero headline** is the mockup's established headline: "The people you
  don’t know you need to know." It is specific, memorable and already part of
  the product’s voice. The brief's suggested "Discover what matters to your
  work" was not used because the existing line is stronger and belongs to the
  product.
- **The status is explicit.** The hero says "In development", the Technology
  section lists built, in-development and closed, and every screenshot says
  "Development preview". This is a credibility asset, not a disclaimer to hide.
- **No fake dashboard.** The hero preview is a static reconstruction of the
  actual Discovery card, not a new product screen.
- **The survey is an external link.** It is not embedded, so the site does not
  load Google resources or set third-party cookies before a visitor chooses to
  go there.
- **The legal pages are drafts.** They are visibly marked and `noindex`. They
  do not pretend to be reviewed or complete.

## When to update this file

Update it when:

- a capability moves between `finto`, `reale`, `parziale` or `rimosso`;
- the access gate opens or the pilot dates change;
- the operator, address, contact or legal form is confirmed;
- the survey URL, duration or pilot-interest question changes;
- the founders or their roles change;
- a social profile is created;
- the deployment or data-processing arrangements change.
