import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqsByIds, type AeoItem } from "@/content/aeo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/public-schema";
import { whatsappHref } from "@/lib/lead";
import { BUSINESS } from "@/config/site";

export function FaqBlock({
  ids,
  extra = [],
  title = "Questions",
}: {
  ids: number[];
  extra?: { question: string; answer: string }[];
  title?: string;
}) {
  const items = [
    ...faqsByIds(ids),
    ...extra.map((item, index) => ({ id: 200 + index, ...item })),
  ];
  return (
    <section className="mt-5" aria-labelledby="faq-block-heading">
      <h2 id="faq-block-heading">{title}</h2>
      <div className="mt-3">
        {items.map((item) => (
          <article key={item.id} className="kgp-b2b-card mb-3">
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FaqJson({ items }: { items: AeoItem[] }) {
  return <JsonLd data={[faqSchema(items)]} />;
}

type Block = { heading: string; paragraphs: string[]; bullets?: string[] };

type Props = {
  path: string;
  h1: string;
  serviceName: string;
  description: string;
  crumbs: { name: string; path: string }[];
  intro: string[];
  blocks: Block[];
  faqIds: number[];
  links: { href: string; label: string }[];
  whatsappText: string;
  quoteJob?: "exterior" | "empty" | "complex";
  extraFaqs?: { question: string; answer: string }[];
};

export function ServicePage({
  path,
  h1,
  serviceName,
  description,
  crumbs,
  intro,
  blocks,
  faqIds,
  links,
  whatsappText,
  quoteJob = "exterior",
  extraFaqs = [],
}: Props) {
  const faqs = [
    ...faqsByIds(faqIds),
    ...extraFaqs.map((item, index) => ({ id: 200 + index, ...item })),
  ];
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(serviceName, description, path),
          breadcrumbSchema(crumbs),
          faqSchema(faqs),
        ]}
      />
      <PageHeader
        title={h1}
        breadcrumbs={crumbs.map((crumb) => ({
          label: crumb.name,
          href: crumb.path,
        }))}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              {intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                <a className="btn-default btn-highlighted me-2" href={whatsappHref(whatsappText)}>
                  WhatsApp wide photos
                </a>
                <a className="btn-default" href={`tel:${BUSINESS.phone}`}>
                  Call {BUSINESS.phoneDisplay}
                </a>
              </p>
              {blocks.map((block) => (
                <article key={block.heading} className="kgp-b2b-card mt-4">
                  <h2>{block.heading}</h2>
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {block.bullets ? (
                    <ul>
                      {block.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
              <FaqBlock ids={faqIds} extra={extraFaqs} />
            </div>
            <aside className="col-lg-4">
              <div className="kgp-b2b-card">
                <h2>Get a quote</h2>
                <p>Rico replies the same day. Send wide photos if you have them.</p>
                <p>
                  <a className="btn-default btn-highlighted" href={`tel:${BUSINESS.phone}`}>
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a className="btn-default" href={whatsappHref(whatsappText)}>
                    WhatsApp photos
                  </a>
                </p>
                <p>
                  <Link className="btn-default" href={`/contact?job=${quoteJob}#quote`}>
                    Quote form
                  </Link>
                </p>
                <ul>
                  {links.map((link) => (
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
