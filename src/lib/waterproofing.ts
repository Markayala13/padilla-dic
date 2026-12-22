// "How We Waterproof Your Shower" (guide Parte 1, section 4). Text verbatim.
// The ORDER of the steps is the order of this array: reorder freely, the
// home section renders whatever is here. `image` is optional: a step without
// a real process photo renders without one (never use stock or AI images).
// Missing real photos (reported): steps 1–7.

export type WaterproofingStep = {
  title: string;
  text: string;
  image?: { src: string; alt: string };
};

export const WATERPROOFING_HEADING = "How We Waterproof Your Shower";
export const WATERPROOFING_INTRO =
  "Tile is the finish. Waterproofing is the shower. This is the system underneath every Padilla Prestige shower, step by step, before a single tile goes up.";

export const waterproofingSteps: WaterproofingStep[] = [
  {
    title: "Surface Preparation",
    text: "We start with clean, sound framing. Studs are checked, corrected and blocked for glass, niches and fixtures, because tile can only be as flat as the wall behind it.",
  },
  {
    title: "Shower Base and Slope",
    text: "The pan is built with a deliberate slope toward the drain, so water leaves the shower instead of sitting in corners. No puddles, no standing water under your tile.",
  },
  {
    title: "Liner and Membrane Installation",
    text: "A continuous waterproof liner or membrane goes over the base and up the walls, lapped and sealed the way the system requires — not dabbed on where it was convenient.",
  },
  {
    title: "Flood Test",
    text: "Before anything covers the pan, we plug the drain, fill it with water and let it sit. If the waterproofing has a weakness, we find it now, while it is still easy to fix.",
  },
  {
    title: "Cement Panels",
    text: "Cement backer panels go up over the framing, fastened and spaced correctly, giving tile a rigid, water-resistant surface that drywall could never be.",
  },
  {
    title: "Walls, Corners, Niches and Curbs",
    text: "Every seam, corner, niche, bench and curb gets sealed and waterproofed. Corners and niches are where showers leak first, so they get the most attention, not the least.",
  },
  {
    title: "Inspection Before Tile",
    text: "The whole system is inspected before tile begins: slope, seams, drain, niches and penetrations. Tile never covers a question mark.",
  },
  {
    title: "The Final Result",
    text: "Only then comes the part you see: tile set clean, grout consistent, silicone where surfaces meet — and a shower built to stay solid behind the beauty.",
    image: {
      src: "/images/accessible-1.jpg",
      alt: "Finished tile shower with glass panel, wall niche and marble-look tile",
    },
  },
];
