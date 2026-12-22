import Image from "next/image";
import {
  WATERPROOFING_HEADING,
  WATERPROOFING_INTRO,
  waterproofingSteps,
} from "@/lib/waterproofing";

export default function WaterproofingSection() {
  return (
    <section id="waterproofing" className="bg-white py-16 md:py-24 scroll-mt-[140px] md:scroll-mt-[200px]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{WATERPROOFING_HEADING}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">{WATERPROOFING_INTRO}</p>
        </div>

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {waterproofingSteps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
            >
              {step.image ? (
                <div className="relative aspect-[4/3] bg-gray-100">
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-5">
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E07B00] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
