import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingGoogleButton from "@/components/FloatingGoogleButton";
import CityLanding from "@/components/CityLanding";
import { cities, cityUrl, getCity } from "@/lib/cities";
import { BRAND_NAME, SITE_URL, providerSchema } from "@/lib/site";

// City pages: /bathroom-remodeling-[city]-tx (26, from src/lib/cities.ts).
// Any other top-level slug returns 404.

type PageProps = {
  params: Promise<{ slug: string }>;
};

function cityFromParam(slug: string) {
  const match = slug.match(/^bathroom-remodeling-(.+-tx)$/);
  return match ? getCity(match[1]) : undefined;
}

export function generateStaticParams() {
  return cities.map((city) => ({ slug: `bathroom-remodeling-${city.slug}` }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = cityFromParam(slug);
  if (!city) return {};

  const url = cityUrl(city.slug);
  const image = `${SITE_URL}${city.hero.src}`;

  return {
    title: { absolute: city.title },
    description: city.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: BRAND_NAME,
      title: city.title,
      description: city.description,
      images: [{ url: image, alt: city.hero.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: city.title,
      description: city.description,
      images: [image],
    },
  };
}

export default async function CityRoute({ params }: PageProps) {
  const { slug } = await params;
  const city = cityFromParam(slug);
  if (!city) notFound();

  const url = cityUrl(city.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: city.h1,
        serviceType: "Bathroom Remodeling",
        description: city.description,
        url,
        provider: providerSchema(),
        areaServed: {
          "@type": "City",
          name: city.name,
          containedInPlace: { "@type": "State", name: "Texas" },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: city.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <CityLanding city={city} />
      <SiteFooter />
      <FloatingGoogleButton />
    </>
  );
}
