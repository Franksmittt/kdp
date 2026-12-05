import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuoteFormFromQuery } from "@/components/quote/QuoteFormFromQuery";
import { faqsByIds } from "@/content/aeo";
import { BUSINESS, SITE_URL } from "@/config/site";
import { whatsappHref } from "@/lib/lead";
import { breadcrumbSchema, faqSchema } from "@/lib/public-schema";

const title = "Painting Quote Krugersdorp | Call Rico";
const description =
  "Request a painting quote in Krugersdorp. Call or WhatsApp Rico on 076 471 9933. House exteriors, roofs, vacant units, and new builds. We come to you.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: { title, description, url: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  const faqs = faqsByIds([3, 2]);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <PageHeader
        title="Request a painting quote in Krugersdorp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <div className="page-contact-us">
        <div className="container">
          <p>
            <a className="btn-default btn-highlighted me-2" href={whatsappHref("Hi Rico, I need a painting quote in Krugersdorp. Suburb: ")}>
              WhatsApp wide photos
            </a>
            <a className="btn-default" href={`tel:${BUSINESS.phone}`}>
              Call {BUSINESS.phoneDisplay}
            </a>
          </p>
          <div className="row">
            <div className="col-lg-6">
              <h2>Rico comes to the property</h2>
              <p>
                Krugersdorp Painters is a service-area contractor. There is no walk-in shop.
                We quote houses, roofs, boundary walls, complexes, vacant units, and new builds
                in Krugersdorp and neighbouring West Rand suburbs.
              </p>
              <p>
                Phone: <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
              </p>
              <p>
                WhatsApp:{" "}
                <a href={whatsappHref("Hi Rico, I need a painting quote in Krugersdorp. Suburb: ")}>
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                Email: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </p>
              <p>Same-day response on the phone and on WhatsApp. Send wide photos if you can.</p>
              {faqs.map((item) => (
                <article key={item.id}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
            <div className="col-lg-6">
              <QuoteFormFromQuery />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
