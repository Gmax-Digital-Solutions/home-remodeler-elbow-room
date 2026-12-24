import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one builder to the next.
 * The wording of each page is in src/content, photos are in src/config/images.ts and colors in
 * src/config/palettes.ts.
 */
export const site = {
  /** The logo is the name in text. In the footer it stretches to fill the page, whatever it is. */
  name: "Elbow Room",
  description:
    "Kitchens, additions and missing walls in Miami, Florida. Everyone ends up in the kitchen, so we make room.",
  palette: "hialeah" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(305) 555-0177",
    street: "[Street address]",
    city: "Miami",
    state: "Florida",
    /** Florida asks contractors to show this in their advertising. */
    license: "[CGC number]",
    /** The builder's own clock, whatever the visitor's says. */
    timeZone: "America/New_York",
  },

  /** Where you work. The booking form checks ZIP codes against these first digits. */
  area: {
    words: "from Hialeah down to Cutler Bay",
    county: "Miami-Dade",
    zips: ["330", "331"],
  },

  /** First visits: the days (0 is Sunday), the start times, and how many days' notice you need. */
  visits: {
    days: [1, 2, 3, 4, 5],
    times: ["8:00", "12:00", "16:00"],
    notice: 2,
    /** Closed on these days, every year (month-day). */
    closed: ["1-1", "7-4", "12-24", "12-25"],
  },

  /** The "Have us over" button. */
  book: {
    label: "Have us over",
    /** Already use Houzz Pro, Jobber, Calendly or similar? Paste the link and every button goes there. */
    url: "",
  },

  /** Shown across the top of the page. */
  nav: [
    { label: "What we do", href: "/what-we-do" },
    { label: "The messy part", href: "/messy-part" },
    { label: "Who’s coming", href: "/whos-coming" },
  ],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX Digital Solutions", short: "GMAX", url: "https://gmaxdigitals.com" },
};

export const bookHref = site.book.url || "/visit";
export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
