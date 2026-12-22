// Every real project photo used on service and city pages, with its alt text.
// Source folders (../img): bloque 3 = fullbath, bloque 1 = tub-shower,
// bloque 2 = accessible, kitchen = kitchen, batthroom = flooring.
// No stock, no external and no AI images here.

export type Photo = { src: string; alt: string };

const ALT = {
  // bloque 3 (master / full bathrooms)
  "fullbath-1": "Remodeled master bathroom with freestanding tub, double vanity and marble-look tile",
  "fullbath-2": "Walk-in tile shower with recessed niches and a built-in bench",
  "fullbath-3": "Walk-in shower with blue marble-look tile, long bench and wall niche",
  "fullbath-4": "Bathroom with glass-door shower, wood accent wall and floating vanity",
  "fullbath-5": "Master bathroom with freestanding tub, wood vanity and tile shower",
  "fullbath-6": "Frameless glass shower with niche next to a freestanding tub",
  "fullbath-7": "Marble-look tile shower with low curb and built-in niche",
  "fullbath-8": "Open walk-in shower with half wall, rain shower head and built-in bench",
  "fullbath-9": "Custom tile walk-in shower with built-in benches and a long wall niche",
  "fullbath-10": "Custom walk-in shower with multiple niches and a mosaic shower floor",
  "fullbath-11": "Bathroom with tile shower, half wall and marble-look tile",
  "fullbath-12": "Master bathroom with open tile shower, niches and freestanding tub",
  // In the bloque 3 folder, but it is a flooring job (not a bathroom): used on Flooring.
  "fullbath-13": "Herringbone wood-look flooring in an open living area",
  // bloque 1 (tub & shower)
  "tub-shower-1": "Guest bathroom tub with tile surround, niche and sliding glass door",
  "tub-shower-2": "Walk-in shower with glass enclosure, bench and dark mosaic floor",
  "tub-shower-3": "Tub-to-shower conversion in progress with new shower pan and backer board",
  "tub-shower-4": "Bathroom remodel in progress with the crew on site",
  "tub-shower-5": "Marble-look tile shower area with mosaic floor and rain shower head",
  "tub-shower-6": "Soaking tub with dark tile surround and narrow windows",
  "tub-shower-7": "Walk-in shower with dark vertical tile and pebble floor",
  "tub-shower-8": "Walk-in shower with pebble floor and decorative niche",
  "tub-shower-9": "Tile walk-in shower with sliding glass door, niche and bench",
  "tub-shower-10": "Guest bathroom with marble-look tile shower and hexagon floor tile",
  "tub-shower-11": "Remodeled guest bathroom with tile shower, mosaic accent and modern vanity",
  "tub-shower-12": "Walk-in tile shower with glass door, two shower heads and mosaic floor",
  "tub-shower-13": "Hall bathroom with tub, tile surround, niche and new vanity",
  // bloque 2 (accessible). accessible-13 is a near-copy of accessible-2 and is not used.
  "accessible-1": "Bathroom with freestanding tub and glass walk-in shower in marble-look tile",
  "accessible-2": "Glass shower enclosure with wood vanity and wall cabinet",
  "accessible-3": "Low-curb shower with mosaic floor, niches and marble-look tile",
  "accessible-4": "Freestanding tub and walk-in shower with black hexagon floor tile",
  "accessible-5": "Low-curb shower with built-in niches during the tile stage",
  "accessible-6": "Glass shower with freestanding tub and large-format floor tile",
  "accessible-7": "Bathroom with freestanding tub, dark plank floor tile and mosaic shower floor",
  "accessible-8": "Glass walk-in shower with subway tile and hexagon mosaic floor",
  "accessible-9": "Bathroom with low-curb shower and freestanding tub",
  "accessible-10": "Accessible shower with built-in bench, handheld shower and linear drain",
  "accessible-11": "Glass corner shower with bench and marble-look hexagon floor tile",
  "accessible-12": "Bathroom with black marble-look tile and pebble border during finishing",
  "accessible-14": "Bathroom with black marble-look tile shower and vessel sink",
  "accessible-15": "Walk-in shower with marble-look tile, mosaic floor and glass panel",
  "accessible-16": "Low-entry walk-in shower with wall niche and tile floor",
  "accessible-17": "Master bathroom with glass shower, freestanding tub and double vessel sinks",
  // kitchen folder
  "kitchen-1": "Remodeled kitchen with island, stone countertops and full-height backsplash",
  "kitchen-2": "White shaker kitchen cabinets with marble-look countertops and tile backsplash",
  "kitchen-3": "Kitchen with wood cabinets, island with waterfall countertop and pendant lights",
  "kitchen-4": "Kitchen cabinet installation in progress with farmhouse sink base",
  "kitchen-5": "Kitchen cabinet installation in progress with wood-look flooring",
  "kitchen-6": "Kitchen with island, white countertop and pendant lights",
  "kitchen-7": "White shaker cabinets with marble-look countertops and tile floor",
  "kitchen-8": "Kitchen with marble-look countertops, full-height backsplash and stainless range",
  "kitchen-9": "Remodeled kitchen with white cabinets and large-format tile floor",
  "kitchen-10": "Gray kitchen cabinets with white countertops and marble-look backsplash",
  // batthroom folder (flooring)
  "flooring-1": "Large-format marble-look porcelain tile floor installation",
  "flooring-2": "Luxury vinyl plank flooring installed in an open living area",
  "flooring-3": "Staircase finished with wood-look treads and risers",
  "flooring-4": "Bathroom floor with black and white octagon mosaic tile",
  "flooring-5": "Flooring installation in progress next to a curved staircase",
  "flooring-6": "Outdoor patio tile installation in progress",
  "flooring-7": "Wood-look plank flooring with a glossy finish",
  "flooring-8": "Hallway with new wood-look plank flooring",
  "flooring-9": "Gray wood-look plank flooring in an open living area",
  "flooring-10": "Light wood-look luxury vinyl plank flooring",
  "flooring-11": "Light gray plank flooring in a living room",
  "flooring-12": "Staircase with new treads and risers",
  "flooring-13": "Wood-look plank flooring installed in an empty room",
  "flooring-14": "White large-format tile floor in a hallway",
  "flooring-15": "Bedroom with new light wood-look plank flooring",
  "flooring-16": "Gray wood-look plank flooring in a bedroom",
  "flooring-17": "Dark gray tile floor in a small room",
  "flooring-18": "Marble-look porcelain tile floor in an empty room",
  "flooring-19": "Marble-look porcelain tile floor in a kitchen",
  "flooring-20": "Dark gray rectangular tile floor installation",
  "flooring-21": "Orange uncoupling membrane installed on a bathroom floor before tile",
  "flooring-22": "Bathroom with gray wood-look tile floor",
  "flooring-23": "Tile floor with black diamond inserts and a decorative border",
  // Client-supplied illustrative images (AI-generated, not photos of completed
  // projects). Used on Interior Remodeling and Home Additions on the user's
  // instruction of 2026-12-21; their pages label them as illustrative.
  "interior-1": "Illustrative image of a dining room with wood floors, wainscoting and a linear chandelier",
  "interior-2": "Illustrative image of a two-story entry with staircase, wood floors and pendant lights",
  "interior-3": "Illustrative image of a living room with linear fireplace, recessed lighting and wood floors",
  "interior-4": "Illustrative image of a bedroom with wood floors, ceiling fan and large windows",
  "interior-5": "Illustrative image of an open hallway leading to a living room with wood floors",
  "home-additions-1": "Illustrative image of a sunroom addition with large windows and wood floors",
  "home-additions-2": "Illustrative image of a covered patio addition with brick columns and ceiling fan",
  "home-additions-3": "Illustrative image of a primary bedroom addition with large windows",
  "home-additions-4": "Illustrative image of a brick home with a matching addition",
  "home-additions-5": "Illustrative image of a two-story brick addition with a lit patio at dusk",
} as const;

// Images stored as .webp (copied byte-for-byte from the client's files).
const WEBP = new Set<string>([
  "interior-1", "interior-2", "interior-3", "interior-4", "interior-5",
  "home-additions-1", "home-additions-2", "home-additions-3", "home-additions-4", "home-additions-5",
]);

export type PhotoName = keyof typeof ALT;

export function photo(name: PhotoName): Photo {
  return { src: `/images/${name}.${WEBP.has(name) ? "webp" : "jpg"}`, alt: ALT[name] };
}

/** photos("fullbath", 1, 12) → fullbath-1 … fullbath-12, skipping names in `skip`. */
export function photos(prefix: string, from: number, to: number, skip: string[] = []): Photo[] {
  const out: Photo[] = [];
  for (let i = from; i <= to; i++) {
    const name = `${prefix}-${i}`;
    if (skip.includes(name)) continue;
    if (!(name in ALT)) throw new Error(`Unknown photo: ${name}`);
    out.push(photo(name as PhotoName));
  }
  return out;
}
