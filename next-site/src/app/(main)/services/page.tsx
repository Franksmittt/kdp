import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqBlock } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";
import { breadcrumbSchema, faqSchema } from "@/lib/public-schema";
import { faqsByIds } from "@/content/aeo";

const title = "Painting Services Krugersdorp | Exteriors & Empty Units";
const description =
  "Painting services in Krugersdorp: house exteriors, roofs, boundary walls, vacant units, new builds, and complex programmes. No occupied interior repaints.";

const bands = [
  {
    title: "Exterior painting",
    links: [
      { href: "/exterior-painting", label: "House exteriors" },
      { href: "/roof-painting", label: "Roof painting" },
      { href: "/boundary-wall-painting", label: "Boundary walls" },
    ],
  },
  {
    title: "Empty-property interiors",
    links: [
      { href: "/vacant-unit-painting", label: "Vacant units after move-out" },
      { href: "/new-build-painting", label: "New builds and developer work" },
    ],
  },
  {
    title: "Complexes",
    links: [
      { href: "/body-corporate-painters", label: "Body corporate and estate exteriors" },
      { href: "/body-corporate-painters/10-year-maintenance-plan", label: "10-year maintenance plans" },
    ],
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/services` },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          faqSchema(faqsByIds([1, 7, 9, 14])),
        ]}
      />
      <PageHeader
        title="Painting services in Krugersdorp: exteriors, roofs, and empty properties"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          {bands.map((band) => (
            <article key={band.title} className="kgp-b2b-card mb-4">
              <h2>{band.title}</h2>
              <ul>
                {band.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <article className="kgp-b2b-card">
            <h2>What we do not paint</h2>
            <p>
              Occupied, furnished interiors. Structural roof rebuilding. Industrial warehouses
              and high-rise towers. If people are living in the rooms, we will not quote an
              interior repaint.
            </p>
            <p>
              Quotes start with photos on WhatsApp or the <Link href="/contact#quote">quote form</Link>,
              then a site visit and a written scope. Areas: <Link href="/service-areas/krugersdorp">Krugersdorp and the West Rand</Link>.
            </p>
          </article>
          <FaqBlock ids={[1, 7, 9, 14]} />
        </div>
      </section>
    </>
  );
}
