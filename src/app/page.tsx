import SiteHeader from "@/components/SiteHeader";
import FloatingGoogleButton from "@/components/FloatingGoogleButton";
import LocationHero from "@/components/LocationHero";
import LocationInfo from "@/components/LocationInfo";
import FeaturesBar from "@/components/FeaturesBar";
import ServicesSection from "@/components/ServicesSection";
import { publishedServices, serviceHref } from "@/lib/services";
import OffersSection from "@/components/OffersSection";
import FinancingSection from "@/components/FinancingSection";
import JennyMarrsSection from "@/components/JennyMarrsSection";
import TeamSection from "@/components/TeamSection";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import AustinReviews from "@/components/AustinReviews";
import AwardsSection from "@/components/AwardsSection";
import FAQSection from "@/components/FAQSection";
import LocationConsultationForm from "@/components/LocationConsultationForm";
import BlogResourcesSection from "@/components/BlogResourcesSection";
import TrustSection from "@/components/TrustSection";
import SiteFooter from "@/components/SiteFooter";
import WaterproofingSection from "@/components/WaterproofingSection";
import BeforeAfterSliderSection from "@/components/BeforeAfterSliderSection";
export const metadata = {
  // Unique title: the guide's Dallas city page uses "Bathroom Remodeling in Dallas, TX | …".
  title: { absolute: "Padilla Prestige Remodeling LLC | Remodeling in Dallas–Fort Worth, TX" },
  description:
    "Padilla Prestige Remodeling LLC, based in Irving, TX: bathroom remodeling, walk-in showers, flooring, kitchens, interiors and home additions across Dallas–Fort Worth. Free consultation: (214) 810-5012.",
  alternates: { canonical: "https://padillasprestigedfw.com" },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="home-main pt-[120px] md:pt-[184px]">
        <LocationHero />
        <LocationConsultationForm />
        <LocationInfo />
        <ServicesSection
          services={publishedServices.map((service) => ({
            name: service.name,
            href: serviceHref(service.slug),
            image: service.hero,
          }))}
        />
        <WaterproofingSection />
        <BeforeAfterSliderSection />
        <FeaturesBar />
        <TrustSection />
        <OffersSection />
        <FinancingSection />
        <JennyMarrsSection />
        <TeamSection />
        <BeforeAfterGallery />
        <AustinReviews />
        <AwardsSection />
        <FAQSection />
        <BlogResourcesSection />
      </main>
      <SiteFooter />
      <FloatingGoogleButton />
    </>
  );
}
