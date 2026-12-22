import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import CallButtons from "@/components/CallButtons";
import PhotoGallery from "@/components/PhotoGallery";
import LocationConsultationForm from "@/components/LocationConsultationForm";
import { existingCityHref, type CityPage } from "@/lib/cities";
import { publishedServices, serviceHref } from "@/lib/services";
import { PHONE_DISPLAY } from "@/lib/site";
import {
  WATERPROOFING_HEADING,
  WATERPROOFING_INTRO,
  waterproofingSteps,
} from "@/lib/waterproofing";

// Section order follows the guide (Part 2): hero · Services in [city] ·
// short waterproofing section · more photos · FAQ · nearby cities ·
// consultation form · final CTA with phone.
export default function CityLanding({ city }: { city: CityPage }) {
  const nearby = city.nearby
    .map((name) => ({ name, href: existingCityHref(name) }))
    .filter((c): c is { name: string; href: string } => Boolean(c.href));

  return (
    <main className="pt-[120px] md:pt-[184px] bg-white">
      {/* Hero */}
      <section className="w-full md:flex md:min-h-[560px]">
        <div className="relative h-72 sm:h-96 md:h-auto md:w-1/2 overflow-hidden bg-gray-100">
          <Image
            src={city.hero.src}
            alt={city.hero.alt}
            fill
            preload
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div className="bg-[#f0f0f0] flex items-center px-6 py-10 md:px-12 lg:px-16 md:w-1/2">
          <div className="max-w-xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              {city.h1}
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">{city.intro}</p>
            <CallButtons />
          </div>
        </div>
      </section>

      {/* Services in [city] */}
      <section className="max-w-6xl mx-auto px-4 pt-14 md:pt-20 pb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Services in {city.name}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {publishedServices.map((service) => (
            <li key={service.slug}>
              <Link
                href={serviceHref(service.slug)}
                className="flex items-center justify-between gap-3 h-full border border-gray-100 rounded-xl px-5 py-4 font-semibold text-gray-900 hover:border-[#E07B00]/50 hover:text-[#E07B00] hover:shadow-md transition-colors"
              >
                <span>{service.name}</span>
                <ChevronRight size={18} className="text-[#E07B00] shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Short waterproofing section, linking to the full one on the home page */}
      <section className="bg-[#f8f5f6]">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{WATERPROOFING_HEADING}</h2>
          <p className="text-gray-600 leading-relaxed mb-6 max-w-3xl">{WATERPROOFING_INTRO}</p>
          <ol className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {waterproofingSteps.map((step, i) => (
              <li key={step.title} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E07B00] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-sm font-semibold text-gray-900 leading-snug pt-1">{step.title}</span>
              </li>
            ))}
          </ol>
          <Link
            href="/#waterproofing"
            className="inline-flex items-center gap-1 font-semibold text-[#E07B00] hover:underline"
          >
            See all {waterproofingSteps.length} steps
            <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* More real project photos (zoomable, swipeable) */}
      <section className="max-w-6xl mx-auto px-4 py-10 md:py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Project Gallery</h2>
        <PhotoGallery photos={city.gallery} columns={2} />
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">FAQ</h2>
        <div className="space-y-3">
          {city.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border border-gray-100 rounded-xl open:border-[#E07B00]/50 open:shadow-md transition-colors hover:border-[#E07B00]/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="text-sm md:text-base font-semibold text-gray-900 leading-snug">
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className="text-[#E07B00] shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-5 text-sm md:text-base text-gray-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Nearby cities */}
      {nearby.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 py-10 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Nearby Cities We Serve</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {nearby.map((c) => (
              <li key={c.name}>
                <Link href={c.href} className="text-[#E07B00] font-medium hover:underline">
                  {`Bathroom remodeling in ${c.name}, TX`}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Same consultation form as the rest of the site */}
      <LocationConsultationForm />

      {/* Final CTA with phone */}
      <section className="bg-[#E07B00] text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 text-center flex flex-col items-center">
          <p className="text-xl md:text-2xl font-bold leading-snug mb-8 max-w-2xl">
            Free consultation: {PHONE_DISPLAY}
          </p>
          <CallButtons light />
        </div>
      </section>
    </main>
  );
}

