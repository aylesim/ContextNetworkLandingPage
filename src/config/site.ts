/**
 * The single place for identity, contact details, external links and legal
 * facts. Components read from here; none of these values is duplicated in
 * markup.
 *
 * Values set to `null` are deliberately unconfirmed. The legal pages render a
 * draft notice while `legal.draft` is true, and `docs/production-checklist.md`
 * records what must be closed before the site may be published.
 */
export const site = {
  name: "Context Network",
  url: "https://contextnet.work",
  locale: "en",
  language: "en",

  description:
    "Context Network is an invite-only network being built in Berlin. An AI agent reads what you do and surfaces people, projects and opportunities you would not have known to search for.",

  survey: {
    url: "https://docs.google.com/forms/d/19oqfAxRKvIXlvyrdglQwBGuW-ueOEX5YZVVdNqZEOA4/viewform",
    minutes: 9,
    provider: "Google Forms",
  },

  contact: {
    /** Confirmed on 3 December 2026. Delivery is not yet tested end to end. */
    email: "hi@contextnet.work" as string | null,
    privacyEmail: "hi@contextnet.work" as string | null,
    removalEmail: "hi@contextnet.work" as string | null,
  },


  /** Only profiles that actually exist may be listed. None are confirmed. */
  social: [] as Array<{ label: string; url: string }>,

  legal: {
    /**
     * `true` renders the draft notice on /privacy and /imprint. The operator is
     * confirmed as the two individuals below; no postal address is published
     * while the project is not a company. Keep this true until the pages have
     * had legal review. `docs/production-checklist.md` records the decision and
     * the residual risk.
     */
    draft: true,
    version: "0.3 (draft)",
    lastUpdated: "3 December 2026",

    operatorName: "Context Network",
    operatorDescription:
      "a private project operated by Alessandro Miracapillo and Eduardo Pesole",
    founders: ["Alessandro Miracapillo", "Eduardo Pesole"],
    city: "Berlin",
    country: "Germany",

    /** Postal address of the operators, confirmed on 3 December 2026. */
    address: {
      street: "Friedelstraße 49",
      postcode: "12047",
      city: "Berlin",
      country: "Germany",
    },
    representedBy: "Alessandro Miracapillo and Eduardo Pesole",
    registerCourt: null as string | null,
    registerNumber: null as string | null,
    vatId: null as string | null,

    supervisoryAuthority: {
      name: "Berliner Beauftragte für Datenschutz und Informationsfreiheit",
      address: "Alt-Moabit 59–61, 10555 Berlin",
      url: "https://www.datenschutz-berlin.de/",
    },
  },

  seo: {
    defaultTitle:
      "Context Network — The people you don’t know you need to know",
    titleTemplate: "%s — Context Network",
    ogImage: "/images/og.png",
    ogImageAlt:
      "Context Network. The people you don’t know you need to know. An invite-only network built around what you do.",
  },
} as const;

export const nav = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
] as const;

export const legalNav = [
  { label: "Privacy", href: "/privacy" },
  { label: "Imprint", href: "/imprint" },
] as const;

/** Static builds with `build.format: "file"` expose `/about.html` on disk. */
export function normalizePath(pathname: string): string {
  const path = pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  return path.startsWith("/") ? path || "/" : `/${path}`;
}
