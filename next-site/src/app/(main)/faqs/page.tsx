import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { AEO, FAQ_GROUPS } from "@/content/aeo";
import { SITE_URL } from "@/config/site";
import { breadcrumbSchema, faqSchema } from "@/lib/public-schema";

const title = "Krugersdorp Painting FAQs | What We Do and Don't";
const description =
  "Straight answers from Krugersdorp Painters: exteriors, roofs, vacant units, new builds, and why occupied interior repaints are not offered.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/faqs` },
};

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQs", path: "/faqs" },
          ]),
          faqSchema(AEO),
        ]}
      />
      <PageHeader
        title="Krugersdorp painting FAQs"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs" },
        ]}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title} className="mb-5">
              <h2>{group.title}</h2>
              {group.ids.map((id) => {
                const item = AEO.find((entry) => entry.id === id);
                if (!item) return null;
                return (
                  <article key={item.id} className="kgp-b2b-card mb-3">
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </article>
                );
              })}
            </div>
          ))}
          <p>
            <Link href="/exterior-painting">Exterior painting</Link>
            {" · "}
            <Link href="/roof-painting">Roofs</Link>
            {" · "}
            <Link href="/boundary-wall-painting">Boundary walls</Link>
            {" · "}
            <Link href="/vacant-unit-painting">Vacant units</Link>
            {" · "}
            <Link href="/new-build-painting">New builds</Link>
            {" · "}
            <Link href="/body-corporate-painters">Body corporates</Link>
            {" · "}
            <Link href="/contact">Contact</Link>
          </p>
        </div>
      </section>
    </>
  );
}
