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
          <h2>How Rico runs every job</h2>
          <ol>
            <li>You send wide photos and he books a free site visit. He comes to the property. There is no shop counter.</li>
            <li>The written quote separates preparation from paint, so you can see what you are paying for.</li>
            <li>Rico stays on the job while the crew washes, scrapes, primes, and coats. You are not handed to a call centre.</li>
            <li>He walks the finished work with you before the crew leaves.</li>
          </ol>
          <h2>Where the work is, and how a quote is given</h2>
          <p>
            The work is in Krugersdorp and nearby West Rand suburbs, including Noordheuwel,
            Rangeview, Kenmare, Monument, Chancliff Ridge, Homes Haven, Featherbrooke Estate, and
            Avianto in Muldersdrift. Other nearby suburbs are quoted too. Hours are not published
            here until Rico confirms them. Call or WhatsApp {BUSINESS.phoneDisplay} and he replies
            the same day.
          </p>
          <p>
            <a className="btn-default btn-highlighted me-2" href={`tel:${BUSINESS.phone}`}>
              Call {BUSINESS.phoneDisplay}
            </a>
            <a className="btn-default" href={`https://wa.me/27764719933?text=${encodeURIComponent("Hi Rico, I need a painting quote in Krugersdorp. Suburb: ")}`}>
              WhatsApp photos
            </a>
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
