import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqsByIds } from "@/content/aeo";
import type { Suburb } from "@/content/suburbs";
import { BUSINESS } from "@/config/site";
import { whatsappHref } from "@/lib/lead";
import { breadcrumbSchema, faqSchema } from "@/lib/public-schema";

export function AreaPage({ suburb }: { suburb: Suburb }) {
  const faqs = [
    ...faqsByIds([1, 3, 7]),
    { id: 100, question: suburb.extraFaq.question, answer: suburb.extraFaq.answer },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Krugersdorp areas", path: "/service-areas/krugersdorp" },
            { name: suburb.name, path: suburb.path },
          ]),
          faqSchema(faqs),
        ]}
      />
      <PageHeader
        title={suburb.h1}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Krugersdorp", href: "/service-areas/krugersdorp" },
          { label: suburb.name },
        ]}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              {suburb.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <article className="kgp-b2b-card mt-4">
                <h2>{suburb.local.heading}</h2>
                {suburb.local.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
              <article className="kgp-b2b-card mt-4">
                <h2>Work we do in {suburb.name}</h2>
                <ul>
                  {(
                    [
                      ["exterior", "/exterior-painting", "House exterior painting"],
                      ["roof", "/roof-painting", "Roof painting"],
                      ["wall", "/boundary-wall-painting", "Boundary wall painting"],
                      ["vacant", "/vacant-unit-painting", "Vacant units after move-out"],
                      ["new", "/new-build-painting", "New builds before anyone moves in"],
                      ["complex", "/body-corporate-painters", "Complex and body corporate exteriors"],
                    ] as const
                  ).map(([key, href, label]) => (
                    <li key={key}>
                      <Link href={href}>{label}</Link>
                      {suburb.serviceNotes?.[key] ? ` — ${suburb.serviceNotes[key]}` : null}
                    </li>
                  ))}
                </ul>
              </article>
              <div className="mt-4">
                {faqs.map((item) => (
                  <article key={item.question} className="kgp-b2b-card mb-3">
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="col-lg-4">
              <div className="kgp-b2b-card">
                <h2>Quote in {suburb.name}</h2>
                <p>
                  <a className="btn-default btn-highlighted" href={`tel:${BUSINESS.phone}`}>
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    className="btn-default"
                    href={whatsappHref(`Hi Rico, I need a painting quote in ${suburb.name}. Suburb: ${suburb.name}.`)}
                  >
                    WhatsApp photos
                  </a>
                </p>
                <p>
                  <Link className="btn-default" href="/contact#quote">Quote form</Link>
                </p>
                <h3>Nearby</h3>
                <ul>
                  {suburb.neighbours.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
