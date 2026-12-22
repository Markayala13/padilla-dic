// Real business data (guide section 1). These are the only business facts the
// site may state. Never add prices, awards, licenses, ratings or counts here.

export const SITE_URL = "https://padillasprestigedfw.com";

export const BUSINESS_NAME = "Padilla Prestige Remodeling LLC";
export const BRAND_NAME = "Padilla Prestige Remodeling";

export const PHONE_DISPLAY = "(214) 810-5012";
export const PHONE_TEL = "tel:+12148105012";
export const PHONE_SCHEMA = "+1-214-810-5012";

export const EMAIL = "info@padillasprestigedfw.com";

export const STREET = "3209 Oceanview St";
export const CITY_STATE_ZIP = "Irving, TX 75062";
export const ADDRESS = {
  street: STREET,
  locality: "Irving",
  region: "TX",
  postalCode: "75062",
  country: "US",
};

export const HOURS = [
  { label: "Monday – Friday", time: "7:00 am – 8:00 pm" },
  { label: "Saturday – Sunday", time: "8:00 am – 5:00 pm" },
];

// Link to the business's Google listing, as already used on the site.
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?client=mobilesearchapp&sa=X&sca_esv=564481a6c5832954&channel=iss&cs=0&hl=en&rlz=1MDAPLA_enUS1189US1189&v=402.0.850515619&biw=1920&bih=953&aic=0&sxsrf=ANbL-n6YYcXiBIh_sE1DdeUUuiXQ8r1YWQ:1768090879027&kgmid=/g/11yklvv7v1&q=Padilla%E2%80%99s+Prestige+Remodeling&shem=ptotplc,shrtsdl&shndl=30&source=sh/x/loc/uni/m1/1&kgs=17a1a39daa90fe82&utm_source=ptotplc,shrtsdl,sh/x/loc/uni/m1/1";

// The 26 cities the business serves (guide section 1), in the site's order.
export const SERVICE_AREA_CITIES = [
  "Dallas", "Plano", "Irving", "Garland", "Mesquite", "Richardson",
  "Carrollton", "Allen", "Frisco", "McKinney", "Denton", "Lewisville",
  "Flower Mound", "Euless", "Bedford", "Hurst", "Grapevine", "Coppell",
  "Rowlett", "Rockwall", "Forney", "Wylie", "Sachse", "Duncanville",
  "Cedar Hill", "DeSoto",
] as const;

export function cityToSlug(name: string) {
  return `${name.toLowerCase().replace(/\s+/g, "-")}-tx`;
}

// schema.org provider block shared by every Service schema.
export function providerSchema() {
  return {
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS_NAME,
    url: SITE_URL,
    telephone: PHONE_SCHEMA,
    email: EMAIL,
    image: `${SITE_URL}/images/logo-padilla.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
  };
}

// Full LocalBusiness block (NAP, hours, service area). Rendered once on every
// page from the root layout; Service schemas reference it through @id.
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS_NAME,
    url: SITE_URL,
    telephone: PHONE_SCHEMA,
    email: EMAIL,
    image: `${SITE_URL}/images/logo-padilla.png`,
    logo: `${SITE_URL}/images/logo-padilla.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: SERVICE_AREA_CITIES.map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Texas" },
    })),
  };
}
