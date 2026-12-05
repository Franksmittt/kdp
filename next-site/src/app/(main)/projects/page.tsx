import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqBlock } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";
import { faqsByIds } from "@/content/aeo";
import { breadcrumbSchema, faqSchema } from "@/lib/public-schema";

const title = "Painting Projects Krugersdorp | Exterior, Vacant & New Build";
const description =
  "Project photos from Krugersdorp Painters will be published when Rico supplies real before-and-after jobs. No stock project captions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/projects` },
  robots: { index: false, follow: true },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
          faqSchema(faqsByIds([7, 3])),
        ]}
      />
      <PageHeader
        title="Exterior, vacant-unit, and new-build painting projects in Krugersdorp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects" },
        ]}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          <h2>Preparation standards</h2>
          <p>
            Real before-and-after photos, with the suburb and the job type, will be added here
            when Rico sends them. Until then this page does not show unnamed project cards.
          </p>
          <ul>
            <li>Wash and scrape failed coatings before colour.</li>
            <li>Fill cracks and prime bare plaster. Do not coat damp walls.</li>
            <li>Roof coatings only after leaks and broken tiles are dealt with.</li>
            <li>Interior paint only in a property that is empty.</li>
            <li>A snag walk-through with Rico before the crew leaves.</li>
          </ul>
          <p>
            <Link href="/exterior-painting">Exterior painting</Link>
            {" · "}
            <Link href="/vacant-unit-painting">Vacant units</Link>
            {" · "}
            <Link href="/new-build-painting">New builds</Link>
            {" · "}
            <Link href="/contact">Request a quote</Link>
          </p>
          <FaqBlock ids={[7, 3]} />
        </div>
      </section>
    </>
  );
}
