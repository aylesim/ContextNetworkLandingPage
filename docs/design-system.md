# Design system

The website is a public surface of the existing Context Network product. It
uses the product’s approved tokens rather than a new marketing identity.

## Reference

- Current product token sheet: `ContextNetwork/src/app/globals.css`.
- Frozen design mockup: `ContextNetwork/mockup/src/app/globals.css`,
  `mockup/src/components/Art.tsx`, `mockup/src/components/ContextMap.tsx`.
- Mockup landing: `ContextNetwork/mockup/src/app/page.tsx`.
- Screenshots: `ContextNetwork/screenshots/`.

The mockup is history, but its visual language was approved and carried into the
product token sheet. The website extends that language to an editorial,
public-facing layout. It does not redesign it.

## Tokens

`src/styles/tokens.css` is the single source of truth.

### Colour

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#f3f1ec` | page background, warm paper |
| `--surface` | `#fbfaf7` | cards, panels, footer |
| `--surface-2` | `#ebe8e1` | quiet bands, preview chrome |
| `--ink` | `#141413` | primary text, dark buttons, filled dots |
| `--ink-2` | `#33312d` | body copy |
| `--muted` | `#5b5750` | metadata, captions, secondary labels |
| `--line` | `#d9d5cc` | hairlines, dividers |
| `--line-strong` | `#b6b0a4` | stronger dividers, ghost button borders |
| `--accent` | `#c43d16` | the moment a link forms; primary action |
| `--accent-hover` | `#a8320f` | accent hover |
| `--accent-soft` | `#f5e2d8` | selection, pilot band, soft emphasis |
| `--ok` | `#2f5d46` | available in the product, unused here |

The accent is not a decorative brand colour. It marks the connection: the
matched line in the mark, the matched step in a trail, the primary CTA, the
"Identified" dot. The pilot band uses `--accent-soft` once, for the main
conversion moment.

No purple gradients, glassmorphism, glowing elements, coloured shadows or
generic AI artwork.

### Type

| Role | Family | Size / line-height |
| --- | --- | --- |
| Display | Newsreader | `clamp(44px, 5vw + 18px, 92px)` / 0.98 |
| Section title | Newsreader | `clamp(34px, 2.6vw + 20px, 54px)` / 1.05 |
| H2 | Newsreader | `clamp(26px, 1.4vw + 18px, 34px)` / 1.15 |
| H3 | Schibsted Grotesk 600 | `clamp(21px, 0.8vw + 16px, 25px)` / 1.3 |
| Lead | Schibsted Grotesk | `clamp(19px, 1.1vw + 13px, 22px)` / 1.5 |
| Body | Schibsted Grotesk | 18px / 1.6 |
| Small | Schibsted Grotesk | 16px / 1.5 |
| Meta | IBM Plex Mono | 15px / 1.5 |

Headings are 400 weight. Serif headings are never bold. Mono labels are sentence
case, not uppercase. The smallest text is 12px in image chrome and 13px in
labels; body copy is 17–18px, with small print at 13–15px.

Fonts are self-hosted Latin subsets:

- Newsreader normal and italic, variable 200–800.
- Schibsted Grotesk normal, variable 400–900.
- IBM Plex Mono 400 and 500.

Licences are in `public/fonts/`; provenance is in `docs/fonts.md`.
There is no request to Google Fonts.

### Space and shape

- 4px ladder: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Section padding: `clamp(64px, 8vw, 112px)`.
- Container: 1240px, gutter `clamp(20px, 5vw, 72px)`.
- Radius: 4px cards and panels, 6px buttons, 3px chips and badges.
- No shadows. Depth comes from hairlines, surface changes and the paper tone.
- Measure: 68ch for prose; 44–58ch for leads.

## Layout principles

1. **One column of attention.** Sections use a clear left-to-right reading
   order, a single H1, and one H2 per section.
2. **Rules, not cards, for structure.** Full-width hairlines separate sections.
   Cards are reserved for UI previews and specific content units.
3. **Asymmetry with a purpose.** The problem section is 0.9/1.1; the idea is
   1.05/0.95; the showcase is image-led. The imbalance is editorial, not random.
4. **Product screens are the imagery.** The largest visual asset is the actual
   interface, not an illustration. The abstract grid in the hero preview is the
   mockup's own deterministic art motif.
5. **The accent is an event.** It appears on the primary CTA, the matched step
   in a trail, the last dot in the how-it-works flow, and the pilot band. It
   does not decorate every heading.
6. **Honest labels.** Every screenshot carries "Development preview" and a
   caption naming the synthetic data.

## Components and patterns

- **Buttons**: 46px minimum height, 6px radius, 1px border. Primary dark
  (`--ink`), accent for the main conversion, ghost for secondary. On the pilot
  band, the primary is dark so it holds against `--accent-soft`. Ghost borders
  use `--muted` rather than the product’s `--line-strong`: the lighter line does
  not meet the 3:1 non-text contrast required to identify a control.
- **Chips and badges**: 3px radius, mono labels. Internal = dark fill; external
  = outline. The same language appears in the product.
- **Provenance glyphs**: filled dot, ring, and ring–line–dot. Redrawn from the
  mockup (`Art.tsx`) as `src/components/ui/Glyph.astro`.
- **Brand mark**: the matched glyph, 26px in the header, 28px in the footer,
  52px in About. `src/components/ui/BrandMark.astro`.
- **Discovery preview**: a static HTML reconstruction of the mockup's Orbita
  card. It uses the real copy, trail and badges, is labelled "Interface
  preview", and its fake actions are inert and hidden from assistive tech.
- **Product shot**: a bordered figure with a mono label bar, a caption and a
  responsive `<picture>` that swaps to a dedicated mobile crop at 720px.
- **Section intro**: mono eyebrow, serif title, lead. Reused where the pattern
  repeats; not used for the problem section, which has its own asymmetry.
- **Legal prose**: 72ch measure, serif H2s, hairline-separated sections, a
  sticky contents list on desktop and a two-column list on mobile.

## Interaction states

- Focus: 2px `--accent` outline, 3px offset, 2px radius.
- Links: 1px underline, `--line-strong` by default, `--ink` on hover.
- Buttons: darken on hover, 1px translate on active.
- Mobile menu: native `<details>`, 44px summary, closes on link click and on
  Escape, returns focus to the summary.
- Transitions are short (0.15–0.2s) and disabled by
  `prefers-reduced-motion: reduce`.
- There are no scroll-triggered animations, parallax effects or animation
  libraries.

## Intentional differences from the application

| Application | Website | Why |
| --- | --- | --- |
| 268px sidebar and bottom mobile nav | Single-column marketing layout with a sticky top bar | A public page is read, not operated. |
| Dense dashboard typography | Same scale, more whitespace and larger section titles | Editorial hierarchy for long-form reading. |
| Cards everywhere | Hairline sections, cards only for UI and specific units | Avoids a generic SaaS card grid. |
| Product screens use live-ish demo state | Screenshots are static crops, labelled development previews | The product is invite-only and its agent is simulated. |
| Hero is a product landing inside the mockup | Hero is an HTML reconstruction of one real Discovery card plus a full product showcase | Keeps the unique UI readable on mobile and avoids a fake dashboard. |
| The mockup's fixed bottom nav | Removed from mobile captures | It is prototype chrome, not product content. |

## Responsive behaviour

Breakpoints: 520, 720, 760, 820, 860, 900, 960, 1080, 1240. They are tied to
content changes, not device names.

- Verified at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels.
- The hero stacks at 960; the navigation collapses to a native disclosure at
  900; the product gallery stacks at 1080; the scenario and principle grids
  stack at 760–900.
- Product imagery uses dedicated 390px mobile crops at 720px and below, so the
  interface text stays readable without zooming.
- No horizontal overflow at any verified width. Legal tables scroll inside their
  own block on small screens rather than widening the page.

## Accessibility

- WCAG 2.2 AA target. axe (WCAG 2.0/2.1/2.2 A and AA tags) reports 0 violations
  on `/`, `/privacy`, `/imprint` and the 404 page.
- One H1 per page, ordered H2/H3, semantic landmarks, one `<main>`.
- Skip link to `#main`, visible on focus.
- Native `<details>` for the mobile menu; no ARIA beyond labels where native
  HTML is enough.
- All product images have descriptive alt text; decorative glyphs and the hero
  art are `aria-hidden`.
- External links that open a new tab include a visually hidden note.
- All text meets contrast in the measured build; the accent is used on large
  buttons, not small body text.
- Reduced motion is respected.
