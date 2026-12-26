import { serviceLinks } from "@/lib/serviceLinks";
import { photo, photos, type Photo } from "@/lib/photos";

// Service pages. ALL copy below is pasted verbatim from the project guide
// (Parte 1, section 3). Do not edit, shorten or "improve" these texts.

export type { Photo };
export type TextSection = { heading: string; paragraphs: string[] };
export type Faq = { question: string; answer: string };

export type ServicePage = {
  slug: string;
  /** false = prepared but NOT public: no route, no links, no sitemap. */
  published: boolean;
  group: "bath" | "additional";
  /** Short name used in link lists. */
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** H2 sections that come before "What's included". */
  sectionsBefore: TextSection[];
  /** Heading of the included box (defaults to "What's included"). */
  includedHeading?: string;
  included: string[];
  /** Optional numbered process list shown after the included box. */
  process?: { heading: string; steps: string[] };
  /** H2 sections that come after "What's included" (process, finishes...). */
  sectionsAfter: TextSection[];
  faqs: Faq[];
  cta: string;
  hero?: Photo;
  /** ALL real project photos of this service (hero included), from src/lib/photos.ts. */
  gallery: Photo[];
  /** true when the images are illustrative (not photos of completed projects):
   *  the gallery is titled "Design Ideas" and carries a visible note. */
  illustrative?: boolean;
  /** Cities to link to once their page exists (Irving/Dallas area base). */
  cityLinks: string[];
};


function localPhoto(file: string, alt: string): Photo {
  return { src: `/images/${file}`, alt };
}

const walkInCrewPhoto = localPhoto(
  "walk-in-crew-dark-bath.jpg",
  "Padilla Prestige crew member in a dark-tile bathroom remodel in Dallas–Fort Worth"
);

const walkInGalleryPhotos: Photo[] = [
  localPhoto("walk-in-gallery-01.jpg", "Glass walk-in shower with marble-look tile and black fixtures in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-02.jpg", "Walk-in shower with marble-look walls and a window in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-03.jpg", "Glass shower with gray tile and a built-in bench in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-04.jpg", "Walk-in shower with white subway tile and pebble floor in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-05.jpg", "Gray vertical tile shower with a window in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-06.jpg", "Dark tile walk-in shower with pebble floor in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-07.jpg", "Marble-look walk-in shower with a recessed niche in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-08.jpg", "Glass shower with marble-look tile and dark mosaic floor in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-09.jpg", "Marble-look glass shower with a window in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-10.jpg", "Glass shower with marble tile beside a freestanding tub in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-11.jpg", "Open bathroom with a dark tiled shower in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-12.jpg", "Glass shower with marble-look tile and a window in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-13.jpg", "Bathroom with freestanding tub, vanities and glass shower in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-14.jpg", "Glass shower with pebble floor and glass-block window in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-15.jpg", "Dark marble bathroom with tub and glass shower in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-16.jpg", "Bathroom with freestanding tub and glass shower in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-17.jpg", "Glass shower with beige tile in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-18.jpg", "Walk-in shower with blue-gray marble tile in Dallas–Fort Worth"),
  localPhoto("walk-in-gallery-19.jpg", "Bathroom with freestanding tub, vanity and glass shower in Dallas–Fort Worth"),
];

const guestGalleryPhotos: Photo[] = [
  localPhoto("guest-gallery-01.jpg", "Guest bathroom with marble-look glass shower and toilet in Dallas–Fort Worth"),
  localPhoto("guest-gallery-02.jpg", "Padilla Prestige crew member in a guest shower remodel in Dallas–Fort Worth"),
  localPhoto("guest-gallery-03.jpg", "Dark vertical tile shower with pebble floor in Dallas–Fort Worth"),
  localPhoto("guest-gallery-04.jpg", "Marble-look shower with sliding glass door in Dallas–Fort Worth"),
  localPhoto("guest-gallery-05.jpg", "Dark blue vertical tile shower with pebble floor in Dallas–Fort Worth"),
  localPhoto("guest-gallery-06.jpg", "Dark blue tile shower with glass door in Dallas–Fort Worth"),
  localPhoto("guest-gallery-07.jpg", "Guest shower remodel in progress with pebble floor in Dallas–Fort Worth"),
  localPhoto("guest-gallery-08.jpg", "White shower with pebble floor and black fixtures in Dallas–Fort Worth"),
  localPhoto("guest-gallery-09.jpg", "Padilla Prestige crew member finishing a guest bathroom in Dallas–Fort Worth"),
  localPhoto("guest-gallery-10.jpg", "Marble-look shower with pebble floor in Dallas–Fort Worth"),
  localPhoto("guest-gallery-11.jpg", "White marble shower with pebble floor and niche in Dallas–Fort Worth"),
  localPhoto("guest-gallery-12.jpg", "Glass shower with pebble floor in Dallas–Fort Worth"),
  localPhoto("guest-gallery-13.jpg", "Padilla Prestige crew member standing in a guest shower in Dallas–Fort Worth"),
  localPhoto("guest-gallery-14.jpg", "Guest shower with patterned tile during remodel in Dallas–Fort Worth"),
  localPhoto("guest-gallery-15.jpg", "Guest bathroom with patterned tile shower and toilet in Dallas–Fort Worth"),
  localPhoto("guest-gallery-16.jpg", "Glass shower with marble-look tile and vanity in Dallas–Fort Worth"),
  localPhoto("guest-gallery-17.jpg", "Guest bathroom with glass shower, vanity and toilet in Dallas–Fort Worth"),
  localPhoto("guest-gallery-18.jpg", "Marble-look shower with pebble floor and niche in Dallas–Fort Worth"),
  localPhoto("guest-gallery-19.jpg", "Glass shower with gray tile and pebble floor in Dallas–Fort Worth"),
];

const masterBathroomCard = localPhoto(
  "master-bathroom-card.jpg",
  "Padilla Prestige crew member in a remodeled master bathroom with freestanding tub in Dallas–Fort Worth"
);

export const services: ServicePage[] = [
  // 3.1
  {
    slug: "custom-walk-in-showers",
    published: true,
    group: "bath",
    name: "Custom Walk-In Showers",
    title: "Custom Walk-In Showers in Dallas–Fort Worth | Padilla Prestige Remodeling",
    description:
      "Custom tile walk-in showers built in Irving and across Dallas–Fort Worth, with full waterproofing, niches and glass. Free consultation: (214) 810-5012.",
    h1: "Custom Walk-In Showers in Dallas–Fort Worth",
    intro:
      "A walk-in shower is only as good as what sits behind the tile. At Padilla Prestige Remodeling LLC, we build custom tile showers from the studs out — proper slope, a complete waterproofing system, and tile set by our own in-house crew, not whoever was available that week. Owner José Padilla has more than 10 years of hands-on remodeling experience, and showers are the work our Irving-based team does every single week across Dallas–Fort Worth.",
    sectionsBefore: [
      {
        heading: "Designed around how you actually shower",
        paragraphs: [
          "Some people want a rainfall head and a bench for long showers. Others want two shower heads, a handheld for rinsing kids or dogs, and a niche big enough for real bottles — not the tiny soap shelf builders love to install. We plan the layout with you before demolition: where the valve goes so you don't get hit with cold water, how high the niche sits, whether a bench earns its space, and what glass makes the room feel bigger instead of boxed in.",
        ],
      },
      {
        heading: "Waterproofing first, tile second",
        paragraphs: [
          "Pretty tile over a bad pan is a leak waiting for a date. Every shower we build gets a complete waterproofing system — surface preparation, sloped base, liner or membrane, a flood test, cement panels, and sealed corners, niches and curbs — inspected before a single tile goes up. That preparation is the difference between a shower that looks good on day one and one that is still solid years later.",
        ],
      },
    ],
    included: [
      "Demolition and disposal of the old shower or tub surround",
      "Framing corrections, blocking for glass and fixtures",
      "Sloped shower pan with complete waterproofing system and flood test",
      "Cement backer panels, sealed seams, corners, niches and curb",
      "Custom tile installation — walls, floor, niche and accents",
      "New valve, shower head and trim installation",
      "Grout, silicone at all changes of plane, and final cleanup",
      "Glass coordination: framed, semi-frameless or frameless options",
    ],
    sectionsAfter: [
      {
        heading: "How the project runs",
        paragraphs: [
          "We start with a free in-home consultation and a clear written scope, so you know what is included before we open a wall. During demo we check the framing and plumbing we uncover and tell you right away if something needs attention. Then comes the part most people never see — pan, waterproofing and inspection — followed by tile, fixtures, glass and a final walkthrough with José's team.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you build a walk-in shower where my tub is now?",
        answer:
          "Yes. That is one of our most common projects. We remove the tub, rework the drain location if needed, and build a properly sloped, waterproofed shower in the same footprint. See our tub-to-shower conversions page for how that works.",
      },
      {
        question: "Do I need a curb, or can it be curbless?",
        answer:
          "Both are possible. A low curb is simpler and keeps water in reliably. A curbless entry needs the floor structure planned around it, so we look at your slab or subfloor during the consultation and tell you honestly what your bathroom allows.",
      },
      {
        question: "What tile works best on a shower floor?",
        answer:
          "Smaller mosaic tile grips better underfoot and follows the slope to the drain without awkward cuts. We will show you options that are rated for shower floors, not just pretty wall tile cut down to size.",
      },
      {
        question: "How long does a custom shower take?",
        answer:
          "It depends on size, tile and glass. Waterproofing and flood testing cannot be rushed, and custom glass is measured after tile. We give you a realistic schedule in writing before we start, not a number invented to win the job.",
      },
      {
        question: "Do you work outside Irving?",
        answer:
          "Yes. We build showers across Dallas, Plano, Coppell, Carrollton, Las Colinas and the surrounding Dallas–Fort Worth communities.",
      },
    ],
    cta: "Ready for a shower built right from the waterproofing out? Call (214) 810-5012 or request your free consultation.",
    hero: photo("fullbath-9"),
    gallery: [
      photo("fullbath-9"),
      photo("fullbath-2"),
      photo("fullbath-10"),
      photo("accessible-15"),
      walkInCrewPhoto,
      ...walkInGalleryPhotos,
    ],
    cityLinks: ["Irving", "Dallas", "Plano", "Coppell", "Carrollton"],
  },

  // 3.2
  {
    slug: "master-bathroom-remodeling",
    published: true,
    group: "bath",
    name: "Master Bathroom Remodeling",
    title: "Master Bathroom Remodeling in Dallas–Fort Worth | Padilla Prestige",
    description:
      "Complete master bathroom remodels in Irving and Dallas–Fort Worth: custom showers, tile, vanities and finishes by an in-house team. Call (214) 810-5012.",
    h1: "Master Bathroom Remodeling in Dallas–Fort Worth",
    intro:
      "The master bathroom is the room you start and end every day in, and in a lot of Dallas–Fort Worth homes it is still the original builder bathroom — a garden tub nobody uses, a cramped fiberglass shower, and one sink for two people. Padilla Prestige Remodeling LLC turns that space into a bathroom that fits your routine: a real shower, storage that works, and finishes installed by our own crew with the waterproofing and detail work done right.",
    sectionsBefore: [
      {
        heading: "Reclaim the space the garden tub is wasting",
        paragraphs: [
          "In home after home around Irving, Plano and Coppell, the biggest square footage in the master bath belongs to a tub used twice a year. Removing it often pays for the whole redesign: a larger walk-in shower, a freestanding tub that actually gets used, or a double vanity with room to breathe. During your free consultation we measure the room and talk through what the plumbing locations make easy, what they make expensive, and where your money shows.",
        ],
      },
      {
        heading: "One team from demo to final walkthrough",
        paragraphs: [
          "José Padilla founded this company after years of learning the trade hands-on, and he stays involved in the projects. Our in-house crew handles demolition, waterproofing, tile, flooring and finishes, so the people who set your shower pan are accountable for how the tile lines up on it. Clear expectations, a written scope, and a clean jobsite — that is how we would want a crew working in our own home.",
        ],
      },
    ],
    included: [
      "Full demolition and disposal",
      "Layout improvements within the existing footprint, or expanded where possible",
      "Custom tile shower with complete waterproofing system",
      "Freestanding or alcove tub installation, if your design includes one",
      "Double or single vanity, countertop, sinks and faucets",
      "Tile or LVP flooring, properly prepared subfloor",
      "Mirrors, lighting, exhaust fan and accessories",
      "Paint, trim, silicone and final detail cleanup",
    ],
    sectionsAfter: [
      {
        heading: "Finishes that survive Texas bathrooms",
        paragraphs: [
          "Steam, hard water and daily use punish cheap materials. We talk through porcelain versus natural stone, grout options, and fixtures with parts you can still buy in ten years. The goal is a bathroom that looks like the photos you saved — and still looks that way after years of real mornings.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we keep our layout and just update everything?",
        answer:
          "Absolutely. Keeping plumbing where it is usually keeps the project simpler. New shower, flooring, vanity and finishes in the same footprint is a complete transformation without moving drains.",
      },
      {
        question: "We only have one bathroom we can use. How does that work?",
        answer:
          "Tell us during the consultation. We sequence the work and communicate daily so you know exactly when the shower and toilet are out of service, and we keep that window as short as the work honestly allows.",
      },
      {
        question: "Do you help us choose tile and fixtures?",
        answer:
          "Yes. Bring photos of what you like and we will help you match materials that work together, fit the room, and are rated for wet areas — before anything is ordered.",
      },
      {
        question: "What if you find water damage during demo?",
        answer:
          "It happens in older bathrooms. We show you what we found, explain the repair, and get your approval before covering anything back up. No surprises buried behind new tile.",
      },
      {
        question: "Where do you remodel master bathrooms?",
        answer:
          "Irving is home base, and we work across Dallas, Plano, Frisco, Carrollton, Grapevine and surrounding Dallas–Fort Worth communities.",
      },
    ],
    cta: "Let's look at your master bathroom together. Call (214) 810-5012 for a free, no-obligation consultation.",
    hero: masterBathroomCard,
    gallery: [...photos("fullbath", 1, 12)],
    cityLinks: ["Irving", "Plano", "Coppell", "Frisco", "Carrollton"],
  },

  // 3.3
  {
    slug: "guest-bathroom-remodeling",
    published: true,
    group: "bath",
    name: "Guest Bathroom Remodeling",
    title: "Guest Bathroom Remodeling in Irving & Dallas, TX | Padilla Prestige",
    description:
      "Guest and hall bathroom remodels in Dallas–Fort Worth: tub and shower updates, tile floors, vanities and clean finishes. Free consultation (214) 810-5012.",
    h1: "Guest Bathroom Remodeling in Irving and Dallas",
    intro:
      "The guest bathroom works harder than it gets credit for — kids, visitors, muddy shoes and everyday traffic, usually in the smallest room in the house. Padilla Prestige Remodeling LLC remodels guest and hall bathrooms across Irving and Dallas–Fort Worth with the same waterproofing and tile standards we bring to a master bath, sized and scoped to a room that needs to be tough, easy to clean and good-looking when family comes to stay.",
    sectionsBefore: [
      {
        heading: "Small room, smart decisions",
        paragraphs: [
          "In a hall bathroom, every inch argues for itself. A tub with a proper tile surround keeps bath time possible for kids and resale buyers. A vanity with drawers beats a pedestal sink with nowhere to put a towel. Tile that runs to the ceiling makes a low room feel taller, and a quiet exhaust fan protects the whole investment from steam. We help you spend on what guests notice and what daily use demands — not on square footage you don't have.",
        ],
      },
      {
        heading: "Keep the tub, update everything around it",
        paragraphs: [
          "Not every bathroom needs the tub ripped out. One of our recent Irving projects kept the existing tub and upgraded everything else: new plumbing trim, cement board, a framed niche, tile surround, flooring and modern finishes. If your tub is solid, we will tell you. If it is chipped, flexing or hiding water damage, we will show you that too, and price the replacement clearly.",
        ],
      },
    ],
    included: [
      "Demolition of the old surround, flooring and vanity as scoped",
      "Tub replacement, or new tile surround around a tub worth keeping",
      "Waterproofing behind all wet-area tile, with sealed corners and niche",
      "Tile or LVP flooring over a properly prepared subfloor",
      "Vanity, countertop, sink, faucet and mirror",
      "Toilet replacement if included in your scope",
      "Exhaust fan, lighting, accessories, paint and trim",
      "Final cleanup and walkthrough",
    ],
    sectionsAfter: [
      {
        heading: "Built for traffic",
        paragraphs: [
          "Guest baths get splashed, steamed and scrubbed. We use porcelain tile and grout options that clean up easily, silicone where surfaces meet instead of grout that cracks, and fixtures from lines you can still get parts for. It should look fresh for guests and still look fresh after a year of school mornings.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should a guest bathroom have a tub or a shower?",
        answer:
          "If kids or future buyers are in the picture, keeping at least one tub in the house is usually smart. If this is a second full bath for adults, a walk-in shower can feel much bigger. We will talk through your house, not a rule book.",
      },
      {
        question: "Can you just redo the tub surround and floor?",
        answer:
          "Yes. Targeted updates are a big part of our work. A new waterproofed tile surround and floor changes the whole room without paying for a full gut.",
      },
      {
        question: "How messy is a small bathroom remodel?",
        answer:
          "Demo is dusty by nature, so we protect floors and paths, contain the work area, and clean up daily. You will know what is happening each day.",
      },
      {
        question: "What flooring do you recommend?",
        answer:
          "Porcelain tile is the toughest and fully waterproof when installed correctly. LVP is warmer underfoot and faster to install. We install both and will tell you which fits your subfloor and budget.",
      },
      {
        question: "Do you offer free estimates?",
        answer:
          "Yes, free and no obligation, with a clear breakdown of labor and materials included. Call (214) 810-5012.",
      },
    ],
    cta: "Give your guests — and yourself — a bathroom that feels new. Request a free consultation at (214) 810-5012.",
    hero: guestGalleryPhotos[0],
    gallery: [
      photo("tub-shower-13"),
      photo("tub-shower-1"),
      photo("tub-shower-10"),
      ...guestGalleryPhotos,
    ],
    cityLinks: ["Irving", "Dallas", "Carrollton", "Coppell"],
  },

  // 3.4
  {
    slug: "tub-to-shower-conversions",
    published: true,
    group: "bath",
    name: "Tub-to-Shower Conversions",
    title: "Tub-to-Shower Conversions in Dallas–Fort Worth | Padilla Prestige",
    description:
      "Convert an unused tub into a custom tile walk-in shower in Irving and Dallas–Fort Worth, with full waterproofing and glass. Call (214) 810-5012.",
    h1: "Tub-to-Shower Conversions in Dallas–Fort Worth",
    intro:
      "If you step over a tub wall every morning to take a shower, you already know why this is one of the most requested projects in Dallas–Fort Worth. Padilla Prestige Remodeling LLC converts unused tubs into custom tile walk-in showers — same footprint, completely different bathroom — with the drain, slope and waterproofing rebuilt correctly instead of tiled over and hoped for.",
    sectionsBefore: [
      {
        heading: "What actually changes under the tile",
        paragraphs: [
          "A tub drain sits at one end; a shower drain usually belongs in the center, with the floor sloped to it from every direction. The walls behind a tub surround were never built to be a shower, either. We remove the tub and surround, correct the framing, relocate the drain where the design needs it, build a sloped pan, waterproof the entire wet area and flood test it before tile. That hidden work is the conversion. The tile is just what you get to enjoy.",
        ],
      },
      {
        heading: "Easier mornings, safer entry",
        paragraphs: [
          "No more high tub wall with wet feet. A low curb or carefully planned curbless entry, a handheld shower head, a niche at the right height and a bench if the space allows — conversions are as much about how the shower feels at 6 a.m. as how it photographs. If aging in place is part of the plan, we can add blocking for grab bars now, even if the bars go in years later.",
        ],
      },
    ],
    included: [
      "Tub and surround demolition and disposal",
      "Drain relocation and plumbing adjustments for the new shower",
      "Framing corrections and blocking for glass, bench or grab bars",
      "Sloped shower pan, complete waterproofing and flood test",
      "Custom tile walls, floor, niche and curb",
      "New valve, shower head, handheld and trim",
      "Glass door or panel coordination",
      "Grout, silicone, paint touch-ups and cleanup",
    ],
    sectionsAfter: [
      {
        heading: "One footprint, done honestly",
        paragraphs: [
          "Most conversions fit the standard tub alcove, and we will tell you during the free consultation what yours allows: bench or no bench, glass door swing, niche placement, and whether curbless is realistic on your slab or subfloor. Clear expectations before demo beats surprises after it.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will removing the tub hurt my home's value?",
        answer:
          "Keeping one tub somewhere in the house is the usual advice for families. Converting the master tub, or a second bath nobody bathes in, is what most of our clients do. We will talk through your home before recommending anything.",
      },
      {
        question: "Can the new shower be bigger than the tub was?",
        answer:
          "Sometimes. If a linen closet or dead corner sits next to the alcove, borrowing that space can change the shower completely. We measure and tell you what is structural, what is plumbing, and what is easy.",
      },
      {
        question: "Do you install prefab shower kits?",
        answer:
          "Our work is custom tile with a real waterproofing system. It takes more skill than gluing in a kit, and it is why clients hire us: the shower fits your bathroom, not the other way around.",
      },
      {
        question: "How long will we be without that shower?",
        answer:
          "Waterproofing, flood testing and glass measurement set the pace. We give you a written schedule before starting and keep you updated daily.",
      },
      {
        question: "Where do you do conversions?",
        answer:
          "Irving, Las Colinas, Dallas, Coppell, Plano, Frisco and surrounding Dallas–Fort Worth communities.",
      },
    ],
    cta: "Done climbing over the tub? Call (214) 810-5012 and let's plan your walk-in shower.",
    hero: photo("tub-shower-12"),
    gallery: [...photos("tub-shower", 1, 13)],
    cityLinks: ["Dallas", "Irving", "Coppell", "Plano"],
  },

  // 3.5
  {
    slug: "accessible-bathrooms",
    published: true,
    group: "bath",
    name: "Accessible Bathrooms",
    title: "Accessible Bathroom Remodeling in Dallas–Fort Worth | Padilla Prestige",
    description:
      "Safer, accessible bathrooms in Irving and Dallas–Fort Worth: low-entry showers, grab bars, benches and handhelds, built with full waterproofing. (214) 810-5012.",
    h1: "Accessible Bathrooms That Still Look Like Your Home",
    intro:
      "A safer bathroom should not look like a hospital room. Padilla Prestige Remodeling LLC builds accessible showers and bathrooms across Irving and Dallas–Fort Worth for homeowners planning ahead, caring for parents, or recovering from an injury — low entries, solid grab bars and benches, wrapped in the same custom tile and finishes as any bathroom we are proud to photograph.",
    sectionsBefore: [
      {
        heading: "Safety is built in, not bolted on",
        paragraphs: [
          "Grab bars are only as strong as what is behind the tile. We install blocking inside the walls during framing, so bars anchor into wood, not drywall and hope. Benches are framed and waterproofed as part of the shower, not a plastic chair that slides. Controls go where they can be reached before stepping under the water, and a handheld shower makes seated bathing simple and dignified.",
        ],
      },
      {
        heading: "Low curb, curbless, and honest advice",
        paragraphs: [
          "A low curb keeps water in and works in almost any bathroom. A true curbless, roll-in shower depends on your slab or floor structure, drain location and how the rest of the bathroom floor meets the shower. During the free consultation we look at your actual bathroom and explain which entry your home allows, what each option involves, and what we recommend for the person who will use it every day.",
        ],
      },
    ],
    included: [
      "Low-curb or curbless shower design, based on your home's structure",
      "Complete waterproofing system with flood test",
      "Wall blocking and professionally anchored grab bars",
      "Built-in bench or fold-down seat preparation",
      "Handheld shower head on a slide bar, reachable controls",
      "Slip-resistant mosaic shower floor tile",
      "Wider door or layout adjustments where the footprint allows",
      "Comfort-height toilet and vanity options in full remodels",
    ],
    sectionsAfter: [
      {
        heading: "For parents, for recovery, for later",
        paragraphs: [
          "Some clients call us after a fall. Better calls come before one. If you are remodeling anyway, blocking for grab bars, a low entry and a handheld cost little to add now and everything to retrofit later. We will happily plan a bathroom that is ready for the future without announcing it.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you make our existing tub safer instead?",
        answer:
          "Grab bars, a handheld and a transfer bench help, but the high tub wall remains the risk. Most families who call us end up converting to a low-entry shower. We will look at both options with you.",
      },
      {
        question: "Do grab bars have to look institutional?",
        answer:
          "No. Modern bars in matte black, brushed nickel and other finishes match your fixtures. Done right, they read as part of the design.",
      },
      {
        question: "Is a curbless shower possible on a concrete slab?",
        answer:
          "Sometimes, and it usually means cutting and reworking the slab around the drain. We inspect first and tell you plainly what it involves before you decide.",
      },
      {
        question: "What floor tile is safest?",
        answer:
          "Small mosaic tile with more grout lines grips better than large smooth tile, and it follows the slope to the drain correctly. We will show you options rated for shower floors.",
      },
      {
        question: "Can you work while my parent lives in the home?",
        answer:
          "Yes, and we plan around it: protected paths, daily cleanup, and a clear schedule for when the bathroom is out of service.",
      },
    ],
    cta: "Let's make the bathroom safer without making it look clinical. Call (214) 810-5012 for a free consultation.",
    hero: photo("accessible-10"),
    gallery: [...photos("accessible", 1, 17, ["accessible-13"])],
    cityLinks: ["Irving", "Carrollton", "Dallas", "Coppell"],
  },

  // 3.6
  {
    slug: "flooring-installation",
    published: true,
    group: "additional",
    name: "Flooring Installation",
    title: "Tile & LVP Flooring Installation in Dallas–Fort Worth | Padilla Prestige",
    description:
      "Tile and luxury vinyl plank flooring installed in Irving and Dallas–Fort Worth, with proper subfloor preparation by an in-house crew. Call (214) 810-5012.",
    h1: "Tile and LVP Flooring Installation in Dallas–Fort Worth",
    intro:
      "Flooring fails from the bottom up. Tile cracks over a flexing subfloor, LVP separates over a slab that was never flattened, and both telegraph every shortcut underneath. Padilla Prestige Remodeling LLC installs tile and luxury vinyl plank across Irving and Dallas–Fort Worth the same way we build showers: preparation first, then the surface everyone sees, set by our own in-house team.",
    sectionsBefore: [
      {
        heading: "Tile that stays put",
        paragraphs: [
          "Bathrooms, kitchens, entries and whole main floors — porcelain tile is still the toughest surface in a Texas home, if the substrate is right. We check the slab or subfloor for flatness and movement, use the correct underlayment or membrane where it is needed, and set tile with full coverage instead of spot-bonding corners that sound hollow a year later. Layout is planned from the doorway, so cuts land where they should instead of where the first tile happened to fall.",
        ],
      },
      {
        heading: "LVP, installed like it matters",
        paragraphs: [
          "Luxury vinyl plank is warm, quiet and water-resistant, which is why so many Dallas–Fort Worth homes are putting it everywhere. It is also unforgiving of wavy slabs and rushed acclimation. We prepare and flatten the floor, plan the direction of the planks with your rooms and light, and finish transitions, baseboards and shoe molding so it looks installed, not just laid down.",
        ],
      },
    ],
    included: [
      "Removal and disposal of old flooring as scoped",
      "Subfloor and slab inspection, flattening and preparation",
      "Moisture and flatness checks appropriate to the material",
      "Porcelain, ceramic and natural stone tile installation",
      "Luxury vinyl plank (LVP) installation",
      "Grout, sealing where required, and color-matched silicone",
      "Transitions, baseboards and shoe molding",
      "Final cleanup and care instructions",
    ],
    sectionsAfter: [
      {
        heading: "One crew for the bathroom and the floor outside it",
        paragraphs: [
          "Because bathrooms and tile are our core work, flooring clients get the same crew and the same standards — clear written scope, daily communication, and José's team accountable for the result. Doing the bathroom and the hallway floor in one project also means one schedule, one demo and transitions that actually line up.",
        ],
      },
    ],
    faqs: [
      {
        question: "Tile or LVP — which should we choose?",
        answer:
          "Tile wins in bathrooms and wet areas and lasts for decades. LVP wins on warmth, speed and comfort in living areas and bedrooms. Many of our projects use both, and we will tell you where each belongs in your home.",
      },
      {
        question: "Can you install over our existing floor?",
        answer:
          "Sometimes, if it is flat, solid and the height works with doors and transitions. Often removal is the honest answer. We check during the free estimate instead of guessing over the phone.",
      },
      {
        question: "Do you move furniture and appliances?",
        answer:
          "We plan that with you before the start date so rooms are ready and the crew can work cleanly and efficiently.",
      },
      {
        question: "What about wood-look tile?",
        answer:
          "We install it regularly, including bathroom floors where real wood could never go. Proper layout and grout color are what make it read as wood instead of tile pretending.",
      },
      {
        question: "Where do you install flooring?",
        answer:
          "Irving, Dallas, Plano, Carrollton, Lewisville, Grapevine and surrounding Dallas–Fort Worth communities.",
      },
    ],
    cta: "New floors start under the floor. Call (214) 810-5012 for a free, no-obligation estimate.",
    hero: photo("flooring-1"),
    gallery: [...photos("flooring", 1, 23), photo("fullbath-13")],
    cityLinks: ["Irving", "Dallas", "Carrollton", "Plano"],
  },

  // 3.7
  {
    slug: "kitchen-remodeling",
    published: true,
    group: "additional",
    name: "Kitchen Remodeling",
    title: "Kitchen Remodeling in Irving & Dallas, TX | Padilla Prestige Remodeling",
    description:
      "Kitchen remodels in Dallas–Fort Worth: cabinets, tile backsplashes, flooring and finishes by Padilla Prestige Remodeling's in-house team. (214) 810-5012.",
    h1: "Kitchen Remodeling in Irving and Dallas",
    intro:
      "Bathrooms built our name, but our clients kept asking the same crew to stay for the kitchen. Padilla Prestige Remodeling LLC remodels kitchens across Irving and Dallas–Fort Worth with the strengths that define our bathroom work — precise tile, careful preparation, and an in-house team that treats your home like a home, not a jobsite that happens to have a family in it.",
    sectionsBefore: [
      {
        heading: "The backsplash is where tile craft shows",
        paragraphs: [
          "A kitchen backsplash is eye-level tile, cut around outlets, windows and range hoods, and it exposes rushed work immediately. Tile installation is our core trade: flat walls, planned layout, clean cuts and grout lines that stay consistent around every obstacle. Whether it is a classic subway pattern, large-format porcelain or a mosaic that needs patience, it gets set by people who tile showers every week.",
        ],
      },
      {
        heading: "Updates that change the room, remodels that change the house",
        paragraphs: [
          "Not every kitchen needs walls moved. New cabinets or refaced fronts, countertops, backsplash, flooring, lighting and hardware can make a twenty-year-old kitchen feel current in the same footprint. When the layout itself is the problem — no counter space, a peninsula blocking everything — we talk through what moving plumbing or electrical really involves before promising it.",
        ],
      },
    ],
    included: [
      "Demolition and disposal as scoped",
      "Cabinet installation and hardware",
      "Countertop coordination and installation support",
      "Custom tile backsplash, planned and set by our tile crew",
      "Tile or LVP flooring with proper subfloor preparation",
      "Sink, faucet and fixture installation",
      "Lighting, trim, paint and final finishes",
      "Daily cleanup and a kitchen handed back ready to cook in",
    ],
    sectionsAfter: [
      {
        heading: "Clear scope, no surprise line items",
        paragraphs: [
          "Kitchens have more moving parts than any other room, so the written scope matters more, not less. What is included, what you are supplying, what we are supplying, and the order it all happens in — agreed before demo, with José's team communicating daily while your kitchen is apart.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you just do our backsplash and floors?",
        answer:
          "Yes. Backsplashes and flooring are some of our most common kitchen projects, and they change the room more than most people expect.",
      },
      {
        question: "Do we buy the cabinets and materials, or do you?",
        answer:
          "Either way works. We will agree in writing who supplies what, and we will flag lead times that could stall the project before we start.",
      },
      {
        question: "How long are we without a kitchen?",
        answer:
          "It depends on scope and countertop templating. We sequence demo so you keep a working sink and range as long as honestly possible, and you get the schedule in writing.",
      },
      {
        question: "Do you move walls or plumbing?",
        answer:
          "We evaluate it during the consultation and tell you what is straightforward, what needs permits or trades, and what is not worth the money in your house.",
      },
      {
        question: "Where do you remodel kitchens?",
        answer:
          "Irving, Dallas, Plano, Coppell, Flower Mound, Richardson and surrounding Dallas–Fort Worth communities.",
      },
    ],
    cta: "Start with a free consultation and a clear written scope. Call (214) 810-5012.",
    hero: photo("kitchen-1"),
    gallery: [...photos("kitchen", 1, 10)],
    cityLinks: ["Irving", "Dallas", "Plano", "Coppell"],
  },

  // Interior Remodeling — text from the client's instruction of 2026-12-21.
  // The FAQ was supplied in Spanish; it is translated to English (approved by the user).
  {
    slug: "interior-remodeling",
    published: true,
    group: "additional",
    name: "Interior Remodeling",
    title: "Interior Remodeling in Dallas–Fort Worth, TX | Padilla Prestige Remodeling",
    description:
      "Interior remodeling in Dallas–Fort Worth: living rooms, bedrooms, flooring, paint, trim and lighting, done by our own in-house team. Free consultation: (214) 810-5012.",
    h1: "Interior Remodeling in Dallas–Fort Worth",
    intro:
      "Your home should work for the way you live. Padilla Prestige Remodeling updates living rooms, bedrooms, hallways and whole interiors across Dallas–Fort Worth — new floors, fresh paint, trim, baseboards and lighting — with one in-house team and a clean, planned process.",
    sectionsBefore: [],
    includedHeading: "What's Included",
    included: [
      "flooring installation (tile and LVP)",
      "interior painting",
      "baseboards and trim",
      "recessed lighting",
      "drywall repair and texture",
      "ceiling updates",
    ],
    process: {
      heading: "Our Process",
      steps: [
        "consultation and measurements",
        "materials selection",
        "prep and protection of your home",
        "installation",
        "final walkthrough",
      ],
    },
    sectionsAfter: [],
    faqs: [
      {
        question: "How long does an interior remodel take?",
        answer: "It depends on the scope; we define it at your free consultation.",
      },
      {
        question: "Do I have to move out of my home?",
        answer: "In most projects, no.",
      },
      {
        question: "Do you supply the materials?",
        answer: "That is defined in the estimate.",
      },
      {
        question: "Do you offer a free consultation?",
        answer: "Yes. (214) 810-5012.",
      },
    ],
    cta: "Free consultation: (214) 810-5012.",
    // Images: img/interior new (client-supplied, AI-generated; the car-interior
    // image and one duplicate file were left out).
    hero: photo("interior-3"),
    gallery: [...photos("interior", 1, 5)],
    illustrative: true,
    cityLinks: ["Irving", "Dallas", "Plano", "Frisco", "Coppell"],
  },
  // 3.8 — Home Additions: published on the client's instruction of 2026-12-21.
  // Images: img/home-additions (client-supplied, AI-generated).
  {
    slug: "home-additions",
    published: true,
    group: "additional",
    name: "Home Additions",
    title: "Home Additions in Dallas–Fort Worth | Padilla Prestige Remodeling",
    description:
      "Home additions in Irving and Dallas–Fort Worth, planned and built by Padilla Prestige Remodeling LLC. Free consultation: (214) 810-5012.",
    h1: "Home Additions in Dallas–Fort Worth",
    intro:
      "Sometimes the house is right and the size is wrong. Padilla Prestige Remodeling LLC plans home additions for Dallas–Fort Worth homeowners who need a real primary suite, a bathroom where there isn't one, or living space that matches the family they have now — built to tie into the existing home instead of looking attached to it.",
    sectionsBefore: [
      {
        heading: "Planned around the house you have",
        paragraphs: [
          "An addition succeeds or fails on paper first: roof lines, foundation, where plumbing can realistically go, and how the new room gets light without stealing it from the old ones. We walk the property with you, talk through permits and structure honestly, and scope the project in writing before anyone talks about finishes.",
        ],
      },
    ],
    included: [
      "Design and scope planning with the existing home",
      "Foundation, framing and roof tie-in as scoped",
      "Plumbing and electrical for new bathrooms and living space",
      "Custom tile bathrooms and showers with full waterproofing",
      "Flooring, drywall, trim, paint and finishes matched to your home",
      "Final walkthrough with José's team",
    ],
    sectionsAfter: [],
    faqs: [
      {
        question: "Can you add a bathroom where there is no plumbing?",
        answer:
          "Often, yes — the question is distance to existing lines and what the slab allows. We inspect before promising.",
      },
      {
        question: "Do additions need permits?",
        answer:
          "Yes, and requirements vary by city across Dallas–Fort Worth. Permitting is part of the planning conversation from day one.",
      },
      {
        question: "Will the addition match our house?",
        answer:
          "That is the goal: roof, exterior materials, flooring transitions and trim chosen to continue your home, not announce themselves.",
      },
      {
        question: "How do we start?",
        answer:
          "With a free consultation at the property and an honest conversation about scope, structure and budget.",
      },
    ],
    cta: "Thinking about adding space? Call (214) 810-5012 and let's walk the property together.",
    hero: photo("home-additions-5"),
    gallery: [...photos("home-additions", 1, 5)],
    illustrative: true,
    cityLinks: ["Irving", "Dallas"],
  },
];

export const publishedServices = services.filter((s) => s.published);

// Guard: the footer's light link list must match the published services.
if (
  JSON.stringify(publishedServices.map((s) => [s.slug, s.name])) !==
  JSON.stringify(serviceLinks.map((s) => [s.slug, s.name]))
) {
  throw new Error("src/lib/serviceLinks.ts is out of sync with src/lib/services.ts");
}
export const bathServices = publishedServices.filter((s) => s.group === "bath");
export const additionalServices = publishedServices.filter((s) => s.group === "additional");

export function getPublishedService(slug: string) {
  return publishedServices.find((s) => s.slug === slug);
}

export function serviceHref(slug: string) {
  return `/services/${slug}`;
}
