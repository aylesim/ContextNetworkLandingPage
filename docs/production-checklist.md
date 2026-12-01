# Production checklist

The site is **not production-ready**. The build, tests and deployment
configuration are complete, but essential legal and contact facts are missing.
This file is the release gate. Close every **P0** item before publishing.

Last reviewed: 1 December 2026.

## P0 — must be closed before publication

### 1. Operator identity and legal details

The operator is currently described only as "Context Network, an independent
software project in development, Berlin, Germany". That is not a legal identity.

Confirm and enter in `src/config/site.ts` → `site.legal`:

- [ ] The legal entity or natural person operating the website (exact name).
- [ ] Legal form, if a company.
- [ ] Registered address, including street, postcode and city.
- [ ] The person authorised to represent the operator.
- [ ] Commercial register court and number, if registered.
- [ ] VAT identification number, if one exists.
- [ ] Whether the company has been incorporated, and its current status.
- [ ] The competent supervisory authority for the confirmed establishment
      (Berliner Beauftragte für Datenschutz und Informationsfreiheit if Berlin).
- [ ] Whether a data protection officer is required; record the decision.

Do not infer any of these from the project name, the founders' names or the
brand. Do not publish "Context Network GmbH" or any other entity unless it is
confirmed.

### 2. Contact and privacy channels

- [ ] Confirm the professional mailbox on `contextnet.work` (Zoho Mail) and its
      exact address.
- [ ] Add it to `site.contact.email`.
- [ ] Add a privacy contact and a removal contact for people named in External
      Discoveries, if different.
- [ ] Test that the mailbox receives and sends.
- [ ] Add the address to the footer, imprint and privacy policy.
- [ ] Confirm response handling for data-subject requests within one month.

No email is invented in this repository. Until this is closed, the footer and
legal pages use the research survey as the only public route.

### 3. Legal review

- [ ] Have the privacy policy and imprint reviewed by counsel qualified in
      German and EU law. The intended framework is § 5 DDG (provider
      identification), § 18(2) MStV (responsible content), Art. 13 GDPR
      (privacy notice) and the German cookie/terminal-equipment rules
      (TDDDG § 25). The site sets no non-essential cookies, so no consent
      banner is implemented; confirm that conclusion for the final build.
- [ ] Confirm the legal bases in the privacy table.
- [ ] Confirm the hosting, survey and email processing descriptions.
- [ ] Confirm the retention periods (currently "to be confirmed").
- [ ] Confirm the transfer position for Cloudflare and Google, and the
      safeguards actually in place.
- [ ] Confirm the dispute-resolution statement and the §18(2) MStV line.
- [ ] Confirm the supervisory authority and the absence of a DPO.
- [ ] Update the version and date in `site.legal`.

The pages are drafts and say so. Do not remove the draft notice before review.

### 4. Survey verification

- [x] Open the live form:
      <https://docs.google.com/forms/d/19oqfAxRKvIXlvyrdglQwBGuW-ueOEX5YZVVdNqZEOA4/viewform>
      (checked 1 December 2026: HTTP 200).
- [x] Confirm it still takes about nine minutes (the form says "about 9
      minutes").
- [x] Confirm it includes the option to express interest in the closed pilot
      (Yes / Maybe / No, a pilot follow-up section and an optional email field).
- [ ] Confirm the owner account and who can read responses.
- [ ] Confirm the Google Workspace / Google account terms and any DPA.
- [ ] Confirm where responses are stored and for how long.
- [ ] Confirm that the form does not ask for unnecessary sensitive data.
- [ ] Confirm the wording "taking the survey does not guarantee a place".
- [ ] Confirm the URL in `src/config/site.ts` matches the live form.

If the survey changes, update the copy, the privacy policy and
`docs/product-content.md`.

### 5. Hosting and data processing

The intended host is Cloudflare Workers Static Assets. The site is not deployed.

- [ ] Confirm the Cloudflare account, the Worker name and the custom domain.
- [ ] Confirm the Cloudflare entity, DPA, subprocessors, regions and log
      retention for the account actually used.
- [ ] Confirm whether Cloudflare Web Analytics is enabled. It is **not** in this
      build. If it is added, update the privacy policy and the consent analysis
      before enabling it.
- [ ] Confirm that no other analytics, cookie, pixel or third-party script is
      added.
- [ ] If an email provider is added, name it and its retention in the privacy
      policy.

### 6. Domain, DNS and email

The domain is registered with Porkbun; email is configured through Zoho Mail.
Observed on 1 December 2026:

- nameservers: Porkbun (`fortaleza`, `curitiba`, `maceio`, `salvador`);
- MX: Zoho (`mx`, `mx2`, `mx3.zoho.eu`);
- SPF: `v=spf1 include:zohomail.eu ~all`;
- root and `www` resolve to Porkbun parking addresses;
- the `_dmarc` and `zoho._domainkey` names resolve through a wildcard CNAME to
  `pixie.porkbun.com`, so DKIM and DMARC were **not observed** and must be
  confirmed with Zoho;
- Cloudflare custom domains require the zone to be on Cloudflare. Moving the
  nameservers would require recreating MX, SPF, DKIM and DMARC in Cloudflare
  first. This repository does not change nameservers.

- [ ] Export the current DNS zone before changing anything.
- [ ] Preserve MX and SPF; confirm and create DKIM and DMARC with Zoho if they
      are genuinely missing.
- [ ] Do not change nameservers without a written rollback plan, and do not move
      the zone to Cloudflare until every mail record exists in the new zone.
- [ ] Point only the website host records at Cloudflare; leave mail records
      untouched.
- [ ] Verify `contextnet.work` and `www.contextnet.work` resolve and redirect
      consistently.
- [ ] Verify the TLS certificate and HSTS status.
- [ ] Test sending and receiving mail after the DNS change.
- [ ] Verify the survey link and the legal links on the live domain.

### 7. Deployment and indexability

- [ ] Authenticate Wrangler (`wrangler login`) or configure a CI token.
- [ ] Run `npm run verify` on the commit to deploy.
- [ ] Run `npx wrangler deploy --dry-run`.
- [ ] Deploy a preview first. Confirm:
      - `/`, `/privacy`, `/imprint` return 200;
      - an unknown route returns the custom 404 with a 404 status;
      - `/privacy/` and `/privacy.html` redirect to `/privacy`;
      - the security headers and CSP are present;
      - the survey link opens the real form;
      - no console errors.
- [ ] Confirm preview URLs are `noindex` (meta tag and `X-Robots-Tag`).
- [ ] Deploy production.
- [ ] Confirm the production page is `index, follow` and the legal pages are
      indexable once the draft flag is false.
- [ ] Confirm `robots.txt` and `/sitemap-index.xml`.
- [ ] Submit the sitemap to Google Search Console and Bing Webmaster Tools.
- [ ] Verify Open Graph and Twitter cards with a real preview.
- [ ] Confirm the production site does not inherit a `noindex` header from the
      preview configuration.

### 8. Legal pages go live

- [ ] Fill every `null` in `site.legal`.
- [ ] Add the contact and privacy mailboxes.
- [ ] Update the version and date.
- [ ] Review the rendered pages.
- [ ] Set `site.legal.draft` to `false`.
- [ ] Rebuild and confirm the draft notice and `noindex` are gone.
- [ ] Remove the "draft" wording from the pages' copy if it is no longer true
      (the notice is conditional; the body should still be final).
- [ ] Keep the pages reachable from every page footer.

### 9. Content accuracy

- [ ] Re-read `docs/product-content.md` against the current
      `docs/capabilities.md`.
- [ ] If the agent, External Discovery or Search becomes `reale`, update the
      status panel and the "designed to" language.
- [ ] If the pilot opens, update the hero, the pilot section and the privacy
      policy.
- [ ] If the founders' roles change, update About.
- [ ] If a social profile is created, add it to `site.social` and the footer
      only after confirming it is active.
- [ ] Replace screenshots if the product UI changes; keep the "Development
      preview" labels and synthetic-data captions.

## P1 — recommended before or immediately after launch

- [ ] Set up an uptime check for `/` and `/privacy`.
- [ ] Add a lightweight error/alert channel for the Worker.
- [ ] Decide whether to keep the local QA screenshots in `screenshots/` out of
      the repository (they are currently ignored).
- [x] Add a small CI workflow that runs `npm ci`, `npm run check`, `npm run
      build` and `npx playwright test` on pull requests
      (`.github/workflows/verify.yml`). It installs Chromium for Playwright.
- [ ] Run `npm audit` and plan the Astro/Node upgrade (see below).
- [ ] Re-run Lighthouse on the deployed domain, not only locally.
- [ ] Test with a screen reader (VoiceOver on macOS) end to end.
- [ ] Test keyboard-only navigation and 200% text zoom in Chrome and Safari.
- [ ] Confirm the mobile menu with a keyboard on iOS Safari.

## Dependency notes

`npm audit` currently reports one critical advisory in Astro 6.4.8 itself.
Overrides pin `esbuild` 0.28.2, `sharp` 0.35.6 and `ws` 8.23.1, which removed the
other five advisories from the tree. Astro 7.4.7+ fixes the remaining one but
requires Node 22.23.4; the verification machine runs Node 22.21.1. The project is a purely static build:

- no SSR or Worker script;
- no user input, forms, auth, API routes or server endpoints;
- no MDX/JSX rendering of untrusted content;
- no AVIF output (WebP only);
- no `@astrojs/node` adapter;
- no `base` path configuration.

The vulnerable paths are therefore not reachable in the deployed artifact.
This is a documented residual risk, not a claim that the advisory is irrelevant
forever. The action is:

- [ ] Upgrade Node to 22.23.4 or newer.
- [ ] Upgrade Astro to 7.4.7 or newer (current 7.4.14).
- [ ] Re-run `npm audit`, `npm run verify`, Lighthouse and the visual checks.
- [ ] Update this note and the README.

## AWS Activate readiness

The site is designed to let a reviewer answer the ten questions quickly:

1. **What is the startup building?** The hero and the Product section.
2. **Which problem?** The Problem section, without invented statistics.
3. **Who are the users?** The Scenarios section, explicitly illustrative.
4. **How does the software work conceptually?** Context, Discovery, Internal
   Network, External Discovery, Introduction; the How it works flow.
5. **Why is AI relevant?** The Context and Discovery explanation; the agent is
   designed to relate projects, interests and evidence.
6. **Is development underway?** The Technology status panel names what is built
   and what is in development, and the product screens are labelled previews.
7. **Who is responsible?** The About section names the two founders and their
   roles; the Imprint will name the legal operator once confirmed.
8. **How to contact?** The footer and pilot section link the live survey; the
   Imprint will add the mailbox.
9. **Professional domain?** `https://contextnet.work`, with a canonical,
   sitemap, robots file and legal pages.
10. **Genuine technical direction?** The product vocabulary, the evidence trail
    on every Discovery, the consent model and the explicit built/in-development
    status.

This supports an honest application. It does **not** guarantee acceptance, and
the site must not claim AWS usage, credits or a relationship with AWS. Delete any
suggestion of AWS or funding from public copy; the current build has none.

## Sign-off

- [ ] P0 items closed.
- [ ] `npm run verify` green on the commit to deploy.
- [ ] Legal review recorded privately.
- [ ] Production deploy performed by an operator, not by a merge.
- [ ] Post-deploy checks recorded in `docs/verification.md`.
