# Production checklist

The site is **not production-ready**. The build, tests and deployment
configuration are complete, and the operator and contact mailbox are now
confirmed. What remains is legal review, a serviceable postal address for the
imprint, and the hosting and DNS decisions. This file is the release gate. Close
every **P0** item before publishing.

Last reviewed: 3 December 2026.

## P0 — must be closed before publication

### 1. Operator identity and legal details

**Updated on 3 December 2026.** The website is operated by the two individuals
Alessandro Miracapillo and Eduardo Pesole as a private project. There is no
company, no register entry and no VAT number, so none is published. The postal
address, Friedelstraße 49, 12047 Berlin, is now published in the imprint and the
privacy policy, which closes the § 5(1) No. 1 DDG gap. The operator, address and
contact mailbox are entered in `src/config/site.ts` → `site.legal` and
`site.contact`.

Open questions for counsel, marked with HTML comments in the pages:

- whether the two founders operate as a GbR, and whether it must be named;
- whether they are joint controllers under Art. 26 GDPR.

Still open:

- [ ] Confirm the legal form if an entity is created, and add its register court,
      register number and VAT number.
- [x] Publish a serviceable postal address: Friedelstraße 49, 12047 Berlin.
- [x] Operator: Alessandro Miracapillo and Eduardo Pesole, as private
      individuals.
- [x] Record the decision that no data protection officer is required (Art. 37
      GDPR threshold not met; revisit if processing changes).
- [x] Competent supervisory authority: Berliner Beauftragte für Datenschutz und
      Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin. Revisit if either
      operator resides outside Berlin.
- [ ] Decide whether a § 36 VSBG statement is required in the dispute-resolution
      section.

Do not publish a company, a register entry or a VAT number unless one exists. Do
not infer an entity from the project name or the brand.

### 2. Contact and privacy channels

- [x] Confirmed the professional mailbox: `hi@contextnet.work` (Zoho Mail on
      `contextnet.work`), on 3 December 2026.
- [x] Entered it in `site.contact.email`, `privacyEmail` and `removalEmail`. One
      mailbox serves all three; split it if the volume justifies it.
- [x] The footer, imprint and privacy policy show it, with the survey kept as an
      alternative route.
- [ ] Test that the mailbox receives and sends, including from an external
      provider.
- [ ] Confirm response handling for data-subject requests within one month.
- [ ] Consider a separate removal contact for people named in External
      Discoveries once that feature is live.

### 3. Legal review

**Published without counsel review on 5 December 2026, at the operator's
decision.** `site.legal.draft` is `false`, so `/privacy` and `/imprint` are
indexable and carry no draft notice. The wording has not been reviewed by a
lawyer. The risk is an Abmahnung from a competitor or a consumer association for
an incomplete or incorrect legal notice. It is accepted, not removed.

The questions that were open have been answered as follows, and the pages reflect
these answers:

- **GbR.** Two individuals running a project together can form a GbR by
  operation of law, without registering it. Whether that has happened is a legal
  question about intent and contribution, not something this repository can
  decide. The imprint therefore names the two individuals and the postal address
  and states that there is no registered company. That identification is
  sufficient for § 5 DDG either way. If a GbR is confirmed, add "GbR" to the
  provider block; nothing else changes.
- **Joint controllers (Art. 26 GDPR).** Where two people jointly decide on the
  purposes and means of the processing, they are joint controllers. They should
  have a short internal arrangement describing who answers data-subject requests
  and who maintains the record. No public text changes: the privacy policy
  already names both as controllers and gives one contact address. The public
  notice does not have to reproduce the arrangement under Art. 26(2) sentence 2,
  which only requires the essence to be made available.
- **§ 36 VSBG.** The obligation to state whether one is willing to take part in
  consumer arbitration applies to businesses that have consumers as customers.
  This site is a pre-launch marketing page for a B2B network with no consumer
  contract and no payment, so no statement is required. If consumer contracts
  are added, the statement becomes mandatory.
- **Vercel DPA.** Vercel's data processing addendum is offered to customers who
  accept it in the dashboard and is generally tied to paid plans. On a free
  plan, confirm in the dashboard whether the DPA is available; if not, either
  upgrade or record that the processing relies on Vercel's standard terms. This
  is an account fact, not a page change.

Remaining checks, for a lawyer if one is ever engaged:

- Every stated legal basis, retention period and transfer safeguard.
- The TDDDG § 25 conclusion: the site sets no cookies and uses no browser
  storage, so no consent banner is needed.
- The §18(2) MStV line and the absence of a DPO under Art. 37 GDPR and § 38
  BDSG.

- [x] Version and date updated in `site.legal` (1.0, 5 December 2026).
- [x] Draft notice and `noindex` removed.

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

The host is **Vercel**. Production is **https://www.contextnet.work**; the apex
`contextnet.work` redirects there with a 308. The legacy
`contextnetworklandingpage.vercel.app` still answers.

- [x] Chosen production host: Vercel. The Cloudflare Workers configuration was
      removed on 3 December 2026 (`wrangler.jsonc`, `public/_headers`, the
      `wrangler` dependency and the `deploy` scripts).
- [ ] Confirm the Vercel project owner, plan and team, and the custom domain.
- [ ] Confirm the Vercel entity, DPA, subprocessors, regions and log retention
      for the account actually used. The site is fully static; no functions are
      deployed.
- [ ] Confirm whether Vercel Web Analytics or Speed Insights is enabled. Neither
      is in this build. If one is added, update the privacy policy and the
      consent analysis before enabling it.
- [ ] Confirm that no other analytics, cookie, pixel or third-party script is
      added.
- [ ] Confirm Zoho Mail's DPA, its EU hosting region, its retention and the
      support-access route from India, now that all three are named in the
      privacy policy.
- [x] Contact form removed on 5 December 2026 in favour of a plain `mailto:`
      link. No server function, no SMTP credentials, no stored submissions.
- [ ] Confirm the Vercel plan's DPA covers the account (see item 3).
- [ ] Confirm that the security headers and CSP in `vercel.json` are actually
      served on the production domain, and that `cleanUrls` resolves `/privacy`
      and `/imprint`.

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
- Cloudflare custom domains are no longer relevant: the site is on Vercel, which
  can take the domain through a CNAME or an A record without moving the zone.
  Do not change nameservers.

- [ ] Export the current DNS zone before changing anything.
- [ ] Preserve MX and SPF; confirm and create DKIM and DMARC with Zoho if they
      are genuinely missing.
- [ ] Do not change nameservers without a written rollback plan.
- [ ] Point only the website host records at Vercel; leave mail records
      untouched.
- [ ] Verify `contextnet.work` and `www.contextnet.work` resolve and redirect
      consistently.
- [ ] Verify the TLS certificate and HSTS status.
- [ ] Test sending and receiving mail after the DNS change.
- [ ] Verify the survey link and the legal links on the live domain.

### 7. Deployment and indexability

- [x] Chosen host: Vercel.
- [ ] Run `npm run verify` on the commit to deploy.
- [ ] Confirm the Vercel project builds with `npm run build` and serves `dist/`.
- [ ] Deploy a preview first. Confirm:
      - `/`, `/privacy`, `/imprint` return 200;
      - an unknown route returns the custom 404 with a 404 status;
      - `/privacy/` and `/privacy.html` redirect to `/privacy`;
      - the security headers and CSP from `vercel.json` are present;
      - the survey link opens the real form;
      - no console errors.
- [ ] Confirm preview URLs are `noindex` through `SITE_NOINDEX=true` in the
      preview environment, if previews are shared.
- [ ] Deploy production.
- [ ] Confirm the production page is `index, follow` and the legal pages are
      indexable once the draft flag is false.
- [ ] Confirm `robots.txt` and `/sitemap-index.xml`.
- [ ] Submit the sitemap to Google Search Console and Bing Webmaster Tools.
- [ ] Verify Open Graph and Twitter cards with a real preview.
- [ ] Confirm the production site does not inherit a `noindex` header from the
      preview configuration.

### 8. Legal pages go live

- [x] Postal address published.
- [x] Contact and privacy mailbox entered (`hi@contextnet.work`).
- [x] Version and date updated (1.0, 5 December 2026).
- [x] Reviewed the rendered pages.
- [x] `site.legal.draft` set to `false`.
- [x] Rebuilt and confirmed the draft notice and `noindex` are gone.
- [x] Draft wording removed from the pages' copy.
- [x] The pages are reachable from every page footer.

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
8. **How to contact?** The footer, the pilot section and the Imprint give the
   confirmed mailbox (`hi@contextnet.work`) and the live survey.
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
