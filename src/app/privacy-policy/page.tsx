import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import {
  BUSINESS_NAME,
  CITY_STATE_ZIP,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_URL,
  STREET,
} from "@/lib/site";

// Facts only: what the consultation form actually asks for (see
// LocationConsultationForm.tsx), how it is delivered (Web3Forms), and how to
// reach the business. The site has no analytics or advertising cookies.
// If analytics or a working newsletter are added later, update this page.

const url = `${SITE_URL}/privacy-policy`;

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Padilla Prestige Remodeling" },
  description:
    "How Padilla Prestige Remodeling LLC uses the information you send through our free consultation form. We do not sell your information.",
  alternates: { canonical: url },
  openGraph: { type: "website", url, title: "Privacy Policy | Padilla Prestige Remodeling" },
};

const contact = (
  <>
    {BUSINESS_NAME}, {STREET}, {CITY_STATE_ZIP}. Phone:{" "}
    <a href={PHONE_TEL} className="text-[#E07B00] hover:underline">
      {PHONE_DISPLAY}
    </a>
    . Email:{" "}
    <a href={`mailto:${EMAIL}`} className="text-[#E07B00] hover:underline">
      {EMAIL}
    </a>
    .
  </>
);

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 21, 2026"
      sections={[
        {
          heading: "Who we are",
          paragraphs: [
            <>This website belongs to {contact}</>,
          ],
        },
        {
          heading: "Information we collect",
          paragraphs: [
            "When you fill out the free consultation form on this website, we ask for your first and last name, email address, phone number, city, state and ZIP code. You can also describe your project and choose whether you agree to receive text messages about your request.",
            "We only receive the information you type into the form. If you call or email us, we receive the information you share in that call or message.",
          ],
        },
        {
          heading: "How we use your information",
          paragraphs: [
            "We use your information to answer your consultation request: to contact you by phone, email or text message, schedule your free consultation, and prepare an estimate for your project.",
          ],
        },
        {
          heading: "Text messages",
          paragraphs: [
            "We only send you text messages about your consultation request if you check the consent box on the form. Message and data rates may apply. Reply STOP to unsubscribe.",
          ],
        },
        {
          heading: "We do not sell your information",
          paragraphs: [
            "We do not sell, rent or trade your personal information.",
          ],
        },
        {
          heading: "How the form is delivered",
          paragraphs: [
            "When you submit the form, your information is delivered to our business email through Web3Forms, a form delivery service. Web3Forms handles that delivery under its own privacy policy.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "This website does not use advertising or analytics cookies.",
          ],
        },
        {
          heading: "Links to other websites",
          paragraphs: [
            "This website links to other websites, such as Google, Facebook, Instagram and articles on other sites. Those websites have their own privacy policies.",
          ],
        },
        {
          heading: "Questions or requests",
          paragraphs: [
            <>
              To ask what information we have about you, to correct it, or to ask us to delete it,
              contact us. {contact}
            </>,
            <>
              See also our{" "}
              <Link href="/terms" className="text-[#E07B00] hover:underline">
                Terms of Use
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "If we change this policy, we will update this page and the date at the top.",
          ],
        },
      ]}
    />
  );
}
