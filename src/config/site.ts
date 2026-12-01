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
    /** No mailbox has been confirmed. Do not invent one. */
    email: null as string | null,
    privacyEmail: null as string | null,
    removalEmail: null as string | null,
  },

  /** Only profiles that actually exist may be listed. None are confirmed. */
  social: [] as Array<{ label: string; url: string }>,

  legal: {
    /**
     * `true` renders the draft notice on /privacy and /imprint. It must stay
     * true until the operator, address, representative and contact mailbox are
     * confirmed. The production checklist is the authority for that decision.
     */
    draft: true,
    version: "0.1 (draft)",
    lastUpdated: "1 December 2026",

    operatorName: "Context Network",
    operatorDescription: "an independent software project in development",
    founders: ["Alessandro Miracapillo", "Eduardo Pesole"],
    city: "Berlin",
    country: "Germany",

    /** Unconfirmed legal facts. Never fill these with plausible values. */
    address: null as string | null,
    representedBy: null as string | null,
    registerCourt: null as string | null,
    registerNumber: null as string | null,
    vatId: null as string | null,

    supervisoryAuthority: {
      name: "Berliner Beauftragte für Datenschutz und Informationsfreiheit",
      url: "https://www.datenschutz-berlin.de/",
    },
  },

  seo: {
    defaultTitle:
      "Context Network — The people you don't know you need to know",
    titleTemplate: "%s — Context Network",
    ogImage: "/images/og.png",
    ogImageAlt:
      "Context Network. The people you don't know you need to know. An invite-only network built around what you do.",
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
