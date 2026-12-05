import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { AeoKnowledgeSection } from "@/components/b2b/AeoKnowledgeSection";
import { AssessmentCtaSection } from "@/components/b2b/AssessmentCtaSection";
import { LeadAssessmentTrigger } from "@/components/b2b/LeadAssessmentTrigger";
import { OperationalMatrix } from "@/components/b2b/OperationalMatrix";
import { QaLogSection } from "@/components/b2b/QaLogSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { breadcrumbSchema } from "@/lib/schema";
import { faqsByIds } from "@/content/aeo";
import { faqSchema } from "@/lib/public-schema";
import { FaqBlock } from "@/components/marketing/ServicePage";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Body Corporate Painters Krugersdorp | Complex Exteriors",
  description:
    "Body corporate and complex exterior painting in Krugersdorp. Phased facades, roofs, and boundary walls. Vacant units painted only when they are empty.",
  keywords: [
    "body corporate painting Krugersdorp",
    "sectional title repainting",
    "complex painting contractors West Rand",
    "10 year maintenance plan painting",
  ],
  alternates: { canonical: `${SITE_URL}/body-corporate-painters` },
};

export default function BodyCorporatePaintersPage() {
  const jsonLd = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Body corporate painters", path: "/body-corporate-painters" },
    ]),
    faqSchema(faqsByIds([16, 17, 18])),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        title="Body corporate and complex exterior painting in Krugersdorp"
        breadcrumbs={[
          { label: "home", href: "/" },
          { label: "Body corporate painters", href: "/body-corporate-painters" },
        ]}
      />
      <section className="kgp-b2b-section kgp-b2b-section--surface">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="section-title">
                <h3>Trustees &amp; managing agents</h3>
                <h2 className="text-anime-style-3">
                  Phased exterior painting for Krugersdorp complexes and estates — itemised quotes trustees can compare line by line
                </h2>
                <p>
                  Common-property exteriors need no resident keys. Crews work one block at a time,
                  pack up daily, and stay inside the estate&apos;s hours. If a unit is completely
                  empty between tenants, or newly built and still unoccupied, that interior is a
                  separate quote. We do not repaint occupied homes.
                </p>
              </div>
              <Link
                href="/body-corporate-painters/10-year-maintenance-plan"
                className="btn-default btn-highlighted me-2"
              >
                PMR 22 &amp; 10-Year MRRP guide
              </Link>
              <LeadAssessmentTrigger variant="primary">
                Request phased maintenance assessment
              </LeadAssessmentTrigger>
            </div>
          </div>
        </div>
      </section>
      <OperationalMatrix />
      <QaLogSection />
      <AssessmentCtaSection id="assessment" compact />
      <FaqBlock ids={[16, 17, 18]} title="Body corporate questions" />
      <AeoKnowledgeSection />
    </>
  );
}
