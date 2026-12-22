import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingGoogleButton from "@/components/FloatingGoogleButton";
import ServicePageView from "@/components/ServicePageView";
import { BRAND_NAME, SERVICE_AREA_CITIES, SITE_URL, providerSchema } from "@/lib/site";
import { getPublishedService, publishedServices, serviceHref } from "@/lib/services";

type PageProps = { params: Promise<{ service: string }> };

// Only published services get a route. Home Additions (published: false)
// is not generated and, with dynamicParams = false, returns 404.
export function generateStaticParams() {
  return publishedServices.map((s) => ({ service: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getPublishedService(slug);
  if (!service) return {};

  const url = `${SITE_URL}${serviceHref(service.slug)}`;
  const image = service.hero ? `${SITE_URL}${service.hero.src}` : `${SITE_URL}/images/logo-padilla.png`;

  return {
    title: { absolute: service.title },
    description: service.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: BRAND_NAME,
      title: service.title,
      description: service.description,
      images: [{ url: image, alt: service.hero?.alt ?? BRAND_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
      images: [image],
    },
  };
}

export default async function ServiceRoute({ params }: PageProps) {
  const { service: slug } = await params;
  const service = getPublishedService(slug);
  if (!service) notFound();

  const url = `${SITE_URL}${serviceHref(service.slug)}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.h1,
        serviceType: service.name,
        description: service.description,
        url,
        provider: providerSchema(),
        areaServed: [
          { "@type": "AdministrativeArea", name: "Dallas–Fort Worth" },
          ...SERVICE_AREA_CITIES.map((name) => ({
            "@type": "City",
            name,
            containedInPlace: { "@type": "State", name: "Texas" },
          })),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: service.faqs.map((faq) => ({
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
      <ServicePageView service={service} />
      <SiteFooter />
      <FloatingGoogleButton />
    </>
  );
}
