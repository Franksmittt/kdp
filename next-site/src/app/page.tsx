import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroHome } from "@/components/sections/HeroHome";
import { HomeEstatesStrip } from "@/components/sections/HomeEstatesStrip";
import { HomeServicesSection } from "@/components/sections/HomeServicesSection";
import { HomeProcessSection } from "@/components/sections/HomeProcessSection";
import { HomeOwnerSection } from "@/components/sections/HomeOwnerSection";
import { HomeWhySection } from "@/components/sections/HomeWhySection";
import { HomeGuaranteeSection } from "@/components/sections/HomeGuaranteeSection";
import { HomeFaqStrip } from "@/components/sections/HomeFaqStrip";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { faqsByIds } from "@/content/aeo";
import { faqSchema } from "@/lib/public-schema";
import { SITE_URL } from "@/config/site";

const title = "Painters Krugersdorp | Exterior, Roof & Empty-Unit Painting";
const description =
  "Owner-managed painters in Krugersdorp for house, roof, boundary wall & complex exteriors—plus empty-unit & new-build interiors. Call/WhatsApp Rico: 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    type: "website",
    locale: "en_ZA",
  },
};

export default function Home() {
  const faqs = faqsByIds([1, 2, 3, 4, 5, 15]);
  return (
    <>
      <JsonLd data={[faqSchema(faqs)]} />
      <SiteHeader />
      <HeroHome />
      <HomeEstatesStrip />
      <HomeServicesSection />
      <HomeWhySection />
      <HomeProcessSection />
      <HomeOwnerSection />
      <HomeGuaranteeSection />
      <HomeFaqStrip items={faqs} />
      <section className="kgp-lp-cta" aria-labelledby="home-quote-heading">
        <div className="container">
          <h2 id="home-quote-heading">Request a quote</h2>
          <p>
            Tell Rico what needs painting. If email is not connected yet, the form gives you a
            WhatsApp message so the enquiry still reaches him.
          </p>
          <Suspense fallback={null}>
            <QuoteForm />
          </Suspense>
          <p>
            <Link href="/faqs">All painting questions</Link>
          </p>
        </div>
      </section>
    </>
  );
}
