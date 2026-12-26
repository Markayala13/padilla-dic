import Link from "next/link";

/** Takes the place of the old static before/after section: one button that
 *  scrolls up to the interactive slider section (#before-after). */
export default function BeforeAfterCta() {
  return (
    <section className="bg-[#f8f5f6] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 flex justify-center">
        <Link
          href="#before-after"
          className="inline-flex items-center justify-center text-center bg-[#E07B00] hover:bg-[#B56000] text-white font-bold px-8 py-3.5 rounded-full text-base transition-colors"
        >
          See Our Before &amp; After Transformations
        </Link>
      </div>
    </section>
  );
}
