/* =========================================================
   SITE CONFIGURATION — edit this file to update the details
   used across every page (phone, address, hours, booking and
   shop links). No other file needs to change for these items.
   ========================================================= */
window.SITE_CONFIG = {
  clinicName: "Ashfield Health Clinic",
  pharmacyName: "Terry While Chemart Ashfield",

  // Contact details — REPLACE the placeholders below before going live
  phone: "(08) 6285 0980",
  phoneHref: "+618962850980",
  fax: "(08) 6285 0980",
  email: "admin@ashfieldhealth.com.au",
  businessName: "Ashfield Health Pty Ltd",
  businessNo: "ABN: 87 701 949 402",

  address: {
    street: "1B Colstoun Road",
    suburb: "Ashfield",
    state: "WA",
    postcode: "6054",
    country: "AU"
  },
  // Text used for the embedded Google Map (no API key required)
  mapQuery: "1B Colstoun Road, Ashfield, WA, 6054",

  pharmacy: {
    phone: "(08) 6161 9958",
    phoneHref: "+61861619958",
    email: "ashfield@terrywhitechemmart.com.au",
    note: "Located next to the medical health clinic"
  },

  // HotDoc
  // clinicUrl: your public HotDoc clinic page (used by every "Book" button)
  // embedUrl:  optional booking-widget URL supplied by HotDoc. Leave "" to show buttons only.
  hotdoc: {
    clinicUrl: "https://www.hotdoc.com.au/medical-centres/ashfield-WA-6054/ashfield-health/doctors",
    embedUrl: "https://www.hotdoc.com.au/medical-centres/ashfield-WA-6054/ashfield-health/doctors"
  },

  // Online pharmacy store
  pharmacyUrl: "https://terrywhitechemmart.com.au/stores/terrywhite-chemmart-ashfield?utm_source=google-business&utm_medium=website-button&utm_campaign=twc-ashfield",
  
  // Online store (Shopify) — general health and wellness products only
  shopUrl: "https://ashfieldhealthclinic.myshopify.com/",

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
  siteUrl: "https://www.ashfieldhealthclinic.com.au",

  social: {
    facebook: "",
    instagram: ""
  }
};
