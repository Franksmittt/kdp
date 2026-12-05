import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqBlock } from "@/components/marketing/ServicePage";
import { BUSINESS, SITE_URL } from "@/config/site";
import { faqsByIds } from "@/content/aeo";
import { breadcrumbSchema, faqSchema } from "@/lib/public-schema";

const title = "About Krugersdorp Painters | Owner-Managed by Rico";
const description =
  "Krugersdorp Painters is owner-managed by Rico. Exterior painting for houses and complexes, plus interiors only when the property is empty. 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          faqSchema(faqsByIds([1, 15])),
        ]}
      />
      <PageHeader
        title="About Krugersdorp Painters — owner-managed by Rico"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          <p>
            Rico owns Krugersdorp Painters and runs the work himself: the site visit, the written
            quote, the crew, and the handover. The phone number is {BUSINESS.phoneDisplay}.
          </p>
          <p>
            The business stays on exterior painting because there is no furniture to move, the
            cutting-in does not have to be indoor-perfect, and tenants are not disturbed inside
            their units. When a place is empty — a tenant has moved out, or a new house is not
            occupied yet — he paints the interior as well. He does not repaint homes people are
            living in.
          </p>
          <p>
            <Link href="/services">Services</Link>
            {" · "}
            <Link href="/service-areas/krugersdorp">Areas</Link>
            {" · "}
            <Link href="/projects">Projects</Link>
            {" · "}
            <Link href="/contact">Contact</Link>
          </p>
          <FaqBlock ids={[1, 15]} />
        </div>
      </section>
    </>
  );
}
