# Verification

Measured on 1 December 2026 on macOS, with a production build served locally.
These are results for this build and machine, not guarantees for the deployed
site.

## Environment

| Item | Value |
| --- | --- |
| Node.js | 22.21.1 |
| npm | 10.9.4 |
| Astro | 6.4.8 |
| Playwright | 1.65.2, Google Chrome |
| Lighthouse | 13.6.0, Chrome headless |
| Build | `astro build`, static, 4 pages |
| Preview | `astro preview` on `http://localhost:4321` |
| Host | Vercel, `contextnetworklandingpage.vercel.app` |

## Commands

```bash
npm ci
npm run check
npm run build
npm test
npm run screenshots
npm run lighthouse
```

## Results

### Astro and TypeScript

`npm run check`: **0 errors, 0 warnings**.

### Production build

`npm run build`: **4 static pages** (`/`, `/privacy`, `/imprint`, `/404`),
sitemap generated, no build errors. Images are emitted as responsive WebP;
fonts are copied from `public/fonts`.

### Playwright

**33 tests passed** across:

- one H1, correct section ids, `lang`, meta description and canonical;
- every in-page anchor resolves;
- the survey links point at the real Google Form, open in a new tab and carry
  `noopener noreferrer`;
- every product image has descriptive alt text;
- no console errors on the home page;
- legal pages render, the draft notice is present and their contents links
  resolve;
- the unknown route returns HTTP 404 with the custom page;
- robots, sitemap and the OG image are served;
- the home page is indexable and the draft legal pages are `noindex`;
- the CSP hash in `vercel.json` matches the inline JSON-LD script;
- axe (WCAG 2.0/2.1/2.2 A and AA tags): **0 violations** on `/`, `/privacy`,
  `/imprint` and `/404`;
- skip link focus and `#main` focus;
- mobile menu opens, closes on Escape and returns focus;
- no horizontal overflow at 320, 375, 390, 768, 1024, 1440 and 1920 px, on the
  home page and the legal pages;
- product images load at 390 and 1440 px;
- the primary CTA is at least 44px tall on a phone.

### Lighthouse

| Run | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile (390×844, 4× CPU) | **100** | **100** | **100** | **100** | 1.2 s | 1.2 s | 10 ms | 0 |
| Desktop (1350×940, no throttling) | **100** | **100** | **100** | **100** | 0.3 s | 0.3 s | 0 ms | 0 |

Repeated mobile runs scored 95–100; the table records the last run. The score varies with Lighthouse CPU scheduling on the ~11,000px page; the LCP, CLS and total-byte results are stable. Raw reports:
`lighthouse/mobile.json`, `lighthouse/mobile.html`, `lighthouse/desktop.json`,
`lighthouse/desktop.html` (not committed; regenerate with `npm run lighthouse`).

The largest performance lever was removing `text-wrap: balance` from large
headings, which cost main-thread time on the long page. The CSS is still static
and the build has no hydration.

### Host routing and headers

The Cloudflare check (`wrangler dev --local`, `wrangler deploy --dry-run`) is no
longer relevant: the Cloudflare configuration was removed on 3 December 2026
when Vercel became the host. The routing and header behaviour to verify on Vercel
is listed under “Vercel deployment” below.

### Visual inspection

Rendered and inspected at 320, 375, 390, 768, 1024, 1440 and 1920 px:

- `screenshots/home-1440.png` (full page)
- `screenshots/home-390.png` (full page)
- `screenshots/home-1440-fold.png`
- `screenshots/home-390-fold.png`
- `screenshots/home-320-fold.png`
- `screenshots/home-768-fold.png`
- `screenshots/privacy-1440.png`, `screenshots/imprint-390.png`
- `screenshots/404-1440.png`
- section captures under `screenshots/qa-*`

The visual check confirmed:

- the palette, serif display, mono metadata and hairlines match the product;
- the brand mark and the filled/ring/matched glyphs are the product’s;
- the hero reads as a product surface, not a generic SaaS hero;
- the product screenshots are readable, especially the dedicated mobile crops;
- no placeholder text, broken image, overflow or clipped control was found;
- the legal pages are readable, and the draft notice is obvious;
- the 404 page is on-brand and useful.

### Vercel deployment

Observed on 5 December 2026 against the production domain.

`https://contextnet.work/*` answers **308** and redirects to
`https://www.contextnet.work/*`. On the `www` host:

- `/` → 200, `index, follow`;
- `/privacy` → 200, `index, follow`, no draft notice;
- `/imprint` → 200, `index, follow`, no draft notice;
- `/privacy.html` and `/imprint.html` → 308 to the clean URLs;
- an unknown route → 404 with the custom page;
- `/sitemap-index.xml`, `/robots.txt` → 200;
- `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and
  `Strict-Transport-Security` are all present.

Two inconsistencies, both harmless for a static marketing page but worth a
decision:

- the canonical, `og:url` and the sitemap use the apex `https://contextnet.work`,
  while the site is served from `www`. Either make the apex the primary domain in
  Vercel, or change `site.url` to `https://www.contextnet.work`;
- DKIM and DMARC for `contextnet.work` do not resolve: `zoho._domainkey` and
  `_dmarc` fall through to Porkbun's wildcard CNAME (`pixie.porkbun.com`), as
  does any unlisted name. Mail from `hi@contextnet.work` therefore has no
  published key and no policy, which hurts deliverability.

### Earlier Vercel deployment

Observed on 3 December 2026 against `https://contextnetworklandingpage.vercel.app`,
before the headers moved into `vercel.json`:

- `/` → 200, `index, follow`, canonical `https://contextnet.work/`;
- `/privacy` → **404**, `/imprint` → **404**; the footer links to both;
- `/privacy.html` → 200, `/imprint.html` → 200;
- `/privacy/` → 404 (no redirect to `/privacy`);
- an unknown route → 404 with the custom page;
- `/sitemap-index.xml`, `/robots.txt`, `/site.webmanifest` → 200;
- no CSP or security headers, because `public/_headers` was Cloudflare syntax
  and Vercel ignores it;
- the legal pages are `noindex, nofollow` with the draft notice, as intended
  while `site.legal.draft` is true.

`vercel.json` now sets `cleanUrls: true` and carries the security headers and
the CSP, and `public/_headers` has been removed. These changes are **not
deployed yet**: the Vercel CLI is not authenticated in this environment. After
the next deployment, confirm that `/privacy` and `/imprint` return 200, that the
`.html` URLs redirect, and that the headers below are served.

Expected once deployed:

- `Content-Security-Policy` with the JSON-LD SHA-256 hash, no console errors;
- `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`, `Cross-Origin-Opener-Policy`;
- `Cache-Control: public, max-age=31536000, immutable` on `/_astro/*` and
  `/fonts/*`.

## Not verified

- Production deployment, custom domain, TLS and DNS.
- The live Google Form's owner account, DPA, storage location and retention.
  The form itself was checked on 1 December 2026: it returns 200, says "about 9
  minutes", has a closed-pilot question with Yes / Maybe / No, a pilot follow-up
  section and an optional email field.
- Legal review of the privacy policy and imprint.
- Confirmation that `hi@contextnet.work` receives and sends from an external
  provider. The address is entered in `site.contact`; delivery is untested.
- A real-device test (iOS Safari, Android Chrome) and a manual screen-reader
  pass. Automated axe and keyboard checks are not a substitute.
- Lighthouse against the deployed Vercel URL. Local results can differ.
- Cross-browser rendering in Firefox and Safari.

## Residual risk

`npm audit` reports one critical advisory in Astro 6.4.8 itself. Overrides pin
`esbuild` 0.28.2, `sharp` 0.35.6 and `ws` 8.23.1, which removed the other five
advisories (1 low, 4 high) from the tree. The remaining Astro advisory concerns
features this site does not use: SSR, dynamic spread attributes, hydrated
islands, view transitions, MDX and the AVIF image endpoint. The deployed output
is static HTML, CSS, WebP and two local scripts. Upgrading to Astro 7.4.14
requires Node 22.23.4 or newer; the upgrade is recorded in the production
checklist.
