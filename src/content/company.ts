/**
 * SINGLE SOURCE OF TRUTH FOR COMPANY FACTS.
 *
 * Every claim rendered anywhere on this website resolves from this file.
 * Nothing here is invented: each value below is either published on the
 * company's existing website or was confirmed directly by the owner.
 *
 * Anything the company has not yet confirmed lives in `PENDING` at the
 * bottom of this file. Fill a value in there and it appears on the site
 * automatically — no component edits required.
 */

export const company = {
  name: "JSS The Print Zone",
  legalName: "JSS The Print Zone",
  tagline: "Offset printing & packaging manufacturing",
  foundedYearsText: "20+ years",

  /**
   * The phone number is deliberately NEVER rendered as visible text anywhere on
   * the site — the owner asked that it not appear openly. It exists here only to
   * build `tel:` and WhatsApp links behind word-labelled controls ("Call us",
   * "WhatsApp"). Do not print `phone` into JSX, and do not reintroduce it into
   * structured data.
   */
  phone: "+91 98917 58552",
  phoneHref: "+919891758552",
  /** WhatsApp runs on the same line as `phone` (country code, no plus). */
  whatsapp: "919891758552",
  email: "info@jsstheprintzone.com",

  address: {
    street: "39, DSIDC Sheds, Scheme-1",
    locality: "Okhla Industrial Area, Phase-II",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110020",
    country: "IN",
    countryName: "India",
  },

  instagram: "https://www.instagram.com/jss_the_print_zone/",

  /**
   * The company's Google Business Profile, as it exists live.
   *
   * These identifiers are what tie this website to that listing. A buyer who
   * finds the listing in the map block and a buyer who finds the website are
   * the same buyer, and Google only treats them as one business if the two
   * agree on the facts below — which is why the coordinates and hours here were
   * read off the listing rather than guessed.
   *
   * `placeId` is the stable identifier; the CID is the older numeric form and
   * is kept because some Google surfaces still only accept it. Neither changes
   * if the listing is renamed, so both are safe to hard-code.
   *
   * If the hours or the pin move on the listing, change them here too. Two
   * sources disagreeing is worse than one being slightly stale.
   *
   * Audited 5 December 2026. Full optimisation plan: docs/google-business-profile.md
   */
  googleBusinessProfile: {
    placeId: "ChIJ1RtLlf3hDDkRQB2NpAxep1E",
    cid: "5883774846576172352",
  },

  /**
   * The plant's pin, taken from the Google Business Profile so the two match
   * exactly. Used for LocalBusiness `geo`, which is how a search engine places
   * the business for "near me" queries rather than inferring it from the
   * address string.
   */
  geo: { latitude: 28.5349806, longitude: 77.281214 },

  /**
   * Opening hours, as published on the Google Business Profile: Monday to
   * Saturday, 09:00–18:00, closed Sunday. Emitted as structured data so the
   * site and the listing cannot contradict each other — a buyer who sees
   * different hours in two places trusts neither.
   */
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },

  /**
   * Top management, as confirmed by the owner.
   *
   * The `responsibility` lines deliberately describe the business rather than
   * splitting duties between the two directors, because no one has confirmed
   * who owns which function. Keep it that way unless the owner says otherwise
   * — an invented job description is the easiest claim on this site for a
   * buyer to catch out. The About page renders the line only when it has
   * content, so a blank one costs nothing.
   */
  leadership: [
    {
      name: "Amit Kalra",
      role: "Director",
      responsibility:
        "Amit Kalra has led JSS The Print Zone through its growth from commercial offset printing into packaging manufacturing — monocartons, rigid boxes and corrugated packaging produced in-house at the Okhla Phase-II plant in New Delhi.",
    },
    {
      name: "Shikha Oberoi Kalra",
      role: "Director",
      responsibility:
        "Shikha Oberoi Kalra directs the company alongside Amit Kalra, across an operation that keeps structural design, printing, converting and premium finishing under one roof and holds an ISO 9001 certified quality system.",
    },
  ],

  /** Response commitment shown to buyers. Keep this promise operationally true. */
  responseSla: "within 24 hours",
  responseSlaShort: "24-hour response",

  /** Confirmed certification. */
  certifications: [
    {
      name: "ISO 9001",
      description:
        "Certified quality management system governing how jobs are planned, produced, inspected and released.",
    },
  ],
} as const;

/**
 * The canonical origin for this site.
 *
 * Canonical URLs, Open Graph URLs, the sitemap and the JSON-LD graph all derive
 * from this. If it does not match the domain the site is actually served from,
 * Google sees canonicals pointing at another host and the pages compete with
 * themselves.
 *
 * It reads from NEXT_PUBLIC_SITE_URL so a domain change is a Vercel environment
 * variable and a redeploy, not a code edit. Set it with the protocol and no
 * trailing slash, e.g. https://www.jsstheprintzone.com
 *
 * The fallback below is the WWW host on purpose. Production serves on
 * www.jsstheprintzone.com and 308-redirects the bare domain to it, so a
 * non-www fallback made every canonical, og:url and sitemap entry point at a
 * URL that immediately redirects — the exact duplicate-signal problem this
 * comment warns about. Keep the two in agreement.
 */
function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "https://www.jsstheprintzone.com";
  const withProtocol = /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();

/**
 * Google Search Console ownership token.
 *
 * Search Console offers an "HTML tag" verification method, which is a meta tag
 * carrying a random string. Only the string itself goes here — not the whole
 * `<meta>` tag — and Next renders the tag from it.
 *
 * It reads from the environment so the token can be pasted into Vercel without
 * a code change or a redeploy of this file. Until it is set, no verification
 * tag is emitted at all, which is the correct behaviour: an empty or wrong
 * token is worse than none, because Search Console reports it as a failed
 * verification rather than an absent one.
 */
export const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

/**
 * ── PENDING CONFIRMATION ────────────────────────────────────────────────
 * These are the highest-value trust signals a serious FMCG or D2C buyer
 * looks for, and they are currently absent from the site.
 *
 * Set `enabled: true` and supply real values once confirmed. Until then the
 * corresponding UI blocks do not render, so no unverified claim can ship.
 */
type Pending<T> = { enabled: boolean; value: T };

export const PENDING: {
  typicalMoq: Pending<string>;
  facilitySize: Pending<string>;
  namedClients: Pending<string[]>;
  testimonials: Pending<
    { quote: string; person: string; role: string; company: string }[]
  >;
  caseStudies: { enabled: boolean };
} = {
  /* MOVED: monthly capacity and standard lead time are confirmed and now live
     in src/content/positioning.ts, which feeds both the homepage band and the
     Manufacturing spec strip. Do not reintroduce them here — one figure, one
     home, or the two pages drift. */
  /** e.g. { enabled: true, value: "5,000 pcs" } */
  typicalMoq: { enabled: false, value: "" },
  /** e.g. { enabled: true, value: "18,000 sq ft" } */
  facilitySize: { enabled: false, value: "" },
  /** Named client references, with written permission to publish. */
  namedClients: { enabled: false, value: [] as string[] },
  /** Attributed testimonials only. Never publish an unattributed quote. */
  testimonials: {
    enabled: false,
    value: [],
  },
  /** Case studies. Add entries and flip to true when a customer approves one. */
  caseStudies: { enabled: false },
};
