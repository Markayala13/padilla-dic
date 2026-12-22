import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import {
  BUSINESS_NAME,
  CITY_STATE_ZIP,
  EMAIL,
  GOOGLE_REVIEWS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_URL,
  STREET,
} from "@/lib/site";

// Simple, factual terms. No prices, warranties or legal claims beyond what
// the business already states (free, no-obligation consultation; written
// scope before work starts). Have a lawyer review before relying on it.

const url = `${SITE_URL}/terms`;

export const metadata: Metadata = {
  title: { absolute: "Terms of Use | Padilla Prestige Remodeling" },
  description:
    "Terms of use for the Padilla Prestige Remodeling LLC website: website information, free consultations, text messages and contact.",
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Terms of Use | Padilla Prestige Remodeling" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="December 21, 2026"
      sections={[
        {
          heading: "About this website",
          paragraphs: [
            `This website is operated by ${BUSINESS_NAME}, ${STREET}, ${CITY_STATE_ZIP}. By using this website, you agree to these terms.`,
          ],
        },
        {
          heading: "Information on this website",
          paragraphs: [
            "The information on this website describes our remodeling services in general. Every home is different, so the scope, schedule and cost of your project are set in a written scope agreed with you before work begins. Nothing on this website is a price quote or a binding offer.",
          ],
        },
        {
          heading: "Free consultation",
          paragraphs: [
            "Our consultation and estimate are free and without obligation.",
          ],
        },
        {
          heading: "Text messages",
          paragraphs: [
            "If you agree on our consultation form to receive text messages, we only text you about your consultation request. Message and data rates may apply. Reply STOP to unsubscribe.",
          ],
        },
        {
          heading: "Customer reviews",
          paragraphs: [
            <>
              The customer reviews shown on this website come from Google. You can{" "}
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E07B00] hover:underline"
              >
                read all our reviews on Google
              </a>
              .
            </>,
          ],
        },
        {
          heading: "Website content",
          paragraphs: [
            "Please do not copy or reuse the content of this website without our written permission.",
          ],
        },
        {
          heading: "Links to other websites",
          paragraphs: [
            "This website links to other websites, such as Google, Facebook, Instagram and articles on other sites. We are not responsible for the content of those websites.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            <>
              How we use the information you send us is explained in our{" "}
              <Link href="/privacy-policy" className="text-[#E07B00] hover:underline">
                Privacy Policy
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            <>
              Questions about these terms? Call{" "}
              <a href={PHONE_TEL} className="text-[#E07B00] hover:underline">
                {PHONE_DISPLAY}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${EMAIL}`} className="text-[#E07B00] hover:underline">
                {EMAIL}
              </a>
              .
            </>,
          ],
        },
      ]}
    />
  );
}
