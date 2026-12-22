import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import CallButtons from "@/components/CallButtons";
import PhotoGallery from "@/components/PhotoGallery";
import LocationConsultationForm from "@/components/LocationConsultationForm";
import { existingCityHref } from "@/lib/cities";
import {
  additionalServices,
  bathServices,
  serviceHref,
  type ServicePage,
  type TextSection,
} from "@/lib/services";

function Sections({ sections }: { sections: TextSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading} className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p} className="text-gray-600 leading-relaxed mb-4">
              {p}
            </p>
          ))}
        </section>
      ))}
    </>
  );
}

export default function ServicePageView({ service }: { service: ServicePage }) {
  const otherBath = bathServices.filter((s) => s.slug !== service.slug);
  const otherAdditional = additionalServices.filter((s) => s.slug !== service.slug);
  const cityLinks = service.cityLinks
    .map((name) => ({ name, href: existingCityHref(name) }))
    .filter((c): c is { name: string; href: string } => Boolean(c.href));

  return (
    <main className="pt-[120px] md:pt-[184px] bg-white">
      {/* Hero */}
      <section className="w-full md:flex md:min-h-[560px]">
        {service.hero && (
          <div className="relative h-72 sm:h-96 md:h-auto md:w-1/2 overflow-hidden bg-gray-100">
            <Image
              src={service.hero.src}
              alt={service.hero.alt}
              fill
              preload
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        )}
        <div
          className={`bg-[#f0f0f0] flex items-center px-6 py-10 md:px-12 lg:px-16 ${
            service.hero ? "md:w-1/2" : "w-full"
          }`}
        >
          <div className="max-w-xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              {service.h1}
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">{service.intro}</p>
            <CallButtons />
          </div>
        </div>
      </section>

      {/* Body copy */}
      <div className="max-w-4xl mx-auto px-4 pt-14 md:pt-20">
        <Sections sections={service.sectionsBefore} />

        <section className="mb-10 bg-[#f8f5f6] p-6 md:p-8 rounded-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            {service.includedHeading ?? "What's included"}
          </h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {service.included.map((item) => (
              <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
                <Check size={18} className="text-[#E07B00] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {service.process && (
          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">{service.process.heading}</h2>
            <ol className="space-y-3">
              {service.process.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-gray-700 leading-relaxed">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E07B00] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <Sections sections={service.sectionsAfter} />
      </div>

      {/* Gallery: every real photo of this service (zoomable, swipeable) */}
      {service.gallery.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            {service.illustrative ? "Design Ideas" : "Project Gallery"}
          </h2>
          <PhotoGallery photos={service.gallery} columns={service.gallery.length > 4 ? 4 : 3} />
          {service.illustrative && (
            <p className="mt-4 text-sm text-gray-500">
              Illustrative images, not photos of completed projects.
            </p>
          )}
        </section>
      )}

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">FAQ</h2>
        <div className="space-y-3">
          {service.faqs.map((faq) => (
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

      {/* Internal links */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-gray-100">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Bathroom &amp; Shower Services</h2>
            <ul className="space-y-2">
              {otherBath.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="text-[#E07B00] font-medium hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            {otherAdditional.length > 0 && (
              <>
                <h2 className="text-xl font-bold text-gray-900 mb-3">Additional Services</h2>
                <ul className="space-y-2 mb-6">
                  {otherAdditional.map((s) => (
                    <li key={s.slug}>
                      <Link href={serviceHref(s.slug)} className="text-[#E07B00] font-medium hover:underline">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {cityLinks.length > 0 && (
              <>
                <h2 className="text-xl font-bold text-gray-900 mb-3">Areas We Serve</h2>
                <ul className="space-y-2">
                  {cityLinks.map((c) => (
                    <li key={c.name}>
                      <Link href={c.href} className="text-[#E07B00] font-medium hover:underline">
                        {`Bathroom remodeling in ${c.name}, TX`}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Same consultation form as the rest of the site */}
      <LocationConsultationForm />

      {/* Final CTA */}
      <section className="bg-[#E07B00] text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 text-center flex flex-col items-center">
          <p className="text-xl md:text-2xl font-bold leading-snug mb-8 max-w-2xl">{service.cta}</p>
          <CallButtons light />
        </div>
      </section>
    </main>
  );
}
