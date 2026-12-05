import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { HUB_ALSO, krugersdorpSuburbs } from "@/content/suburbs";
import { SITE_URL } from "@/config/site";
import { breadcrumbSchema } from "@/lib/public-schema";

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
          <h2>Suburbs with their own pages</h2>
          <ul>
            {krugersdorpSuburbs().map((suburb) => (
              <li key={suburb.slug}>
                <Link href={suburb.path}>{suburb.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/service-areas/muldersdrift/avianto-estate">
                Avianto Estate, Muldersdrift
              </Link>
            </li>
          </ul>
          <h2>Also served</h2>
          <p>
            We quote these areas now. Separate pages will be added when there is a real local job
            photo to show: {HUB_ALSO.join(", ")}.
          </p>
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
