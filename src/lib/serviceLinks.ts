// Lightweight list of PUBLISHED service links for client components
// (footer), so the full page copy in services.ts is not shipped to the
// browser. Keep in sync with services.ts (a guard in services.ts fails the build if they differ).

export const serviceLinks = [
  { slug: "custom-walk-in-showers", name: "Custom Walk-In Showers" },
  { slug: "master-bathroom-remodeling", name: "Master Bathroom Remodeling" },
  { slug: "guest-bathroom-remodeling", name: "Guest Bathroom Remodeling" },
  { slug: "tub-to-shower-conversions", name: "Tub-to-Shower Conversions" },
  { slug: "accessible-bathrooms", name: "Accessible Bathrooms" },
  { slug: "flooring-installation", name: "Flooring Installation" },
  { slug: "kitchen-remodeling", name: "Kitchen Remodeling" },
  { slug: "interior-remodeling", name: "Interior Remodeling" },
  { slug: "home-additions", name: "Home Additions" },
] as const;

export function serviceLinkHref(slug: string) {
  return `/services/${slug}`;
}
