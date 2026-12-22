import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export type LegalSection = { heading: string; paragraphs: React.ReactNode[] };

export default function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <SiteHeader />
      <main className="pt-[120px] md:pt-[184px] bg-white">
        <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-sm text-gray-500 mb-10">Last updated: {updated}</p>
          {sections.map((section) => (
            <section key={section.heading} className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-gray-600 leading-relaxed mb-3">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
