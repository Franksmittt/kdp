import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { HUB_ALSO, krugersdorpSuburbs } from "@/content/suburbs";
import { BUSINESS, SITE_URL } from "@/config/site";
import { whatsappHref } from "@/lib/lead";
import { breadcrumbSchema, faqSchema } from "@/lib/public-schema";

const HUB_FAQS = [
  {
    id: 1,
    question: "Do you travel across Krugersdorp for a quote?",
    answer:
      "Yes. Rico comes to the property. There is no walk-in shop. The same crew quotes Noordheuwel, Monument, Kenmare, the estates, and the neighbouring West Rand suburbs.",
  },
  {
    id: 2,
    question: "Can you get into an estate?",
    answer:
      "Yes, when the estate allows contractors in. Featherbrooke and Avianto have their own access rules and colour guidelines, and the quote follows those rules.",
  },
  {
    id: 3,
    question: "What happens if it rains?",
    answer:
      "Exterior and roof coatings wait for a dry wall. If a Highveld storm interrupts the day, the site is left tidy and the work resumes once the surface is dry enough.",
  },
  {
    id: 4,
    question: "Do you quote suburbs that do not have their own page?",
    answer:
      "Yes. Krugersdorp North, Krugersdorp West, Mindalore, Dan Pienaarville, Rant en Dal, Pinehaven, and Silverfields are quoted now. A suburb gets its own page after a real labelled job photo from that suburb.",
  },
];

const path = "/service-areas/krugersdorp";
const title = "Areas We Paint in Krugersdorp | Suburbs & West Rand";
const description =
  "Krugersdorp Painters works across Noordheuwel, Rangeview, Kenmare, Monument, Chancliff Ridge, Homes Haven, Featherbrooke, and nearby West Rand suburbs. Call Rico on 076 471 9933.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}${path}` },
  openGraph: { title, description, url: `${SITE_URL}${path}` },
};

export default function KrugersdorpHubPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Krugersdorp areas", path },
          ]),
          faqSchema(HUB_FAQS),
        ]}
      />
      <PageHeader
        title="Painting services across Krugersdorp and nearby West Rand suburbs"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Krugersdorp" },
        ]}
      />
      <section className="kgp-b2b-section">
        <div className="container">
          <p>
            Rico comes to the property. There is no walk-in shop. Exterior painting is the main
            work: houses, roofs, boundary walls, townhouses, and estates. Interiors are painted
            only when the place is empty — a vacant unit after move-out, or a new build before
            anyone moves in.
          </p>
          <p>
            <a className="btn-default btn-highlighted me-2" href={whatsappHref("Hi Rico, I need a painting quote in Krugersdorp. Suburb: ")}>
              WhatsApp wide photos
            </a>
            <a className="btn-default" href={`tel:${BUSINESS.phone}`}>
              Call {BUSINESS.phoneDisplay}
            </a>
          </p>
          <h2>How exterior painting differs across Krugersdorp</h2>
          <p>
            Monument’s older houses need parapet and facebrick-joint checks before a fresh coat.
            Kenmare’s leafy streets keep plaster shaded, so algae is washed off and the wall is
            left to dry. Rangeview and Chancliff Ridge sit on slopes, where retaining walls and
            boundary walls take lateral damp. Featherbrooke and Avianto follow estate colour rules
            and contractor access. Homes Haven is mostly townhouse complexes, including a vacant
            unit between tenants once the furniture is out.
          </p>
          <h2>Suburbs with their own pages</h2>
          <ul>
            {krugersdorpSuburbs().map((suburb) => (
              <li key={suburb.slug}>
                <Link href={suburb.path}>{suburb.name}</Link>
                {` — ${suburb.local.heading}`}
              </li>
            ))}
            <li>
              <Link href="/service-areas/muldersdrift/avianto-estate">
                Avianto Estate, Muldersdrift
              </Link>
              {" — new builds and estate finishes, off the R114"}
            </li>
          </ul>
          <h2>Also quoted, without a separate page yet</h2>
          <p>
            {HUB_ALSO.join(", ")}. Send the suburb with the photos. A page is added after a real
            labelled job from that suburb, not before.
          </p>
          {HUB_FAQS.map((item) => (
            <article key={item.id} className="kgp-b2b-card mb-3">
              <h2>{item.question}</h2>
              <p>{item.answer}</p>
            </article>
          ))}
          <p>
            <Link className="btn-default btn-highlighted" href="/contact#quote">
              Request a quote
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
