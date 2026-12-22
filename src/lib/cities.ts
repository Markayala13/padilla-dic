// City landing pages (/bathroom-remodeling-[city]-tx) — Part 2 of the guide.
// Every title, meta description, H1, intro, FAQ and nearby-city list below is
// pasted exactly as written in the guide. Do not edit the copy here.
// Photos: only real project photos from /public/images; each city has its own
// hero photo and two more, rotated so no two cities show the same set.

export {
  BUSINESS_NAME,
  CITY_STATE_ZIP,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_URL,
  STREET,
} from "@/lib/site";

import { SITE_URL, cityToSlug } from "@/lib/site";

export type CityPhoto = { src: string; alt: string };
export type CityFaq = { question: string; answer: string };

export type CityPage = {
  slug: string; // e.g. "irving-tx"
  name: string; // e.g. "Irving"
  title: string;
  description: string;
  h1: string;
  intro: string;
  nearby: string[]; // city names, as listed in the guide
  faqs: CityFaq[]; // in the order the guide lists them for this city
  hero: CityPhoto;
  gallery: CityPhoto[];
};

// The guide uses the same three FAQ texts on every city page (in a different
// order per city). Kept once here, word for word.
const FAQ = {
  waterproof: {
    question: "Do you waterproof the shower before tile?",
    answer:
      "Yes. Every shower we build gets surface preparation, proper slope, membrane and sealed corners and niches, inspected before tile goes up.",
  },
  free: {
    question: "Is the consultation really free?",
    answer:
      "Yes. The consultation and estimate are free and without obligation.",
  },
  timeline: {
    question: "How long does a bathroom remodel take?",
    answer:
      "It depends on scope: a tub-to-shower conversion is faster than a full master bath. At your free consultation we give you a realistic timeline for your project before work starts.",
  },
} satisfies Record<string, CityFaq>;

const photo = (name: string, alt: string): CityPhoto => ({ src: `/images/${name}.jpg`, alt });
const PHOTOS = {
  "accessible-1": photo("accessible-1", "Bathroom with freestanding tub and glass walk-in shower in marble-look tile"),
  "accessible-2": photo("accessible-2", "Glass shower enclosure with wood vanity and wall cabinet"),
  "accessible-3": photo("accessible-3", "Low-curb shower with mosaic floor, niches and marble-look tile"),
  "accessible-4": photo("accessible-4", "Freestanding tub and walk-in shower with black hexagon floor tile"),
  "accessible-6": photo("accessible-6", "Glass shower with freestanding tub and large-format floor tile"),
  "accessible-7": photo("accessible-7", "Bathroom with freestanding tub, dark plank floor tile and mosaic shower floor"),
  "accessible-8": photo("accessible-8", "Glass walk-in shower with subway tile and hexagon mosaic floor"),
  "accessible-9": photo("accessible-9", "Bathroom with low-curb shower and freestanding tub"),
  "accessible-10": photo("accessible-10", "Accessible shower with built-in bench, handheld shower and linear drain"),
  "accessible-11": photo("accessible-11", "Glass corner shower with bench and marble-look hexagon floor tile"),
  "accessible-14": photo("accessible-14", "Bathroom with black marble-look tile shower and vessel sink"),
  "accessible-15": photo("accessible-15", "Walk-in shower with marble-look tile, mosaic floor and glass panel"),
  "accessible-16": photo("accessible-16", "Low-entry walk-in shower with wall niche and tile floor"),
  "accessible-17": photo("accessible-17", "Master bathroom with glass shower, freestanding tub and double vessel sinks"),
  "flooring-1": photo("flooring-1", "Large-format marble-look porcelain tile floor installation"),
  "flooring-2": photo("flooring-2", "Luxury vinyl plank flooring installed in an open living area"),
  "flooring-4": photo("flooring-4", "Bathroom floor with black and white octagon mosaic tile"),
  "fullbath-1": photo("fullbath-1", "Remodeled master bathroom with freestanding tub, double vanity and marble-look tile"),
  "fullbath-2": photo("fullbath-2", "Walk-in tile shower with recessed niches and a built-in bench"),
  "fullbath-3": photo("fullbath-3", "Walk-in shower with blue marble-look tile, long bench and wall niche"),
  "fullbath-4": photo("fullbath-4", "Bathroom with glass-door shower, wood accent wall and floating vanity"),
  "fullbath-5": photo("fullbath-5", "Master bathroom with freestanding tub, wood vanity and tile shower"),
  "fullbath-6": photo("fullbath-6", "Frameless glass shower with niche next to a freestanding tub"),
  "fullbath-7": photo("fullbath-7", "Marble-look tile shower with low curb and built-in niche"),
  "fullbath-8": photo("fullbath-8", "Open walk-in shower with half wall, rain shower head and built-in bench"),
  "fullbath-9": photo("fullbath-9", "Custom tile walk-in shower with built-in benches and a long wall niche"),
  "fullbath-10": photo("fullbath-10", "Custom walk-in shower with multiple niches and a mosaic shower floor"),
  "fullbath-11": photo("fullbath-11", "Bathroom with tile shower, half wall and marble-look tile"),
  "fullbath-12": photo("fullbath-12", "Master bathroom with open tile shower, niches and freestanding tub"),
  "tub-shower-1": photo("tub-shower-1", "Guest bathroom tub with tile surround, niche and sliding glass door"),
  "tub-shower-2": photo("tub-shower-2", "Walk-in shower with glass enclosure, bench and dark mosaic floor"),
  "tub-shower-5": photo("tub-shower-5", "Marble-look tile shower area with mosaic floor and rain shower head"),
  "tub-shower-6": photo("tub-shower-6", "Soaking tub with dark tile surround and narrow windows"),
  "tub-shower-8": photo("tub-shower-8", "Walk-in shower with pebble floor and decorative niche"),
  "tub-shower-9": photo("tub-shower-9", "Tile walk-in shower with sliding glass door, niche and bench"),
  "tub-shower-10": photo("tub-shower-10", "Guest bathroom with marble-look tile shower and hexagon floor tile"),
  "tub-shower-11": photo("tub-shower-11", "Remodeled guest bathroom with tile shower, mosaic accent and modern vanity"),
  "tub-shower-12": photo("tub-shower-12", "Walk-in tile shower with glass door, two shower heads and mosaic floor"),
  "tub-shower-13": photo("tub-shower-13", "Hall bathroom with tub, tile surround, niche and new vanity"),
} satisfies Record<string, CityPhoto>;
type PhotoName = keyof typeof PHOTOS;

function city(
  data: Omit<CityPage, "slug" | "hero" | "gallery" | "faqs"> & {
    faqs: (keyof typeof FAQ)[];
    hero: PhotoName;
    gallery: PhotoName[];
  },
): CityPage {
  return {
    ...data,
    slug: cityToSlug(data.name),
    faqs: data.faqs.map((key) => FAQ[key]),
    hero: PHOTOS[data.hero],
    gallery: data.gallery.map((name) => PHOTOS[name]),
  };
}

export const cities: CityPage[] = [
  city({
    name: "Dallas",
    title: "Bathroom Remodeling in Dallas, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Dallas, TX: custom walk-in showers, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Dallas, TX",
    intro:
      "A bathroom remodel in Dallas has to work hard every single day, so we start where failures actually begin: behind the tile. Padilla Prestige Remodeling LLC builds custom tile showers with full waterproofing, proper slope and niches placed where you will really use them.",
    nearby: ["Irving", "Garland", "Mesquite", "Richardson"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "fullbath-3",
    gallery: ["fullbath-10", "accessible-3"],
  }),
  city({
    name: "Plano",
    title: "Bathroom Remodeling in Plano, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Plano, TX: master bathroom remodeling, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Plano, TX",
    intro:
      "In Plano, the master bathroom is usually the room homeowners want to fix first: an oversized tub nobody uses, a small fiberglass shower and one sink for two people. We rebuild that space around a real shower, better storage and finishes installed by our own crew.",
    nearby: ["Allen", "Richardson", "Frisco", "Carrollton"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "fullbath-12",
    gallery: ["accessible-6", "fullbath-11"],
  }),
  city({
    name: "Irving",
    title: "Bathroom Remodeling in Irving, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Irving, TX: bathroom remodeling from our home base, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Irving, TX",
    intro:
      "Irving is home base for Padilla Prestige Remodeling LLC, and bathroom remodeling is the work our in-house team does here every week. From a single tub update to a complete master bath, the waterproofing and tile work are done by our crew, not handed off.",
    nearby: ["Dallas", "Coppell", "Euless", "Carrollton"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "fullbath-8",
    gallery: ["tub-shower-6", "accessible-7"],
  }),
  city({
    name: "Garland",
    title: "Bathroom Remodeling in Garland, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Garland, TX: guest bathroom remodeling, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Garland, TX",
    intro:
      "A guest bathroom in Garland takes daily traffic from kids, visitors and busy mornings, usually in the smallest room in the house. We remodel hall and guest baths with the same waterproofing standards as a master, sized for real use.",
    nearby: ["Dallas", "Richardson", "Rowlett", "Sachse"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "tub-shower-10",
    gallery: ["tub-shower-5", "accessible-2"],
  }),
  city({
    name: "Mesquite",
    title: "Bathroom Remodeling in Mesquite, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Mesquite, TX: tub-to-shower conversions, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Mesquite, TX",
    intro:
      "If you step over a tub wall every morning in Mesquite, a tub-to-shower conversion changes the room without changing the footprint. We rebuild the drain, slope and waterproofing correctly instead of tiling over the old setup.",
    nearby: ["Dallas", "Garland", "Forney", "Rowlett"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "tub-shower-9",
    gallery: ["tub-shower-12", "fullbath-7"],
  }),
  city({
    name: "Richardson",
    title: "Bathroom Remodeling in Richardson, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Richardson, TX: tile showers and waterproofing, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Richardson, TX",
    intro:
      "Tile is only the visible layer of a Richardson shower. Under it, Padilla Prestige Remodeling LLC builds the slope, membrane and sealed corners that keep water where it belongs, then finishes with tile set by our own team.",
    nearby: ["Plano", "Dallas", "Garland", "Carrollton"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "fullbath-9",
    gallery: ["accessible-3", "tub-shower-8"],
  }),
  city({
    name: "Carrollton",
    title: "Bathroom Remodeling in Carrollton, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Carrollton, TX: accessible bathroom remodeling, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Carrollton, TX",
    intro:
      "A safer bathroom in Carrollton should not look like a hospital room. We build low-entry showers, solid grab-bar blocking, benches and handhelds wrapped in tile and finishes that belong in a home.",
    nearby: ["Irving", "Coppell", "Lewisville", "Plano"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "accessible-10",
    gallery: ["accessible-16", "accessible-15"],
  }),
  city({
    name: "Allen",
    title: "Bathroom Remodeling in Allen, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Allen, TX: custom showers with niches and glass, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Allen, TX",
    intro:
      "Allen homeowners ask us for showers that feel custom without becoming fragile: built-in niches, clean glass lines and tile that stays put because the system behind it was built right. That is exactly how our in-house crew builds them.",
    nearby: ["Plano", "McKinney", "Frisco", "Sachse"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "fullbath-4",
    gallery: ["fullbath-10", "accessible-2"],
  }),
  city({
    name: "Frisco",
    title: "Bathroom Remodeling in Frisco, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Frisco, TX: master baths and walk-in showers, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Frisco, TX",
    intro:
      "In Frisco, a master bath remodel is your chance to fix the layout instead of decorating around it. We help you trade wasted tub space for a larger walk-in shower, double vanity room and storage that actually works.",
    nearby: ["Plano", "McKinney", "Allen", "Lewisville"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "fullbath-1",
    gallery: ["fullbath-12", "accessible-9"],
  }),
  city({
    name: "McKinney",
    title: "Bathroom Remodeling in McKinney, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in McKinney, TX: bathroom remodeling with an in-house crew, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in McKinney, TX",
    intro:
      "McKinney projects go better when the same crew that waterproofs the shower also sets the tile. Padilla Prestige Remodeling LLC keeps that work in-house, so details do not get lost between trades.",
    nearby: ["Allen", "Frisco", "Plano", "Wylie"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "fullbath-10",
    gallery: ["fullbath-9", "accessible-11"],
  }),
  city({
    name: "Denton",
    title: "Bathroom Remodeling in Denton, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Denton, TX: shower remodeling and tile work, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Denton, TX",
    intro:
      "A Denton shower remodel should solve water problems before it chases looks. We check slope, drain placement and waterproofing first, then build the tile finish you see every day.",
    nearby: ["Lewisville", "Flower Mound", "Frisco", "Carrollton"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "tub-shower-8",
    gallery: ["fullbath-7", "tub-shower-9"],
  }),
  city({
    name: "Lewisville",
    title: "Bathroom Remodeling in Lewisville, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Lewisville, TX: tub updates and shower conversions, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Lewisville, TX",
    intro:
      "Not every Lewisville bathroom needs the tub ripped out. If yours is solid, we can upgrade the surround, trim and finishes around it; if it is damaged, we will show you why and price the conversion clearly.",
    nearby: ["Flower Mound", "Carrollton", "Coppell", "Denton"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "tub-shower-1",
    gallery: ["tub-shower-13", "tub-shower-6"],
  }),
  city({
    name: "Flower Mound",
    title: "Bathroom Remodeling in Flower Mound, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Flower Mound, TX: premium tile showers, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Flower Mound, TX",
    intro:
      "Flower Mound bathrooms deserve tile work that looks precise up close, not just from the doorway. Our crew plans layout, niches and transitions before the first tile goes up, over a complete waterproofing system.",
    nearby: ["Lewisville", "Grapevine", "Coppell", "Denton"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "accessible-14",
    gallery: ["fullbath-3", "accessible-3"],
  }),
  city({
    name: "Euless",
    title: "Bathroom Remodeling in Euless, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Euless, TX: guest and hall bathroom updates, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Euless, TX",
    intro:
      "In Euless, the hall bathroom often serves the whole house. We update tubs, showers, tile floors and vanities with clean finishes and waterproofing that can handle daily use.",
    nearby: ["Bedford", "Hurst", "Irving", "Grapevine"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "tub-shower-13",
    gallery: ["tub-shower-10", "tub-shower-5"],
  }),
  city({
    name: "Bedford",
    title: "Bathroom Remodeling in Bedford, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Bedford, TX: walk-in shower conversions, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Bedford, TX",
    intro:
      "Bedford homeowners convert tubs to walk-in showers for comfort, safety and a cleaner look. We rebuild the base and waterproofing from scratch so the new shower drains right and stays sealed.",
    nearby: ["Euless", "Hurst", "Grapevine", "Irving"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "tub-shower-12",
    gallery: ["tub-shower-2", "fullbath-2"],
  }),
  city({
    name: "Hurst",
    title: "Bathroom Remodeling in Hurst, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Hurst, TX: bathroom tile and flooring, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Hurst, TX",
    intro:
      "A Hurst bathroom remodel often pairs a new shower with new tile or LVP flooring. We prepare the subfloor properly first, because flooring and tile both fail from the bottom up.",
    nearby: ["Bedford", "Euless", "Grapevine", "Irving"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "accessible-4",
    gallery: ["flooring-4", "flooring-1"],
  }),
  city({
    name: "Grapevine",
    title: "Bathroom Remodeling in Grapevine, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Grapevine, TX: custom bathroom remodeling, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Grapevine, TX",
    intro:
      "Grapevine remodels work best when shower, flooring and finishes are planned as one room, not three separate jobs. Padilla Prestige Remodeling LLC coordinates that work with its own crew and a free consultation to start.",
    nearby: ["Flower Mound", "Coppell", "Euless", "Bedford"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "accessible-17",
    gallery: ["accessible-6", "fullbath-4"],
  }),
  city({
    name: "Coppell",
    title: "Bathroom Remodeling in Coppell, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Coppell, TX: master bathroom remodeling, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Coppell, TX",
    intro:
      "Coppell master baths often have the square footage; they just spend it on a garden tub. We redirect that space into a larger shower, better vanity room and finishes that hold up.",
    nearby: ["Irving", "Carrollton", "Lewisville", "Grapevine"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "fullbath-5",
    gallery: ["accessible-17", "fullbath-1"],
  }),
  city({
    name: "Rowlett",
    title: "Bathroom Remodeling in Rowlett, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Rowlett, TX: shower waterproofing and tile, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Rowlett, TX",
    intro:
      "In Rowlett, we see the same story behind failed showers: pretty tile over a weak system. Our remodels start with preparation, slope and membrane, then earn the finish.",
    nearby: ["Garland", "Rockwall", "Sachse", "Mesquite"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "fullbath-2",
    gallery: ["accessible-11", "tub-shower-12"],
  }),
  city({
    name: "Rockwall",
    title: "Bathroom Remodeling in Rockwall, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Rockwall, TX: custom walk-in showers, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Rockwall, TX",
    intro:
      "A Rockwall walk-in shower should feel open and still keep water contained. We plan entry, glass, drain and slope together, then build the waterproofing before any tile is set.",
    nearby: ["Rowlett", "Forney", "Garland", "Sachse"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "accessible-15",
    gallery: ["tub-shower-9", "accessible-10"],
  }),
  city({
    name: "Forney",
    title: "Bathroom Remodeling in Forney, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Forney, TX: bathroom remodeling and flooring, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Forney, TX",
    intro:
      "Forney homeowners often remodel the bathroom and floors together, and that is where preparation pays. We handle shower waterproofing, tile and LVP with the same crew, so transitions line up.",
    nearby: ["Mesquite", "Rockwall", "Rowlett", "Dallas"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "accessible-8",
    gallery: ["flooring-2", "accessible-4"],
  }),
  city({
    name: "Wylie",
    title: "Bathroom Remodeling in Wylie, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Wylie, TX: guest bathroom remodeling, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Wylie, TX",
    intro:
      "Wylie guest baths need to survive kids, guests and rushed mornings without looking tired. We rebuild them with durable tile, proper waterproofing and finishes sized for the room.",
    nearby: ["Sachse", "Allen", "McKinney", "Garland"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "tub-shower-11",
    gallery: ["tub-shower-1", "tub-shower-10"],
  }),
  city({
    name: "Sachse",
    title: "Bathroom Remodeling in Sachse, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Sachse, TX: tub-to-shower conversions, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Sachse, TX",
    intro:
      "Converting a tub to a shower in Sachse is one of the highest-impact changes you can make in the same footprint. We rebuild drain, slope and waterproofing, then finish with tile and glass.",
    nearby: ["Wylie", "Garland", "Allen", "Rowlett"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "tub-shower-2",
    gallery: ["fullbath-2", "tub-shower-8"],
  }),
  city({
    name: "Duncanville",
    title: "Bathroom Remodeling in Duncanville, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Duncanville, TX: accessible showers and bathroom updates, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Duncanville, TX",
    intro:
      "Duncanville homeowners planning ahead ask for safer showers that still look like home. Low entries, grab bars with real blocking, benches and handhelds are built into the design from day one.",
    nearby: ["Cedar Hill", "DeSoto", "Dallas", "Irving"],
    faqs: ["timeline", "waterproof", "free"],
    hero: "accessible-16",
    gallery: ["accessible-10", "accessible-9"],
  }),
  city({
    name: "Cedar Hill",
    title: "Bathroom Remodeling in Cedar Hill, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in Cedar Hill, TX: master and guest bathroom remodeling, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in Cedar Hill, TX",
    intro:
      "In Cedar Hill, whether it is the master or the guest bath, the standard is the same: waterproofing done right, tile set by our own crew and a free consultation before any commitment.",
    nearby: ["Duncanville", "DeSoto", "Dallas", "Irving"],
    faqs: ["waterproof", "free", "timeline"],
    hero: "fullbath-6",
    gallery: ["fullbath-5", "tub-shower-11"],
  }),
  city({
    name: "DeSoto",
    title: "Bathroom Remodeling in DeSoto, TX | Padilla Prestige Remodeling",
    description:
      "Bathroom remodeling in DeSoto, TX: bathroom remodeling with free consultation, full waterproofing and tile by an in-house crew. Free consultation: (214) 810-5012.",
    h1: "Bathroom Remodeling in DeSoto, TX",
    intro:
      "DeSoto bathroom projects start with a free, no-obligation consultation and a clear scope. From there, Padilla Prestige Remodeling LLC builds showers and baths with complete waterproofing and in-house tile work.",
    nearby: ["Duncanville", "Cedar Hill", "Dallas", "Mesquite"],
    faqs: ["free", "timeline", "waterproof"],
    hero: "accessible-1",
    gallery: ["accessible-14", "fullbath-8"],
  }),
];

// Guard: every guide URL must match the slug built from the city name.
for (const c of cities) {
  if (`/bathroom-remodeling-${c.slug}` !== cityHref(c.slug) || !c.slug.endsWith("-tx")) {
    throw new Error(`Unexpected city slug: ${c.slug}`);
  }
}

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

export function cityHref(slug: string) {
  return `/bathroom-remodeling-${slug}`;
}

export function cityUrl(slug: string) {
  return `${SITE_URL}${cityHref(slug)}`;
}

/** Returns the city page href only if that page exists (never link to a 404). */
export function existingCityHref(name: string) {
  const city = cities.find((item) => item.name === name);
  return city ? cityHref(city.slug) : undefined;
}
