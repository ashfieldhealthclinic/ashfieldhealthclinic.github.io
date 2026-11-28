/* =========================================================
   SITE CONFIGURATION — edit this file to update the details
   used across every page (phone, address, hours, booking and
   shop links). No other file needs to change for these items.
   ========================================================= */
window.SITE_CONFIG = {
  clinicName: "Ashfield Medical Centre",
  pharmacyName: "Ashfield Community Chemist",

  // Contact details — REPLACE the placeholders below before going live
  phone: "(08) 9000 0000",
  phoneHref: "+61890000000",
  fax: "(08) 9000 0001",
  email: "reception@ashfieldmedical.com.au",

  address: {
    street: "[Street address]",
    suburb: "Ashfield",
    state: "WA",
    postcode: "6054",
    country: "AU"
  },
  // Text used for the embedded Google Map (no API key required)
  mapQuery: "Ashfield WA 6054",

  pharmacy: {
    phone: "(08) 9000 0002",
    phoneHref: "+61890000002",
    email: "pharmacy@ashfieldmedical.com.au",
    note: "Located next to the medical centre"
  },

  // HotDoc
  // clinicUrl: your public HotDoc clinic page (used by every "Book" button)
  // embedUrl:  optional booking-widget URL supplied by HotDoc. Leave "" to show buttons only.
  hotdoc: {
    clinicUrl: "https://www.hotdoc.com.au/",
    embedUrl: ""
  },

  // Online store (Shopify) — general health and wellness products only
  shopUrl: "https://your-store.myshopify.com",

  // Opening hours, 24h format, Perth time. Empty array = closed.
  hours: {
    mon: [["09:00", "18:00"]],
    tue: [["09:00", "18:00"]],
    wed: [["09:00", "18:00"]],
    thu: [["09:00", "18:00"]],
    fri: [["09:00", "18:00"]],
    sat: [["09:00", "12:00"]],
    sun: []
  },
  pharmacyHours: {
    mon: [["08:30", "19:00"]],
    tue: [["08:30", "19:00"]],
    wed: [["08:30", "19:00"]],
    thu: [["08:30", "19:00"]],
    fri: [["08:30", "19:00"]],
    sat: [["08:30", "18:00"]],
    sun: []
  },
  hoursNote: "Closed on public holidays.",
  timeZone: "Australia/Perth",

  // Public site URL — used for structured data
  siteUrl: "https://henrynguyen8.github.io/ashfield-medical-centre/",

  social: {
    facebook: "",
    instagram: ""
  }
};
